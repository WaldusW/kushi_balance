import type { Metadata } from 'next'
import { Inter, Source_Serif_4 } from 'next/font/google'
import { Navigation } from '@/components/Navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter', display: 'swap' })
const sourceSerif = Source_Serif_4({ subsets: ['latin', 'cyrillic'], variable: '--font-source-serif', display: 'swap' })

export const metadata: Metadata = {
  title: 'The Balance Lab — Yin–Yang as a Language of Regulation',
  description: 'Міждисциплінарна лабораторія для лікарів.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${inter.variable} ${sourceSerif.variable}`}>
      {/* Змінюємо фон на бежевий */}
      <body className="font-sans antialiased bg-[#f9f8f6] text-[#3a3a35] flex flex-col min-h-screen">
        <Navigation />
        
        <Breadcrumbs />
        
        <main className="flex-grow max-w-6xl mx-auto px-6 py-10 w-full">
          {children}
        </main>

        <footer className="bg-[#ece8df] border-t border-gray-300 mt-auto">
          <div className="max-w-6xl mx-auto px-6 py-8 text-xs text-[#6b6b63] flex flex-col md:flex-row justify-between items-center">
            <p>© {new Date().getFullYear()} The Balance Lab. Для медичних фахівців. Не є медичною порадою.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
