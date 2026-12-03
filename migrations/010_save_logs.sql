CREATE TABLE IF NOT EXISTS save_logs (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  campaign_id TEXT NOT NULL REFERENCES campaigns(campaign_id) ON DELETE CASCADE,
  save_id TEXT NOT NULL,
  save_status TEXT NOT NULL DEFAULT 'saved',
  error_summary TEXT,
  resolved BOOLEAN NOT NULL DEFAULT TRUE,
  resolved_by_save_id TEXT,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);