-- AI News Claude — Seed Data
-- Categories
INSERT INTO categories (name, slug, description, color) VALUES
  ('Models', 'models', 'AI model releases and updates', '#6366f1'),
  ('Research', 'research', 'AI research papers and breakthroughs', '#8b5cf6'),
  ('Business', 'business', 'AI industry and company news', '#0ea5e9'),
  ('Policy', 'policy', 'AI regulation and governance', '#f59e0b'),
  ('Tools', 'tools', 'AI developer tools and platforms', '#10b981')
ON CONFLICT (slug) DO NOTHING;

-- Sources
INSERT INTO sources (name, url, reliability_score) VALUES
  ('Anthropic', 'https://anthropic.com', 10),
  ('OpenAI', 'https://openai.com', 10),
  ('Google DeepMind', 'https://deepmind.google', 10),
  ('Meta AI', 'https://ai.meta.com', 10),
  ('xAI', 'https://x.ai', 9),
  ('The Verge', 'https://theverge.com', 8),
  ('TechCrunch', 'https://techcrunch.com', 8),
  ('VentureBeat', 'https://venturebeat.com', 7),
  ('Wired', 'https://wired.com', 8),
  ('ArXiv', 'https://arxiv.org', 9)
ON CONFLICT (url) DO NOTHING;

-- Tags
INSERT INTO tags (name, slug) VALUES
  ('Claude', 'claude'),
  ('GPT', 'gpt'),
  ('Gemini', 'gemini'),
  ('Llama', 'llama'),
  ('Open Source', 'open-source'),
  ('Benchmark', 'benchmark'),
  ('Safety', 'safety'),
  ('Multimodal', 'multimodal'),
  ('Agents', 'agents'),
  ('RAG', 'rag'),
  ('Fine-tuning', 'fine-tuning'),
  ('MCP', 'mcp'),
  ('Regulation', 'regulation'),
  ('Healthcare', 'healthcare'),
  ('Code Generation', 'code-generation')
ON CONFLICT (slug) DO NOTHING;
