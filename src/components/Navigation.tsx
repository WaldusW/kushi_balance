'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type NavItem = {
  label: string
  href: string
  subLinks?: { href: string; label: string }[]
}

const mainLinks: NavItem[] = [
  { href: '/', label: 'Home' },
  {
    label: 'Concepts',
    href: '/concepts',
    subLinks: [
      { href: '/concepts', label: 'Overview' },
      { href: '/concepts/misconceptions', label: 'Misconceptions' },
      { href: '/concepts/original-texts', label: 'Original Texts' },
      { href: '/classical', label: 'Classical Medicine' },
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
      { href: '/kushi/money', label: 'Money & Ethics' },
      { href: '/kushi/animal-mind', label: 'Animal Mind' },
      { href: '/kushi/disease', label: 'Disease' },
    ],
  },
  {
    label: 'Bridges',
    href: '/bridges/physiology',
    subLinks: [
      { href: '/bridges/physiology', label: 'Physiology' },
      { href: '/bridges/pathology', label: 'Pathology' },
      { href: '/bridges/physics', label: 'Physics' },
      { href: '/bridges/tesla', label: 'Tesla Method' },
      { href: '/bridges/cabala', label: 'Cabala' },
      { href: '/bridges/consciousness', label: 'Consciousness' },
       { href: '/bridges/pure-o', label: 'Pure O' },
    ],
  },
  {
    label: 'Cases',
    href: '/cases',
    subLinks: [
      { href: '/cases', label: 'Clinical Cases' },
    ],
  },
  {
    label: 'Practice',
    href: '/practice',
    subLinks: [
      { href: '/practice', label: 'Overview' },
      { href: '/practice/communication', label: 'Communication' },
      { href: '/practice/mindfulness', label: 'Mindfulness' },
      { href: '/practice/non-thinking', label: 'Non-Thinking' },
      { href: '/practice/empty-field', label: 'Empty Field' },
      { href: '/practice/purpose-after-50', label: 'Purpose After 50' },
      { href: '/practice/strategy', label: 'Strategy' },
      { href: '/practice/qigong', label: 'Qigong' },
      { href: '/practice/timing', label: 'Timing' },
    ],
  },
  {
    label: 'Resources',
    href: '/resources',
    subLinks: [
      { href: '/resources', label: 'Overview' },
      { href: '/resources/glossary', label: 'Glossary' },
      { href: '/resources/books', label: 'Recommended Books' },
      { href: '/resources/faq', label: 'FAQ' },
      { href: '/resources/links', label: 'External Links' },
      { href: '/evidence', label: 'Evidence Dashboard' },
    ],
  },
  {
    label: 'About',
    href: '/about',
  },
]

export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  const isActive = (item: NavItem) =>
    pathname === item.href ||
    pathname.startsWith(`${item.href}/`) ||
    (item.subLinks?.some((sub) => pathname === sub.href) ?? false)

  return (
    <header className="w-full sticky top-0 z-50 bg-[#f9f8f6]/90 backdrop-blur-md py-4 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Floating Pill Container */}
        <div className="bg-white rounded-[40px] sm:rounded-full shadow-md border border-gray-100/80 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-3 group pl-2" onClick={closeMenu}>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7a8c6d] to-[#5b6b4f] flex items-center justify-center text-white font-serif font-bold text-lg shadow-sm">
              B
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold text-[#3a3a35] tracking-wider leading-none">
                BALANCE LAB
              </span>
              <span className="text-[10px] text-gray-500 tracking-widest uppercase mt-0.5 hidden sm:block">
                Holistic & Science
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-gray-800">
            {mainLinks.map((link) => {
              const active = isActive(link)

              return (
                <div key={link.label} className="relative group">
                  <Link
                    href={link.href}
                    className={`px-3 py-2 rounded-full transition-colors flex items-center gap-1 whitespace-nowrap ${
                      active
                        ? 'bg-[#f4f1ea] text-[#3a3a35] font-semibold'
                        : 'hover:bg-gray-50 hover:text-black'
                    }`}
                  >
                    {link.label}
                    {link.subLinks && (
                      <svg
                        className="w-3.5 h-3.5 text-gray-500 group-hover:text-black transition-transform group-hover:rotate-180"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>

                  {link.subLinks && (
                    <div className="absolute left-0 top-full pt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white border border-gray-100 rounded-2xl shadow-xl overflow-hidden py-2">
                        {link.subLinks.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`block px-5 py-2.5 text-sm transition-colors ${
                              pathname === sub.href
                                ? 'bg-[#f4f1ea] text-[#3a3a35] font-semibold'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-black'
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
          <div className="hidden md:block flex-shrink-0">
            <Link
              href="/evidence"
              className="bg-black hover:bg-gray-800 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
            >
              <span>Search Evidence</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden min-h-[44px] min-w-[44px] p-2 text-[#3a3a35] hover:text-[#7a8c6d] transition-colors"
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
          <div className="md:hidden mt-2 bg-white rounded-3xl shadow-xl border border-gray-100 max-h-[calc(100dvh-100px)] overflow-y-auto">
            <nav className="px-4 py-4 space-y-1">
              {mainLinks.map((link) => (
                <div key={link.label} className="border-b border-gray-100 last:border-0 pb-2 last:pb-0">
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="block py-3 px-2 text-base font-semibold text-gray-900"
                  >
                    {link.label}
                  </Link>
                  {link.subLinks && (
                    <div className="pl-4 space-y-1 pb-2">
                      {link.subLinks.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={closeMenu}
                          className={`block py-2 text-sm transition-colors ${
                            pathname === sub.href
                              ? 'text-[#5b6b4f] font-semibold'
                              : 'text-gray-600 hover:text-black'
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 pb-2">
                <Link
                  href="/evidence"
                  onClick={closeMenu}
                  className="w-full flex items-center justify-center gap-2 bg-black hover:bg-gray-800 text-white px-5 py-3.5 rounded-full text-sm font-medium transition-colors"
                >
                  <span>Search Evidence</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}