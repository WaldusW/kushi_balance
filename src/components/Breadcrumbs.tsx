'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Breadcrumbs() {
  const pathname = usePathname()

  if (pathname === '/') return null

  const paths = pathname.split('/').filter((path) => path !== '')

  const formatLabel = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, ' ')
  }

  return (
    <div className="bg-[#f9f8f6]">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-3 text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-[#7a8c6d] flex flex-wrap gap-1.5 sm:gap-2">
        <Link href="/" className="hover:text-[#3a3a35] transition-colors">
          Home
        </Link>
        {paths.map((path, index) => {
          const href = `/${paths.slice(0, index + 1).join('/')}`
          const isLast = index === paths.length - 1
          return (
            <span key={path} className="flex gap-1.5 sm:gap-2">
              <span className="text-gray-400">/</span>
              {isLast ? (
                <span className="text-[#3a3a35] truncate max-w-[40vw]">{formatLabel(path)}</span>
              ) : (
                <Link href={href} className="hover:text-[#3a3a35] transition-colors">
                  {formatLabel(path)}
                </Link>
              )}
            </span>
          )
        })}
      </nav>
    </div>
  )
}
