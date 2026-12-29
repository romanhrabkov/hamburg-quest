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
const trunk = <path d="M45 44h6v22h-6z" fill={ink.brickDark} />

const drawings = {
  phoenix: (
    <>
      <path
        d="M22 66q-6-12 4-20 1 7 6 8 0-10 8-14 0 9 8 12 5-5 6-12 8 5 7 14 5-2 6-8 9 9 3 20z"
        fill={ink.brickLight}
        {...outline}
      />
      <path
        d="M48 52Q38 44 40 32 24 34 12 12q14 6 28 10 2-8 8-12l8-2-4 6q5 3 4 8 14-4 28-10-12 22-28 20 2 12-8 20z"
        fill={ink.sootDark}
      />
    </>
  ),
  swan: (
    <>
      <path d="M8 58h80v8H8z" fill={ink.water} />
      <path
        d="M24 58q-8-12 0-18V22q0-10 9-10 8 0 9 8l-6 1q-1-3-3-3-3 0-3 5v14q18-10 46-3-4 24-26 24z"
        fill={white}
        {...outline}
      />
      <path d="m41 17 10 5-9 2z" fill={ink.brickLight} />
    </>
  ),
  lion: (
    <>
      <path d="M44 40h30q6 2 6 10v16h-8V54H54v12h-8zM76 44q12-2 8-16" fill={ink.sky} {...outline} />
      <circle cx="34" cy="32" r="20" fill={ink.brickLight} {...outline} />
      <circle cx="33" cy="33" r="12" fill={ink.sky} />
      <path d="M28 30v1M38 30v1M33 36v3M28 41q5 3 10 0" {...stroke} strokeWidth="2.5" />
    </>
  ),
  dolphin: (
    <>
      <path
        d="M10 40q14-24 44-20l10-8-1 11q18 9 16 28l9 8-20 1q3-16-14-21-20-4-30 5-8 1-14-4z"
        fill={ink.water}
        {...outline}
      />
      <circle cx="28" cy="34" r="2" fill={line} />
    </>
  ),
  bells: (
    <>
      <path d="M8 8h80v6H8z" fill={ink.brickDark} />
      <path d="M22 14v6M50 14v6M76 14v6" {...stroke} />
      <path d="M12 46q4-4 4-14 0-12 8-12t8 12q0 10 4 14z" fill={ink.sky} {...outline} />
      <path d="M36 58q5-6 5-20 0-18 10-18t10 18q0 14 5 20z" fill={ink.sky} {...outline} />
      <path d="M67 40q3-3 3-11 0-9 6-9t6 9q0 8 3 11z" fill={ink.sky} {...outline} />
      <path d="M24 47v3M51 59v4M76 41v3" {...stroke} strokeWidth="5" />
    </>
  ),
  lantern: (
    <>
      <path d="M48 4v10" {...stroke} />
      <path d="M34 22 48 12l14 10z" fill={ink.sootDark} {...outline} />
      <path d="M36 22h24l-4 34H40z" fill={ink.skyPale} {...outline} />
      <path d="M48 32q7 8 0 14-7-6 0-14z" fill={ink.brickLight} />
      <path d="M36 56h24v6H36z" fill={ink.sootDark} />
    </>
  ),
  flag: (
    <>
      <path d="M26 6v60" {...stroke} strokeWidth="4" />
      <path d="M28 10q16-6 26 2t26 0v30q-14 8-26 0t-26 2z" fill={ink.brickLight} {...outline} />
    </>
  ),
  organ: (
    <>
      <path
        d="M18 28h9v26h-9zM31 18h9v36h-9zM44 8h9v46h-9zM57 18h9v36h-9zM70 28h9v26h-9z"
        fill={ink.steel}
        {...outline}
      />
      <path d="M12 54h72v12H12z" fill={ink.brickDark} />
    </>
  ),
  hook: (
    <>
      <path d="M30 4h36v8H30z" fill={ink.copper} {...outline} />
      <circle cx="48" cy="20" r="7" fill={ink.steel} {...outline} />
      <path d="M48 27v13q11 2 11 12a11 11 0 0 1-22 0" {...stroke} strokeWidth="5" />
    </>
  ),
  anchor: (
    <>
      <circle cx="48" cy="12" r="6" {...stroke} strokeWidth="4" />
      <path
        d="M48 18v44M34 28h28M22 42q2 20 26 20t26-20M22 42l-5 8M22 42l8 5M74 42l5 8M74 42l-8 5"
        {...stroke}
        strokeWidth="5"
      />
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
  'canal-straight': canal(
    <>
      <path d="M0 36h96v24H0z" fill={ink.water} />
      <path d="M34 10h28v22H34z" fill={ink.copper} {...outline} />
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
  seahorse: (
    <>
      <path
        d="M36 18q2-10 12-10 12 1 13 14 1 8-4 13 8 8 3 18-5 11-15 11-10-1-9-9 1-6 7-5 5 1 3 6 6-1 5-7-1-5-8-9-9-7-3-18l2-4-14 5-1-4z"
        fill={ink.brickLight}
        {...outline}
      />
      <circle cx="46" cy="17" r="2" fill={line} />
    </>
  ),
  'roof-waves': roofline('M14 46V22Q24 34 34 20 46 32 56 14 68 26 82 6v40z'),
  'roof-saw': roofline('M14 46V26l17-14v14l17-14v14l17-14v14l17-14v34z'),
  'roof-dome': roofline('M14 46V36h10q2-28 24-28t24 28h10v10z'),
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
  mermaid: (
    <>
      <path d="M36 14q0-10 11-10t11 11l5 25H32z" fill={ink.brickLight} {...outline} />
      <circle cx="47" cy="16" r="7" fill={ink.stone} />
      <path d="M40 26h14l2 16H38z" fill={ink.stone} />
      <path d="M38 40h18q3 16 18 14l10-8-2 18-14-4q-22 4-30-20z" fill={ink.copper} {...outline} />
    </>
  ),
  'window-half': windowIn(
    'M18 52a30 30 0 0 1 60 0z',
    'M34 52a14 14 0 0 1 28 0M48 38V22M36 43 25 32M60 43l11-11',
  ),
  'window-pointed': windowIn('M32 60V34q2-18 16-26 14 8 16 26v26z', 'M48 8v52M32 38h32'),
  'window-square': windowIn('M26 14h44v44H26z', 'M48 14v44M26 36h44'),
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
  'house-onion': house(
    <path d="M30 42q-10-14 4-22Q46 14 48 3q2 11 14 17 14 8 4 22z" fill={ink.copper} {...outline} />,
  ),
  'house-flat': house(<path d="M18 34h60v8H18z" fill={ink.steel} {...outline} />),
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
  'path-lift': bunker(
    <>
      <path d="M72 10h14v56H72z" fill={ink.glass} {...outline} />
      <path d="M74 34h10v14H74z" fill={ink.sootDark} />
    </>,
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
  key: (
    <>
      <circle cx="26" cy="36" r="13" {...stroke} strokeWidth="6" />
      <path d="M40 36h42M70 36v13M80 36v10" {...stroke} strokeWidth="6" />
    </>
  ),
  record: (
    <>
      <circle cx="48" cy="36" r="31" fill={ink.sootDark} />
      <circle cx="48" cy="36" r="24" {...stroke} stroke={ink.soot} strokeWidth="2" />
      <circle cx="48" cy="36" r="17" {...stroke} stroke={ink.soot} strokeWidth="2" />
      <circle cx="48" cy="36" r="10" fill={ink.brickLight} />
      <circle cx="48" cy="36" r="2" fill={white} />
    </>
  ),
  coin: (
    <>
      <circle cx="48" cy="36" r="30" fill={ink.sky} {...outline} />
      <circle cx="48" cy="36" r="23" {...stroke} strokeWidth="2" />
      <path d="M44 28l6-5v26M43 49h14" {...stroke} strokeWidth="4" />
    </>
  ),
  clock: (
    <>
      <circle cx="48" cy="36" r="30" fill={white} {...outline} strokeWidth="4" />
      <path d="M48 18v18l12 8M48 9v4M48 59v4M21 36h4M71 36h4" {...stroke} />
    </>
  ),
  compass: (
    <>
      <circle cx="48" cy="36" r="30" fill={white} {...outline} />
      <path d="m48 8 7 21 21 7-21 7-7 21-7-21-21-7 21-7z" fill={ink.magenta} />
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
  microphone: (
    <>
      <path d="m44 30 10 10-30 28-6-6z" fill={ink.sootDark} />
      <circle cx="58" cy="25" r="17" fill={ink.steel} {...outline} />
      <path d="m47 14 22 22M42 24l17 17M58 8l16 17" {...stroke} strokeWidth="1.5" />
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
  palm: (
    <>
      <path d="M46 66q-2-24 2-42" {...stroke} stroke={ink.brickDark} strokeWidth="6" />
      <path
        d="M48 24Q30 4 12 24q18-6 36 0zM48 24Q66 4 84 24q-18-6-36 0zM48 24Q24 20 18 46q12-16 30-22zM48 24q24-4 30 22-12-16-30-22zM48 24Q44 6 58 3q-4 10-10 21z"
        fill={ink.leaf}
        {...outline}
      />
    </>
  ),
  cactus: (
    <>
      <path d="M48 66V12M48 46H30V28M48 38h18V20" {...stroke} strokeWidth="16" />
      <path d="M48 66V12M48 46H30V28M48 38h18V20" {...stroke} stroke={ink.leaf} strokeWidth="11" />
    </>
  ),
  oak: (
    <>
      {trunk}
      <path
        d="M24 48q-14-4-8-16-2-14 14-14 6-14 20-11 14-4 18 9 16 0 12 15 8 14-8 17z"
        fill={ink.leaf}
        {...outline}
      />
    </>
  ),
  fir: (
    <>
      {trunk}
      <path d="m48 4 13 17h-6l14 16h-7l14 17H20l14-17h-7l14-16h-6z" fill={ink.leafDark} />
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
