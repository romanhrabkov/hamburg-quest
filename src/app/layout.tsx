import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/source-serif-4/wght.css'
import '@fontsource-variable/source-serif-4/wght-italic.css'
import './globals.css'
import { StorageNotice } from '@/components/storage-notice'
import { DemoBar } from '@/components/demo-bar'
import { ServiceWorker } from '@/components/service-worker'
import { SiteHeader, TabBar } from '@/components/site-nav'

const description =
  'Three self-guided walks past 18 Hamburg landmarks, with a story and a small challenge at every stop. No account, no tracking, and a simulated walk to try from anywhere.'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'http://localhost:3000'),
  ),
  title: { default: 'Hamburg Quest', template: '%s | Hamburg Quest' },
  description,
  applicationName: 'Hamburg Quest',
  openGraph: { title: 'Hamburg Quest', description, type: 'website', locale: 'en' },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f6cf56',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col pb-[calc(var(--spacing-tabs)+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#content"
          className="bg-ink sr-only z-50 px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <DemoBar />
        <StorageNotice />
        {children}
        <TabBar />
        <ServiceWorker />
      </body>
    </html>
  )
}
