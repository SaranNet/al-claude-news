import { Suspense } from 'react'
import { Search } from 'lucide-react'
import { NewsFeed } from '@/components/news/NewsFeed'
import { mockArticles } from '@/lib/mock-data'

interface Props {
  searchParams: Promise<{ q?: string }>
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams
  const query = q?.toLowerCase().trim() || ''

  const results = query
    ? mockArticles.filter(
        a =>
          a.title.toLowerCase().includes(query) ||
          (a.title_th?.toLowerCase().includes(query)) ||
          a.summary.toLowerCase().includes(query) ||
          (a.summary_th?.toLowerCase().includes(query))
      )
    : []

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      {/* Search bar */}
      <div className="mb-6">
        <form method="GET" action="/search">
          <div className="relative max-w-xl">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              name="q"
              defaultValue={q}
              placeholder="ค้นหาข่าว AI..."
              className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-3 text-sm focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              autoFocus
            />
          </div>
        </form>
      </div>

      {/* Results */}
      {query ? (
        <div>
          <p className="text-sm text-gray-500 mb-4">
            ผลการค้นหา &ldquo;{q}&rdquo; — พบ {results.length} บทความ
          </p>
          <Suspense fallback={<NewsFeed articles={[]} isLoading />}>
            <NewsFeed articles={results} />
          </Suspense>
        </div>
      ) : (
        <div className="text-center py-20">
          <Search size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-400">พิมพ์คำค้นหาเพื่อดูผลลัพธ์</p>
        </div>
      )}
    </div>
  )
}
