import { ink } from './ink'
import { landmarkArt, onWater } from './landmarks'

const waves = 'M12 184h38M74 190h26M132 182h44M206 190h32M262 183h40'

/** One landmark, framed as a view from a sea chart. Decorative by design. */
export function LandfallView({
  stopId,
  className,
  crop = false,
}: {
  stopId: string
  className?: string
  crop?: boolean
}) {
  const Art = landmarkArt[stopId]
  if (!Art) return null
  const water = onWater.has(stopId)
  // The Old Elbe Tunnel runs below the river, so its view is a section through the ground.
  const underground = stopId === 'alter-elbtunnel'
  return (
    <svg
      viewBox="0 -30 320 230"
      preserveAspectRatio={crop ? 'xMidYMax slice' : 'xMidYMax meet'}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M-600-200h1520v372h-1520z" fill={underground ? ink.sootDark : ink.sky} />
      <path
        d="M-600 170h1520v60h-1520z"
        fill={underground ? ink.line : water ? ink.water : ink.stoneDark}
      />
      {underground && (
        <>
          <path d="M-600-200h1520V6h-1520z" fill={ink.water} />
          <path d="M-600 6h1520v5h-1520z" fill={ink.stoneDark} />
          <path
            d="M20-14h38M96-6h28M150-18h44M214-6h34M262-15h40"
            stroke={ink.waterLight}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      )}
      {/* Extend the landscape beyond its 320-unit elevation only in standalone views. */}
      {stopId === 'park-fiction' && <path d="M-600 132H920V170H-600Z" fill={ink.water} />}
      <Art />
      {water && <path d={waves} stroke={ink.waterLight} strokeWidth="2.5" strokeLinecap="round" />}
    </svg>
  )
}

/** Left to right as seen from the river, looking north. Heights are indicative. */
const skyline: { id: string; x: number; scale: number; y?: number }[] = [
  { id: 'park-fiction', x: -70, scale: 0.62 },
  { id: 'fischauktionshalle', x: 88, scale: 0.56 },
  { id: 'gruener-bunker', x: 262, scale: 0.5 },
  { id: 'landungsbruecken', x: 408, scale: 0.72 },
  { id: 'michel', x: 560, scale: 1.12 },
  { id: 'rickmer-rickmers', x: 836, scale: 0.7, y: 34 },
  { id: 'rathaus', x: 1408, scale: 0.72 },
  { id: 'elbphilharmonie', x: 960, scale: 1.24 },
  { id: 'st-nikolai', x: 1190, scale: 1.12 },
  { id: 'speicherstadt', x: 1622, scale: 0.74 },
  { id: 'chilehaus', x: 1850, scale: 0.72 },
]

const ashore = [
  'gruener-bunker',
  'michel',
  'st-nikolai',
  'rathaus',
  'chilehaus',
  'park-fiction',
  'fischauktionshalle',
  'landungsbruecken',
  'speicherstadt',
  'elbphilharmonie',
]

export function Skyline({ className }: { className?: string }) {
  const landmark = (id: string) => {
    const place = skyline.find((entry) => entry.id === id)!
    const Art = landmarkArt[id]!
    return (
      <g
        key={id}
        transform={`translate(${place.x} ${300 + (place.y ?? 0) - 170 * place.scale}) scale(${place.scale})`}
      >
        <Art />
      </g>
    )
  }
  return (
    <svg
      viewBox="0 0 2090 400"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle className="harbour-sun" cx="1020" cy="142" r="79" fill={ink.skyPale} />
      <g className="harbour-gulls" fill={ink.line}>
        <path d="M862 102q17-6 28 3 8-14 28-14-17 5-26 21-12-10-30-10Z" />
        <path d="M923 68q12-4 20 4 9-9 22-6-12 1-22 11-7-8-20-9Z" />
        <path d="M934 119q11-7 20-2 5-9 17-11-10 5-15 16-10-5-22-3Z" />
      </g>
      <path d="M-2000 300h6000v100h-6000z" fill={ink.water} />
      {ashore.map(landmark)}
      <path d="M-2000 300h6000v7h-6000z" fill={ink.line} />
      <path d="M-2000 346h6000v54h-6000z" fill={ink.waterDeep} />
      <g className="harbour-ship">
        <path
          className="harbour-wake"
          d="M1010 332l152 2-152 3ZM1060 340l67 2-67 2Z"
          fill={ink.glass}
        />
        {landmark('rickmer-rickmers')}
      </g>
      <path
        className="harbour-ripples"
        d="M60 326h120M300 334h70M470 322h150M720 336h90M900 324h170M1180 334h80M1330 322h130M1560 332h110M1780 324h120M150 368h160M480 378h90M700 366h180M1010 380h90M1240 368h150M1500 380h120M1720 366h160"
        stroke={ink.waterLight}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}
