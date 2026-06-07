import { NewsCard } from './NewsCard'
import { NewsCardSkeleton } from '@/components/ui/Skeleton'
import { Article } from '@/types'

interface NewsFeedProps {
  articles: Article[]
  isLoading?: boolean
}

export function NewsFeed({ articles, isLoading = false }: NewsFeedProps) {
  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <NewsCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (articles.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-400 text-lg">ไม่พบข่าวในหมวดหมู่นี้</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map(article => (
        <NewsCard key={article.id} article={article} />
      ))}
    </div>
  )
}
