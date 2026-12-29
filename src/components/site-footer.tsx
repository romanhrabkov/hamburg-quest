import Link from 'next/link'
import { TextLink } from './ui'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <p>
          Map data ©{' '}
          <TextLink
            href="https://www.openstreetmap.org/copyright"
            className="hover:text-land"
            target="_blank"
            rel="noreferrer"
          >
            OpenStreetMap contributors
          </TextLink>
          , via Overture Maps.
        </p>
        <p>© 2025–2026 Roman Hrabkov. All rights reserved.</p>
        <p>
          <Link
            href="/about"
            className="decoration-magenta hover:text-land underline decoration-2 underline-offset-4"
          >
            Sources, privacy and limits
          </Link>
        </p>
      </div>
    </footer>
  )
}
