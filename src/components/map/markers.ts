import { routeColours, seamarkNames, seamarkPaths, seamarkTextY } from '@/components/seamark'
import type { StopStatus } from '@/lib/progress'
import type { Quest, Stop } from '@/lib/types'

const SVG = 'http://www.w3.org/2000/svg'

function seamark(quest: Quest) {
  const svg = document.createElementNS(SVG, 'svg')
  svg.setAttribute('viewBox', '0 0 32 32')
  svg.setAttribute('aria-hidden', 'true')
  const shape = document.createElementNS(SVG, 'path')
  shape.setAttribute('class', 'shape')
  shape.setAttribute('d', seamarkPaths[quest.seamark])
  svg.append(shape)
  return svg
}

function mapButton(className: string, name: string, onSelect: (event: MouseEvent) => void) {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = className
  if (name) button.setAttribute('aria-label', name)
  button.addEventListener('click', onSelect)
  return button
}

function plate(...content: (Node | string)[]) {
  const span = document.createElement('span')
  span.className = 'plate'
  span.append(...content)
  return span
}

/** A real button, so markers can be reached and pressed from the keyboard. */
export function createStopMarker(quest: Quest, stop: Stop, onSelect: () => void) {
  const button = mapButton('marker', '', onSelect)
  const svg = seamark(quest)
  const number = document.createElementNS(SVG, 'text')
  number.setAttribute('x', '16')
  number.setAttribute('y', String(seamarkTextY[quest.seamark]))
  number.setAttribute('text-anchor', 'middle')
  number.textContent = String(quest.stops.indexOf(stop) + 1)
  svg.append(number)

  const label = document.createElement('span')
  label.className = 'label'
  label.textContent = stop.name
  label.setAttribute('aria-hidden', 'true')
  button.style.setProperty('--route', routeColours[quest.seamark].line)
  button.append(svg, ' ', label)
  return button
}

/** The start of a route, with its name. Shown instead of numbers on the overview. */
export function createRouteLabel(quest: Quest, onSelect: (event: MouseEvent) => void) {
  const name = `${quest.title}, ${seamarkNames[quest.seamark]}, starts at ${quest.stops[0]!.name}`
  const button = mapButton('route-label', name, onSelect)
  const mark = seamark(quest)
  mark.setAttribute('fill', routeColours[quest.seamark].label)
  button.append(plate(quest.title, mark))
  return button
}

/** Several stops that would overlap at this scale. Pressing it zooms in until they separate. */
export function createCluster(text: string, names: string[], onSelect: (e: MouseEvent) => void) {
  const button = mapButton('cluster', `${text}: ${names.join(', ')}. Show these stops`, onSelect)
  button.append(plate(text))
  return button
}

/** Marks the viewpoint of a landmark that is best seen from somewhere else. */
export function createStandHere(quest: Quest, place: string) {
  const outer = document.createElement('div')
  outer.style.pointerEvents = 'none'
  outer.style.zIndex = '3'
  const sign = document.createElement('div')
  sign.className = 'stand-here'
  sign.style.setProperty('--route', routeColours[quest.seamark].line)
  const text = document.createElement('span')
  text.textContent = 'Stand here'
  const where = document.createElement('span')
  where.className = 'where'
  where.textContent = place
  sign.append(plate(text, where))
  outer.append(sign)
  return outer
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
