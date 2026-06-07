import Link from 'next/link'
import { Category } from '@/types'
import { cn } from '@/lib/utils'

interface CategorySidebarProps {
  categories: Category[]
  activeSlug?: string
}

export function CategorySidebar({ categories, activeSlug }: CategorySidebarProps) {
  return (
    <aside className="w-56 shrink-0">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">หมวดหมู่</h3>
      <nav className="space-y-1">
        <Link
          href="/"
          className={cn(
            'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
            !activeSlug ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
          )}
        >
          ทั้งหมด
        </Link>
        {categories.map(cat => (
          <Link
            key={cat.id}
            href={`/categories/${cat.slug}`}
            className={cn(
              'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              activeSlug === cat.slug
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            )}
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: cat.color }}
            />
            {cat.name}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
