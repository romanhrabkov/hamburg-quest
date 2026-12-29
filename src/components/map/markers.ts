import { seamarkNames, seamarkPaths, seamarkTextY } from '@/components/seamark'
import type { StopStatus } from '@/lib/progress'
import type { Quest, Stop } from '@/lib/types'

const SVG = 'http://www.w3.org/2000/svg'

/** A real button, so markers can be reached and pressed from the keyboard. */
export function createStopMarker(quest: Quest, stop: Stop, onSelect: () => void) {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'marker'
  button.addEventListener('click', onSelect)

  const svg = document.createElementNS(SVG, 'svg')
  svg.setAttribute('viewBox', '0 0 32 32')
  svg.setAttribute('aria-hidden', 'true')
  const shape = document.createElementNS(SVG, 'path')
  shape.setAttribute('class', 'shape')
  shape.setAttribute('d', seamarkPaths[quest.seamark])
  const number = document.createElementNS(SVG, 'text')
  number.setAttribute('x', '16')
  number.setAttribute('y', String(seamarkTextY[quest.seamark]))
  number.setAttribute('text-anchor', 'middle')
  number.textContent = String(quest.stops.indexOf(stop) + 1)
  svg.append(shape, number)

  const label = document.createElement('span')
  label.className = 'label'
  label.textContent = stop.name
  label.setAttribute('aria-hidden', 'true')
  button.append(svg, ' ', label)
  return button
}

const statusText: Record<StopStatus, string> = {
  open: 'not visited',
  arrived: 'visited, challenge open',
  done: 'solved',
  skipped: 'skipped',
}

export function updateStopMarker(
  button: HTMLElement,
  quest: Quest,
  stop: Stop,
  status: StopStatus,
  current: boolean,
) {
  const number = quest.stops.indexOf(stop) + 1
  button.dataset.status = status
  button.setAttribute('aria-current', String(current))
  button.setAttribute(
    'aria-label',
    `${number} ${stop.name}, ${quest.title}, ${seamarkNames[quest.seamark]}, ${statusText[status]}`,
  )
}
