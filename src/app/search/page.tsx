import { Suspense } from 'react'
import { Search } from 'lucide-react'
import { NewsFeed } from '@/components/news/NewsFeed'
import { createClient } from '@/lib/supabase/server'
import { Article } from '@/types'

interface Props {
  searchParams: Promise<{ q?: string }>
}

async function searchArticles(query: string): Promise<Article[]> {
  if (!query) return []
  const supabase = await createClient()
  const { data } = await supabase
    .from('articles')
    .select(`*, category:categories(*), source:sources(*), tags:article_tags(tag:tags(*))`)
    .or(`title.ilike.%${query}%,title_th.ilike.%${query}%,summary.ilike.%${query}%,summary_th.ilike.%${query}%`)
    .order('published_at', { ascending: false })
    .limit(30)

  return (data || []).map((a: any) => ({
    ...a,
    tags: (a.tags || []).map((t: any) => t.tag).filter(Boolean),
  }))
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams
  const query = q?.trim() || ''
  const results = await searchArticles(query)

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
              className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-3 text-sm focus:border-salmon-300 focus:outline-none focus:ring-2 focus:ring-salmon-100"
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
