import type { StyleSpecification } from 'maplibre-gl'
import type { LngLat } from '@/lib/types'

/** Extent of the bundled map data: west, south, east, north. */
export const mapBounds: [LngLat, LngLat] = [
  [9.93, 53.535],
  [10.015, 53.566],
]

const layers = ['water', 'green', 'piers', 'buildings', 'landmarks', 'roads', 'rail'] as const

export const mapFiles = layers.map((name) => `/map/${name}.geojson`)

type Label = { name: string; at: LngLat; kind: 'water' | 'district' }

// Water is lettered in italics and land in upright type, as on sea charts.
const labels: Label[] = [
  { name: 'Norderelbe', at: [9.9775, 53.5418], kind: 'water' },
  { name: 'Norderelbe', at: [9.9445, 53.5432], kind: 'water' },
  { name: 'Binnenalster', at: [9.9953, 53.5549], kind: 'water' },
  { name: 'Neustadt', at: [9.9835, 53.5528], kind: 'district' },
  { name: 'Altstadt', at: [9.9985, 53.5494], kind: 'district' },
  { name: 'HafenCity', at: [9.9975, 53.5412], kind: 'district' },
  { name: 'St. Pauli', at: [9.9645, 53.5527], kind: 'district' },
  { name: 'Altona-Altstadt', at: [9.9425, 53.5497], kind: 'district' },
  { name: 'Steinwerder', at: [9.9615, 53.5385], kind: 'district' },
  { name: 'Sternschanze', at: [9.9665, 53.5622], kind: 'district' },
]

const color = {
  land: '#fbe7a6',
  water: '#9fcfe5',
  shore: '#4f9dc0',
  green: '#cfd99a',
  building: '#eccb74',
  buildingEdge: '#d9b155',
  landmark: '#a03e27',
  road: '#fffaf0',
  roadEdge: '#dcb75c',
  ink: '#10222f',
}

const source = (name: (typeof layers)[number]) => ({
  type: 'geojson' as const,
  data: `/map/${name}.geojson`,
  tolerance: 0.2,
})

const roadWidth = (major: number, street: number) =>
  [
    'interpolate',
    ['exponential', 1.6],
    ['zoom'],
    12,
    ['match', ['get', 'rank'], 'major', major * 0.12, street * 0.08],
    18,
    ['match', ['get', 'rank'], 'major', major, street],
  ] as never

export const chartStyle: StyleSpecification = {
  version: 8,
  // No glyph server: MapLibre draws the labels with the fonts the page bundles.
  sources: {
    ...Object.fromEntries(layers.map((name) => [name, source(name)])),
    labels: {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: labels.map(({ name, at, kind }) => ({
          type: 'Feature',
          properties: { name, kind },
          geometry: { type: 'Point', coordinates: [...at] },
        })),
      },
    },
  },
  layers: [
    { id: 'land', type: 'background', paint: { 'background-color': color.land } },
    { id: 'green', type: 'fill', source: 'green', paint: { 'fill-color': color.green } },
    { id: 'water', type: 'fill', source: 'water', paint: { 'fill-color': color.water } },
    {
      id: 'shore',
      type: 'line',
      source: 'water',
      paint: { 'line-color': color.shore, 'line-width': 1.2 },
    },
    { id: 'piers', type: 'fill', source: 'piers', paint: { 'fill-color': color.road } },
    {
      id: 'paths',
      type: 'line',
      source: 'roads',
      minzoom: 14.5,
      filter: ['==', ['get', 'rank'], 'path'],
      paint: {
        'line-color': color.roadEdge,
        'line-width': ['interpolate', ['linear'], ['zoom'], 14.5, 0.5, 18, 2],
        'line-dasharray': [3, 2],
      },
    },
    {
      id: 'road-edges',
      type: 'line',
      source: 'roads',
      minzoom: 13.5,
      filter: ['!=', ['get', 'rank'], 'path'],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': color.roadEdge, 'line-width': roadWidth(29, 19) },
    },
    {
      id: 'roads',
      type: 'line',
      source: 'roads',
      filter: ['!=', ['get', 'rank'], 'path'],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': color.road, 'line-width': roadWidth(26, 16) },
    },
    {
      id: 'buildings',
      type: 'fill',
      source: 'buildings',
      minzoom: 13,
      paint: { 'fill-color': color.building, 'fill-outline-color': color.buildingEdge },
    },
    {
      id: 'rail',
      type: 'line',
      source: 'rail',
      paint: { 'line-color': color.ink, 'line-opacity': 0.45, 'line-width': 1 },
    },
    {
      id: 'landmarks',
      type: 'fill',
      source: 'landmarks',
      paint: { 'fill-color': color.landmark },
    },
    {
      id: 'street-names',
      type: 'symbol',
      source: 'roads',
      minzoom: 15,
      filter: ['has', 'name'],
      layout: {
        'symbol-placement': 'line',
        'text-field': ['get', 'name'],
        'text-font': ['Chart Medium', 'Archivo Variable', 'sans-serif'],
        'text-size': 11.5,
        'symbol-spacing': 320,
      },
      paint: { 'text-color': '#4a4330', 'text-halo-color': '#fffaf0', 'text-halo-width': 1.4 },
    },
    {
      id: 'water-names',
      type: 'symbol',
      source: 'labels',
      filter: ['==', ['get', 'kind'], 'water'],
      layout: {
        'text-field': ['get', 'name'],
        'text-font': ['Chart Italic', '"Source Serif 4 Variable"', 'serif'],
        'text-size': 17,
        'text-letter-spacing': 0.08,
        'text-max-width': 20,
      },
      paint: { 'text-color': '#1d5673' },
    },
    {
      id: 'district-names',
      type: 'symbol',
      source: 'labels',
      maxzoom: 15.5,
      filter: ['==', ['get', 'kind'], 'district'],
      layout: {
        'text-field': ['get', 'name'],
        'text-font': ['Chart Semibold', 'Archivo Variable', 'sans-serif'],
        'text-size': 14,
        'text-max-width': 20,
      },
      paint: { 'text-color': '#4a3f1f', 'text-halo-color': color.land, 'text-halo-width': 2 },
    },
  ],
}
