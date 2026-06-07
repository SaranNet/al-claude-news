import Link from 'next/link'
import { ExternalLink, Clock, Eye } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Article } from '@/types'
import { formatDate } from '@/lib/utils'

interface NewsCardProps {
  article: Article
  variant?: 'default' | 'featured' | 'compact'
}

export function NewsCard({ article, variant = 'default' }: NewsCardProps) {
  if (variant === 'featured') {
    return (
      <article className="group relative rounded-2xl border border-salmon-100 bg-gradient-to-br from-salmon-50 to-orange-50 p-6 hover:border-salmon-300 transition-all duration-200 hover:shadow-lg">
        <div className="flex items-center gap-2 mb-3">
          <span className="rounded-full bg-salmon-600 px-2.5 py-0.5 text-xs font-semibold text-white">Featured</span>
          {article.category && (
            <Badge label={article.category.name} color={article.category.color} />
          )}
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-salmon-700 transition-colors line-clamp-2">
          {article.title_th || article.title}
        </h2>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {article.summary_th || article.summary}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-3">
            {article.source && <span className="font-medium text-gray-700">{article.source.name}</span>}
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {formatDate(article.published_at)}
            </span>
            <span className="flex items-center gap-1">
              <Eye size={12} />
              {article.view_count.toLocaleString()}
            </span>
          </div>
          <Link
            href={`/news/${article.id}`}
            className="flex items-center gap-1 text-salmon-600 font-medium hover:text-salmon-800"
          >
            อ่านต่อ <ExternalLink size={12} />
          </Link>
        </div>
      </article>
    )
  }

  if (variant === 'compact') {
    return (
      <article className="flex gap-3 py-3 border-b border-gray-100 last:border-0">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {article.category && (
              <Badge label={article.category.name} color={article.category.color} />
            )}
          </div>
          <Link href={`/news/${article.id}`} className="group">
            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-salmon-700 line-clamp-2 transition-colors">
              {article.title_th || article.title}
            </h3>
          </Link>
          <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
            {article.source && <span>{article.source.name}</span>}
            <span>·</span>
            <span>{formatDate(article.published_at)}</span>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group rounded-xl border border-gray-200 bg-white p-5 hover:border-salmon-200 hover:shadow-md transition-all duration-200">
      <div className="flex items-center gap-2 mb-3">
        {article.category && (
          <Badge label={article.category.name} color={article.category.color} />
        )}
        {article.source && (
          <span className="text-xs text-gray-500 font-medium">{article.source.name}</span>
        )}
      </div>
      <Link href={`/news/${article.id}`} className="block mb-2">
        <h3 className="font-bold text-gray-900 group-hover:text-salmon-700 transition-colors line-clamp-2">
          {article.title_th || article.title}
        </h3>
      </Link>
      <p className="text-sm text-gray-600 line-clamp-2 mb-3">
        {article.summary_th || article.summary}
      </p>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {formatDate(article.published_at)}
          </span>
          <span className="flex items-center gap-1">
            <Eye size={12} />
            {article.view_count.toLocaleString()}
          </span>
        </div>
        {article.tags && article.tags.length > 0 && (
          <div className="flex gap-1">
            {article.tags.slice(0, 2).map(tag => (
              <span key={tag.id} className="text-gray-400">#{tag.slug}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
