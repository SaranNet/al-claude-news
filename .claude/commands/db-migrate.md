# /db-migrate

รัน database migration สำหรับ AI News Claude ผ่าน Supabase MCP

## Usage
```
/db-migrate
/db-migrate seed
```

## Steps
1. เรียก `mcp__claude_ai_Supabase__list_tables` เพื่อดู schema ปัจจุบัน
2. รัน migration SQL จาก `supabase/migrations/` ด้วย `mcp__claude_ai_Supabase__apply_migration`
3. ถ้าใส่ `seed` จะ insert mock data ด้วย

## Migration Files
- `supabase/migrations/001_initial_schema.sql` — สร้าง tables ทั้งหมด
- `supabase/migrations/002_seed_data.sql` — ข้อมูลตั้งต้น (categories, sources)

## Arguments
- ไม่ระบุ: รัน migration เท่านั้น
- `seed`: รัน migration + seed data
