-- A DM-confirmed reveal is scoped to this campaign AND selected adventure.
-- Existing campaign data and private reference catalogs remain unchanged.
CREATE TABLE IF NOT EXISTS ap_reference_discoveries (
  campaign_id TEXT NOT NULL REFERENCES campaigns(campaign_id) ON DELETE CASCADE,
  ap_key TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('npc','location','faction','creature','artifact','quest')),
  reference_key TEXT NOT NULL,
  name TEXT NOT NULL,
  known_context TEXT NOT NULL,
  evidence_log_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY(campaign_id,ap_key,category,reference_key)
);
CREATE INDEX IF NOT EXISTS ap_reference_discoveries_campaign_idx ON ap_reference_discoveries(campaign_id,ap_key);
