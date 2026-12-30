'use client'

import clsx from 'clsx'
import { BookOpen, Info, Map } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const items = [
  { href: '/explore', label: 'Explore', icon: Map, active: ['/explore', '/quests'] },
  { href: '/logbook', label: 'Logbook', icon: BookOpen, active: ['/logbook'] },
  { href: '/about', label: 'About', icon: Info, active: ['/about'] },
]

function useIsActive() {
  const pathname = usePathname()
  return (prefixes: string[]) => prefixes.some((prefix) => pathname.startsWith(prefix))
}

/**
 * An H drawn as a gatehouse, with a map pin between the towers. It nods to the castle in
 * Hamburg's arms but is not a copy: only public bodies may use the arms or a lookalike.
 * Keep the paths in step with `public/icon.svg` and `src/app/icon.svg`.
 */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight [font-stretch:120%]">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          d="M2.500 1.500h27V16c0 7.500-5.200 12-13.500 15C7.700 28 2.500 23.500 2.500 16z"
          fill="#c8102e"
        />
        <path
          d="M7 7h1.750v2h1.500V7H12v8h8V7h1.750v2h1.500V7H25v16h-5.500v-1.500a3.500 3.500 0 0 0-7 0V23H7z"
          fill="#ffffff"
        />
        <path d="M16 12.500l-2.300-3.400a2.800 2.800 0 1 1 4.600 0z" fill="#f6cf56" />
      </svg>
      Hamburg Quest
    </span>
  )
}

export function SiteHeader() {
  const isActive = useIsActive()
  return (
    <header className="border-rule h-header sticky top-0 z-30 border-b bg-white">
      <div className="flex h-full items-center justify-between px-4 lg:px-6">
        <Link href="/" className="-mx-1 px-1 py-2">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full">
            {items.map(({ href, label, active }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(active) ? 'page' : undefined}
                  className="hover:bg-mist aria-[current=page]:border-magenta flex h-full items-center border-b-4 border-transparent px-5 pt-1 font-semibold"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export function TabBar() {
  const isActive = useIsActive()
  return (
    <nav
      aria-label="Main"
      className="border-rule fixed inset-x-0 bottom-0 z-30 border-t bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="h-tabs grid grid-cols-3">
        {items.map(({ href, label, icon: Icon, active }) => {
          const current = isActive(active)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? 'page' : undefined}
                className={clsx(
                  'flex h-full flex-col items-center justify-center gap-0.5 border-t-3 text-sm font-semibold transition-colors duration-(--motion-state)',
                  current ? 'border-magenta text-magenta' : 'text-slate border-transparent',
                )}
              >
                <Icon aria-hidden="true" className="size-5" />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
