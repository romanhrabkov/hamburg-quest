import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Hamburg Quest',
    short_name: 'Hamburg Quest',
    description: 'Self-guided walks past Hamburg landmarks, with a challenge at every stop.',
    start_url: '/explore',
    display: 'standalone',
    background_color: '#f6cf56',
    theme_color: '#f6cf56',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
