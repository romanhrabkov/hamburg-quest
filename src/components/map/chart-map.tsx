'use client'

import 'maplibre-gl/dist/maplibre-gl.css'
import clsx from 'clsx'
import { LocateFixed, LocateOff, Maximize2, Minimize2, Minus, Plus, Route } from 'lucide-react'
import {
  AttributionControl,
  LngLatBounds,
  Map as MapLibreMap,
  Marker,
  MercatorCoordinate,
  ScaleControl,
  setWorkerUrl,
  type GeoJSONSource,
  type PaddingOptions,
} from 'maplibre-gl'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { startLocating, stopLocating, useLocation } from '@/lib/location'
import { stopStatus } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { getStop, questHref, questOfStop, quests, stopHref } from '@/lib/quests'
import type { LngLat, Quest, Stop } from '@/lib/types'
import { onWalkerMove, useWalk } from '@/lib/walker'
import { routeColours } from '../seamark'
import { chartStyle, districts, mapBounds } from './chart-style'
import {
  createCluster,
  createRouteLabel,
  createStandHere,
  createStopMarker,
  updateStopMarker,
} from './markers'
import {
  alongPath,
  groupRect,
  groupStops,
  groupText,
  placeLabel,
  rectAround,
  type Rect,
} from './placement'

setWorkerUrl('/vendor/maplibre-gl-worker.mjs')

interface ChartMapProps {
  quest: Quest | undefined
  stop: Stop | undefined
  /** On the overview, show every stop instead of the three routes. */
  places: boolean
  expanded: boolean
  onToggleExpanded: () => void
  onReady: () => void
  onError: () => void
}

/**
 * Space to leave around a route: half a mark on every side, the attribution at the bottom, and
 * the controls on the right as they are laid out now. The overview gets less, because the map
 * data ends just east of it.
 */
function framePadding(map: MapLibreMap, overview = false) {
  const container = map.getContainer()
  const box = container.getBoundingClientRect()
  const controls = container.closest('section')?.querySelector('[data-map-controls]')
  const left = Math.min(
    box.right,
    ...[...(controls?.children ?? [])].map((group) => group.getBoundingClientRect().left),
  )
  return {
    top: 34,
    bottom: 50,
    left: overview ? 16 : 34,
    right: box.right - left + (overview ? 10 : 30),
  }
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const boundsOf = (points: readonly LngLat[]) =>
  points.reduce(
    (bounds, [lng, lat]) => bounds.extend([lng, lat]),
    new LngLatBounds([points[0]![0], points[0]![1]], [points[0]![0], points[0]![1]]),
  )

const startOf = (quest: Quest) => quest.legs[0]?.path[0] ?? quest.stops[0]!.position

const routePoints = (quest: Quest) => [
  ...quest.stops.map((stop) => stop.position),
  ...quest.legs.flatMap((leg) => leg.path),
]

/** How far the view may go past the mapped area, in degrees. About 3 km and 1 km. */
const MARGIN = { lng: 0.045, lat: 0.01 }

/** The mapped area ends in a drawn edge with white paper around it, like a printed chart. */
function addSheetEdge(map: MapLibreMap) {
  const [[west, south], [east, north]] = mapBounds
  const ring = (w: number, s: number, e: number, n: number) => [
    [w, s],
    [e, s],
    [e, n],
    [w, n],
    [w, s],
  ]
  const edge = ring(west, south, east, north)
  map.addSource('sheet', {
    type: 'geojson',
    data: {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'Polygon',
        coordinates: [ring(west - 1, south - 1, east + 1, north + 1), [...edge].reverse()],
      },
    },
  })
  map.addLayer({
    id: 'sheet-paper',
    type: 'fill',
    source: 'sheet',
    paint: { 'fill-color': '#ffffff', 'fill-antialias': false },
  })
  map.addLayer({
    id: 'sheet-edge',
    type: 'line',
    source: 'sheet',
    paint: { 'line-color': '#10222f', 'line-width': 2 },
  })
}

