# /translate-articles

แปลบทความที่ยังไม่มีภาษาไทยใน Supabase

## Usage
```
/translate-articles
/translate-articles 5
```

## Steps
1. Query Supabase หาบทความที่ `title_th IS NULL`:
   ```sql
   SELECT id, title, summary FROM articles WHERE title_th IS NULL LIMIT 10;
   ```
2. ส่งแต่ละบทความให้ `@thai-writer` แปล
3. UPDATE ลง Supabase ด้วย `mcp__claude_ai_Supabase__execute_sql`
4. รายงานจำนวนที่แปลสำเร็จ

## Arguments
- `$ARGUMENTS`: จำนวนบทความที่ต้องการแปล (default: 10)
