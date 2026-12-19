'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Мапа сегментів URL -> людська назва
const segmentLabels: Record<string, string> = {
  concepts: 'Concepts',
  misconceptions: 'Misconceptions',
  'original-texts': 'Original Texts',
  kushi: 'Kushi',
  personality: '9 Personalities',
  numerology: 'Numerology',
  relationships: 'Relationships',
  spiritual: 'Spiritual',
  destiny: 'Destiny',
  delusion: 'Delusion',
  stories: 'Stories',
  'five-transformations': 'Five Transformations',
  classical: 'Classical',
  bridges: 'Bridges',
  physiology: 'Physiology',
  pathology: 'Pathology',
  physics: 'Physics',
  tesla: 'Tesla Method',
  cabala: 'Cabala',
  consciousness: 'Consciousness',
  cases: 'Clinical Cases',
  practice: 'Practice',
  communication: 'Communication',
  resources: 'Resources',
  glossary: 'Glossary',
  books: 'Recommended Books',
  faq: 'FAQ',
  links: 'External Links',
  evidence: 'Evidence Dashboard',
  about: 'About',
  contact: 'Contact',
}

export function Breadcrumbs() {
  const pathname = usePathname()

  // На головній сторінці нічого не показуємо
  if (pathname === '/') return null

  const paths = pathname.split('/').filter(Boolean)

  return (
    <div className="bg-[#f9f8f6]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-3 text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#7a8c6d] flex flex-wrap items-center gap-1.5 sm:gap-2">
        <Link href="/" className="hover:text-[#3a3a35] transition-colors">
          Home
        </Link>

        {paths.map((path, index) => {
          const href = `/${paths.slice(0, index + 1).join('/')}`
          const isLast = index === paths.length - 1
          const label = segmentLabels[path] ?? path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' ')

          return (
            <span key={href} className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-gray-400">&gt;</span>
              {isLast ? (
                <span className="text-[#3a3a35]">{label}</span>
              ) : (
                <Link href={href} className="hover:text-[#3a3a35] transition-colors">
                  {label}
                </Link>
              )}
            </span>
          )
        })}
      </nav>
    </div>
  )
}