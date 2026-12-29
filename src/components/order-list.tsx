import { ArrowDown, ArrowUp } from 'lucide-react'
import { useState } from 'react'
import { moveItem } from '@/lib/challenge'

export function OrderList({
  prompt,
  hint,
  value,
  onChange,
}: {
  prompt: string
  hint: string
  value: string[]
  onChange: (value: string[]) => void
}) {
  const [announcement, setAnnouncement] = useState('')
  const move = (from: number, to: number) => {
    onChange(moveItem(value, from, to))
    setAnnouncement(`${value[from]} is now number ${to + 1}`)
  }
  return (
    <fieldset>
      <legend>
        {prompt} <span className="text-slate">{hint}</span>
      </legend>
      <ol className="mt-4 flex flex-col gap-2">
        {value.map((item, i) => (
          <li key={item} className="border-ink flex items-stretch border-2 bg-white">
            <span className="flex flex-1 items-center gap-3 px-3 py-2 font-semibold">
              <span aria-hidden="true" className="text-slate tabular-nums">
                {i + 1}
              </span>
              {item}
            </span>
            {([-1, 1] as const).map((step) => {
              const Icon = step === -1 ? ArrowUp : ArrowDown
              const blocked = i + step < 0 || i + step >= value.length
              return (
                <button
                  key={step}
                  type="button"
                  aria-label={`Move ${item} ${step === -1 ? 'up' : 'down'}`}
                  aria-disabled={blocked}
                  onClick={() => !blocked && move(i, i + step)}
                  className="border-rule hover:bg-mist aria-disabled:text-rule grid min-h-12 w-11 place-items-center border-l aria-disabled:hover:bg-white"
                >
                  <Icon aria-hidden="true" className="size-5" />
                </button>
              )
            })}
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </fieldset>
  )
}