/** How much closer the overview may come to fill the height of a small map. */
const COVER_ZOOM = 0.2

/**
 * Like `fitBounds`, but shows no more of the white margin than it has to: padding alone would
 * push the chart away from the edges of the map even when there is chart left to fill them.
 */
function fit(
  map: MapLibreMap,
  bounds: LngLatBounds,
  {
    padding,
    maxZoom = 18,
    cover = false,
    ...animation
  }: {
    padding: PaddingOptions
    maxZoom?: number
    cover?: boolean
    animate: boolean
    duration: number
  },
) {
  const camera = map.cameraForBounds(bounds, { padding, maxZoom })
  if (!camera?.center || camera.zoom === undefined) return
  const { clientWidth, clientHeight } = map.getContainer()
  const [from, to] = mapBounds.map(([lng, lat]) => MercatorCoordinate.fromLngLat([lng, lat]))
  const filled = Math.log2(clientHeight / (from!.y - to!.y) / 512)
  const zoom =
    cover && filled - camera.zoom < COVER_ZOOM ? Math.max(camera.zoom, filled) : camera.zoom
  const world = 512 * 2 ** zoom
  const centre = MercatorCoordinate.fromLngLat(camera.center)
  const clamp = (value: number, min: number, max: number, size: number) => {
    const half = size / world / 2
    return max - min < 2 * half
      ? (min + max) / 2
      : Math.min(max - half, Math.max(min + half, value))
  }
  const x = clamp(centre.x, from!.x, to!.x, clientWidth)
  const y = clamp(centre.y, to!.y, from!.y, clientHeight)
  map.easeTo({
    center: new MercatorCoordinate(x, y).toLngLat(),
    zoom,
    ...animation,
  })
}

const routeLayers = ['casing', 'ahead', 'done'] as const

/** Each route has its own layers, so one can fade while another stays. */
function addRouteLayers(map: MapLibreMap) {
  const empty = { type: 'FeatureCollection' as const, features: [] }
  map.addSource('route', { type: 'geojson', data: empty })
  map.addSource('starts', {
    type: 'geojson',
    data: {
      ...empty,
      features: quests.map((quest) => ({
        type: 'Feature',
        properties: { colour: routeColours[quest.seamark].line },
        geometry: { type: 'Point', coordinates: [...startOf(quest)] },
      })),
    },
  })
  const layout = { 'line-cap': 'butt', 'line-join': 'round' } as const
  const before = 'street-names'
  for (const layer of routeLayers) {
    for (const { id, seamark } of quests) {
      const colour = routeColours[seamark].line
      map.addLayer(
        {
          id: `${id}-${layer}`,
          type: 'line',
          source: 'route',
          layout,
          filter: [
            'all',
            ['==', ['get', 'quest'], id],
            layer === 'casing' ? true : ['==', ['get', 'done'], layer === 'done'],
          ],
          paint: {
            'line-color': { casing: '#ffffff', ahead: colour, done: '#10222f' }[layer],
            ...(layer === 'ahead' && { 'line-dasharray': [2.4, 1.2] }),
          },
        },
        before,
      )
    }
  }
  map.addLayer({
    id: 'route-starts',
    type: 'circle',
    source: 'starts',
    paint: {
      'circle-radius': 5,
      'circle-color': '#ffffff',
      'circle-stroke-color': ['get', 'colour'],
      'circle-stroke-width': 2.5,
    },
  })
}

const obstacles = '[data-map-obstacle], .maplibregl-ctrl-attrib, .maplibregl-ctrl-scale'

/** Boxes over the map that marks must stay clear of, measured as they are on screen. */
function measureObstacles(container: HTMLElement, selector = obstacles): Rect[] {
  const origin = container.getBoundingClientRect()
  return [...container.closest('section')!.querySelectorAll(selector)].map((element) => {
    const box = element.getBoundingClientRect()
    return {
      left: box.left - origin.left,
      top: box.top - origin.top,
      right: box.right - origin.left,
      bottom: box.bottom - origin.top,
    }
  })
}

