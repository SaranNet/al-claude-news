import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Eye, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { mockArticles } from '@/lib/mock-data'
import { formatDate } from '@/lib/utils'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const article = mockArticles.find(a => a.id === id)
  if (!article) return {}
  return {
    title: article.title_th || article.title,
    description: article.summary_th || article.summary,
  }
}

export default async function ArticlePage({ params }: Props) {
  const { id } = await params
  const article = mockArticles.find(a => a.id === id)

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
        <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-5 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">สรุปโดย Claude AI</span>
          </div>
          <p className="text-gray-800 leading-relaxed">
            {article.summary_th || article.summary}
          </p>
        </div>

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
