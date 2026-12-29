import { Eye } from 'lucide-react'
import type { Detail } from '@/lib/types'

/** Step one at every stop: find this one thing. */
export function DetailCard({
  detail,
  arrived,
  simulated,
}: {
  detail: Detail
  arrived: boolean
  simulated: boolean
}) {
  return (
    <section
      aria-labelledby="detail"
      className="border-ink flex gap-4 border-t-2 px-5 py-6 lg:px-7"
    >
      <Eye aria-hidden="true" className="text-magenta mt-0.5 size-6 shrink-0" />
      <div className="min-w-0">
        <h2 id="detail" className="text-xl">
          Find this
        </h2>
        <p className="story mt-1.5">{detail.where}</p>
        {arrived &&
          (simulated ? (
            <p className="border-ink mt-4 border-l-4 pl-3">
              <strong>If you were standing there:</strong> {detail.view}
            </p>
          ) : (
            <details className="mt-3">
              <summary className="flex min-h-11 cursor-pointer items-center font-semibold underline underline-offset-4">
                I can’t find it
              </summary>
              <p>{detail.hint}</p>
              <details className="mt-1">
                <summary className="flex min-h-11 cursor-pointer items-center font-semibold underline underline-offset-4">
                  Still nothing, or it is covered up
                </summary>
                <p>{detail.view}</p>
              </details>
            </details>
          ))}
      </div>
    </section>
  )
}
