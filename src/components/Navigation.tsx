'use client'

import { useState } from 'react'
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
    ],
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
      { href: '/kushi/delusion', label: 'Delusion' },
      { href: '/kushi/stories', label: 'Stories' },
      { href: '/kushi/five-transformations', label: 'Five Transformations' },
    ],
  },
  { href: '/classical', label: 'Classical' },
  {
    label: 'Bridges',
    href: '/bridges/physiology',
    subLinks: [
      { href: '/bridges/physiology', label: 'Physiology' },
      { href: '/bridges/pathology', label: 'Pathology' },
      { href: '/bridges/physics', label: 'Physics' },
      { href: '/bridges/tesla', label: 'Tesla Method' },
      { href: '/bridges/cabala', label: 'Cabala' },
      { href: '/bridges/consciousness', label: 'Consciousness' }, // <-- ДОДАНО
    ],
  },
  { href: '/cases', label: 'Clinical Cases' },
  {
    label: 'Practice',
    href: '/practice',
    subLinks: [
      { href: '/practice', label: 'Overview' },
      { href: '/practice/communication', label: 'Communication' }, // <-- ДОДАНО
    ],
  },
]

export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="w-full font-sans sticky top-0 z-50">
      {/* --- TOP BAR --- */}
      <div className="bg-[#ece8df] border-b border-gray-300 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex justify-center gap-8 md:gap-12 text-xs tracking-widest uppercase font-semibold text-[#6b6b63]">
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
      <div className="bg-[#f4f1ea] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 group" onClick={closeMenu}>
            <span className="font-serif text-lg sm:text-xl md:text-2xl text-[#3a3a35] tracking-widest group-hover:text-[#7a8c6d] transition-colors whitespace-nowrap">
              BALANCE LAB
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex flex-grow items-center justify-center gap-4 xl:gap-6 text-[11px] font-semibold tracking-widest uppercase text-[#5a5a52]">
            {mainLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                pathname.startsWith(`${link.href}/`) ||
                (link.subLinks && link.subLinks.some((sub) => pathname === sub.href))

              return (
                <div key={link.label} className="relative group py-2">
                  <Link
                    href={link.href}
                    className={`transition-colors flex items-center gap-1 ${
                      isActive
                        ? 'text-[#3a3a35] border-b-2 border-[#7a8c6d] pb-1'
                        : 'hover:text-[#3a3a35] border-b-2 border-transparent pb-1'
                    }`}
                  >
                    {link.label}
                    {link.subLinks && (
                      <svg
                        className="w-3 h-3 text-gray-400 group-hover:text-[#3a3a35] transition-colors"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>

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

          {/* Desktop CTA */}
          <div className="hidden lg:block flex-shrink-0">
            <Link
              href="/evidence"
              className="bg-[#7a8c6d] hover:bg-[#687a5b] text-white px-5 py-2.5 rounded-full text-[11px] font-bold tracking-widest uppercase transition-colors shadow-sm whitespace-nowrap"
            >
              Search Evidence
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden min-h-[44px] min-w-[44px] p-2 -mr-2 text-[#3a3a35] hover:text-[#7a8c6d] transition-colors"
            aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-[#f4f1ea] max-h-[calc(100dvh-80px)] overflow-y-auto">
            <nav className="px-4 py-4 space-y-1">
              {mainLinks.map((link) => (
                <div key={link.label} className="border-b border-gray-200/60 last:border-0 pb-2 last:pb-0">
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="block py-3 text-sm font-semibold tracking-wider uppercase text-[#3a3a35]"
                  >
                    {link.label}
                  </Link>
                  {link.subLinks && (
                    <div className="pl-3 space-y-1 pb-1">
                      {link.subLinks.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={closeMenu}
                          className={`block py-2.5 text-sm transition-colors ${
                            pathname === sub.href
                              ? 'text-[#5b6b4f] font-semibold'
                              : 'text-gray-600 hover:text-[#3a3a35]'
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 flex flex-col gap-2">
                <Link
                  href="/evidence"
                  onClick={closeMenu}
                  className="block text-center bg-[#7a8c6d] hover:bg-[#687a5b] text-white px-5 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-colors"
                >
                  Search Evidence
                </Link>
                <Link
                  href="/about"
                  onClick={closeMenu}
                  className="block text-center border border-[#7a8c6d] text-[#5a5a52] px-5 py-3 rounded-full text-xs font-bold tracking-widest uppercase"
                >
                  About
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}