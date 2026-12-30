import type { ReactNode } from 'react'
import { arches, grid, ink } from './ink'

/**
 * Elevations of the eighteen stops, drawn like the "views" printed on old sea
 * charts so sailors could recognise a coast. Each drawing is 320 wide and
 * stands on y = 170.
 */

const Clock = ({ x, y, radius = 10 }: { x: number; y: number; radius?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${radius / 10})`}>
    <circle r="10" fill={ink.line} />
    <circle r="7.9" fill="none" stroke={ink.sky} strokeWidth="1.2" />
    <path d="M-5-3 -4-4 0-1 4-5 5-4 0 2Z" fill={ink.sky} />
  </g>
)

const RathausWing = () => (
  <>
    <path
      d={arches(54, 162, 6, 14.8, 10, 17) + grid(55, 113, 6, 1, 14.8, 0, 8, 17)}
      fill={ink.line}
    />
    {[66.4, 96, 125.6].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <path d="M-7 103V90L0 79 7 90V103Z" fill={ink.stone} />
        <path d="M0 79 7 90V103H4V91Z" fill={ink.stoneMid} />
        <path d={arches(-2.5, 100, 1, 0, 5, 9.5)} fill={ink.line} />
      </g>
    ))}
    <path d="M18 164V97H21V88H26V81H30L35 70 40 81H44V88H49V97H52V164Z" fill={ink.stone} />
    <path d="M47 97h5v67h-5z" fill={ink.stoneMid} />
    <path d="M17 103h36v3H17zM17 135h36v3H17z" fill={ink.stoneDark} />
    <path
      d={
        arches(23.5, 162, 2, 13, 9, 16.5) +
        grid(24, 113, 3, 1, 8, 0, 5, 17) +
        arches(32, 99, 1, 0, 6, 11)
      }
      fill={ink.line}
    />
  </>
)

const Rathaus = () => (
  <>
    <path d="M20 103h280v67H20z" fill={ink.stone} />
    <path d="M20 164h280v6H20z" fill={ink.stoneMid} />
    <path d="M16 104 31 76H289L304 104Z" fill={ink.copper} />
    <path d="M159 76H289L304 104H159Z" fill={ink.copperDark} />
    <path d="M18 103h284v3H18z" fill={ink.stoneMid} />
    <path d="M19 135h282v3H19z" fill={ink.stoneDark} />
    <RathausWing />
    <g transform="translate(320 0) scale(-1 1)">
      <RathausWing />
    </g>
    <path d="M141 61h38v109h-38z" fill={ink.stone} />
    <path d="M172 61h7v109h-7zM148 170v-19a12 12 0 0 1 24 0v19Z" fill={ink.stoneMid} />
    <path d="M139 60h42v4h-42zM138 131h44v4h-44z" fill={ink.stoneDark} />
    <path d={arches(151, 170, 1, 0, 18, 28) + arches(148.5, 127, 2, 14, 9, 15.5)} fill={ink.line} />
    <Clock x={160} y={77} />
    <path d="M149 90 157 93 160 91 163 93 171 90 166 96 160 98 154 96Z" fill={ink.line} />
    <circle cx="160" cy="102" r="3.9" fill={ink.sky} stroke={ink.line} strokeWidth="1.2" />
    <path
      d="M140 60 146 48H174L180 60ZM146 33h28v16h-28zM146 32Q153 25 156 13L160 -10 164 13Q167 25 174 32Z"
      fill={ink.copper}
    />
    <path
      d="M160 48H174L180 60H160ZM167 33h7v16h-7zM144 32h32v3h-32zM160 -10 164 13Q167 25 174 32H160ZM159 -16h2v13h-2z"
      fill={ink.copperDark}
    />
    <circle cx="160" cy="-16" r="2" fill={ink.copperDark} />
    <path d={arches(151, 46, 2, 12, 6, 9)} fill={ink.line} />
  </>
)

const StNikolai = () => (
  <g transform="translate(160 0)">
    <path d="M-22 40 0-22 22 40Z" fill={ink.line} />
    <path d="M-18 40 0-22V40Z" fill={ink.soot} />
    <path d="M0-24V-13M-3-21H3" stroke={ink.line} strokeWidth="1.6" />
    <path d="M-34 170V96H-26V31H26V96H34V170Z" fill={ink.soot} />
    <path d="M-20 108 0 78 20 108V170H-20Z" fill={ink.brickDark} />
    <path d="M-3 100V92H3V100Z" fill={ink.line} />
    <path d="M-24 170V105H24V170Z" fill={ink.stoneDark} />
    <path d="M-20 149V132Q-20 118 0 105Q20 118 20 132V149Z" fill={ink.sootDark} />
    <path d="M-15 145V132Q-15 121 0 111Q15 121 15 132V145Z" fill={ink.sky} />
    <path
      d="M-15 135H15M-15 128H15M0 112V145M-8 118V145M8 118V145"
      stroke={ink.line}
      strokeWidth="2"
    />
    <path d="M-16 170V155H16V170Z" fill={ink.sootDark} />
    {[-9, 0, 9].map((x) => (
      <path key={x} d={`M${x - 3} 170v-12l3-4 3 4v12Z`} fill={ink.line} />
    ))}
    {[1, -1].map((side) => (
      <g key={side} transform={`scale(${side} 1)`}>
        <path d="M3 32V20L9 10 15 20V32Z" fill={ink.sootDark} />
        <path d="M6 32V21L9 16 12 21V32Z" fill={ink.sky} />
        <path d="M1 34H27V38H1ZM1 76H28V80H1Z" fill={ink.sootDark} />
        <path d="M2 73V54L10 39 18 54V73Z" fill={ink.stoneDark} />
        <path d="M4 73V56Q4 51 10 48Q16 51 16 56V73Z" fill={ink.line} />
        <circle cx="10" cy="54" r="2" fill={ink.stoneDark} />
        <path d="M10 58V74" stroke={ink.soot} strokeWidth="2" />
        <path d="M19 97V32L23 14 28 32V89L34 97V170H23V105Z" fill={ink.sootDark} />
        <path d="M20 33H24V94H20ZM24 100H29V170H24Z" fill={ink.soot} />
        <path d="M34 170V139L46 127 58 139V170Z" fill={ink.stoneDark} />
        <path d="M38 170V146Q38 139 46 134Q54 139 54 146V170Z" fill={ink.sootDark} />
        <path d="M42 170V146L46 140 50 146V170Z" fill={ink.sky} />
        <path
          d="M55 170V115L61 107 66 115V170ZM66 170V146L77 137 83 145 93 141V170Z"
          fill={ink.soot}
        />
        <path d="M54 130H68V170H54Z" fill={ink.stoneDark} />
        <path
          d="M53 128H69V132H53ZM67 170V151L73 145V170ZM80 170V155L86 149V170Z"
          fill={ink.sootDark}
        />
      </g>
    ))}
    <path d="M-100 170H100" stroke={ink.sootDark} strokeWidth="3" />
  </g>
)

const Deichstrasse = () => (
  <>
    <path d="M18 170V92l28-34 28 34v78z" fill={ink.brick} />
    <path d="M74 170V78h6V68h7V58h7V48h20v10h7v10h7v10h6v92z" fill={ink.stone} />
    <path d="M134 170V74q12-2 14-16 14-2 16-18 2 16 16 18 2 14 14 16v96z" fill={ink.brickDark} />
    <path d="M194 170V88l26-28 26 28v82z" fill={ink.copper} />
    <path d="M246 170V80h6V69h7V58h28v11h7v11h6v90z" fill={ink.brickLight} />
    <path
      d={
        grid(28, 98, 3, 2, 13, 21, 8, 13) +
        grid(143, 82, 4, 3, 12, 21, 7, 13) +
        grid(203, 94, 3, 2, 13, 21, 8, 13) +
        grid(255, 86, 3, 3, 14, 21, 9, 13)
      }
      fill={ink.stone}
    />
    <path d={grid(83, 84, 4, 3, 12, 21, 7, 13)} fill={ink.line} />
    <path
      d="M42 76h8v11h-8zM99 60h10v12H99zM159 58h10v13h-10zM216 72h8v11h-8zM268 64h10v12h-10z"
      fill={ink.line}
    />
    <path d="M46 58v-7h9M164 40v-6h9M220 60v-7h9" fill="none" stroke={ink.line} strokeWidth="2" />
    <path
      d="M16 93 46 61 76 93M131 79Q160 71 164 43Q168 71 198 79M192 93 220 65 248 93"
      fill="none"
      stroke={ink.brickDark}
      strokeWidth="3"
    />
    <path
      d="M18 113h56v3H18zM74 99h60v3H74zM134 121h60v3h-60zM194 110h52v3h-52zM246 101h56v3h-56z"
      fill={ink.stoneMid}
    />
    <path
      d={
        grid(28, 140, 3, 1, 13, 0, 8, 23) +
        grid(83, 144, 4, 1, 12, 0, 7, 19) +
        grid(143, 149, 4, 1, 12, 0, 7, 14) +
        grid(203, 136, 3, 1, 13, 0, 8, 27) +
        grid(255, 149, 3, 1, 14, 0, 9, 14)
      }
      fill={ink.line}
    />
    <path d="M12 164h296v6H12z" fill={ink.stoneDark} />
    <path d={grid(19, 161, 8, 1, 39, 0, 4, 9)} fill={ink.line} />
  </>
)

const Warehouse = ({ shaded = false }: { shaded?: boolean }) => (
  <>
    <path d="M8 170V66H130V170Z" fill={shaded ? ink.brickDark : ink.brick} />
    <path d="M5 67 21 49H117L133 67Z" fill={shaded ? ink.copperDark : ink.copper} />
    <path d={grid(8, 70, 1, 4, 0, 24, 122, 2)} fill={ink.brickLight} />
    <path
      d={[90, 114, 138, 162]
        .map(
          (y) =>
            arches(13, y, 1, 0, 9, 15) + arches(50, y, 3, 14, 9, 15) + arches(116, y, 1, 0, 9, 15),
        )
        .join('')}
      fill={ink.line}
    />
    {[36, 102].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <path
          d="M-13 166V45H-10V38H-6V31L0 24 6 31V38H10V45H13V166Z"
          fill={shaded ? ink.brick : ink.brickLight}
        />
        <path d="M-7 164V57a7 7 0 0 1 14 0V164Z" fill={ink.copperDark} />
        <path d={grid(-7, 67, 1, 5, 0, 24, 14, 3)} fill={ink.stone} />
        <circle cy="41" r="3" fill={ink.line} />
        <path d="M0 25V9l6 9H0" fill={ink.copper} stroke={ink.copperDark} strokeWidth="1.5" />
        <path d="M0 31h12v5" fill="none" stroke={ink.line} strokeWidth="2" />
      </g>
    ))}
    <path d="M6 165h126v5H6z" fill={ink.sootDark} />
  </>
)
const Speicherstadt = () => (
  <>
    <Warehouse />
    <g transform="translate(182 0)">
      <Warehouse shaded />
    </g>
    <path d="M120 153Q160 123 200 153v7q-40-30-80 0z" fill={ink.line} />
    <path
      d="M120 145Q160 115 200 145M130 139v10m10-15v10m10-13v10m10-11v10m10-9v10m10-7v10m10-5v10"
      fill="none"
      stroke={ink.line}
      strokeWidth="2"
    />
  </>
)

/** A warehouse on the left bank, its side wall receding along the canal. */
const Quayside = () => (
  <>
    <path d="M0 170V48h52v122z" fill={ink.brickDark} />
    <path d="M52 48l24 18v83l-24 21z" fill={ink.brick} />
    <path d="M0 48 6 34h40l6 14z" fill={ink.copperDark} />
    <path d={grid(8, 62, 3, 5, 16, 21, 9, 13)} fill={ink.line} />
    <path d="M60 77l7 3v11l-7-2zM60 98l7 1v11l-7 0zM60 119l7-1v11l-7 2z" fill={ink.line} />
    <path d="M0 164h52l24-20v5l-24 21H0z" fill={ink.sootDark} />
  </>
)

const Wasserschloss = () => (
  <>
    {/* The two canals that meet in front run back along both sides. */}
    <path d="M34 170 66 142H254L286 170Z" fill={ink.water} />
    <path d="M66 142H254" stroke={ink.sootDark} strokeWidth="3" />
    <path
      d="M62 160h16M70 151h10M242 160h16M240 151h10"
      stroke={ink.waterLight}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <g transform="translate(-16 0)">
      <Quayside />
    </g>
    <g transform="translate(336 0) scale(-1 1)">
      <Quayside />
    </g>
    <g transform="translate(24 25.5) scale(.85)">
      <path d="M108 170V96h104v74z" fill={ink.brick} />
      <path d="M176 170V96h36v74z" fill={ink.brickDark} />
      <path d="M100 96l18-34h84l18 34z" fill={ink.copper} />
      <path d="M168 62h34l18 34h-44z" fill={ink.copperDark} />
      <path d="M132 96V70l14-18 14 18v26z" fill={ink.brickLight} />
      <path d="M96 170V82h24v88z" fill={ink.brickLight} />
      <path d="M92 82l16-42 16 42z" fill={ink.copper} />
      <path d="M108 40l16 42h-16z" fill={ink.copperDark} />
      <path d="M190 74h22v96h-22z" fill={ink.brick} />
      <path d="M186 74l15-50 15 50z" fill={ink.copper} />
      <path d="M201 24l15 50h-15z" fill={ink.copperDark} />
      <path d="M108 40v-8M201 24v-9" stroke={ink.line} strokeWidth="2" />
      <path
        d={
          arches(103, 106, 1, 0, 9, 14) +
          arches(103, 136, 1, 0, 9, 16) +
          arches(141, 90, 1, 0, 10, 16) +
          arches(129, 124, 4, 15, 9, 18) +
          arches(129, 154, 4, 15, 9, 18) +
          arches(196, 100, 1, 0, 9, 15) +
          arches(196, 132, 1, 0, 9, 16)
        }
        fill={ink.sky}
      />
      <path d="M88 162h144v8H88z" fill={ink.stoneDark} />
      <path d="M92 82h32v4H92zM186 74h30v4h-30z" fill={ink.sootDark} />
      <path
        d="M96 112h24v3H96zM190 106h22v3h-22zM120 129h70v3h-70zM128 94h37v4h-37z"
        fill={ink.stone}
      />
      <path d={arches(103, 162, 1, 0, 10, 17) + arches(196, 162, 1, 0, 10, 20)} fill={ink.line} />
      <path d="M80 164h158v6H80z" fill={ink.brick} />
      <path d="M87 164v-19m144 19v-19" stroke={ink.line} strokeWidth="3" />
    </g>
  </>
)

/** Window bands that shrink towards the edges, as the two fronts recede. */
function prowWindows(edgeTop: number, side: -1 | 1): string {
  let d = ''
  const at = (t: number, row: number) => {
    const top = 26 + (edgeTop - 26) * t
    return top + ((170 - top) * (row + 0.45)) / 9
  }
  for (let row = 0; row < 6; row++) {
    for (let column = 0; column < 11; column++) {
      const t0 = 0.06 + column * 0.085
      const t1 = t0 + 0.05
      const x0 = 160 + side * 142 * t0
      const x1 = 160 + side * 142 * t1
      const h = 8 - 3 * t0
      d += `M${x0.toFixed(1)} ${at(t0, row).toFixed(1)}L${x1.toFixed(1)} ${at(t1, row).toFixed(1)}v${h.toFixed(1)}L${x0.toFixed(1)} ${(at(t0, row) + h).toFixed(1)}z`
    }
  }
  return d
}

const Chilehaus = () => (
  <>
    <path d="M160 22 18 74v96h142z" fill={ink.brick} />
    <path d="M160 22l142 52v96H160z" fill={ink.brickDark} />
    <path d={prowWindows(78, -1)} fill={ink.stone} />
    <path d={prowWindows(78, 1)} fill={ink.stoneDark} />
    <path d="M160 14 10 72v7l150-54 150 54v-7z" fill={ink.copperDark} />
    {/* Cornices run in the gaps between window rows. Dark on the lit front, light in the shade. */}
    <path d="M160 60 18 99v2.5L160 63.5ZM160 131 18 145v3L160 135Z" fill={ink.brickDark} />
    <path d="M160 60l142 39v2.5L160 63.5ZM160 131l142 14v3L160 135Z" fill={ink.brick} />
    <path d={arches(24, 170, 6, 21, 13, 20) + arches(178, 170, 6, 21, 13, 20)} fill={ink.line} />
    <path d="M148 170v-16a12 12 0 0 1 24 0v16z" fill={ink.line} />
    <path d="M160 10 10 69v4l150-58 150 58v-4Z" fill={ink.copper} />
  </>
)

// Seen from the river, as in the skyline: the western tip, on the left, is the highest.
const concertRoof = 'M60 -5Q99 68 130 17Q165 69 196 23Q232 77 260 12'
const Elbphilharmonie = () => (
  <>
    <path d="M60 112H260V170H60Z" fill={ink.brick} />
    <path d="M208 112h52v58h-52z" fill={ink.brickDark} />
    <path d={grid(67, 119, 17, 5, 11.4, 9.5, 3.8, 4.6)} fill={ink.line} />
    <path d="M65 103h190v9H65Z" fill={ink.line} />
    <path d={grid(71, 104, 15, 1, 12, 0, 2, 7)} fill={ink.stone} />
    <path d={concertRoof + 'V103H60Z'} fill={ink.glass} />
    <path d="M208 38Q237 66 260 12V103H208Z" fill={ink.glassDark} />
    <path
      d={grid(66, 51, 16, 5, 12, 10, 8, 6) + grid(66, 31, 1, 2, 0, 10, 8, 6)}
      fill={ink.waterDeep}
      opacity=".62"
    />
    <path
      d="M60 51 84 103H65L60 92ZM128 32 166 103H146L115 40ZM219 49l28 54h-11l-27-58Z"
      fill={ink.white}
      opacity=".32"
    />
    {[
      [78, 65],
      [102, 85],
      [138, 55],
      [174, 75],
      [198, 95],
      [222, 70],
      [246, 85],
    ].map(([x, y]) => (
      <path
        key={x}
        transform={`translate(${x} ${y})`}
        d="M-5 3V-2Q0-12 5-2V3Q0-3-5 3Z"
        fill={ink.white}
      />
    ))}
    <path d={concertRoof} strokeWidth="3" stroke={ink.white} fill="none" strokeLinejoin="round" />
    <path d="M54 166H266V170H54Z" fill={ink.line} />
  </>
)

const Michel = () => (
  <>
    <path d="M176 116h108v54H176z" fill={ink.brick} />
    <path d="M168 116l16-30h84l24 30z" fill={ink.copper} />
    <path d="M232 86h36l24 30h-60z" fill={ink.copperDark} />
    <path d={arches(196, 158, 5, 17, 9, 32)} fill={ink.stone} />
    <path d="M122 90h58v80h-58z" fill={ink.brick} />
    <path d="M156 90h24v80h-24z" fill={ink.brickDark} />
    <path d="M118 86h66v5h-66zM118 124h66v4h-66z" fill={ink.stone} />
    <path d="M138 170v-22a13 13 0 0 1 26 0v22z" fill={ink.stone} />
    <path d="M143 170v-20a8 8 0 0 1 16 0v20z" fill={ink.line} />
    <Clock x={151} y={107} radius={13} />

    <path d="M126 86V66h50v20z" fill={ink.copper} />
    <path d="M154 86V66h22v20z" fill={ink.copperDark} />
    <path d="M122 62h58v5h-58z" fill={ink.copperDark} />
    <path
      d="M130 62V38h4v24zM139 62V38h4v24zM149 62V38h4v24zM159 62V38h4v24zM168 62V38h4v24z"
      fill={ink.copper}
    />
    <path d="M126 34h50v5h-50z" fill={ink.copperDark} />
    <path d="M130 34q2-15 14-19h14q12 4 14 19z" fill={ink.copper} />
    <path d="M151 15h7q12 4 14 19h-21z" fill={ink.copperDark} />
    <path d="M145 15V3h12v12z" fill={ink.copperDark} />
    <path d="M144 3q1-7 7-10 6 3 7 10z" fill={ink.copper} />
    <path d="M151-7v-11" stroke={ink.line} strokeWidth="2" />
    <path d="M176 116h113v4H176zM180 161h104v4H180zM118 82h66v4h-66z" fill={ink.stoneMid} />
    <path d={arches(198, 158, 5, 17, 5, 28)} fill={ink.line} />
    <path d="M198 115v-11l5-6 5 6v11zm28 0v-11l5-6 5 6v11zm28 0v-11l5-6 5 6v11z" fill={ink.stone} />
    <path
      d={grid(201, 105, 3, 1, 28, 0, 4, 7) + grid(132, 70, 4, 1, 11, 0, 5, 9)}
      fill={ink.line}
    />
    <path d="M151-17v13M146-13h10M135 61V39M166 61V39" stroke={ink.line} strokeWidth="2" />
    <path d="M124 170v-38h5v38m44 0v-38h5v38" fill={ink.brickLight} />
    <path d="M62 170v-50l21-19 21 19v50z" fill={ink.brickDark} />
    <path d="M56 123 83 92 110 123Z" fill={ink.copperDark} />
    <path d={arches(68, 159, 3, 11, 8, 28)} fill={ink.stone} />
  </>
)

const RickmerRickmers = () => (
  <>
    <path d="M22 122 4 112M298 124l16-16" stroke={ink.line} strokeWidth="2.5" />
    <g fill="none" stroke={ink.line} strokeWidth="1">
      <path d="M8 113 92 12 28 126M92 12l36 116M172 4 92 80M172 4l-44 122M172 4l44 122M248 18l-76 60M248 18l-40 108M248 18l44 106" />
    </g>
    <path d="M90 6h4v122h-4zM170-4h4v132h-4zM246 12h4v116h-4z" fill={ink.brickDark} />
    <g stroke={ink.line} strokeWidth="2.6" strokeLinecap="round">
      <path d="M78 24h28M72 42h40M67 60h50M62 80h60M158 14h28M152 32h40M146 52h52M141 74h62M236 34h24M232 54h32" />
    </g>
    <path
      d="M62 82q30 9 60 0M67 62q25 7 50 0M141 76q31 9 62 0M146 54q26 7 52 0"
      fill="none"
      stroke={ink.stone}
      strokeWidth="4"
    />
    <path d="M250 74l40 40-40 6z" fill={ink.stone} />
    <path d="M18 122q8 32 26 48h226q22-18 32-46l-34 4H52z" fill={ink.copperDark} />
    <path d="M29 146q6 13 15 24h226q12-8 19-24z" fill={ink.brick} />
    <path d="M22 130q130 10 276 0l-1 5q-140 8-273 0z" fill={ink.white} />
    <path d="M112 128v-9h34v9zM196 128v-9h34v9z" fill={ink.stone} />
    <path d="M12 118l10 4-2 8z" fill={ink.white} />
    <path d="M91 7V-7l19 6-17 4M171-4v-12l21 6-19 5M247 14V1l18 6-16 5" fill={ink.brick} />
    <path
      d="M92 25 172 15 248 34M122 80l19-6 27 31M44 120h52m124 0h50"
      fill="none"
      stroke={ink.line}
      strokeWidth="1.5"
    />
    <path
      d="M76 44q16 5 32 0m46-10q18 5 36 0m43 22q15 4 30 0"
      fill="none"
      stroke={ink.white}
      strokeWidth="3.5"
    />
    <path d="M52 125v-14h28v14M204 118v-9h19v9" fill={ink.stone} />
    <path
      d={
        grid(56, 114, 3, 1, 7, 0, 4, 5) +
        grid(116, 121, 4, 1, 7, 0, 4, 4) +
        grid(202, 121, 4, 1, 7, 0, 4, 4)
      }
      fill={ink.line}
    />
    <path d="M35 149Q160 156 287 149" fill="none" stroke={ink.line} strokeWidth="2" />
    {Array.from({ length: 16 }, (_, i) => (
      <circle key={i} cx={50 + 14.5 * i} cy="142" r="2" fill={ink.sky} />
    ))}
  </>
)

const Landungsbruecken = () => (
  <>
    <path d="M6 124h250v46H6z" fill={ink.stone} />
    <path d="M0 124l8-14h246l8 14z" fill={ink.brick} />
    <path d="M22 124V96h42v28zM138 124V96h42v28z" fill={ink.stoneMid} />
    <path d="M18 96q3-26 25-30 22 4 25 30zM134 96q3-26 25-30 22 4 25 30z" fill={ink.copper} />
    <path d="M43 66q22 4 25 30H43zM159 66q22 4 25 30h-25z" fill={ink.copperDark} />
    <path d="M40 66V54h6v12zM156 66V54h6v12z" fill={ink.copperDark} />
    <path d={arches(30, 120, 2, 16, 10, 18) + arches(146, 120, 2, 16, 10, 18)} fill={ink.line} />
    <path d={arches(14, 170, 13, 18.4, 12, 30)} fill={ink.line} />
    <path d="M6 134h250v3H6z" fill={ink.stoneDark} />
    <path d="M262 56h42v114h-42z" fill={ink.stone} />
    <path d="M286 56h18v114h-18z" fill={ink.stoneMid} />
    <path d="M258 52h50v5h-50zM258 96h50v4h-50z" fill={ink.stoneDark} />
    <Clock x={283} y={76} radius={12} />

    <path d="M276 106h14v52h-14z" fill={ink.line} />
    <path d="M279 142h8v13h-8z" fill={ink.waterLight} />
    <path
      d="M279 112h4M279 118h7M279 124h4M279 130h7M279 136h4"
      stroke={ink.white}
      strokeWidth="1.5"
    />
    <path d="M260 52q4-26 23-32 19 6 23 32z" fill={ink.copper} />
    <path d="M283 20q19 6 23 32h-23z" fill={ink.copperDark} />
    <path d="M283 20V6" stroke={ink.line} strokeWidth="2.5" />
    <path d="M250 170V123l12-12V170ZM6 126h250v4H6Z" fill={ink.stoneMid} />
    <path d="M7 155H249" stroke={ink.stone} strokeWidth="2" />
    <path d="M18 96h50v4H18zM134 96h50v4h-50zM257 52h52v-4h-52z" fill={ink.copperDark} />
    <path
      d="M43 66Q32 78 32 95M159 66Q148 78 148 95M282 21Q271 31 271 48"
      stroke={ink.copperLight}
      fill="none"
      strokeWidth="2"
    />
    <path d="M283 6l15 5-15 5z" fill={ink.brick} />
    <path
      d={grid(69, 114, 6, 1, 11, 0, 7, 7) + grid(185, 114, 6, 1, 11, 0, 7, 7)}
      fill={ink.skyPale}
    />
    <path d="M267 104v60h4v-60zM296 104v60h4v-60z" fill={ink.stoneDark} />
  </>
)

/** A view down the tiled tube. Each ring recedes towards the same vanishing point. */
const AlterElbtunnel = () => (
  <g transform="translate(32 34) scale(.8)">
    <path d="M28 170V118a132 132 0 0 1 264 0V170Z" fill={ink.stoneDark} />
    <path d="M37 170V118a123 123 0 0 1 246 0V170Z" fill={ink.stone} />
    <path d="M43 170V118a117 117 0 0 1 234 0V170Z" fill={ink.glass} />
    <path d="M43 116H277V170H43Z" fill={ink.glassDark} />
    <path d="M43 94Q68-8 160 1Q252-8 277 94L160 118Z" fill={ink.steel} />
    <g stroke={ink.glassDark} strokeWidth="1.6" fill="none">
      <path d="M58 62 160 118 262 62M99 19 160 118 221 19" />
      {[107, 85, 66, 50, 37, 26, 17].map((r) => (
        <path key={r} d={`M${160 - r} 150V118a${r} ${r} 0 0 1 ${r * 2} 0V150`} />
      ))}
    </g>
    <path
      d="M43 89 160 118 277 89v7L160 118 43 96ZM43 126 160 118 277 126v9L160 119 43 135Z"
      fill={ink.waterDeep}
    />

    <path d="M43 142 160 118 277 142V170H43Z" fill={ink.stoneMid} />
    <path d="M43 170V160L160 118 277 160V170Z" fill={ink.line} />
    <path d="M68 170 160 118 252 170Z" fill={ink.soot} />
    <path
      d="M70 170 160 118 250 170M43 154 160 118 277 154"
      stroke={ink.white}
      strokeWidth="2"
      fill="none"
    />
    <path d="M146 122v-8a14 14 0 0 1 28 0v8Z" fill={ink.line} />
    <path d="M154 122v-7a6 6 0 0 1 12 0v7Z" fill={ink.skyPale} />
    {[18, 46, 66, 81, 92].map((y, i) => (
      <g key={y} transform={`translate(160 ${y}) scale(${Math.pow(0.74, i)})`}>
        <path d="M-11-2h22l-3 12H-8Z" fill={ink.line} />
        <path d="M-8 1H8L6 8H-6Z" fill={ink.sky} />
      </g>
    ))}
    <path d="M43 170V118a117 117 0 0 1 234 0V170" fill="none" stroke={ink.line} strokeWidth="4" />
  </g>
)

const Fischauktionshalle = () => (
  <>
    <path d="M14 118h292v52H14z" fill={ink.brick} />
    <path d="M230 118h76v52h-76z" fill={ink.brickDark} />
    <path d="M6 118l18-26h272l18 26z" fill={ink.copper} />
    <path d="M190 92h106l18 26H190z" fill={ink.copperDark} />
    <path d="M58 92V76h204v16z" fill={ink.glass} />
    <path d={grid(62, 79, 20, 1, 10, 0, 7, 11)} fill={ink.waterDeep} opacity=".6" />
    <path d="M52 76l12-10h192l12 10z" fill={ink.copper} />
    <path d="M116 170V74l44-26 44 26v96z" fill={ink.brickLight} />
    <path d="M160 48l44 26v96h-44z" fill={ink.brick} />
    <path d="M124 66q2-34 36-42 34 8 36 42z" fill={ink.copper} />
    <path d="M160 24q34 8 36 42h-36z" fill={ink.copperDark} />
    <path d="M152 24V10h16v14zM148 10l12-14 12 14z" fill={ink.copperDark} />
    <path d="M132 122v-20a28 28 0 0 1 56 0v20z" fill={ink.stone} />
    <path d="M137 122v-19a23 23 0 0 1 46 0v19zM140 170v-24h40v24z" fill={ink.line} />
    <path d="M160 80v42M137 104h46" stroke={ink.stone} strokeWidth="2" />
    <path d={arches(26, 164, 4, 22, 14, 34) + arches(214, 164, 4, 22, 14, 34)} fill={ink.stone} />
    <path d={arches(29, 164, 4, 22, 8, 29) + arches(217, 164, 4, 22, 8, 29)} fill={ink.line} />
    <path d="M120 65h80v4h-80zM148 24h24v4h-24z" fill={ink.copperDark} />
    <path
      d="M141 65Q141 39 160 27M179 65Q179 39 160 27"
      fill="none"
      stroke={ink.copperLight}
      strokeWidth="2"
    />
    <path
      d="M134 92l26 12 26-12M145 83l15 21 15-21M148 105v17m24-17v17"
      stroke={ink.stone}
      strokeWidth="2"
      fill="none"
    />
    <path d="M112 123h96v5h-96zM135 139h50v6h-50z" fill={ink.stone} />
    <path d="M160 146v24M140 154h40" stroke={ink.brickLight} strokeWidth="2" />
    <path
      d={grid(22, 120, 5, 1, 20, 0, 12, 4) + grid(206, 120, 5, 1, 20, 0, 12, 4)}
      fill={ink.brickDark}
    />
    <path d="M6 116h110v4H6zM204 116h110v4H204z" fill={ink.copperDark} />
  </>
)

const Tree = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <>
    <path d={`M${x - 2} ${y - r}h4v${r}h-4z`} fill={ink.brickDark} />
    <circle cx={x} cy={y - r * 1.7} r={r} fill={ink.leaf} />
    <path
      d={`M${x} ${y - r * 2.7}a${r} ${r} 0 0 1 0 ${r * 2}a${r * 1.3} ${r * 1.3} 0 0 0 0 ${-r * 2}z`}
      fill={ink.leafDark}
    />
  </>
)

const PlantenUnBlomen = () => (
  <>
    {/* Heinrich-Hertz-Turm beyond the treeline. */}
    <path d="M224 137 231 33H235L242 137Z" fill={ink.stone} />
    <path d="M233 33H235L242 137H233Z" fill={ink.stoneDark} />
    <path d="M231 32V-12h4v44Z" fill={ink.soot} />
    <path d="M231-6h4v6h-4zM231 6h4v6h-4z" fill={ink.brick} />
    <path d="M216 30h34l-5 9h-24ZM211 44h44l-8 12h-28Z" fill={ink.line} />
    <path d="M216 32h34M212 47h42" stroke={ink.stone} strokeWidth="3" />
    <path d="M-600 118H920V200H-600Z" fill={ink.water} />
    <path
      d="M-600 113H920V147H282Q258 123 206 115H150Q57 131 68 152L132 200H-600Z"
      fill={ink.leaf}
    />
    <path d="M-600 85H920V114H-600Z" fill={ink.leafDark} />
    {(
      [
        [-91, 49],
        [-52, 39],
        [-10, 52],
        [28, 49],
        [72, 38],
        [104, 29],
        [135, 23],
        [166, 17],
        [202, 20],
        [229, 25],
        [261, 35],
        [298, 49],
        [338, 52],
        [378, 39],
        [416, 47],
      ] as const
    ).map(([x, r]) => (
      <g key={x}>
        <circle cx={x} cy={110 - r} r={r} fill={ink.leaf} />
        <circle cx={x + 6} cy={113 - r * 0.77} r={r * 0.77} fill={ink.leafDark} />
      </g>
    ))}
    <path
      d="M-600 124Q85 127 143 111Q42 132 49 151L116 200H94L34 154Q28 143 58 130H-600Z"
      fill={ink.stoneMid}
    />
    <path d="M243 113Q282 118 278 127T325 143H920V113Z" fill={ink.leafDark} />
    <ellipse cx="187" cy="165" rx="56" ry="6" fill={ink.waterDeep} />
    <g fill="none" strokeLinecap="round">
      {Array.from({ length: 11 }, (_, i) => (
        <path
          key={i}
          transform={`translate(187 163) rotate(${12 - i * 7.5}) scale(${1 - i * 0.029})`}
          d="M0 0Q-5-147 -35-127"
          stroke={i % 2 ? ink.glass : ink.white}
          strokeWidth="4"
        />
      ))}
      <path d="M187 163Q198 0 220 65M187 163Q213 40 248 116" stroke={ink.glass} strokeWidth="4" />
      <path
        d="M150 166h67m-52 10h34m-25 10h14M90 148h21m133 6h27"
        stroke={ink.waterLight}
        strokeWidth="3"
      />
    </g>
  </>
)

const GruenerBunker = () => (
  <>
    <path d="M58 170V72h204v98z" fill={ink.stoneMid} />
    <path d="M182 170V72h80v98z" fill={ink.stoneDark} />
    <path d="M44 100V66h40v34zM236 100V66h40v34z" fill={ink.stoneMid} />
    <path d="M44 100h40l-8 10H52zM236 100h40l-8 10h-24z" fill={ink.sootDark} />
    <path d="M256 100V66h20v34z" fill={ink.stoneDark} />
    <path d={grid(98, 108, 5, 1, 28, 0, 8, 7) + grid(98, 124, 3, 1, 28, 0, 8, 7)} fill={ink.line} />
    <path d="M142 170v-22h36v22z" fill={ink.line} />
    <path d="M84 72 92 52h136l8 20zM100 52l8-18h104l8 18zM116 34l8-17h72l8 17z" fill={ink.stone} />
    <path d="M172 72V52h56l8 20zM172 52V34h40l8 18zM172 34V17h24l8 17z" fill={ink.stoneMid} />
    <path d="M58 151 262 121v10L58 161zM58 100 262 73v9L58 109z" fill={ink.leaf} />
    <g fill={ink.leaf}>
      <path d="M82 72q4-9 10-4 5-8 11-1 6-7 11 1 6-8 12 0 6-6 10 4zM166 72q4-9 10-4 5-8 11-1 6-7 11 1 6-8 12 0 6-6 14 4zM100 52q5-9 11-3 6-8 12 0 6-6 11 3zM176 52q5-9 11-3 6-8 12 0 6-6 14 3zM118 34q5-9 11-2 6-8 12 2zM170 34q5-9 11-2 6-8 14 2z" />
    </g>
    <Tree x={134} y={18} r={8} />
    <Tree x={158} y={18} r={10} />
    <Tree x={184} y={18} r={8} />
    <path
      d={
        grid(96, 55, 10, 1, 13, 0, 9, 7) +
        grid(112, 38, 8, 1, 13, 0, 9, 6) +
        grid(124, 21, 6, 1, 13, 0, 9, 6)
      }
      fill={ink.sootDark}
    />
    <path
      d="M43 64h41v5H43zM236 64h41v5h-41zM91 50h138v3H91zM108 32h104v3H108zM122 15h76v3H122Z"
      fill={ink.leafDark}
    />
    <path d="M58 161 262 131M58 109 262 82" stroke={ink.sootDark} strokeWidth="3" />
    <path d="M58 149 262 119M58 98 262 71" stroke={ink.stone} strokeWidth="2.5" />
    <path d="M44 70h10v28H44zM267 70h9v29h-9z" fill={ink.stoneDark} />
    <path d="M61 79h14v4H61ZM243 90h16v4h-16Z" fill={ink.sootDark} />
    <Tree x={98} y={68} r={8} />
    <Tree x={222} y={68} r={7} />
    <Tree x={114} y={52} r={6} />
    <Tree x={198} y={52} r={6} />
  </>
)

const Davidwache = () => (
  <>
    <path d="M70 170V96h180v74z" fill={ink.brick} />
    <path d="M190 170V96h60v74z" fill={ink.brickDark} />
    <path d="M58 96 92 44h136l34 52z" fill={ink.brickDark} />
    <path d="M176 44h52l34 52h-72z" fill={ink.sootDark} />
    <path d="M104 170V72l8-8V50l10-6V32l14-10 14 10v12l10 6v14l8 8v98z" fill={ink.brickLight} />
    <path d="M136 22l14 10v12l10 6v14l8 8v98h-32z" fill={ink.brick} />
    <path
      d={
        grid(113, 80, 3, 1, 18, 0, 10, 15) +
        grid(113, 106, 3, 1, 18, 0, 10, 17) +
        grid(122, 54, 2, 1, 18, 0, 9, 14) +
        grid(79, 106, 1, 1, 0, 0, 14, 17) +
        grid(182, 106, 3, 1, 22, 0, 13, 17) +
        grid(79, 136, 1, 1, 0, 0, 14, 20) +
        grid(195, 136, 2, 1, 28, 0, 13, 20)
      }
      fill={ink.stone}
    />
    <path d="M196 78h14v14h-14zM224 78h14v14h-14z" fill={ink.stone} />
    <path d="M124 170v-26a12 12 0 0 1 24 0v26z" fill={ink.line} />
    <path d="M104 99h64v4h-64zM70 130h180v3H70z" fill={ink.stone} />
    <path d="M152 134h34v13h-34z" fill={ink.waterDeep} />
    <text
      x="169"
      y="143.5"
      textAnchor="middle"
      fontFamily="'Archivo Variable', sans-serif"
      fontWeight="700"
      fontSize="7.4"
      fill={ink.white}
    >
      POLIZEI
    </text>
    <path d="M206 44V26h12v18z" fill={ink.brick} />
    <path d="M62 94h42v5H62zM168 94h93v5h-93Z" fill={ink.sootDark} />
    <path
      d="M112 51h48M107 74h58M121 44h30M104 126h64"
      fill="none"
      stroke={ink.stoneMid}
      strokeWidth="2.5"
    />
    <circle cx="136" cy="36" r="5" fill={ink.stone} />
    <circle cx="136" cy="36" r="3" fill={ink.line} />
    <path
      d={
        grid(115, 82, 3, 1, 18, 0, 6, 11) +
        grid(115, 108, 3, 1, 18, 0, 6, 13) +
        grid(81, 108, 1, 2, 0, 30, 10, 12) +
        grid(184, 108, 3, 1, 22, 0, 9, 13) +
        grid(200, 81, 2, 1, 28, 0, 6, 11)
      }
      fill={ink.line}
    />
    <path d="M195 77l8-8 8 8zM223 77l8-8 8 8z" fill={ink.stone} />
    <path d="M69 163h52v7H69zM151 163h100v7H151Z" fill={ink.brickDark} />
    <path d="M124 148h24m-12 0v22" stroke={ink.stone} strokeWidth="2" />
    <path d="M203 26h18v5h-18Z" fill={ink.brickDark} />
  </>
)

const Guitarist = () => (
  <g>
    <path d="M-9-101q-2-12 9-12t9 11l-3 7H-5zM-14 0l5-45-5-31 6-12H7l10 19 8-7M-9-43l18-1 6 44M-3-43 0-24 3-44M-14-77l-7 16 13 6" />
    <path
      d="M-12-52q-9-2-3-11l7-1q0-9 10-5l4 4 25-16 3 4L8-60q4 9-4 9-3 0-7 5-12 8-12-4Z"
      fill={ink.line}
      strokeWidth="2.8"
    />
    <circle cx="-4" cy="-57" r="2.5" stroke="none" fill={ink.steel} />
  </g>
)

const BeatlesPlatz = () => (
  <>
    <path d="M0 170V83h42v28h22V76h31V59h34V96h44V84h58V68h57v37h32v65Z" fill={ink.brickLight} />
    <path d="M0 170v-60h77V88h37v13h86v17h53V93h67v77Z" fill={ink.brickDark} />
    <path d={grid(7, 119, 20, 1, 16, 0, 9, 14)} fill={ink.sky} />
    <ellipse cx="160" cy="160" rx="155" ry="25" fill={ink.line} />
    <g fill="none" stroke={ink.soot} strokeWidth="1.5">
      {[136, 112, 86, 62].map((r) => (
        <ellipse key={r} cx="160" cy="160" rx={r} ry={r * 0.15} />
      ))}
    </g>
    <ellipse cx="160" cy="160" rx="34" ry="5" fill={ink.magenta} />
    <g fill="none" stroke={ink.white} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      {/* One figure only: how many stand on the square is the question. */}
      <g transform="translate(112 164) scale(1.35)">
        <Guitarist />
      </g>
      <path
        d="M186 118v36m76-36v36M174 116h24m52 0h24M178 101h16m60 0h16M206 104l-14-16m50 16 14-16"
        strokeWidth="3"
      />
      <path d="M204 104h40v14h-40z" fill={ink.brick} strokeWidth="3" />
      <circle cx="224" cy="138" r="21" fill={ink.line} />
    </g>
  </>
)

const StarClub = () => (
  <>
    <path d="M0 170V54h72v116zM248 170V40h72v130z" fill={ink.brickDark} />
    <path
      d={grid(10, 66, 4, 4, 15, 25, 9, 15) + grid(258, 54, 4, 5, 15, 23, 9, 14)}
      fill={ink.sky}
    />
    <path d="M80 170V44l80-30 80 30v126z" fill={ink.line} />
    <path
      d="M80 170V44l80-30 80 30v126"
      fill="none"
      stroke={ink.white}
      strokeWidth="2.500"
      strokeDasharray="7 6"
    />
    <path
      d="M160 34l7.400 15.700 17.300 2.200-12.700 11.900 3.300 17.100-15.300-8.400-15.300 8.400 3.300-17.100-12.700-11.900 17.300-2.200z"
      fill={ink.sky}
    />
    <path d="M96 94h128v24H96z" fill="none" stroke={ink.magenta} strokeWidth="3" />
    <text
      x="160"
      y="112"
      textAnchor="middle"
      fontFamily="'Archivo Variable', sans-serif"
      fontWeight="800"
      fontSize="16"
      letterSpacing="1.500"
      fill={ink.white}
    >
      STAR-CLUB
    </text>
    <path
      d="M108 170v-36h26v36zM147 170v-36h26v36zM186 170v-36h26v36z"
      fill="none"
      stroke={ink.white}
      strokeWidth="2"
      strokeDasharray="5 5"
    />
    <path d="M0 52h72v5H0zM248 38h72v5h-72zM0 114h72v3H0zM248 96h72v3h-72z" fill={ink.brickLight} />
    <path d="M12 52V35h14v17M284 38V21h15v17" fill={ink.brickDark} />
    <path d="M87 52 160 25 233 52" stroke={ink.magenta} strokeWidth="3" fill="none" />
    <path
      d={
        grid(97, 61, 4, 1, 8, 0, 3, 3) +
        grid(196, 61, 4, 1, 8, 0, 3, 3) +
        grid(97, 77, 4, 1, 8, 0, 3, 3) +
        grid(196, 77, 4, 1, 8, 0, 3, 3)
      }
      fill={ink.sky}
    />
    <path d="M95 121h130l7 7H88Z" fill={ink.magenta} />
    <path d="M88 128h144v3H88Z" fill={ink.white} />
    <path d="M154 170v-28h12v28" fill={ink.brickDark} />
  </>
)

const Palm = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M-3 0q3 ${-h / 2} 0 ${-h}h5q3 ${h / 2} 0 ${h}z`} fill={ink.soot} />
    <path
      d={`M0 ${-h}q-18-20-36 2 18-8 36-2zM0 ${-h}q18-20 36 2-18-8-36-2zM0 ${-h}q-24-2-28 22 10-16 28-22zM0 ${-h}q24-2 28 22-10-16-28-22zM0 ${-h}q-8-24-24-24 16 6 24 24zM0 ${-h}q8-24 24-24-16 6-24 24z`}
      fill={ink.copperDark}
    />
  </g>
)

