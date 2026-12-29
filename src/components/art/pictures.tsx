import type { ReactNode } from 'react'
import { ink } from './ink'

/** The drawn answers. Each fills a 96 by 72 box and stands on y = 66. */
const { line, white } = ink
const stroke = { fill: 'none', stroke: line, strokeWidth: 3, strokeLinecap: 'round' } as const
const outline = { stroke: line, strokeWidth: 2, strokeLinejoin: 'round' } as const

const canal = (children: ReactNode) => (
  <>
    <path d="M0 0h96v72H0z" fill={ink.brick} />
    {children}
  </>
)
const roofline = (d: string) => (
  <>
    <path d="M14 46h68v20H14z" fill={ink.brick} {...outline} />
    <path d={d} fill={ink.glass} {...outline} />
  </>
)
const house = (roof: ReactNode) => (
  <>
    <path d="M26 42h44v24H26z" fill={ink.stone} {...outline} />
    <path d="M42 48h12v18H42z" fill={ink.brickDark} />
    {roof}
  </>
)
const bunker = (path: ReactNode) => (
  <>
    <path d="M24 22h48v44H24z" fill={ink.stoneDark} {...outline} />
    <path d="M22 22q4-10 12-7 5-9 14-5 10-6 16 4 9-1 10 8z" fill={ink.leaf} {...outline} />
    {path}
  </>
)
const windowIn = (d: string, bars: string) => (
  <>
    <path d="M10 6h76v60H10z" fill={ink.brick} />
    <path d={d} fill={ink.glass} {...outline} strokeWidth="3" />
    <path d={bars} {...stroke} strokeWidth="2" />
  </>
)
const drawings = {
  hook: (
    <>
      <path d="M30 4h36v8H30z" fill={ink.copper} {...outline} />
      <circle cx="48" cy="20" r="7" fill={ink.steel} {...outline} />
      <path d="M48 27v13q11 2 11 12a11 11 0 0 1-22 0" {...stroke} strokeWidth="5" />
    </>
  ),
  'canal-fork': canal(
    <>
      <path
        d="M0 24h34q12 0 22-10L70 0h22L68 26q-8 10 0 20l24 26H70L56 58Q46 48 34 48H0z"
        fill={ink.water}
      />
      <path d="M72 36 96 10v52z" fill={ink.copper} {...outline} />
    </>,
  ),
  'canal-end': canal(
    <>
      <path d="M0 24h58v24H0z" fill={ink.water} />
      <path d="M64 22h22v28H64z" fill={ink.copper} {...outline} />
    </>,
  ),
  'canal-moat': canal(
    <>
      <circle cx="48" cy="36" r="31" fill={ink.water} />
      <path d="M34 24h28v24H34z" fill={ink.copper} {...outline} />
    </>,
  ),
  condor: (
    <>
      <path d="M30 60h36v6H30z" fill={ink.stoneDark} {...outline} />
      <path
        d="M40 60 36 40Q22 38 8 14q18 8 32 10l2-4q-2-9 6-11 6 0 8 6l8 4-8 2q0 4-1 5 16-2 32-12-10 22-26 26l-5 20z"
        fill={ink.sootDark}
      />
      <path d="M39 24q8 5 16 1l-1 5q-7 3-14 0z" fill={white} />
    </>
  ),
  'roof-waves': roofline('M14 46V22Q24 34 34 20 46 32 56 14 68 26 82 6v40z'),
  'roof-saw': roofline('M14 46V26l17-14v14l17-14v14l17-14v14l17-14v34z'),
  'roof-steps': roofline('M14 46V36h14V26h14V14h12v12h14v10h14v10z'),
  devil: (
    <>
      <path
        d="M30 28Q20 20 22 6q6 10 14 12 12-5 24 0 8-2 14-12 2 14-8 22 6 28-18 38-24-10-18-38z"
        fill={ink.brick}
        {...outline}
      />
      <path d="m36 34 8 4M60 34l-8 4M40 50q8 6 16 0" {...stroke} />
    </>
  ),
  ship: (
    <>
      <path d="M12 48h72l-10 18H24z" fill={ink.brickDark} {...outline} />
      <path d="M48 6v42" {...stroke} />
      <path d="M45 12v30H22q16-10 23-30zM51 10v32h24q-6-22-24-32z" fill={white} {...outline} />
    </>
  ),
  crown: (
    <>
      <path d="m16 54-4-36 20 16L48 10l16 24 20-16-4 36z" fill={ink.sky} {...outline} />
      <path d="M16 54h64v10H16z" fill={ink.brickLight} {...outline} />
    </>
  ),
  boy: (
    <>
      <path d="M24 66q2-18 24-18t24 18z" fill={white} {...outline} />
      <path d="m36 50 12 12 12-12" fill={ink.water} {...outline} />
      <circle cx="48" cy="34" r="15" fill={ink.stone} {...outline} />
      <path d="M30 22q0-12 18-12t18 12z" fill={white} {...outline} />
      <path d="M30 21h36v6H30z" fill={ink.waterDeep} />
      <path d="M43 34v1M53 34v1M43 42q5 3 10 0" {...stroke} strokeWidth="2.5" />
    </>
  ),
  'window-half': windowIn(
    'M18 52a30 30 0 0 1 60 0z',
    'M34 52a14 14 0 0 1 28 0M48 38V22M36 43 25 32M60 43l11-11',
  ),
  'window-pointed': windowIn('M32 60V34q2-18 16-26 14 8 16 26v26z', 'M48 8v52M32 38h32'),
  'window-round': windowIn('M48 10a26 26 0 1 1 0 52 26 26 0 1 1 0-52z', 'M48 10v52M22 36h52'),
  'house-thatch': house(
    <>
      <path d="M14 44q14-6 20-30h28q6 24 20 30z" fill={ink.stoneDark} {...outline} />
      <path d="m30 38 6-18M42 40l1-20M54 40l-1-20M66 38l-6-18" {...stroke} strokeWidth="1.5" />
    </>,
  ),
  'house-pagoda': house(
    <path
      d="M12 42q14-2 18-10h36q4 8 18 10zM22 28q10-2 14-9h24q4 7 14 9zM34 16q10-2 14-14 4 12 14 14z"
      fill={ink.brick}
      {...outline}
    />,
  ),
  'path-around': bunker(
    <path
      d="M14 62 82 50M82 50 14 40M14 40 82 29M82 29 60 20"
      {...stroke}
      stroke={ink.leafDark}
      strokeWidth="6"
    />,
  ),
  'path-ladder': bunker(
    <path d="M42 66V22M54 66V22M42 58h12M42 48h12M42 38h12M42 28h12" {...stroke} />,
  ),
  'path-ramp': bunker(<path d="M72 22 94 66H72z" fill={ink.steel} {...outline} />),
  castle: (
    <>
      <path
        d="M14 66V28h5v5h5v-5h5v5h6V16h5v5h5v-5h6v5h5v-5h5v17h6v-5h5v5h5v-5h5v38z"
        fill={white}
        {...outline}
      />
      <path d="M40 66V54a8 8 0 0 1 16 0v12z" fill={ink.sootDark} />
      <path d="M48 5v8M44 9h8" {...stroke} strokeWidth="2.5" />
    </>
  ),
  coin: (
    <>
      <circle cx="48" cy="36" r="30" fill={ink.sky} {...outline} />
      <circle cx="48" cy="36" r="23" {...stroke} strokeWidth="2" />
      <path d="M44 28l6-5v26M43 49h14" {...stroke} strokeWidth="4" />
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
  saxophone: (
    <>
      <path d="M30 8h14q4 0 4 6v32q0 10 8 10t8-10V34" {...stroke} strokeWidth="13" />
      <path
        d="M30 8h14q4 0 4 6v32q0 10 8 10t8-10V34"
        {...stroke}
        stroke={ink.sky}
        strokeWidth="8"
      />
      <path d="M52 34 58 18h16l2 16z" fill={ink.sky} {...outline} />
    </>
  ),
  trumpet: (
    <>
      <path d="M10 32h52l22-16v40L62 40H10z" fill={ink.sky} {...outline} />
      <path d="M30 18v16M40 18v16M50 18v16" {...stroke} strokeWidth="5" />
      <path d="M26 40q-4 18 14 18t16-18" {...stroke} strokeWidth="4" />
    </>
  ),
  'old-hall': (
    <>
      <ellipse cx="48" cy="36" rx="44" ry="32" fill={ink.glass} stroke={ink.sky} strokeWidth="4" />
      <path d="M16 38h30v18H16zM46 32h32v24H46z" fill={ink.sky} {...outline} />
      <path d="m64 32v-10l4-14 4 14v10z" fill={ink.sky} {...outline} />
      <path d="M22 48h4m4 0h4m4 0h4m10 0h4m4 0h4m4 0h4m-20-8h4m4 0h4m4 0h4" {...stroke} />
    </>
  ),
  'bell-player': (
    <>
      <path d="M10 6h76" {...stroke} strokeWidth="4" />
      {[22, 48, 74].map((x) => (
        <path
          key={x}
          d={`M${x - 8} 24q3-2 3-9a5 5 0 0 1 10 0q0 7 3 9z`}
          fill={ink.sky}
          {...outline}
        />
      ))}
      <path d="M22 34h52v32H22z" fill={ink.glass} {...outline} />
      <circle cx="40" cy="43" r="5" fill={ink.stone} {...outline} />
      <path d="M33 66q0-16 7-16t8 16z" fill={ink.brick} {...outline} />
      <path d="m45 54 12 1" {...stroke} />
      <path d="M56 54h12v12H56z" fill={ink.stoneDark} {...outline} />
    </>
  ),
  ticket: (
    <>
      <path d="M12 20h72v10a6 6 0 0 0 0 12v10H12V42a6 6 0 0 0 0-12z" fill={ink.sky} {...outline} />
      <path d="M64 20v32" {...stroke} strokeWidth="2" strokeDasharray="3 5" />
      <path d="M24 31h28M24 41h20" {...stroke} />
    </>
  ),
  telescope: (
    <>
      <path d="m48 40-16 26M48 40l16 26M48 40v26" {...stroke} />
      <path d="m18 40 34-18 6 11-34 18z" fill={ink.copper} {...outline} />
      <path d="m52 20 22-12 9 17-22 12z" fill={ink.sky} {...outline} />
    </>
  ),
  gull: (
    <>
      <path d="M38 54v12M50 54v12" stroke={ink.brickLight} strokeWidth="3" />
      <path
        d="M22 24a11 11 0 0 1 21 0q2 8 12 9l33 11-24 4q-8 8-20 8-20 0-21-20z"
        fill={ink.white}
        {...outline}
      />
      <path d="M40 38q14-2 40 6-14 8-28 4-10-3-12-10z" fill={ink.stoneDark} {...outline} />
      <path d="m22 24-14 5 14 3z" fill={ink.sky} {...outline} />
      <circle cx="31" cy="23" r="2" fill={line} />
    </>
  ),
  swimmer: (
    <>
      <path d="M58 2h26v46H58z" fill={ink.brick} {...outline} />
      <path d="M58 10h14v20H58z" fill={ink.sootDark} />
      <circle cx="22" cy="40" r="6" fill={ink.stone} {...outline} />
      <path d="M27 36 46 20M22 47l-9 5M36 28l-16-2" {...stroke} strokeWidth="5" />
      <path d="M4 54q8-6 16 0t16 0 16 0 16 0 16 0 8-2v18H4z" fill={ink.water} {...outline} />
    </>
  ),
  pigeon: (
    <>
      <path d="M40 60v6M52 60v6" stroke={ink.brickLight} strokeWidth="3" />
      <path
        d="M30 18a9 9 0 0 1 18 0q0 8 14 12 12 4 26 14l-18 4q-6 13-24 13-22 0-22-20 0-12 6-15z"
        fill={ink.stoneDark}
        {...outline}
      />
      <path d="M30 26q8 6 18-1" stroke={ink.copper} strokeWidth="5" fill="none" />
      <path d="m30 17-8 3 8 2z" fill={ink.sootDark} />
      <circle cx="38" cy="16" r="2" fill={line} />
    </>
  ),
  cap: (
    <>
      <path d="M14 34Q12 10 48 10t34 24z" fill={ink.sootDark} {...outline} />
      <path d="M20 34h56v18H20z" fill={ink.white} {...outline} />
      <path
        d="M20 34h8v9h-8zM36 34h8v9h-8zM52 34h8v9h-8zM68 34h8v9h-8zM28 43h8v9h-8zM44 43h8v9h-8zM60 43h8v9h-8z"
        fill={line}
      />
    </>
  ),
  beer: (
    <>
      {[6, 36, 66].map((x) => (
        <g key={x}>
          <path d={`M${x + 18} 34h6v18h-6`} {...stroke} />
          <path d={`M${x} 28h18v36H${x}z`} fill={ink.sky} {...outline} />
          <path
            d={`M${x - 2} 30a5 5 0 0 1 4-9 7 7 0 0 1 13 0 5 5 0 0 1 5 9z`}
            fill={ink.white}
            {...outline}
          />
        </g>
      ))}
    </>
  ),
  drumsticks: (
    <>
      <path
        d="m14 62 58-46M82 62 24 16"
        stroke={ink.stoneDark}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <ellipse
        cx="75"
        cy="13"
        rx="8"
        ry="5"
        transform="rotate(-38 75 13)"
        fill={ink.stoneMid}
        {...outline}
      />
      <ellipse
        cx="21"
        cy="13"
        rx="8"
        ry="5"
        transform="rotate(38 21 13)"
        fill={ink.stoneMid}
        {...outline}
      />
    </>
  ),
  log: (
    <>
      <path d="M22 22h54q12 14 0 28H22z" fill={ink.brickLight} {...outline} />
      <ellipse cx="22" cy="36" rx="10" ry="14" fill={ink.stoneMid} {...outline} />
      <ellipse cx="22" cy="36" rx="5" ry="7" {...stroke} strokeWidth="2" />
      <path d="M42 30h22M50 42h24" {...stroke} strokeWidth="2" />
    </>
  ),
  'beach-ball': (
    <>
      <circle cx="48" cy="38" r="28" fill={ink.white} {...outline} />
      <path d="M48 10q-24 28 0 56-28 0-28-28t28-28z" fill={ink.brickLight} {...outline} />
      <path d="M48 10q24 28 0 56 28 0 28-28T48 10z" fill={ink.water} {...outline} />
    </>
  ),
  steel: (
    <>
      <path
        d="m24 20 10-8h48l-10 8zM72 20l10-8v10l-10 8zM72 56l10-8v10l-10 8z"
        fill={ink.stoneDark}
        {...outline}
      />
      <path d="M24 20h48v10H54v26h18v10H24V56h18V30H24z" fill={ink.steel} {...outline} />
      <circle cx="32" cy="25" r="1.5" fill={line} />
      <circle cx="64" cy="25" r="1.5" fill={line} />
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
