import { useState } from 'react'

/** Interpretive detail, drawn in the same flat colours as the stop illustration. */
export function Medallion({ description }: { description: string }) {
  const [zoom, setZoom] = useState(false)
  return (
    <button
      type="button"
      className="bg-water-pale rounded-panel block w-full px-3 pt-3 pb-2.5 text-center font-semibold"
      onClick={() => setZoom(!zoom)}
      aria-label={zoom ? 'Show full medallion' : 'Enlarge medallion'}
    >
      <svg
        role="img"
        aria-label={description}
        className="h-48 w-full"
        viewBox={zoom ? '66 83 148 105' : '0 0 280 232'}
      >
        <g stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
          <circle cx="140" cy="146" r="82" fill="#f6cf56" />
          <circle cx="140" cy="146" r="73" fill="none" strokeWidth="1.5" />
          <path
            fill="currentColor"
            d="M140 80Q131 71 125 55L86 46 109 43 70 28 101 32 65 5Q112 16 132 38L132 21 146 16 158 24 145 24 151 38Q171 16 215 5L179 32 210 28 171 43 194 46 155 55Q149 71 140 80Z"
          />
          <path d="M86 151h108v32H86z" fill="#fff5ce" />
          <path d="M78 151l18-21h88l18 21z" fill="currentColor" />
          <path d="M132 135v-22h16v22m-19-22 11-27 11 27z" fill="#fff5ce" />
          <path d="M140 118v9M79 183h122" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${92 + i * 12} 177v-14a3 3 0 0 1 6 0v14z`} fill="currentColor" />
          ))}
        </g>
      </svg>
      <span className="text-sm underline underline-offset-4">
        {zoom ? 'Show full medallion' : 'Enlarge medallion'}
      </span>
    </button>
  )
}