const ParkFiction = () => (
  <>
    {/* The lawn is a plain slope: what its outline looks like is the question. */}
    <g stroke={ink.waterDeep} fill="none" strokeWidth="4">
      <path d="M22 132V62M52 132V62M10 62h92M37 62V40l65 22M37 40 10 62M22 100l30-24M52 100 22 76" />
      <path d="M232 132V54M262 132V54M218 54h96M247 54V30l67 24M247 30l-29 24M232 98l30-26M262 98l-30-26" />
    </g>
    <path d="M0 132h320v38H0z" fill={ink.water} />
    <path d="M-32 170Q160 126 352 170Z" fill={ink.leaf} />
    <path d="M-32 170Q160 146 352 170Z" fill={ink.leafDark} />
    <path d="M11 63h22v11H11zM219 54h23v12h-23z" fill={ink.waterDeep} />
    <path
      d="M82 63v40l-3 5h6M291 54v37l-3 5h6"
      stroke={ink.waterDeep}
      strokeWidth="2"
      fill="none"
    />
    <path d="M12 123h76l-7 9H19Z" fill={ink.line} />
    <path d="M24 111h16v12H24zM44 114h18v9H44z" fill={ink.brick} />
    <path d="M28 105h7v6h-7zM65 115h13v8H65z" fill={ink.white} />
    <Palm x={112} y={156} h={72} />
    <Palm x={160} y={160} h={104} />
    <Palm x={206} y={156} h={82} />
  </>
)

export const landmarkArt: Record<string, () => ReactNode> = {
  rathaus: Rathaus,
  'st-nikolai': StNikolai,
  deichstrasse: Deichstrasse,
  speicherstadt: Speicherstadt,
  wasserschloss: Wasserschloss,
  chilehaus: Chilehaus,
  elbphilharmonie: Elbphilharmonie,
  michel: Michel,
  'rickmer-rickmers': RickmerRickmers,
  landungsbruecken: Landungsbruecken,
  'alter-elbtunnel': AlterElbtunnel,
  fischauktionshalle: Fischauktionshalle,
  'planten-un-blomen': PlantenUnBlomen,
  'gruener-bunker': GruenerBunker,
  davidwache: Davidwache,
  'beatles-platz': BeatlesPlatz,
  'star-club': StarClub,
  'park-fiction': ParkFiction,
}

/** Stops that stand on the water rather than on a street. */
export const onWater = new Set([
  'deichstrasse',
  'speicherstadt',
  'wasserschloss',
  'elbphilharmonie',
  'rickmer-rickmers',
  'landungsbruecken',
  'fischauktionshalle',
])