export default function ChartMap(props: ChartMapProps) {
  const { quest, stop, places, expanded, onToggleExpanded, onReady, onError } = props
  const router = useRouter()
  const { visits, mode } = useProgress()
  const location = useLocation()
  const walk = useWalk()

  const container = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<MapLibreMap | null>(null)
  const framed = useRef<MapLibreMap | null>(null)
  const markers = useRef(new Map<string, { quest: Quest; stop: Stop; marker: Marker }>())
  const labels = useRef(new Map<string, { quest: Quest; marker: Marker }>())
  const clusters = useRef(new Map<string, Marker>())
  /** Stops to move focus to once the camera settles, after a keyboard press on the map. */
  const focusNext = useRef<string[]>([])
  /** How many marks of this view do not fit on screen right now. */
  const [hidden, setHidden] = useState(0)

  const callbacks = useRef({ onReady, onError, router })
  useEffect(() => {
    callbacks.current = { onReady, onError, router }
  })

  // Create the map once. It stays mounted while the pages beside it change.
  useEffect(() => {
    let instance: MapLibreMap
    try {
      instance = new MapLibreMap({
        container: container.current!,
        style: chartStyle,
        bounds: boundsOf(quests.flatMap(routePoints)),
        fitBoundsOptions: { padding: 34 },
        // Leave a margin round the chart, or wide routes cannot fit a tall map and the reverse.
        maxBounds: [
          [mapBounds[0][0] - MARGIN.lng, mapBounds[0][1] - MARGIN.lat],
          [mapBounds[1][0] + MARGIN.lng, mapBounds[1][1] + MARGIN.lat],
        ],
        minZoom: 11.5,
        maxZoom: 18,
        dragRotate: false,
        pitchWithRotate: false,
        attributionControl: false,
      })
    } catch {
      callbacks.current.onError() // WebGL2 is missing or switched off
      return
    }
    instance.touchZoomRotate.disableRotation()
    instance.keyboard.disableRotation()
    instance.getCanvas().setAttribute('aria-label', 'Map of central Hamburg')
    instance.addControl(
      new AttributionControl({
        compact: false,
        customAttribution:
          '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, <a href="https://overturemaps.org">Overture Maps</a>',
      }),
    )
    instance.addControl(new ScaleControl({ maxWidth: 90 }), 'bottom-left')

    let loaded = false
    instance.on('error', () => {
      if (!loaded) callbacks.current.onError()
    })
    instance.on('load', () => {
      loaded = true
      addSheetEdge(instance)
      addRouteLayers(instance)
      addMarks() // not earlier, or they would cover the loading message
      setMap(instance)
      callbacks.current.onReady()
    })

    const placed = markers.current
    const named = labels.current
    const merged = clusters.current
    const addMarks = () => {
      for (const q of quests) {
        const label = createRouteLabel(q, (event) => {
          if (event.detail === 0) focusNext.current = [q.stops[0]!.id]
          callbacks.current.router.push(questHref(q.id))
        })
        label.hidden = true // until the first layout has found it a place
        const [lng, lat] = startOf(q)
        named.set(q.id, {
          quest: q,
          marker: new Marker({ element: label }).setLngLat([lng, lat]).addTo(instance),
        })
        for (const s of q.stops) {
          const element = createStopMarker(q, s, () =>
            callbacks.current.router.push(stopHref(q.id, s.id)),
          )
          element.hidden = true
          const marker = new Marker({ element }).setLngLat([s.position[0], s.position[1]])
          marker.addTo(instance)
          placed.set(s.id, { quest: q, stop: s, marker })
        }
      }
    }
    return () => {
      placed.clear()
      named.clear()
      merged.clear()
      instance.remove()
    }
  }, [])

  useEffect(() => {
    if (!map) return
    for (const { quest: q, stop: s, marker } of markers.current.values()) {
      updateStopMarker(marker.getElement(), q, s, stopStatus(visits, s.id), s.id === stop?.id)
    }
  }, [map, stop, visits])

  // The landmark keeps its place. A separate sign shows where to stand for it.
  useEffect(() => {
    if (!map || !quest || !stop?.viewpoint || !stop.viewpointName) return
    const sign = new Marker({
      element: createStandHere(quest, stop.viewpointName),
      anchor: 'bottom',
    })
      .setLngLat([...stop.viewpoint])
      .addTo(map)
    return () => {
      sign.remove()
    }
  }, [map, quest, stop])

  useEffect(() => {
    if (!map) return
    void map.getSource<GeoJSONSource>('route')?.setData({
      type: 'FeatureCollection',
      features: quests.flatMap((q) =>
        q.legs.map((leg) => ({
          type: 'Feature' as const,
          properties: { quest: q.id, done: Boolean(visits[leg.from] && visits[leg.to]) },
          geometry: { type: 'LineString' as const, coordinates: leg.path.map((p) => [...p]) },
        })),
      ),
    })
  }, [map, visits])

  // The open route stands out and the others fade away. The overview keeps all of them light.
  useEffect(() => {
    if (!map) return
    const transition = { duration: reducedMotion() ? 0 : 210, delay: 0 }
    for (const { id, seamark } of quests) {
      const open = id === quest?.id
      const opacity = quest ? Number(open) : 0.9
      const colour = routeColours[seamark].line
      map.setPaintProperty(`${id}-done`, 'line-color', quest ? '#10222f' : colour)
      for (const layer of routeLayers) {
        const name = `${id}-${layer}`
        const width = (open ? 3.5 : 2.5) + (layer === 'casing' ? 3.5 : 0)
        map.setPaintProperty(name, 'line-opacity-transition', transition)
        map.setPaintProperty(name, 'line-width-transition', transition)
        map.setPaintProperty(name, 'line-opacity', opacity)
        map.setPaintProperty(name, 'line-width', width)
      }
    }
    map.setLayoutProperty('route-starts', 'visibility', quest || places ? 'none' : 'visible')
    if (!quest) return
    const start = markers.current.get(quest.stops[0]!.id)?.marker.getElement()
    const settle = () => delete start?.dataset.pulse
    if (start) start.dataset.pulse = ''
    const timer = setTimeout(settle, 1500)
    return () => {
      clearTimeout(timer)
      settle()
    }
  }, [map, quest, places])

  const frame = useCallback(() => {
    if (!map) return
    // The first view is simply there. Later ones travel, to show how they relate.
    const animate = framed.current === map && !reducedMotion()
    framed.current = map
    const view = { padding: framePadding(map, !quest), animate, duration: 700 }
    if (walk && walk.questId === quest?.id && walk.toStopId === stop?.id) {
      fit(map, boundsOf(walk.path), { ...view, maxZoom: 16.2 })
    } else if (stop) {
      const { top, left, right } = view.padding
      // The sign for the viewpoint is wider and taller than a mark.
      const room = stop.viewpoint ? 30 : 0
      fit(map, boundsOf([stop.position, ...(stop.viewpoint ? [stop.viewpoint] : [])]), {
        ...view,
        padding: { top: top + room, bottom: 60, left: left + room, right: right + room },
        maxZoom: stop.viewpoint ? 16.4 : 15.8,
      })
    } else {
      fit(map, boundsOf(quest ? routePoints(quest) : quests.flatMap(routePoints)), {
        ...view,
        cover: !quest,
      })
    }
  }, [map, quest, stop, walk])

  useEffect(frame, [frame])

  // Enlarging the map or turning the phone changes its size, so frame it again.
  useEffect(() => {
    if (!map) return
    let timer: ReturnType<typeof setTimeout>
    const settle = () => {
      clearTimeout(timer)
      timer = setTimeout(frame, 150)
    }
    map.on('resize', settle)
    return () => {
      clearTimeout(timer)
      map.off('resize', settle)
    }
  }, [map, frame])

  // Place every mark so that no two touch targets overlap, and none sits under a control.
  useEffect(() => {
    if (!map) return
    const container = map.getContainer()
    const merged = clusters.current
    let obstacles = measureObstacles(container)
    let hint: Rect[] = []
    let request = 0

    const separate = (ids: string[], keyboard: boolean) => {
      if (keyboard) focusNext.current = ids
      const points = ids.map((id) => markers.current.get(id)!.stop.position)
      fit(map, boundsOf(points), {
        padding: framePadding(map),
        maxZoom: 17.5,
        animate: !reducedMotion(),
        duration: 600,
      })
    }

    const placeRoutes = (blocked: Rect[]) => {
      const { clientWidth: width, clientHeight: height } = container
      let missing = 0
      const starts = quests.map((q) => map.project([...startOf(q)]))
      const lines = quests.flatMap((q) =>
        q.legs.flatMap((leg) => alongPath(leg.path.map((p) => pixel(map, p)))),
      )
      const names = districts.flatMap((at) => {
        const { x, y } = pixel(map, at)
        return [-24, -12, 0, 12, 24].map((dx) => ({ x: x + dx, y }))
      })
      const taken = [...blocked, ...starts.map(({ x, y }) => rectAround(x, y, 12, 12))]
      for (const [i, { marker }] of [...labels.current.values()].entries()) {
        const element = marker.getElement()
        element.hidden = quest !== undefined || places
        if (element.hidden) continue
        const size = { width: element.offsetWidth, height: element.offsetHeight }
        const start = starts[i]!
        const spot = placeLabel(start, size, {
          width,
          height,
          blocked: taken,
          avoid: [...lines, ...names],
        })
        element.hidden = !spot
        if (!spot) {
          missing++
          continue
        }
        marker.setOffset([spot.x - start.x, spot.y - start.y])
        taken.push(rectAround(spot.x, spot.y, size.width, size.height))
      }
      return missing
    }

    const placeStops = (blocked: Rect[]) => {
      const { clientWidth: width, clientHeight: height } = container
      const shown = [...markers.current.values()].filter(({ quest: q }) =>
        quest ? q.id === quest.id : places,
      )
      const at = (s: Stop) => ({ id: s.id, ...pixel(map, s.position) })
      const space = { width, height, blocked }
      // The open stop never merges: it and its name claim their space first.
      const own = shown.find((entry) => entry.stop.id === stop?.id)
      const groups = own ? groupStops([at(own.stop)], space) : []
      if (own) {
        const { x, y } = groups[0]!
        const name = own.marker.getElement().querySelector<HTMLElement>('.label')!
        blocked.push(groupRect(groups[0]!), rectAround(x, y + 32, name.offsetWidth, 24))
      }
      groups.push(
        ...groupStops(
          shown.filter((entry) => entry !== own).map((entry) => at(entry.stop)),
          space,
        ),
      )

      const single = new Set(
        groups.flatMap(({ ids, visible }) => (visible && ids.length === 1 ? ids : [])),
      )
      for (const [id, { marker }] of markers.current) marker.getElement().hidden = !single.has(id)

      const wanted = groups.filter(({ ids, visible }) => visible && ids.length > 1)
      const keys = new Set(wanted.map(({ ids }) => ids.join()))
      for (const [key, marker] of merged) {
        if (keys.has(key)) continue
        marker.remove()
        merged.delete(key)
      }
      for (const { ids, x, y } of wanted) {
        const key = ids.join()
        const marker = merged.get(key) ?? newCluster(ids, separate)
        marker.setLngLat(map.unproject([x, y]))
        if (!merged.has(key)) merged.set(key, marker.addTo(map))
      }
      return groups.reduce((sum, { ids, visible }) => sum + (visible ? 0 : ids.length), 0)
    }

    const place = () => {
      request = 0
      const settled = !map.isMoving()
      if (settled) {
        obstacles = measureObstacles(container)
        hint = measureObstacles(container, '[data-map-hint]')
      }
      const put = (blocked: Rect[]) => placeRoutes([...blocked]) + placeStops([...blocked])
      const missing = put(obstacles)
      // The hint itself takes room, but must not be the reason that it stays.
      if (missing > 0 && hint.length > 0) put([...obstacles, ...hint])
      if (!settled) return
      setHidden(missing)
      const [first] = focusNext.current
      if (!first) return
      const mark =
        [...merged].find(([key]) => key.split(',').includes(first))?.[1] ??
        markers.current.get(first)?.marker
      if (mark && !mark.getElement().hidden) {
        focusNext.current = []
        mark.getElement().focus({ preventScroll: true })
      }
    }
    const schedule = () => {
      request ||= requestAnimationFrame(place)
    }
    schedule()
    map.on('move', schedule)
    map.on('moveend', schedule)
    map.on('resize', schedule)
    return () => {
      cancelAnimationFrame(request)
      map.off('move', schedule)
      map.off('moveend', schedule)
      map.off('resize', schedule)
    }
  }, [map, quest, stop, places, hidden])

  // Simulated walker: moved outside React to keep the animation smooth.
  useEffect(() => {
    if (!map) return
    const element = document.createElement('div')
    element.className = 'position'
    element.dataset.simulated = ''
    const marker = new Marker({ element: wrap(element) })
    const unsubscribe = onWalkerMove((position, questId) => {
      if (position && (!quest || quest.id === questId)) marker.setLngLat([...position]).addTo(map)
      else marker.remove()
    })
    return () => {
      unsubscribe()
      marker.remove()
    }
  }, [map, quest])

  const [lng, lat] = location.status === 'on' ? location.position : []
  useEffect(() => {
    if (!map || lng === undefined || lat === undefined) return
    const element = document.createElement('div')
    element.className = 'position'
    const marker = new Marker({ element: wrap(element) }).setLngLat([lng, lat]).addTo(map)
    return () => {
      marker.remove()
    }
  }, [map, lng, lat])

  // Bring the visitor into view once, when the first position arrives.
  const located = location.status === 'on'
  const outside =
    lng !== undefined &&
    lat !== undefined &&
    (lng < mapBounds[0][0] ||
      lng > mapBounds[1][0] ||
      lat < mapBounds[0][1] ||
      lat > mapBounds[1][1])
  const centred = useRef(false)
  useEffect(() => {
    if (!located) {
      centred.current = false
    } else if (map && !centred.current && !outside && lng !== undefined && lat !== undefined) {
      centred.current = true
      map.easeTo({ center: [lng, lat], zoom: 15, animate: !reducedMotion() })
    }
  }, [map, located, outside, lng, lat])

  const message =
    location.status === 'asking'
      ? 'Waiting for your position…'
      : location.status === 'denied'
        ? 'Location is blocked in your browser. The map and all routes still work without it.'
        : location.status === 'unavailable'
          ? 'Your position could not be found. The map and all routes still work without it.'
          : outside
            ? 'You are outside central Hamburg, so your position is not on this map.'
            : ''

  const showWhole = () =>
    map &&
    fit(map, boundsOf(quest ? routePoints(quest) : quests.flatMap(routePoints)), {
      padding: framePadding(map, !quest),
      cover: !quest,
      animate: !reducedMotion(),
      duration: 500,
    })
  const zoom = (delta: number) =>
    map?.easeTo({ zoom: map.getZoom() + delta, animate: !reducedMotion() })

  const showAll = quest
    ? `Show all ${quest.stops.length} stops`
    : places
      ? 'Show all stops'
      : 'Show all routes'

  return (
    <>
      <div className="absolute inset-0 lg:inset-2">
        <div ref={container} className="h-full w-full" />
      </div>
      {map && (
        <div
          data-map-controls
          className="pointer-events-none absolute top-2.5 right-2.5 bottom-7 flex flex-col flex-wrap-reverse content-start gap-2 lg:top-5 lg:right-5"
        >
          <ControlGroup>
            <MapButton label="Zoom in" onClick={() => zoom(1)} icon={Plus} />
            <MapButton label="Zoom out" onClick={() => zoom(-1)} icon={Minus} />
          </ControlGroup>
          <ControlGroup>
            {mode === 'real' && (
              <MapButton
                label={located ? 'Stop showing my location' : 'Show my location'}
                pressed={located}
                onClick={located || location.status === 'asking' ? stopLocating : startLocating}
                icon={location.status === 'denied' ? LocateOff : LocateFixed}
              />
            )}
            <MapButton
              label={quest ? 'Show the whole route' : 'Fit everything on the map'}
              onClick={showWhole}
              icon={Route}
            />
            <MapButton
              className="lg:hidden"
              label={expanded ? 'Shrink map' : 'Enlarge map'}
              onClick={onToggleExpanded}
              icon={expanded ? Minimize2 : Maximize2}
            />
          </ControlGroup>
        </div>
      )}
      <div className="pointer-events-none absolute top-2.5 left-2.5 flex max-w-[min(20rem,calc(100%-5rem))] flex-col items-start gap-2 lg:top-5 lg:left-5">
        <p
          role="status"
          data-map-obstacle={message ? '' : undefined}
          className={message ? 'map-surface px-3 py-2 text-sm font-medium' : 'sr-only'}
        >
          {message}
        </p>
        {hidden > 0 && !stop && (
          <button
            type="button"
            data-map-hint
            onClick={showWhole}
            className="map-surface hover:bg-mist pointer-events-auto min-h-11 px-3 text-sm font-semibold"
          >
            {showAll}
          </button>
        )}
      </div>
    </>
  )
}

