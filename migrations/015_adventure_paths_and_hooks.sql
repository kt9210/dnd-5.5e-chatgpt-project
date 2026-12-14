CREATE TABLE IF NOT EXISTS preset_adventure_paths (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  ap_key TEXT NOT NULL UNIQUE,
  world_key TEXT,
  world_name TEXT,
  ap_title TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  default_hook TEXT NOT NULL DEFAULT '',
  theme_tags_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_legacy_upscaled BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'eberron_lightning_ciphers', 'eberron', 'Eberron', 'Ciphers of the Lightning Rail',
       'A magitech mystery spanning Khorvaire rail hubs, dragonmarked houses, and warforged enclaves.',
       'Clockwork relay ciphers along the lightning rail are misfiring in coordinated patterns before late-night dispatches.',
       '["magitech","noir","intrigue"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'eberron_lightning_ciphers');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'fr_sword_coast_watch', 'forgotten_realms', 'Forgotten Realms', 'Shards of the Watchful Coast',
       'Classic Sword Coast frontier intrigue balancing ancient ruins, harbor guilds, and regional factions.',
       'Unmarked courier seals and ancient ward-stones surface across frontier towns along the Sword Coast.',
       '["high-fantasy","factions","frontier"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'fr_sword_coast_watch');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'universal_sunken_citadel', NULL, NULL, 'Echoes of the Sunken Vault (5.5e Upscaled)',
       'A classic dungeon-and-frontier crawl upscaled cleanly to 2024 5.5e mechanics while keeping its mystery and peril.',
       'An unearthed vault entrance opens after tremors, drawing rival seekers toward a forgotten sanctum.',
       '["frontier","mystery","dark-fantasy"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'universal_sunken_citadel');

ALTER TABLE campaigns
  ADD COLUMN IF NOT EXISTS adventure_path_key TEXT,
  ADD COLUMN IF NOT EXISTS adventure_path_title TEXT,
  ADD COLUMN IF NOT EXISTS hook_mode TEXT NOT NULL DEFAULT 'random_hook',
  ADD COLUMN IF NOT EXISTS hook_flavors_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS world_flavors_json JSONB NOT NULL DEFAULT '[]'::jsonb;
