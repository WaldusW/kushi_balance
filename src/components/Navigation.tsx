'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const mainLinks = [
  { 
    label: 'Concepts', 
    href: '/concepts',
    subLinks: [
      { href: '/concepts', label: 'Overview' },
      { href: '/concepts/misconceptions', label: 'Misconceptions' },
      { href: '/concepts/original-texts', label: 'Original Texts' },
    ]
  },
  { 
    label: 'Kushi', 
    href: '/kushi',
    subLinks: [
      { href: '/kushi', label: 'Framework' },
      { href: '/kushi/personality', label: '9 Personalities' },
      { href: '/kushi/numerology', label: 'Numerology' },
      { href: '/kushi/relationships', label: 'Relationships' },
      { href: '/kushi/spiritual', label: 'Spiritual' },
      { href: '/kushi/destiny', label: 'Destiny' },
      { href: '/kushi/stories', label: 'Stories' },
    ]
  },
  { href: '/classical', label: 'Classical' },
  { 
    label: 'Bridges', 
    href: '/bridges/physiology', // Посилання за замовчуванням
    subLinks: [
      { href: '/bridges/physiology', label: 'Physiology' },
      { href: '/bridges/pathology', label: 'Pathology' },
      { href: '/bridges/physics', label: 'Physics' },
      { href: '/bridges/tesla', label: 'Tesla Method' },
    ]
  },
  { href: '/cases', label: 'Clinical Cases' },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <header className="w-full font-sans">
      {/* --- TOP BAR --- */}
      <div className="bg-[#ece8df] border-b border-gray-300 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-center gap-12 text-xs tracking-widest uppercase font-semibold text-[#6b6b63]">
          <Link href="/about" className="flex items-center gap-2 hover:text-black transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
            For Medical Professionals
          </Link>
          <Link href="/evidence" className="flex items-center gap-2 hover:text-black transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
            Evidence Dashboard
          </Link>
        </div>
      </div>

      {/* --- MAIN HEADER --- */}
      <div className="bg-[#f4f1ea] relative z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          
          {/* Logo (Зафіксовано зліва) */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 group mr-8">
            <span className="font-serif text-2xl text-[#3a3a35] tracking-widest group-hover:text-[#7a8c6d] transition-colors whitespace-nowrap">
              BALANCE LAB
            </span>
          </Link>

          {/* Navigation Links (Центр) */}
          <nav className="hidden lg:flex flex-grow items-center justify-center gap-6 text-[11px] font-semibold tracking-widest uppercase text-[#5a5a52]">
            {mainLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`) || (link.subLinks && link.subLinks.some(sub => pathname === sub.href))

              return (
                <div key={link.label} className="relative group py-2">
                  {/* Головний пункт меню */}
                  <Link
                    href={link.href}
                    className={`transition-colors flex items-center gap-1 ${
                      isActive ? 'text-[#3a3a35] border-b-2 border-[#7a8c6d] pb-1' : 'hover:text-[#3a3a35] border-b-2 border-transparent pb-1'
                    }`}
                  >
                    {link.label}
                    {link.subLinks && (
                      <svg className="w-3 h-3 text-gray-400 group-hover:text-[#3a3a35] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>

                  {/* Випадаюче меню (Dropdown) */}
                  {link.subLinks && (
                    <div className="absolute left-0 top-full mt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden">
                      <div className="py-2">
                        {link.subLinks.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`block px-5 py-2.5 text-xs tracking-wider transition-colors ${
                              pathname === sub.href 
                                ? 'bg-[#f4f1ea] text-[#3a3a35] font-bold' 
                                : 'text-gray-600 hover:bg-gray-50 hover:text-[#3a3a35]'
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          {/* Action Button (Зафіксовано справа) */}
          <div className="flex-shrink-0 ml-8">
            <Link 
              href="/evidence" 
              className="bg-[#7a8c6d] hover:bg-[#687a5b] text-white px-6 py-2.5 rounded-full text-[11px] font-bold tracking-widest uppercase transition-colors shadow-sm whitespace-nowrap"
            >
              Search Evidence
            </Link>
          </div>

        </div>
      </div>
    </header>
  )
}
