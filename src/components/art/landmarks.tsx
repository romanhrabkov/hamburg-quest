import type { ReactNode } from 'react'
import { arches, grid, ink } from './ink'

/**
 * Elevations of the eighteen stops, drawn like the "views" printed on old sea
 * charts so sailors could recognise a coast. Each drawing is 320 wide and
 * stands on y = 170.
 */

const Rathaus = () => (
  <>
    <path d="M30 104h260v66H30z" fill={ink.stone} />
    <path d="M206 104h84v66h-84z" fill={ink.stoneMid} />
    <path d="M22 104 38 74h244l16 30z" fill={ink.copper} />
    <path d="M176 74h106l16 30H176z" fill={ink.copperDark} />
    <path
      d="M52 104V84l9-13 9 13v20zM88 104V84l9-13 9 13v20zM214 104V84l9-13 9 13v20zM250 104V84l9-13 9 13v20z"
      fill={ink.stone}
    />
    <path d={grid(58, 88, 2, 1, 36, 0, 6, 9) + grid(220, 88, 2, 1, 36, 0, 6, 9)} fill={ink.line} />
    <path d={arches(38, 134, 6, 17, 9, 19) + arches(194, 134, 6, 17, 9, 19)} fill={ink.line} />
    <path d={arches(38, 164, 6, 17, 9, 18) + arches(194, 164, 6, 17, 9, 18)} fill={ink.line} />
    <path d="M30 138h260v3H30z" fill={ink.stoneDark} />
    <path d="M140 52h40v118h-40z" fill={ink.stone} />
    <path d="M164 52h16v118h-16z" fill={ink.stoneMid} />
    <path d="M136 50h48v5h-48z" fill={ink.stoneDark} />
    <circle cx="160" cy="68" r="8" fill={ink.white} stroke={ink.line} strokeWidth="1.5" />
    <path d="M160 62v6h4" fill="none" stroke={ink.line} strokeWidth="1.5" />
    <path d="M151 79l9 5 9-5-9 10z" fill={ink.line} />
    <circle cx="160" cy="93" r="4" fill="#f6cf56" stroke={ink.line} />
    <path d={arches(147, 104, 2, 16, 10, 20)} fill={ink.line} />
    <path d="M150 170v-24a10 10 0 0 1 20 0v24z" fill={ink.line} />
    <path d="M140 50l5-14h30l5 14z" fill={ink.copper} />
    <path d="M147 36V26h26v10z" fill={ink.copperDark} />
    <path d="M149 26q3-9 9-13L160 1l2 12q6 4 9 13z" fill={ink.copper} />
    <path d="M160 1l2 12q6 4 9 13h-11z" fill={ink.copperDark} />
  </>
)

const StNikolai = () => (
  <>
    <path
      d="M196 170v-52l10-12 10 12v52zM230 170v-40l9-10 9 10v40zM262 170v-26h16v26z"
      fill={ink.soot}
    />
    <path d={arches(201, 162, 1, 0, 10, 34) + arches(234, 162, 1, 0, 10, 24)} fill={ink.sky} />
    <path d="M118 74h58v96h-58z" fill={ink.soot} />
    <path d="M152 74h24v96h-24z" fill={ink.sootDark} />
    <path d="M112 170v-78l6-14 6 14v78zM170 170v-78l6-14 6 14v78z" fill={ink.sootDark} />
    <path d={arches(130, 118, 2, 18, 13, 34)} fill={ink.sky} />
    <path d="M136 118V92M155 118V92" stroke={ink.soot} strokeWidth="2" />
    <path d="M136 170v-26l11-14 11 14v26z" fill={ink.line} />
    <path d="M124 74l5-22h36l5 22z" fill={ink.soot} />
    <path d="M148 52h17l5 22h-22z" fill={ink.sootDark} />
    <path d={arches(135, 71, 2, 13, 9, 15)} fill={ink.sky} />
    <path d="M128 52v-16l3-6 3 6v16zM160 52v-16l3-6 3 6v16z" fill={ink.sootDark} />
    <path d="M133 52 147-22l14 74z" fill={ink.soot} />
    <path d="M147-22l14 74h-14z" fill={ink.sootDark} />
    <path d="M141 40h12M142 30h10M144 20h7M145 8h4" stroke={ink.sky} strokeWidth="2.4" />
  </>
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
        grid(28, 98, 3, 3, 13, 21, 8, 13) +
        grid(83, 84, 4, 4, 12, 21, 7, 13) +
        grid(143, 82, 4, 4, 12, 21, 7, 13) +
        grid(203, 94, 3, 3, 13, 21, 8, 13) +
        grid(255, 86, 3, 4, 14, 21, 9, 13)
      }
      fill={ink.stone}
    />
    <path d={grid(83, 84, 4, 4, 12, 21, 7, 13)} fill={ink.line} />
    <path
      d="M42 76h8v11h-8zM99 60h10v12H99zM159 58h10v13h-10zM216 72h8v11h-8zM268 64h10v12h-10z"
      fill={ink.line}
    />
    <path d="M46 58v-7h9M164 40v-6h9M220 60v-7h9" fill="none" stroke={ink.line} strokeWidth="2" />
  </>
)

