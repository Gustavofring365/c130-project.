import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LOS POLLOS HERMANOS — Aerospace Division',
  description: 'RC Lockheed C-130 Hercules 3000mm — Engineering Project. From blueprint to maiden flight.',
  keywords: ['RC aircraft', 'C-130 Hercules', 'foamboard', 'Pixhawk', 'engineering'],
  authors: [{ name: 'LPH Aerospace Division' }],
  openGraph: {
    title: 'LOS POLLOS HERMANOS — Aerospace Division',
    description: 'RC Lockheed C-130 Hercules 3000mm Engineering Project',
    type: 'website',
    images: [{ url: '/images/scene03.jpg', width: 1672, height: 941, alt: 'C-130 Hercules RC Project' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LOS POLLOS HERMANOS — Aerospace Division',
    description: 'RC Lockheed C-130 Hercules 3000mm Engineering Project',
    images: ['/images/scene03.jpg'],
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✈</text></svg>",
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#07070a',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        {/* Preload критических изображений */}
        <link rel="preload" as="image" href="/images/scene01.jpg" />
        <link rel="preload" as="image" href="/images/scene02.jpg" />
      </head>
      <body>{children}</body>
    </html>
  )
}
