ALTER TABLE shops
  ADD COLUMN IF NOT EXISTS owner_npc_id TEXT,
  ADD COLUMN IF NOT EXISTS owner_name TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS owner_role TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS hours_or_notes TEXT NOT NULL DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_shops_campaign_owner_npc
  ON shops (campaign_id, owner_npc_id);
