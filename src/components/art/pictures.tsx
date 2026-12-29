import type { ReactNode } from 'react'
import { ink } from './ink'

/** The drawn answers. Each fills a 96 by 72 box, and the three of a stop share one setting. */
const { line, white } = ink
const stroke = { fill: 'none', stroke: line, strokeWidth: 3, strokeLinecap: 'round' } as const
const outline = { stroke: line, strokeWidth: 2, strokeLinejoin: 'round' } as const
const thin = { ...stroke, strokeWidth: 2 } as const

const oval = (base: ReactNode) => (
  <>
    <ellipse cx="48" cy="36" rx="45" ry="33" fill={ink.glass} stroke={ink.sky} strokeWidth="4" />
    {base}
  </>
)
const spire = (y: number) => (
  <path d={`M44 ${y}V${y - 14}l4-15 4 15v14z`} fill={ink.sky} {...outline} />
)
const bells = (x: number, y: number, count: number) =>
  Array.from({ length: count }, (_, i) => (
    <g key={i}>
      <path d={`M${x + i * 17 - 7} ${y}h14`} {...thin} />
      <path
        d={`M${x + i * 17 - 6} ${y + 14}q2-2 2-8a4 5 0 0 1 8 0q0 6 2 8z`}
        fill={ink.sky}
        {...outline}
      />
    </g>
  ))
const cabin = (x: number, y: number) => (
  <>
    <path d={`M${x} ${y}h30v20h-30z`} fill={ink.waterLight} {...outline} />
    <circle cx={x + 11} cy={y + 8} r="3.5" fill={line} />
    <path d={`M${x + 5} ${y + 20}q0-8 6-8t6 8zM${x + 19} ${y + 13}h8v7h-8z`} fill={line} />
  </>
)
const warehouse = (way: ReactNode) => (
  <>
    <path d="M0 62h96v10H0z" fill={ink.water} />
    <path d="M56 2h40v62H56z" fill={ink.brick} {...outline} />
    <path d="M66 6h18v14H66zM66 26h18v14H66zM66 46h18v14H66z" fill={ink.stone} {...outline} />
    {way}
  </>
)
const sack = (x: number, y: number) => (
  <path d={`M${x - 4} ${y}h8l-2 4q9 4 7 14h-18q-2-10 7-14z`} fill={ink.stoneDark} {...outline} />
)
const boat = (x: number) => (
  <>
    <path d={`M${x - 11} 50h22l-5 9h-12z`} fill={white} {...outline} />
    <path d={`m${x - 6} 50 6-12 6 12z`} fill={white} {...outline} />
    <path d={`M${x} 30V14m-5 6 5-6 5 6`} {...stroke} />
  </>
)
const castle = (left: boolean, right: boolean) => (
  <>
    <path d="M0 0h96v72H0z" fill={ink.stoneMid} />
    {left && <path d="M0 0h32v72H0z" fill={ink.water} />}
    {right && <path d="M64 0h32v72H64z" fill={ink.water} />}
    <path d="M34 30h28v34H34z" fill={ink.brick} {...outline} />
    <path d="m31 30 17-22 17 22z" fill={ink.copper} {...outline} />
    <path d="M40 38h5v8h-5zM51 38h5v8h-5zM40 52h5v8h-5zM51 52h5v8h-5z" fill={ink.sky} />
    {left && boat(16)}
    {right && boat(80)}
  </>
)
const glassRoof = (top: string) => (
  <path d={`M6 66V24${top}V66z`} fill={ink.waterLight} {...outline} strokeWidth="3" />
)
const fallen = (behind: ReactNode) => (
  <>
    {behind}
    <path d="M30 68q0-26 18-26t18 26z" fill={ink.copper} {...outline} />
    <circle cx="48" cy="32" r="10" fill={ink.copper} {...outline} />
  </>
)
const cap = (band: ReactNode) => (
  <>
    <path d="M12 36Q10 8 48 8t36 28z" fill={ink.sootDark} {...outline} />
    <path d="M18 36h60v18H18z" fill={white} {...outline} />
    {band}
    <path d="M24 55q24 14 48 0" {...stroke} />
  </>
)
const mirrored = (upper: string, lower: string) => (
  <>
    <path d={upper} fill={ink.glassDark} {...outline} strokeWidth="3" />
    <path d={lower} fill={ink.glass} {...outline} strokeWidth="3" strokeDasharray="4 4" />
    <path d="M6 36h84" {...thin} />
  </>
)
const roofEdge = (texture: ReactNode) => (
  <>
    <path d="M4 6h88v60H4z" fill={ink.stoneMid} {...outline} />
    {texture}
  </>
)
const bunker = (path: ReactNode) => (
  <>
    <path d="M10 18 50 12v56l-40-6z" fill={ink.stoneMid} {...outline} />
    <path d="m50 12 26 7v43l-26 6z" fill={ink.stoneDark} {...outline} />
    <path d="M10 18q8-12 18-8 8-8 22-4 14-2 26 13l-26-7z" fill={ink.leaf} {...outline} />
    {path}
  </>
)
const green = { ...stroke, stroke: ink.leafDark, strokeWidth: 6 } as const
const lawn = (d: string) => (
  <>
    <path d="M0 0h96v72H0z" fill={ink.glass} />
    <path d={d} fill={ink.leaf} {...outline} strokeWidth="3" />
  </>
)

