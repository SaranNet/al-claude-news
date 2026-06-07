# /fetch-news

ดึงข่าว AI ล่าสุดและ insert ลง Supabase

## Usage
```
/fetch-news
/fetch-news models
/fetch-news $ARGUMENTS
```

## Steps
1. เรียกใช้ `@news-fetcher` เพื่อค้นหาข่าวใหม่จาก Tier 1-3 sources
2. เรียกใช้ `@content-curator` เพื่อให้คะแนนและเลือก featured
3. เรียกใช้ `@thai-writer` เพื่อสรุปเป็นภาษาไทย
4. ใช้ `mcp__claude_ai_Supabase__execute_sql` เพื่อ INSERT ข่าวใหม่
5. รายงานจำนวนข่าวที่ดึงได้และ insert สำเร็จ

## Arguments
- ไม่ระบุ: ดึงข่าวทุกหมวดหมู่
- `$ARGUMENTS`: ระบุ category slug (models, research, business, policy, tools)
