'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'หน้าแรก' },
  { href: '/categories/models', label: 'Models' },
  { href: '/categories/research', label: 'Research' },
  { href: '/categories/business', label: 'Business' },
  { href: '/categories/tools', label: 'Tools' },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-salmon-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 font-bold text-gray-900">
              <Zap size={20} className="text-salmon-600" fill="currentColor" />
              <span>AI News Claude</span>
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                    pathname === link.href
                      ? 'bg-salmon-50 text-salmon-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <Link
            href="/search"
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-500 hover:border-salmon-200 hover:bg-white transition-all"
          >
            <Search size={14} />
            <span className="hidden sm:inline">ค้นหาข่าว...</span>
            <kbd className="hidden sm:inline rounded bg-gray-200 px-1 text-xs">⌘K</kbd>
          </Link>
        </div>
      </div>
    </header>
  )
}
