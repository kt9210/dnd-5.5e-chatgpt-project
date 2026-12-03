CREATE TABLE IF NOT EXISTS preset_worlds (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  world_key TEXT NOT NULL UNIQUE,
  world_name TEXT NOT NULL,
  world_category TEXT NOT NULL DEFAULT 'established_5e',
  summary TEXT NOT NULL DEFAULT '',
  tone_tags_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_custom_homebrew BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);