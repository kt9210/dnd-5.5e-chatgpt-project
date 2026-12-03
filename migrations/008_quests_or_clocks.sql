CREATE TABLE IF NOT EXISTS quests_or_clocks (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  campaign_id TEXT NOT NULL REFERENCES campaigns(campaign_id) ON DELETE CASCADE,
  entry_type TEXT NOT NULL DEFAULT 'quest',
  scope TEXT NOT NULL DEFAULT 'campaign',
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  progress_current INTEGER NOT NULL DEFAULT 0,
  progress_max INTEGER NOT NULL DEFAULT 4,
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);