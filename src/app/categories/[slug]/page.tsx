import { notFound } from 'next/navigation'
import { NewsFeed } from '@/components/news/NewsFeed'
import { mockArticles, mockCategories } from '@/lib/mock-data'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = mockCategories.find(c => c.slug === slug)
  if (!category) return {}
  return {
    title: `${category.name} — ข่าว AI`,
    description: category.description || `ข่าว AI หมวดหมู่ ${category.name}`,
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const category = mockCategories.find(c => c.slug === slug)

  if (!category) notFound()

  const articles = mockArticles.filter(a => a.category_id === category.id)

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="inline-block h-3 w-3 rounded-full"
            style={{ backgroundColor: category.color }}
          />
          <h1 className="text-2xl font-bold text-gray-900">{category.name}</h1>
        </div>
        {category.description && (
          <p className="text-gray-500">{category.description}</p>
        )}
        <p className="text-sm text-gray-400 mt-1">{articles.length} บทความ</p>
      </div>
      <NewsFeed articles={articles} />
    </div>
  )
}
