'use client'

import 'maplibre-gl/dist/maplibre-gl.css'
import clsx from 'clsx'
import { LocateFixed, LocateOff, Maximize2, Minimize2, Minus, Plus, Route } from 'lucide-react'
import {
  AttributionControl,
  LngLatBounds,
  Map as MapLibreMap,
  Marker,
  ScaleControl,
  setWorkerUrl,
  type GeoJSONSource,
} from 'maplibre-gl'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { startLocating, stopLocating, useLocation } from '@/lib/location'
import { stopStatus } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { quests, stopHref } from '@/lib/quests'
import type { LngLat, Quest, Stop } from '@/lib/types'
import { onWalkerMove, useWalk } from '@/lib/walker'
import { chartStyle, mapBounds } from './chart-style'
import { createStopMarker, updateStopMarker } from './markers'

setWorkerUrl('/vendor/maplibre-gl-worker.mjs')

/** Smallest distance in pixels at which two markers can both be tapped. */
const MARKER_GAP = 34

interface ChartMapProps {
  quest: Quest | undefined
  stop: Stop | undefined
  expanded: boolean
  onToggleExpanded: () => void
  onReady: () => void
  onError: () => void
}

/**
 * Keep routes clear of the buttons, which take up the right edge on phones. The
 * overview gets less room there, because the map data ends just east of it.
 */
const routePadding = (overview = false) =>
  window.matchMedia('(min-width: 64rem)').matches
    ? { top: 56, bottom: 56, left: 56, right: 96 }
    : { top: 44, bottom: 44, left: 32, right: overview ? 68 : 88 }

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const boundsOf = (points: readonly LngLat[]) =>
  points.reduce(
    (bounds, [lng, lat]) => bounds.extend([lng, lat]),
    new LngLatBounds([points[0]![0], points[0]![1]], [points[0]![0], points[0]![1]]),
  )

const routePoints = (quest: Quest) => [
  ...quest.stops.map((stop) => stop.position),
  ...quest.legs.flatMap((leg) => leg.path),
]

function addRouteLayers(map: MapLibreMap) {
  map.addSource('route', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } })
  const layout = { 'line-cap': 'butt', 'line-join': 'round' } as const
  const before = 'street-names'
  map.addLayer(
    {
      id: 'route-casing',
      type: 'line',
      source: 'route',
      layout,
      paint: { 'line-color': '#ffffff', 'line-width': 7, 'line-opacity': 0.9 },
    },
    before,
  )
  map.addLayer(
    {
      id: 'route-ahead',
      type: 'line',
      source: 'route',
      filter: ['!', ['get', 'done']],
      layout,
      paint: { 'line-color': '#b0125b', 'line-width': 3.5, 'line-dasharray': [2.4, 1.2] },
    },
    before,
  )
  map.addLayer(
    {
      id: 'route-done',
      type: 'line',
      source: 'route',
      filter: ['get', 'done'],
      layout,
      paint: { 'line-color': '#10222f', 'line-width': 3.5 },
    },
    before,
  )
}

