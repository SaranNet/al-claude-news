import { notFound } from 'next/navigation'
import { NewsFeed } from '@/components/news/NewsFeed'
import { createClient } from '@/lib/supabase/server'
import { Article, Category } from '@/types'
import type { Metadata } from 'next'

export const revalidate = 60

interface Props {
  params: Promise<{ slug: string }>
}

async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .single()
  return data || null
}

async function getArticlesByCategory(categoryId: string): Promise<Article[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('articles')
    .select(`*, category:categories(*), source:sources(*), tags:article_tags(tag:tags(*))`)
    .eq('category_id', categoryId)
    .order('published_at', { ascending: false })

  return (data || []).map((a: any) => ({
    ...a,
    tags: (a.tags || []).map((t: any) => t.tag).filter(Boolean),
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) return {}
  return {
    title: `${category.name} — ข่าว AI`,
    description: category.description || `ข่าว AI หมวดหมู่ ${category.name}`,
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) notFound()

  const articles = await getArticlesByCategory(category.id)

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
