# AI News Claude — Project Overview

## Vision
แพลตฟอร์ม AI News aggregation ที่รวบรวม คัดกรอง และนำเสนอข่าวสาร AI จากทั่วโลก พร้อมบทสรุปภาษาไทยโดย AI — เพื่อคนไทยที่ต้องการติดตามวงการ AI อย่างรวดเร็วและเข้าใจง่าย

## Goals
- รวบรวมข่าว AI จากแหล่งชั้นนำ (Anthropic, OpenAI, Google, Meta, xAI, research papers)
- สรุปเนื้อหาด้วย Claude เป็นทั้งภาษาไทยและอังกฤษ
- จัดหมวดหมู่อัตโนมัติ (Models, Research, Business, Policy, Tools)
- Search และ Filter ข่าวที่ต้องการ
- Weekly newsletter digest

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 16, App Router, TypeScript |
| Styling | Tailwind CSS v4 |
| Database | Supabase (PostgreSQL) |
| AI | Claude API (claude-sonnet-4-6) |
| Deploy | Vercel |
| Dev Tools | Claude Code + Supabase MCP |

## Pages

| Page | Route | Description |
|---|---|---|
| Home | `/` | Latest news feed + featured article |
| Article | `/news/[id]` | Full article + AI summary |
| Category | `/categories/[slug]` | Filtered by category |
| Search | `/search?q=` | Full-text search results |

## Database Schema

```sql
-- articles: เก็บข่าวแต่ละชิ้น
articles (id, title, title_th, summary, summary_th, url, source_id, 
          category_id, published_at, image_url, is_featured, view_count)

-- categories: หมวดหมู่ข่าว
categories (id, name, slug, description, color)

-- sources: แหล่งที่มาของข่าว
sources (id, name, url, logo_url, reliability_score)

-- tags: tags สำหรับ filtering
tags (id, name, slug)

-- article_tags: many-to-many
article_tags (article_id, tag_id)
```

## Key Features (Phase 1)
- [x] Project setup + Next.js scaffold
- [ ] Supabase DB schema + seed data
- [ ] News feed homepage
- [ ] Article detail page
- [ ] Category filtering
- [ ] Search functionality
- [ ] Thai summary display

## Key Features (Phase 2)
- [ ] Claude AI auto-summarization (via API)
- [ ] Automated news fetching (cron)
- [ ] Newsletter digest page
- [ ] User bookmarks (auth via Supabase)
- [ ] Dark mode

## Timeline
- Phase 1: Core MVP — 2 weeks
- Phase 2: AI features — 2 weeks
- Phase 3: Polish + SEO — 1 week

## Team / Roles
- Developer + Product: Saran (saranrut.t@alisa-ints.com)
- AI Engine: Claude (claude-sonnet-4-6)
