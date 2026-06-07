import { NextRequest, NextResponse } from 'next/server'
import { mockArticles } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const search = searchParams.get('q')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '10')

  let articles = [...mockArticles]

  if (category) {
    articles = articles.filter(a => a.category?.slug === category)
  }

  if (search) {
    const q = search.toLowerCase()
    articles = articles.filter(
      a =>
        a.title.toLowerCase().includes(q) ||
        a.title_th?.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
    )
  }

  const total = articles.length
  const start = (page - 1) * limit
  const paged = articles.slice(start, start + limit)

  return NextResponse.json({
    articles: paged,
    total,
    page,
    limit,
    hasMore: start + limit < total,
  })
}
