CREATE TABLE IF NOT EXISTS preset_stat_methods (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  method_key TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  method_family TEXT NOT NULL,
  point_pool INTEGER,
  min_base_score INTEGER NOT NULL DEFAULT 8,
  max_base_score INTEGER NOT NULL DEFAULT 15,
  set_count INTEGER NOT NULL DEFAULT 1,
  min_total_floor INTEGER,
  fixed_array_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  step_costs_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  summary TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);