const drawings = {
  'tower-gate': oval(
    <>
      <path d="M32 40h32v18H32z" fill={ink.stone} {...outline} />
      <path d="M42 58V50a6 6 0 0 1 12 0v8z" fill={line} />
      <path d="M20 32h14v26H20zM62 32h14v26H62z" fill={ink.stone} {...outline} />
      <path d="m18 32 9-14 9 14zM60 32l9-14 9 14z" fill={ink.brick} {...outline} />
      {spire(40)}
    </>,
  ),
  'tower-roof': oval(
    <>
      <path d="M12 44h72v14H12z" fill={ink.stone} {...outline} />
      <path d="m12 44 6-9h60l6 9z" fill={ink.brick} {...outline} />
      <path d="M19 51h4m5 0h4m5 0h4m14 0h4m5 0h4m5 0h4" {...stroke} />
      {spire(38)}
    </>,
  ),
  'tower-rock': oval(
    <>
      <path d="m26 56 8-14 8-3 5-5 9 6 5 8 9 8z" fill={ink.stoneDark} {...outline} />
      {spire(38)}
      <path d="M13 55q6-5 12 0t12 0 12 0 12 0 12 0 10-1" {...stroke} stroke={ink.waterDeep} />
    </>,
  ),
  'cabin-below': (
    <>
      {bells(14, 4, 5)}
      {bells(14, 24, 5)}
      {cabin(33, 48)}
    </>
  ),
  'cabin-between': (
    <>
      {bells(14, 4, 5)}
      {cabin(33, 26)}
      {bells(14, 52, 5)}
    </>
  ),
  'cabin-beside': (
    <>
      {bells(12, 4, 3)}
      {bells(12, 27, 3)}
      {bells(12, 50, 3)}
      {cabin(62, 26)}
    </>
  ),
  'sack-ramp': warehouse(
    <>
      <path d="M4 62 56 14l8 0L18 62z" fill={ink.stoneMid} {...outline} />
      <circle cx="29" cy="28" r="9" fill={ink.stoneDark} {...outline} />
      <path d="m10 40 8-8" {...stroke} />
    </>,
  ),
  'sack-stairs': warehouse(
    <>
      <path d="M8 62V52h12V42h12V32h12V22h12v40z" fill={ink.stoneMid} {...outline} />
      {sack(26, 22)}
    </>,
  ),
  'sack-rope': warehouse(
    <>
      <path d="M60 5H38v6" {...stroke} strokeWidth="4" />
      <path d="M38 8v24" {...thin} />
      {sack(38, 32)}
      <path d="M18 44V20m-6 7 6-7 6 7" {...stroke} />
    </>,
  ),
  'boat-left': castle(true, false),
  'boat-both': castle(true, true),
  'boat-right': castle(false, true),
  'beak-hooked': (
    <>
      <path d="M40 68V40h26l10 28z" fill={ink.sootDark} />
      <path d="M36 30q0-18 18-18t18 18q0 14-6 18H42q-6-6-6-18z" fill={ink.soot} {...outline} />
      <path d="M40 20Q14 18 12 44q8-10 26-10z" fill={ink.sky} {...outline} />
      <path d="M34 46q20 8 40 0 5 6 0 12-20 8-40 0-5-6 0-12z" fill={white} {...outline} />
      <circle cx="50" cy="25" r="3" fill={white} />
    </>
  ),
  'beak-long': (
    <>
      <path d="M62 30q8 18 0 38h12q8-20-2-40z" fill={ink.sootDark} />
      <circle cx="62" cy="22" r="14" fill={ink.soot} {...outline} />
      <path d="M50 17 4 25l46 5z" fill={ink.sky} {...outline} />
      <circle cx="60" cy="19" r="3" fill={white} />
    </>
  ),
  'beak-flat': (
    <>
      <path d="M46 34q4 16-6 34h38q4-20-4-40z" fill={ink.sootDark} />
      <circle cx="58" cy="26" r="17" fill={ink.soot} {...outline} />
      <path d="M43 22q-14 6-28 4-10 0-9 6 2 7 14 6 14 0 24-4z" fill={ink.sky} {...outline} />
      <circle cx="54" cy="21" r="3" fill={white} />
    </>
  ),
  'line-step': glassRoof('L20 8V40H76V8L90 24'),
  'line-v': glassRoof('L20 8 48 46 76 8 90 24'),
  'line-dip': glassRoof('Q14 20 20 8 28 42 48 42T76 8q6 12 14 16'),
  fins: fallen(
    <path
      d="M36 58Q12 56 6 28q18-4 32 14zM60 58q24-2 30-30-18-4-32 14zM12 32l24 20M84 32 60 52"
      fill={ink.copperLight}
      {...outline}
    />,
  ),
  'sharp-wings': fallen(
    <path
      d="M40 56 26 52l-2 8-8-14-10 6L14 4l24 34zM56 56l14-4 2 8 8-14 10 6L82 4 58 38z"
      fill={ink.copperLight}
      {...outline}
    />,
  ),
  'round-shield': fallen(
    <>
      <circle cx="48" cy="38" r="33" fill={ink.copperLight} {...outline} />
      <circle cx="48" cy="38" r="26" {...thin} />
    </>,
  ),
  'band-check': cap(
    <path
      d="M18 36h10v9H18zM38 36h10v9H38zM58 36h10v9H58zM28 45h10v9H28zM48 45h10v9H48zM68 45h10v9H68z"
      fill={line}
    />,
  ),
  'band-stripes': cap(<path d="M20 41h56M20 49h56" {...stroke} strokeLinecap="butt" />),
  'band-stars': cap(
    <path
      d={[27, 41, 55, 69].map((x) => `M${x} 38l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z`).join('')}
      fill={line}
    />,
  ),
  'shape-diamond': mirrored('M18 36 48 6l30 30z', 'M18 36l30 30 30-30z'),
  'shape-circle': mirrored('M18 36a30 30 0 0 1 60 0z', 'M18 36a30 30 0 0 0 60 0z'),
  'shape-rectangle': mirrored('M18 36V10h60v26z', 'M18 36v26h60V36z'),
  'texture-scales': roofEdge(
    <path
      d={[14, 28, 42]
        .map((y, row) => `M${row % 2 ? 4 : 11} ${y}` + 'a7 9 0 0 0 14 0'.repeat(row % 2 ? 6 : 5))
        .join('')}
      {...thin}
    />,
  ),
  'texture-seams': roofEdge(<path d="M20 7v58M34 7v58M48 7v58M62 7v58M76 7v58" {...stroke} />),
  'texture-brush': roofEdge(
    <path
      d={Array.from({ length: 48 }, (_, i) => {
        const [column, row] = [i % 16, Math.floor(i / 16)]
        return `M${9 + column * 5.2} ${12 + row * 18 + ((column * 3) % 5)}v${8 + (column % 3) * 2}`
      }).join('')}
      {...thin}
    />,
  ),
  'path-next': bunker(<path d="m12 56 38-12 24-14" {...green} />),
  'path-arch': bunker(
    <>
      <path d="M22 64V46a9 9 0 0 1 18 0v21z" fill={ink.sootDark} {...outline} />
      <path d="m24 62 14-6-12-8" {...green} strokeWidth="4" />
    </>,
  ),
  'path-tower': bunker(
    <>
      <path d="M80 10h14v58H80z" fill={ink.steel} {...outline} />
      <path d="m82 62 10-8-10-8 10-8-10-8 10-8-10-8" {...thin} stroke={ink.leafDark} />
      <path d="M76 24h4" {...stroke} />
    </>,
  ),
  'lawn-steps': lawn('M-4 76V56h22V44h22V32h22V20h38v56z'),
  'lawn-waves': lawn('M-4 76V44q14-26 28 0t28 0 28 0 24-8v40z'),
  'lawn-rings': (
    <>
      <path d="M0 0h96v72H0z" fill={ink.glass} />
      {[18, 48, 78].map((x) => (
        <g key={x} fill="none">
          <circle cx={x} cy="40" r="10" stroke={line} strokeWidth="11" />
          <circle cx={x} cy="40" r="10" stroke={white} strokeWidth="7" />
          <circle
            cx={x}
            cy="40"
            r="10"
            stroke={ink.brick}
            strokeWidth="7"
            strokeDasharray="8 7.7"
          />
        </g>
      ))}
      <path d="M0 50h96v22H0z" fill={ink.leaf} {...outline} />
    </>
  ),
  plaque: (
    <>
      <path d="M12 8h72v56H12z" fill={ink.waterDeep} {...outline} />
      <path d="M22 20h34M22 31h52M22 42h52M22 53h24" stroke={white} strokeWidth="4" />
      <path d="M17 12h2M77 12h2M17 60h2M77 60h2" {...stroke} />
    </>
  ),
  'storm-wave': (
    <>
      <path
        d="M0 66V46Q20 8 54 8q26 0 30 20-12-10-24-4-12 8-4 20 10 12 40 8v14z"
        fill={ink.water}
        {...outline}
      />
      <path d="M12 54q14-28 38-32M28 60q8-16 18-20" {...stroke} stroke={white} />
    </>
  ),
  tunnel: (
    <>
      <path d="M4 66V38a44 34 0 0 1 88 0v28z" fill={ink.stone} {...outline} />
      <path d="M22 66V42a26 24 0 0 1 52 0v24z" fill={ink.glass} {...outline} />
      <path d="M38 66V48a10 11 0 0 1 20 0v18z" fill={ink.sootDark} {...outline} />
      <path d="M4 66 40 54M92 66 56 54M13 24l28 16M83 24 55 40M48 4v33" {...thin} />
    </>
  ),
  'police-lamp': (
    <>
      <path d="M8 6v60M8 16h40v8" {...stroke} strokeWidth="5" />
      <path d="M34 30q14-14 28 0z" fill={ink.sootDark} {...outline} />
      <path d="M34 30h28l-5 28H39z" fill={ink.waterDeep} {...outline} />
      <path d="M44 30v28M52 30v28" stroke={white} strokeWidth="2" />
      <path d="M39 58h18v5H39z" fill={ink.sootDark} />
      <path d="m70 34 12-5M71 44h13M70 54l12 5" {...stroke} stroke={ink.sky} />
    </>
  ),
  record: (
    <>
      <circle cx="48" cy="36" r="32" fill={ink.sootDark} />
      <circle cx="48" cy="36" r="25" fill="none" stroke={ink.stoneDark} />
      <circle cx="48" cy="36" r="19" fill="none" stroke={ink.stoneDark} />
      <circle cx="48" cy="36" r="12" fill={ink.brickLight} />
      <circle cx="48" cy="36" r="2.5" fill={white} />
    </>
  ),
  guitar: (
    <>
      <path d="M40 44 78 8" {...stroke} strokeWidth="6" />
      <path d="m74 6 10-2-2 10z" fill={line} />
      <path
        d="M44 32q8 0 10 8 0 5-5 8 0 12-12 17-14 3-21-6-6-10 2-19 5-6 14-3 4-5 12-5z"
        fill={ink.brickLight}
        {...outline}
      />
      <path d="m28 48 8 8M34 43l8 8" {...stroke} />
    </>
  ),
} satisfies Record<string, ReactNode>

export type PictureId = keyof typeof drawings

export const pictureIds = Object.keys(drawings) as PictureId[]

/** Decorative: the answer's label sits beside it. */
export function Picture({ id, className }: { id: PictureId; className?: string }) {
  return (
    <svg viewBox="0 0 96 72" className={className} aria-hidden="true" focusable="false">
      {drawings[id]}
    </svg>
  )
}
