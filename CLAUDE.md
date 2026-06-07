# AI News Claude — Project Guide

> **Stack**: Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Supabase
> **Deploy**: Vercel | **DB**: Supabase (via MCP)
> **Purpose**: AI News aggregation & curation platform (ภาษาไทย + English)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          ← Root layout (Header + Footer)
│   ├── page.tsx            ← Home: latest AI news feed
│   ├── news/[id]/          ← Article detail page
│   ├── categories/[slug]/  ← Category filtered feed
│   ├── search/             ← Search results
│   └── api/
│       ├── news/           ← News CRUD endpoints
│       └── cron/           ← Scheduled fetch jobs
├── components/
│   ├── ui/                 ← Base UI (Button, Card, Badge, Skeleton)
│   ├── news/               ← NewsCard, NewsFeed, NewsHeader
│   └── layout/             ← Header, Footer, Sidebar, SearchBar
├── lib/
│   ├── supabase/
│   │   ├── client.ts       ← Browser Supabase client
│   │   └── server.ts       ← Server-side Supabase client
│   └── utils.ts            ← cn(), formatDate(), truncate()
└── types/
    └── index.ts            ← Article, Category, Tag, Source types
```

---

## 🗄️ Database (Supabase)

Tables: `articles`, `categories`, `tags`, `article_tags`, `sources`

Use **Supabase MCP** for all DB operations:
```
mcp__claude_ai_Supabase__execute_sql   ← run queries
mcp__claude_ai_Supabase__list_tables   ← inspect schema
mcp__claude_ai_Supabase__apply_migration ← schema changes
```

**DO NOT** use Supabase CLI locally — always go through MCP tools.

---

## ⚡ Commands

```bash
npm run dev          # start dev server (localhost:3000)
npm run build        # production build
npm run lint         # eslint check
```

---

## 🤖 AI Agents (in .claude/agents/)

| Agent | Role |
|---|---|
| `news-fetcher` | ดึงข่าว AI จาก sources ใหม่ |
| `content-curator` | คัดกรองและ score ความสำคัญ |
| `thai-writer` | เขียน/แปลบทสรุปภาษาไทย |
| `db-manager` | จัดการ Supabase schema + queries |
| `seo-optimizer` | ปรับ meta tags + structured data |

---

## 🌐 Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=       # จาก Supabase MCP get_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=  # จาก Supabase MCP get_publishable_keys
SUPABASE_SERVICE_ROLE_KEY=      # สำหรับ server-side only (อย่า expose)
```

Set in `.env.local` (local) และ Vercel Environment Variables (production)

---

## 🚀 Deployment

- **Vercel**: connect repo → auto-deploy on push to `main`
- Build command: `npm run build`
- Output: `.next`
- Root: `/` (project root)

---

## 📌 Conventions

- ใช้ App Router เท่านั้น (ไม่ใช้ Pages Router)
- Server Components by default — ใส่ `"use client"` เฉพาะเมื่อจำเป็น
- Tailwind CSS v4 syntax (ไม่ใช้ `tailwind.config.js`)
- TypeScript strict mode
- ข้อมูล mock อยู่ใน `src/lib/mock-data.ts` สำหรับ development
