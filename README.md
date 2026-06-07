# AI News Claude

แพลตฟอร์ม AI News aggregation ที่รวบรวม คัดกรอง และนำเสนอข่าวสาร AI จากทั่วโลก พร้อมบทสรุปภาษาไทยโดย Claude

## Stack

- **Frontend**: Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- **Database**: Supabase (PostgreSQL)
- **AI**: Claude API (claude-sonnet-4-6)
- **Deploy**: Vercel

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Fill in your Supabase credentials in .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Database Setup

Migration files are in `supabase/migrations/`. Run via Supabase MCP or the Supabase dashboard SQL editor:

1. `001_initial_schema.sql` — creates all tables + RLS policies
2. `002_seed_data.sql` — categories, sources, tags

## Claude Code Workspace

This project uses Claude Code with customized agents in `.claude/`:

| Command | Action |
|---|---|
| `/fetch-news` | ดึงข่าว AI ใหม่ → Supabase |
| `/translate-articles` | แปลบทความเป็นภาษาไทย |
| `/db-migrate` | รัน database migration |

## Pages

| Route | Description |
|---|---|
| `/` | Latest AI news feed |
| `/news/[id]` | Article detail + Thai summary |
| `/categories/[slug]` | Filtered by category |
| `/search?q=` | Full-text search |
| `/api/news` | REST API endpoint |
