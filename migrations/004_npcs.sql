CREATE TABLE IF NOT EXISTS npcs (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  campaign_id TEXT NOT NULL REFERENCES campaigns(campaign_id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role_or_title TEXT NOT NULL DEFAULT '',
  location_id TEXT,
  current_location_name TEXT NOT NULL DEFAULT '',
  learned_details_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  notes TEXT NOT NULL DEFAULT '',
  relationship_status TEXT NOT NULL DEFAULT 'neutral',
  trust_score INTEGER NOT NULL DEFAULT 0,
  is_companion BOOLEAN NOT NULL DEFAULT FALSE,
  companion_status TEXT NOT NULL DEFAULT 'none',
  control_type TEXT NOT NULL DEFAULT 'organic_npc',
  image_url TEXT,
  image_status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);