const Speicherstadt = () => (
  <>
    <path d="M8 170V70h122v100z" fill={ink.brick} />
    <path d="M190 170V70h122v100z" fill={ink.brickDark} />
    <path d="M8 70 20 52h98l12 18zM190 70l12-18h98l12 18z" fill={ink.copper} />
    <path d="M22 70V42l15-16 15 16v28zM86 70V42l15-16 15 16v28z" fill={ink.brickLight} />
    <path d="M204 70V42l15-16 15 16v28zM268 70V42l15-16 15 16v28z" fill={ink.brick} />
    <path d="M37 26V8l5 13zM101 26V8l5 13zM219 26V8l5 13zM283 26V8l5 13z" fill={ink.copperDark} />
    <path
      d={grid(31, 46, 2, 1, 64, 0, 12, 118) + grid(213, 46, 2, 1, 64, 0, 12, 118)}
      fill={ink.copperDark}
    />
    <path
      d={grid(31, 60, 2, 5, 64, 21, 12, 2) + grid(213, 60, 2, 5, 64, 21, 12, 2)}
      fill={ink.stone}
    />
    <path
      d={
        arches(14, 96, 1, 0, 10, 16) +
        [96, 122, 148]
          .map(
            (y) =>
              arches(14, y, 1, 0, 9, 17) +
              arches(52, y, 3, 13, 9, 17) +
              arches(114, y, 1, 0, 9, 17),
          )
          .join('') +
        [96, 122, 148]
          .map(
            (y) =>
              arches(196, y, 1, 0, 9, 17) +
              arches(234, y, 3, 13, 9, 17) +
              arches(297, y, 1, 0, 9, 17),
          )
          .join('')
      }
      fill={ink.line}
    />
    <path d="M122 152q38-26 76 0v8q-38-26-76 0z" fill={ink.line} />
    <path d="M122 148q38-26 76 0" fill="none" stroke={ink.line} strokeWidth="1.5" />
    <path
      d="M136 153v-12M148 148v-12M160 146v-12M172 148v-12M184 153v-12"
      stroke={ink.line}
      strokeWidth="1.5"
    />
    <path
      d="M37 26h12v5M101 26h12v5M219 26h12v5M283 26h12v5"
      fill="none"
      stroke={ink.line}
      strokeWidth="2"
    />
  </>
)

const Wasserschloss = () => (
  <>
    <path d="M0 170V48h52l24 22v100z" fill={ink.brickDark} />
    <path d="M320 170V48h-52l-24 22v100z" fill={ink.brickDark} />
    <path d="M0 48 6 34h40l6 14zM320 48l-6-14h-40l-6 14z" fill={ink.copperDark} />
    <path
      d={grid(8, 62, 3, 5, 16, 21, 9, 13) + grid(271, 62, 3, 5, 16, 21, 9, 13)}
      fill={ink.line}
    />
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
  </>
)