const pixel = (map: MapLibreMap, [lng, lat]: LngLat) => {
  const { x, y } = map.project([lng, lat])
  return { x, y }
}

function newCluster(ids: string[], onSelect: (ids: string[], keyboard: boolean) => void) {
  const members = ids.map((id) => {
    const quest = questOfStop(id)!
    const stop = getStop(quest, id)!
    return { quest, stop, number: quest.stops.indexOf(stop) + 1 }
  })
  const sameRoute = members.every(({ quest }) => quest === members[0]!.quest)
  const text = groupText(
    members.map(({ number }) => number),
    sameRoute,
  )
  const element = createCluster(
    text,
    members.map(({ stop }) => stop.name),
    (event) => onSelect(ids, event.detail === 0),
  )
  return new Marker({ element })
}

/** MapLibre sets transforms on the outer element, so keep the styled one inside. */
function wrap(inner: HTMLElement) {
  const outer = document.createElement('div')
  outer.style.zIndex = '2'
  outer.style.pointerEvents = 'none'
  outer.append(inner)
  return outer
}

function ControlGroup({ children }: { children: ReactNode }) {
  return (
    <div
      data-map-obstacle
      className="map-surface divide-rule pointer-events-auto flex flex-col divide-y overflow-hidden"
    >
      {children}
    </div>
  )
}

function MapButton({
  label,
  icon: Icon,
  onClick,
  pressed,
  className,
}: {
  label: string
  icon: typeof Plus
  onClick: () => void
  pressed?: boolean
  className?: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={clsx(
        'box-content grid size-11 place-items-center transition-colors focus-visible:-outline-offset-3',
        pressed ? 'bg-copper text-white' : 'hover:bg-mist active:bg-rule',
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  )
}
