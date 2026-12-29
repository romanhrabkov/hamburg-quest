/** Flat print colours shared by every drawing. Light always falls from the left. */
export const ink = {
  line: '#10222f',
  sky: '#f6cf56',
  skyPale: '#fae29a',
  water: '#4f9dc0',
  waterDeep: '#3681a5',
  waterLight: '#8cc6de',
  brick: '#b04a30',
  brickDark: '#8a3522',
  brickLight: '#c96a48',
  copper: '#4d9c85',
  copperDark: '#2f7663',
  copperLight: '#7cbfa9',
  stone: '#efe6d2',
  stoneMid: '#d9cbae',
  stoneDark: '#b7a684',
  soot: '#4a4f54',
  sootDark: '#33393f',
  glass: '#cfe8f0',
  glassDark: '#8dbfd2',
  steel: '#dfe6ea',
  leaf: '#5d9a4f',
  leafDark: '#40763a',
  white: '#ffffff',
  magenta: '#b0125b',
} as const

/** A grid of rectangles as one path, for windows. */
export function grid(
  x: number,
  y: number,
  columns: number,
  rows: number,
  stepX: number,
  stepY: number,
  width: number,
  height: number,
): string {
  let d = ''
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      d += `M${x + column * stepX} ${y + row * stepY}h${width}v${height}h${-width}z`
    }
  }
  return d
}

/** A row of round-headed windows or arches as one path. `y` is the sill. */
export function arches(
  x: number,
  y: number,
  count: number,
  step: number,
  width: number,
  height: number,
): string {
  const r = width / 2
  let d = ''
  for (let i = 0; i < count; i++) {
    d += `M${x + i * step} ${y}v${-(height - r)}a${r} ${r} 0 0 1 ${width} 0v${height - r}z`
  }
  return d
}