/** Window bands that shrink towards the edges, as the two fronts recede. */
function prowWindows(edgeTop: number, side: -1 | 1): string {
  let d = ''
  const at = (t: number, row: number) => {
    const top = 26 + (edgeTop - 26) * t
    return top + ((170 - top) * (row + 0.35)) / 9
  }
  for (let row = 0; row < 9; row++) {
    for (let column = 0; column < 11; column++) {
      const t0 = 0.06 + column * 0.085
      const t1 = t0 + 0.05
      const x0 = 160 + side * 142 * t0
      const x1 = 160 + side * 142 * t1
      const h = 9 - 3 * t0
      d += `M${x0.toFixed(1)} ${at(t0, row).toFixed(1)}L${x1.toFixed(1)} ${at(t1, row).toFixed(1)}v${h.toFixed(1)}L${x0.toFixed(1)} ${(at(t0, row) + h).toFixed(1)}z`
    }
  }
  return d
}

const Chilehaus = () => (
  <>
    <path d="M160 26 18 78v92h142z" fill={ink.brick} />
    <path d="M160 26l142 52v92H160z" fill={ink.brickDark} />
    <path d={prowWindows(78, -1)} fill={ink.stone} />
    <path d={prowWindows(78, 1)} fill={ink.stoneDark} />
    <path d="M160 14 10 72v7l150-54 150 54v-7z" fill={ink.copperDark} />
    <path d="M160 50 14 98v4l146-46 146 46v-4z" fill={ink.brickDark} />
    <path d="M160 14v156" stroke={ink.line} strokeWidth="2.5" />
    <path d="M132 170v-20a28 20 0 0 1 56 0v20z" fill={ink.line} opacity=".85" />
  </>
)

const Elbphilharmonie = () => (
  <>
    <path d="M62 112h196v58H62z" fill={ink.brick} />
    <path d="M206 112h52v58h-52z" fill={ink.brickDark} />
    <path d={grid(70, 120, 17, 5, 11, 9.5, 3.4, 4.4)} fill={ink.line} />
    <path d="M66 105h188v7H66z" fill={ink.line} />
    <path
      d="M62 105V26q22 34 44 14Q124 8 146 34q22 26 44 4 20-26 40-6 14 14 28-24v97z"
      fill={ink.glass}
    />
    <path d="M206 105V28q12-6 24 4 14 14 28-24v97z" fill={ink.glassDark} />
    <path d={grid(68, 58, 12, 5, 11.6, 9.4, 7, 5.4)} fill={ink.waterDeep} opacity=".55" />
    <path d={grid(210, 58, 4, 5, 11.6, 9.4, 7, 5.4)} fill={ink.waterDeep} opacity=".8" />
    <path
      d="M80 78q5-9 10 0v5q-5-6-10 0zM126 60q5-9 10 0v5q-5-6-10 0zM161 88q5-9 10 0v5q-5-6-10 0zM184 60q5-9 10 0v5q-5-6-10 0zM114 97q5-9 10 0v5q-5-6-10 0z"
      fill={ink.white}
    />
    <path
      d="M62 26q22 34 44 14Q124 8 146 34q22 26 44 4 20-26 40-6 14 14 28-24"
      fill="none"
      stroke={ink.white}
      strokeWidth="3"
    />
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
    <circle cx="151" cy="107" r="12" fill={ink.line} />
    <circle cx="151" cy="107" r="9.5" fill={ink.white} />
    <path d="M151 100v7l5 3" fill="none" stroke={ink.line} strokeWidth="1.8" />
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
    <path d="M18 122q8 32 26 44h226q22-14 32-42l-34 4H52z" fill={ink.copperDark} />
    <path d="M29 146q6 13 15 20h226q12-8 19-20z" fill={ink.brick} />
    <path d="M22 130q130 10 276 0l-1 5q-140 8-273 0z" fill={ink.white} />
    <path d="M112 128v-9h34v9zM196 128v-9h34v9z" fill={ink.stone} />
    <path d="M12 118l10 4-2 8z" fill={ink.white} />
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
    <circle cx="283" cy="76" r="12" fill={ink.line} />
    <circle cx="283" cy="76" r="9.5" fill={ink.white} />
    <path d="M283 69v7l-5 3" fill="none" stroke={ink.line} strokeWidth="1.8" />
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
  </>
)

