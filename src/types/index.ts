export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  color: string
  article_count?: number
}

export interface Source {
  id: string
  name: string
  url: string
  logo_url: string | null
  reliability_score: number
}

export interface Tag {
  id: string
  name: string
  slug: string
}

export interface Article {
  id: string
  title: string
  title_th: string | null
  summary: string
  summary_th: string | null
  content: string | null
  url: string
  source_id: string
  category_id: string
  published_at: string
  image_url: string | null
  is_featured: boolean
  view_count: number
  source?: Source
  category?: Category
  tags?: Tag[]
}

export interface ArticleFilters {
  category?: string
  search?: string
  page?: number
  limit?: number
}

export interface PaginatedArticles {
  articles: Article[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}