export default function ChartMap(props: ChartMapProps) {
  const { quest, stop, expanded, onToggleExpanded, onReady, onError } = props
  const router = useRouter()
  const { visits, mode } = useProgress()
  const location = useLocation()
  const walk = useWalk()

  const container = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<MapLibreMap | null>(null)
  const markers = useRef(new Map<string, { quest: Quest; stop: Stop; marker: Marker }>())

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
        fitBoundsOptions: { padding: routePadding(true) },
        maxBounds: [
          [mapBounds[0][0], mapBounds[0][1]],
          [mapBounds[1][0], mapBounds[1][1]],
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
      addRouteLayers(instance)
      setMap(instance)
      callbacks.current.onReady()
    })

    const placed = markers.current
    for (const q of quests) {
      for (const s of q.stops) {
        const element = createStopMarker(q, s, () =>
          callbacks.current.router.push(stopHref(q.id, s.id)),
        )
        const marker = new Marker({ element }).setLngLat([s.position[0], s.position[1]])
        marker.addTo(instance)
        placed.set(s.id, { quest: q, stop: s, marker })
      }
    }
    return () => {
      placed.clear()
      instance.remove()
    }
  }, [])

  // Show the markers of the open quest, or all of them on the overview.
  useEffect(() => {
    for (const { quest: q, stop: s, marker } of markers.current.values()) {
      const element = marker.getElement()
      element.hidden = quest !== undefined && q.id !== quest.id
      element.style.display = element.hidden ? 'none' : ''
      const position = s.id === stop?.id ? (s.viewpoint ?? s.position) : s.position
      marker.setLngLat([position[0], position[1]])
      updateStopMarker(element, q, s, stopStatus(visits, s.id), s.id === stop?.id)
    }
  }, [quest, stop, visits])

  useEffect(() => {
    if (!map) return
    const shown = quest ? [quest] : quests
    void map.getSource<GeoJSONSource>('route')?.setData({
      type: 'FeatureCollection',
      features: shown.flatMap((q) =>
        q.legs.map((leg) => ({
          type: 'Feature' as const,
          properties: { done: Boolean(visits[leg.from] && visits[leg.to]) },
          geometry: { type: 'LineString' as const, coordinates: leg.path.map((p) => [...p]) },
        })),
      ),
    })
  }, [map, quest, visits])

  const frame = useCallback(() => {
    if (!map) return
    const animate = !reducedMotion()
    if (walk && walk.questId === quest?.id && walk.toStopId === stop?.id) {
      map.fitBounds(boundsOf(walk.path), {
        padding: routePadding(),
        maxZoom: 16.2,
        animate,
        duration: 700,
      })
    } else if (stop) {
      map.flyTo({
        center: [...(stop.viewpoint ?? stop.position)],
        zoom: 15.8,
        animate,
        duration: 900,
      })
    } else {
      const points = quest ? routePoints(quest) : quests.flatMap(routePoints)
      map.fitBounds(boundsOf(points), { padding: routePadding(!quest), animate, duration: 900 })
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

  // On the overview, stops of different routes can fall on top of each other.
  // Show the ones that fit, starts first; zooming in reveals the rest.
  useEffect(() => {
    if (!map || quest) return
    const declutter = () => {
      const taken: { x: number; y: number }[] = []
      const order = [...markers.current.values()].sort(
        (a, b) => a.quest.stops.indexOf(a.stop) - b.quest.stops.indexOf(b.stop),
      )
      for (const { marker } of order) {
        const point = map.project(marker.getLngLat())
        const free = taken.every((t) => Math.hypot(t.x - point.x, t.y - point.y) >= MARKER_GAP)
        marker.getElement().style.display = free ? '' : 'none'
        if (free) taken.push(point)
      }
    }
    declutter()
    map.on('zoomend', declutter)
    map.on('resize', declutter)
    return () => {
      map.off('zoomend', declutter)
      map.off('resize', declutter)
    }
  }, [map, quest, visits])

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

  const zoom = (delta: number) =>
    map?.easeTo({ zoom: map.getZoom() + delta, animate: !reducedMotion() })

  return (
    <>
      <div className="absolute inset-0 lg:inset-2">
        <div ref={container} className="h-full w-full" />
      </div>
      <div className="absolute top-3 right-3 flex flex-col gap-2 lg:top-5 lg:right-5">
        <div className="border-ink flex flex-col divide-y-2 divide-ink border-2 bg-white">
          <MapButton label="Zoom in" onClick={() => zoom(1)} icon={Plus} />
          <MapButton label="Zoom out" onClick={() => zoom(-1)} icon={Minus} />
        </div>
        {mode === 'real' && (
          <MapButton
            bordered
            label={located ? 'Stop showing my location' : 'Show my location'}
            pressed={located}
            onClick={located || location.status === 'asking' ? stopLocating : startLocating}
            icon={location.status === 'denied' ? LocateOff : LocateFixed}
          />
        )}
        <MapButton
          bordered
          label={quest ? 'Show the whole route' : 'Show all routes'}
          onClick={() => {
            const points = quest ? routePoints(quest) : quests.flatMap(routePoints)
            map?.fitBounds(boundsOf(points), {
              padding: routePadding(!quest),
              animate: !reducedMotion(),
            })
          }}
          icon={Route}
        />
        <MapButton
          bordered
          className="lg:hidden"
          label={expanded ? 'Shrink map' : 'Enlarge map'}
          onClick={onToggleExpanded}
          icon={expanded ? Minimize2 : Maximize2}
        />
      </div>
      <p
        role="status"
        className={clsx(
          'border-ink absolute top-3 left-3 max-w-[min(20rem,calc(100%-6rem))] border-2 bg-white px-3 py-2 text-sm font-medium lg:top-5 lg:left-5',
          !message && 'sr-only',
        )}
      >
        {message}
      </p>
    </>
  )
}

/** MapLibre sets transforms on the outer element, so keep the styled one inside. */
function wrap(inner: HTMLElement) {
  const outer = document.createElement('div')
  outer.style.zIndex = '2'
  outer.style.pointerEvents = 'none'
  outer.append(inner)
  return outer
}

function MapButton({
  label,
  icon: Icon,
  onClick,
  pressed,
  bordered,
  className,
}: {
  label: string
  icon: typeof Plus
  onClick: () => void
  pressed?: boolean
  bordered?: boolean
  className?: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={clsx(
        'grid place-items-center',
        bordered ? 'border-ink size-12 border-2' : 'size-11',
        pressed ? 'bg-copper text-white' : 'bg-white hover:bg-mist',
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  )
}