const AlterElbtunnel = () => (
  <>
    <path d="M0 116h320v84H0z" fill={ink.stoneMid} />
    <path d="M178 116h142v38q-60 10-142 0z" fill={ink.water} />
    <path d="M178 116h142v6H178z" fill={ink.waterLight} />
    <path d="M62 116h72v74H62z" fill={ink.stone} />
    <path d="M62 116h72v74H62z" fill="none" stroke={ink.line} strokeWidth="2.5" />
    <path d="M134 164h186v22H134z" fill={ink.white} />
    <path d="M134 164h186M134 186h186" stroke={ink.line} strokeWidth="2.5" />
    <path d={grid(142, 172, 15, 1, 12, 0, 6, 2)} fill={ink.sky} />
    <path d="M70 186l12-14h-12zM70 172h0" fill={ink.stoneDark} />
    <path d="M100 116v50M114 116v50" stroke={ink.line} strokeWidth="1.5" />
    <path d="M97 166h20v20H97z" fill={ink.brick} />
    <path d="M101 170h12v12h-12z" fill={ink.sky} />
    <path d="M68 128l22 12-22 12 22 12-22 12 22 10" fill="none" stroke={ink.line} strokeWidth="2" />
    <path d="M224 186v-9a3 3 0 1 1 5 0v9zM240 186v-7a2.500 2.500 0 1 1 4 0v7z" fill={ink.line} />
    <path d="M42 70h112v46H42z" fill={ink.stone} />
    <path d="M116 70h38v46h-38z" fill={ink.stoneMid} />
    <path d="M36 66h124v5H36z" fill={ink.stoneDark} />
    <path d={arches(52, 116, 3, 34, 24, 34)} fill={ink.line} />
    <path d="M50 66q4-46 48-52 44 6 48 52z" fill={ink.copper} />
    <path d="M98 14q44 6 48 52H98z" fill={ink.copperDark} />
    <path
      d="M98 14Q74 30 72 66M98 14q24 16 26 52"
      fill="none"
      stroke={ink.copperLight}
      strokeWidth="1.5"
    />
    <path d="M91 14V4h14v10z" fill={ink.copperDark} />
    <path d="M98 4v-9" stroke={ink.line} strokeWidth="2" />
    <path
      d="M236 116q-4-8-8-10h66q-2 6-6 10zM248 106V94h22v12zM258 94V82"
      fill={ink.white}
      stroke={ink.line}
      strokeWidth="2"
    />
  </>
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
    <path d="M246 170V44h5v126z" fill={ink.stoneDark} />
    <path d="M232 50h33l-5 9h-23zM236 40h25l-3 6h-19zM247 40V-8h3v48z" fill={ink.soot} />
    <path d="M0 170v-20q40-26 92-14t96-4 132 10v28z" fill={ink.leafDark} />
    <Tree x={26} y={166} r={20} />
    <Tree x={62} y={168} r={15} />
    <Tree x={286} y={168} r={21} />
    <Tree x={218} y={168} r={13} />
    <path d="M70 170q90-26 180 0z" fill={ink.waterDeep} />
    <g fill="none" stroke={ink.white} strokeLinecap="round">
      <path d="M160 162V34" strokeWidth="4" />
      <path d="M160 40q-14 6-18 40M160 40q14 6 18 40" strokeWidth="2" />
      <path d="M150 162Q138 70 112 158M170 162q12-92 38 -4" strokeWidth="3" />
      <path d="M154 162q-8-60-22-2M166 162q8-60 22-2" strokeWidth="3" />
      <path d="M142 163Q118 100 94 162M178 163q24-63 48-1" strokeWidth="2.400" />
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
    <path d={grid(98, 88, 5, 4, 28, 20, 8, 8)} fill={ink.line} />
    <path d="M142 170v-22h36v22z" fill={ink.line} />
    <path d="M84 72 92 52h136l8 20zM100 52l8-18h104l8 18zM116 34l8-17h72l8 17z" fill={ink.stone} />
    <path d="M172 72V52h56l8 20zM172 52V34h40l8 18zM172 34V17h24l8 17z" fill={ink.stoneMid} />
    <path d="M58 156 262 128v7L58 163zM262 124 58 98v7l204 26z" fill={ink.leaf} />
    <g fill={ink.leaf}>
      <path d="M82 72q4-9 10-4 5-8 11-1 6-7 11 1 6-8 12 0 6-6 10 4zM166 72q4-9 10-4 5-8 11-1 6-7 11 1 6-8 12 0 6-6 14 4zM100 52q5-9 11-3 6-8 12 0 6-6 11 3zM176 52q5-9 11-3 6-8 12 0 6-6 14 3zM118 34q5-9 11-2 6-8 12 2zM170 34q5-9 11-2 6-8 14 2z" />
    </g>
    <Tree x={134} y={18} r={8} />
    <Tree x={158} y={18} r={10} />
    <Tree x={184} y={18} r={8} />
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
        grid(182, 136, 3, 1, 22, 0, 13, 20)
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
  </>
)

