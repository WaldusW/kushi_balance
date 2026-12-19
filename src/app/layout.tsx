import type { Metadata, Viewport } from 'next'
import { Inter, Source_Serif_4 } from 'next/font/google'
import { Navigation } from '@/components/Navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-source-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Balance Lab — Yin–Yang as a Language of Regulation',
  description:
    'Простір для балансу тіла, розуму та духу. Поєднання давніх традицій (інь-ян, Куші, ТКМ) із сучасною наукою. Для всіх, хто шукає глибшого розуміння здоров’я.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f4f1ea',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body className="font-sans antialiased bg-[#f9f8f6] text-[#3a3a35] flex flex-col min-h-dvh">
        <Navigation />
        <Breadcrumbs />
        <main className="flex-grow max-w-6xl mx-auto px-4 sm:px-6 py-8 w-full">
          {children}
        </main>
        <footer className="bg-[#ece8df] border-t border-gray-300 mt-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-xs text-[#6b6b63] flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p>
              © {new Date().getFullYear()} The Balance Lab. Освітній та культурний контент. Не є медичною порадою.
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}