import Link from 'next/link'
import { Zap } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-700">
            <Zap size={16} className="text-indigo-600" fill="currentColor" />
            <span className="font-semibold">AI News Claude</span>
            <span className="text-gray-400 text-sm">· สรุปข่าว AI โดย Claude</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <Link href="/" className="hover:text-gray-900 transition-colors">หน้าแรก</Link>
            <Link href="/categories/models" className="hover:text-gray-900 transition-colors">Models</Link>
            <Link href="/categories/research" className="hover:text-gray-900 transition-colors">Research</Link>
          </div>
          <p className="text-xs text-gray-400">
            Powered by{' '}
            <a href="https://anthropic.com" target="_blank" rel="noopener" className="text-indigo-500 hover:text-indigo-700">
              Anthropic Claude
            </a>
            {' '}· {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}
