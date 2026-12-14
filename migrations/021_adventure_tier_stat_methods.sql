ALTER TABLE campaigns
  ADD COLUMN IF NOT EXISTS adventure_tier TEXT NOT NULL DEFAULT 'standard_fantasy';

ALTER TABLE preset_stat_methods
  ADD COLUMN IF NOT EXISTS adventure_tier TEXT NOT NULL DEFAULT 'all';

UPDATE preset_stat_methods
SET adventure_tier = 'standard_fantasy'
WHERE method_key IN ('point_buy_27', 'standard_array', 'rolled_standard');

UPDATE preset_stat_methods
SET adventure_tier = 'high_fantasy'
WHERE method_key = 'point_buy_35';

UPDATE preset_stat_methods
SET adventure_tier = 'epic_fantasy'
WHERE method_key IN ('point_buy_44', 'avantris_array', 'rolled_avantris');
