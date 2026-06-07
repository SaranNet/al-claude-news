import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { NewsCard } from '@/components/news/NewsCard'
import { NewsFeed } from '@/components/news/NewsFeed'
import { NewsCardSkeleton } from '@/components/ui/Skeleton'
import { mockArticles, mockCategories } from '@/lib/mock-data'

export default function HomePage() {
  const featured = mockArticles.find(a => a.is_featured)
  const latest = mockArticles.filter(a => !a.is_featured)

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      {/* Hero */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">ข่าว AI วันนี้</h1>
            <p className="text-sm text-gray-500 mt-0.5">รวบรวมและสรุปโดย Claude · อัปเดตล่าสุด</p>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-green-50 border border-green-200 px-3 py-1 text-xs font-medium text-green-700">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            Live
          </div>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          <Link
            href="/"
            className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition-colors"
          >
            ทั้งหมด
          </Link>
          {mockCategories.map(cat => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="rounded-full border border-gray-200 px-4 py-1.5 text-sm font-medium text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Featured article */}
        {featured && (
          <Suspense fallback={<NewsCardSkeleton />}>
            <NewsCard article={featured} variant="featured" />
          </Suspense>
        )}
      </section>

      {/* Latest news */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="flex items-center gap-2 font-bold text-gray-900">
            <TrendingUp size={18} className="text-indigo-600" />
            ข่าวล่าสุด
          </h2>
          <Link href="/search" className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 font-medium">
            ดูทั้งหมด <ArrowRight size={14} />
          </Link>
        </div>
        <Suspense fallback={<NewsFeed articles={[]} isLoading />}>
          <NewsFeed articles={latest} />
        </Suspense>
      </section>
    </div>
  )
}
