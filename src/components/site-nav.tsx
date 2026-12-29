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

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight [font-stretch:120%]">
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <path d="M0 0h32v32H0z" fill="#10222f" />
        <path d="M7 6h5v8h8V6h5v20h-5v-8h-8v8H7z" fill="#f6cf56" />
        <path d="M0 28h32v4H0z" fill="#b0125b" />
      </svg>
      Hamburg Quest
    </span>
  )
}

export function SiteHeader() {
  const isActive = useIsActive()
  return (
    <header className="border-ink h-header sticky top-0 z-30 border-b-2 bg-white">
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
      className="border-ink fixed inset-x-0 bottom-0 z-30 border-t-2 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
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
                  'flex h-full flex-col items-center justify-center gap-0.5 border-t-4 text-sm font-semibold',
                  current ? 'border-magenta text-ink' : 'text-slate border-transparent',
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
