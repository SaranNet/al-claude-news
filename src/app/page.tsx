import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { NewsCard } from '@/components/news/NewsCard'
import { NewsFeed } from '@/components/news/NewsFeed'
import { NewsCardSkeleton } from '@/components/ui/Skeleton'
import { createClient } from '@/lib/supabase/server'
import { Article, Category } from '@/types'

export const revalidate = 60

async function getArticles(): Promise<Article[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      category:categories(*),
      source:sources(*),
      tags:article_tags(tag:tags(*))
    `)
    .order('published_at', { ascending: false })
    .limit(7)

  if (error || !data) return []

  return data.map((a: any) => ({
    ...a,
    tags: (a.tags || []).map((t: any) => t.tag).filter(Boolean),
  }))
}

async function getCategories(): Promise<Category[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('categories')
    .select('*')
    .order('name')
  return data || []
}

function SnoopyMascot() {
  return (
    <svg viewBox="0 0 100 115" className="w-20 h-20 shrink-0" xmlns="http://www.w3.org/2000/svg">
      {/* Left ear */}
      <ellipse cx="30" cy="36" rx="13" ry="22" fill="#1a1a1a" transform="rotate(-15 30 36)" />
      {/* Right ear */}
      <ellipse cx="70" cy="36" rx="13" ry="22" fill="#1a1a1a" transform="rotate(15 70 36)" />
      {/* Head */}
      <ellipse cx="50" cy="42" rx="26" ry="24" fill="white" stroke="#1a1a1a" strokeWidth="2" />
      {/* Snout */}
      <ellipse cx="50" cy="54" rx="14" ry="10" fill="#f5f0eb" stroke="#1a1a1a" strokeWidth="1.5" />
      {/* Eyes */}
      <circle cx="40" cy="38" r="3.5" fill="#1a1a1a" />
      <circle cx="60" cy="38" r="3.5" fill="#1a1a1a" />
      {/* Eye shine */}
      <circle cx="41.5" cy="36.5" r="1.2" fill="white" />
      <circle cx="61.5" cy="36.5" r="1.2" fill="white" />
      {/* Nose */}
      <ellipse cx="50" cy="50" rx="5" ry="3.5" fill="#1a1a1a" />
      {/* Mouth */}
      <path d="M44 57 Q50 63 56 57" stroke="#1a1a1a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx="50" cy="89" rx="28" ry="22" fill="white" stroke="#1a1a1a" strokeWidth="2" />
      {/* Collar */}
      <rect x="37" y="63" width="26" height="6" rx="3" fill="#E8604A" />
      <circle cx="50" cy="66" r="2.5" fill="#CC4A35" />
      {/* Left arm */}
      <path d="M24 83 Q13 92 17 100" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Right arm */}
      <path d="M76 83 Q87 92 83 100" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Left leg */}
      <path d="M38 109 Q35 101 39 96" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Right leg */}
      <path d="M62 109 Q65 101 61 96" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export default async function HomePage() {
  const [articles, categories] = await Promise.all([getArticles(), getCategories()])

  const featured = articles.find(a => a.is_featured)
  const latest = articles.filter(a => !a.is_featured).slice(0, 6)

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      {/* Hero */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <SnoopyMascot />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">ข่าว AI วันนี้</h1>
              <p className="text-sm text-gray-500 mt-0.5">รวบรวมและสรุปโดย Claude · อัปเดตล่าสุด</p>
            </div>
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
            className="rounded-full border border-salmon-200 bg-salmon-50 px-4 py-1.5 text-sm font-medium text-salmon-700 hover:bg-salmon-100 transition-colors"
          >
            ทั้งหมด
          </Link>
          {categories.map(cat => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="rounded-full border border-gray-200 px-4 py-1.5 text-sm font-medium text-gray-600 hover:border-salmon-200 hover:bg-salmon-50 hover:text-salmon-700 transition-colors"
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

      {/* Latest news — 6 articles */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="flex items-center gap-2 font-bold text-gray-900">
            <TrendingUp size={18} className="text-salmon-600" />
            ข่าวล่าสุด
          </h2>
          <Link href="/search" className="flex items-center gap-1 text-sm text-salmon-600 hover:text-salmon-800 font-medium">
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