const BeatlesPlatz = () => (
  <>
    <ellipse cx="160" cy="160" rx="150" ry="22" fill={ink.line} />
    <g fill="none" stroke={ink.soot} strokeWidth="1.500">
      <ellipse cx="160" cy="160" rx="128" ry="18" />
      <ellipse cx="160" cy="160" rx="104" ry="14" />
      <ellipse cx="160" cy="160" rx="80" ry="10.500" />
    </g>
    <ellipse cx="160" cy="160" rx="34" ry="5" fill={ink.magenta} />
    <g fill="none" stroke={ink.white} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M46 154l5-40-7-28 8-14h16l9 14-6 28 7 40M52 58a8 8 0 1 0 16 0 8 8 0 1 0-16 0M36 96l50-14" />
      <path d="M98 160l4-44-7-30 8-15h17l8 15-6 30 5 44M103 56a8 8 0 1 0 17 0 8 8 0 1 0-17 0M88 88l46 16" />
      <path d="M204 160l4-44-7-30 8-15h17l8 15-6 30 5 44M209 56a8 8 0 1 0 17 0 8 8 0 1 0-17 0M192 102l48-16" />
      <path d="M252 154l5-40-7-28 8-14h16l9 14-6 28 7 40M258 58a8 8 0 1 0 16 0 8 8 0 1 0-16 0M242 84l48 14" />
    </g>
    <g fill="none" stroke={ink.white} strokeWidth="4.500" strokeLinejoin="round">
      <path d="M155 64a7.500 7.500 0 1 0 15 0 7.500 7.500 0 1 0-15 0M150 116V90l8-13h10l8 13v26" />
      <ellipse cx="163" cy="132" rx="19" ry="17" />
      <path d="M134 112h20M172 112h20M130 98h22M176 98h22M140 112v36M186 112v36" />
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
    <g stroke={ink.waterDeep} fill="none" strokeWidth="4">
      <path d="M22 132V62M52 132V62M10 62h92M37 62V40l65 22M37 40 10 62M22 100l30-24M52 100 22 76" />
      <path d="M232 132V54M262 132V54M218 54h96M247 54V30l67 24M247 30l-29 24M232 98l30-26M262 98l-30-26" />
    </g>
    <path d="M0 132h320v38H0z" fill={ink.water} />
    <path d="M0 170v-20q22-16 44 0t44 0 44 0 44 0 44 0 44 0 44 0 44 0v20z" fill={ink.leaf} />
    <path d="M0 170v-8q22-16 44 0t44 0 44 0 44 0 44 0 44 0 44 0 44 0v8z" fill={ink.leafDark} />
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
