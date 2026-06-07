# AI News Claude — Task Tracker

> อัปเดตล่าสุด: 2026-06-07

---

## 🔴 In Progress

- [ ] เชื่อมต่อ GitHub repo กับ Vercel (import project)
- [ ] กำหนด Environment Variables ใน Vercel dashboard

---

## ✅ Completed

- [x] สร้าง Next.js 16 project (App Router + TypeScript + Tailwind CSS v4)
- [x] ติดตั้ง dependencies (Supabase, lucide-react, date-fns, clsx, tailwind-merge)
- [x] สร้าง project structure (src/app, src/components, src/lib, src/types)
- [x] สร้าง CLAUDE.md, project.md, task.md
- [x] ตั้งค่า .claude/ folder (settings, agents, commands, hooks)
- [x] สร้าง Supabase client (browser + server)
- [x] สร้าง TypeScript types
- [x] สร้าง Mock data สำหรับ development
- [x] รัน Supabase migration (schema + RLS policies)
- [x] Seed data: 5 categories, 10 sources, 15 tags
- [x] สร้าง .env.local พร้อม Supabase credentials
- [x] Push ขึ้น GitHub: github.com/SaranNet/al-claude-news
- [x] สร้าง UI Components (Button, Card, Badge, Skeleton)
- [x] สร้าง Layout Components (Header, Footer, Sidebar)
- [x] สร้าง News Components (NewsCard, NewsFeed)
- [x] สร้าง Home page
- [x] สร้าง Article detail page
- [x] สร้าง Category page
- [x] สร้าง Search page
- [x] สร้าง API routes (GET /api/news)
- [x] Initialize Git + push to GitHub
- [x] ตั้งค่า .gitignore + .env.example
- [x] ตั้งค่า vercel.json

---

## 📋 Backlog

### Phase 1 - Core MVP
- [ ] เชื่อมต่อ Supabase จริง (ใส่ env vars)
- [ ] รัน SQL migration ใน Supabase
- [ ] Seed data จริง (10-20 บทความ)
- [ ] Pagination สำหรับ news feed
- [ ] Meta tags + Open Graph สำหรับ SEO
- [ ] Error pages (404, 500)
- [ ] Loading states + Skeleton UI

### Phase 2 - AI Features
- [ ] Claude API integration สำหรับ summarization
- [ ] Auto-fetch news จาก RSS feeds (cron job)
- [ ] Thai translation pipeline
- [ ] Featured article scoring
- [ ] Related articles recommendation

### Phase 3 - Enhanced UX
- [ ] Dark mode toggle
- [ ] Newsletter signup
- [ ] Bookmark/Save articles (Supabase Auth)
- [ ] Share buttons (Twitter, LINE)
- [ ] PWA support
- [ ] Performance optimization (image, lazy load)

### Infrastructure
- [ ] เพิ่ม rate limiting ใน API routes
- [ ] เพิ่ม caching headers
- [ ] Supabase Row Level Security (RLS) policies
- [ ] Monitoring + error tracking (Sentry)

---

## 🐛 Known Issues
_ไม่มี issue ในขณะนี้_

---

## 📝 Notes
- ใช้ `npm run dev` เพื่อเริ่ม development server
- DB schema อยู่ใน `supabase/migrations/` 
- Mock data อยู่ใน `src/lib/mock-data.ts`
- ดู `project.md` สำหรับ architecture overview
