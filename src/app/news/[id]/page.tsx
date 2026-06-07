import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Eye, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'
import { Article } from '@/types'
import type { Metadata } from 'next'

export const revalidate = 60

interface Props {
  params: Promise<{ id: string }>
}

async function getArticle(id: string): Promise<Article | null> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('articles')
    .select(`*, category:categories(*), source:sources(*), tags:article_tags(tag:tags(*))`)
    .eq('id', id)
    .single()

  if (!data) return null
  return {
    ...data,
    tags: (data.tags || []).map((t: any) => t.tag).filter(Boolean),
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const article = await getArticle(id)
  if (!article) return {}
  return {
    title: article.title_th || article.title,
    description: article.summary_th || article.summary,
  }
}

export default async function ArticlePage({ params }: Props) {
  const { id } = await params
  const article = await getArticle(id)

  if (!article) notFound()

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft size={14} />
        กลับหน้าแรก
      </Link>

      <article>
        {/* Category + source */}
        <div className="flex items-center gap-2 mb-4">
          {article.category && (
            <Badge label={article.category.name} color={article.category.color} />
          )}
          {article.source && (
            <span className="text-sm text-gray-500">{article.source.name}</span>
          )}
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-3">
          {article.title_th || article.title}
        </h1>
        {article.title_th && (
          <p className="text-gray-500 text-lg mb-4">{article.title}</p>
        )}

        {/* Meta */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-200">
          <span className="flex items-center gap-1.5">
            <Clock size={14} />
            {formatDate(article.published_at, 'en')}
          </span>
          <span className="flex items-center gap-1.5">
            <Eye size={14} />
            {article.view_count.toLocaleString()} views
          </span>
        </div>

        {/* Thai Summary (AI) */}
        <div className="rounded-xl bg-salmon-50 border border-salmon-100 p-5 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-salmon-600">สรุปโดย Claude AI</span>
          </div>
          <p className="text-gray-800 leading-relaxed">
            {article.summary_th || article.summary}
          </p>
        </div>

        {/* Content */}
        {article.content && (
          <div className="mb-6 prose prose-gray max-w-none">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">รายละเอียด</h2>
            <div className="text-gray-700 leading-relaxed whitespace-pre-line">{article.content}</div>
          </div>
        )}

        {/* English Summary */}
        {article.summary_th && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">Original Summary</h2>
            <p className="text-gray-600 leading-relaxed">{article.summary}</p>
          </div>
        )}

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {article.tags.map(tag => (
              <span key={tag.id} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                #{tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Source link */}
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:border-gray-300 transition-colors"
        >
          อ่านบทความต้นฉบับ
          <ExternalLink size={14} />
        </a>
      </article>
    </div>
  )
}
