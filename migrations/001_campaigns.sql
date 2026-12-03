CREATE TABLE IF NOT EXISTS campaigns (
  campaign_id TEXT PRIMARY KEY,
  campaign_name TEXT NOT NULL,
  is_custom_name BOOLEAN NOT NULL DEFAULT FALSE,
  notebook_title TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  is_locked BOOLEAN NOT NULL DEFAULT FALSE,
  scene_1_launched BOOLEAN NOT NULL DEFAULT FALSE,
  active_save_id TEXT,
  setting_name TEXT,
  adventure_hook TEXT,
  upscaling_mode TEXT NOT NULL DEFAULT 'builtin_5e_to_55e',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);