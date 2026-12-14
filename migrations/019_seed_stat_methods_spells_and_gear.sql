INSERT INTO preset_stat_methods (method_key, display_name, method_family, point_pool, min_base_score, max_base_score, set_count, min_total_floor, fixed_array_json, step_costs_json, summary)
SELECT 'rolled_standard', 'Rolled Standard Stats (5 Sets, 4d6 Drop Lowest)', 'rolled', NULL, 3, 18, 5, NULL, '[]'::jsonb, '{}'::jsonb,
       'Roll 5 complete sets of 4d6 drop lowest, choose one whole set, and assign those numbers to abilities without altering values.'
WHERE NOT EXISTS (SELECT 1 FROM preset_stat_methods WHERE method_key = 'rolled_standard');

INSERT INTO preset_stat_methods (method_key, display_name, method_family, point_pool, min_base_score, max_base_score, set_count, min_total_floor, fixed_array_json, step_costs_json, summary)
SELECT 'avantris_array', 'Avantris Array (18, 17, 16, 14, 12, 10)', 'array', NULL, 10, 18, 1, 87, '[18,17,16,14,12,10]'::jsonb, '{}'::jsonb,
       'Assign the fixed array (18, 17, 16, 14, 12, 10) across your ability scores without changing the numbers themselves.'
WHERE NOT EXISTS (SELECT 1 FROM preset_stat_methods WHERE method_key = 'avantris_array');

INSERT INTO preset_stat_methods (method_key, display_name, method_family, point_pool, min_base_score, max_base_score, set_count, min_total_floor, fixed_array_json, step_costs_json, summary)
SELECT 'standard_array', 'Standard Array (15, 14, 13, 12, 10, 8)', 'array', NULL, 8, 15, 1, 72, '[15,14,13,12,10,8]'::jsonb, '{}'::jsonb,
       'Assign the classic 5.5e array (15, 14, 13, 12, 10, 8) across your ability scores without altering the array values.'
WHERE NOT EXISTS (SELECT 1 FROM preset_stat_methods WHERE method_key = 'standard_array');

INSERT INTO preset_stat_methods (method_key, display_name, method_family, point_pool, min_base_score, max_base_score, set_count, min_total_floor, fixed_array_json, step_costs_json, summary)
SELECT 'point_buy_27', 'Point Buy — Normal Fantasy (27 Points)', 'point_buy', 27, 8, 15, 1, NULL, '[]'::jsonb,
       '{"8":-1,"9":0,"10":1,"11":2,"12":3,"13":4,"14":5,"15":7}'::jsonb,
       'Classic 27-point buy on 8–15 base scores with standard 5.5e background/species/origin adjustments applied cleanly.'
WHERE NOT EXISTS (SELECT 1 FROM preset_stat_methods WHERE method_key = 'point_buy_27');

INSERT INTO preset_stat_methods (method_key, display_name, method_family, point_pool, min_base_score, max_base_score, set_count, min_total_floor, fixed_array_json, step_costs_json, summary)
SELECT 'point_buy_35', 'Point Buy — High Fantasy (35 Points, 10 Baseline)', 'point_buy', 35, 8, 16, 1, NULL, '[]'::jsonb,
       '{"8":-2,"9":-1,"10":0,"11":1,"12":2,"13":3,"14":5,"15":7,"16":9}'::jsonb,
       '35-point buy from a 10 baseline across all six stats (optional drop to 8 for refund, capped at 16 before bonuses).'
WHERE NOT EXISTS (SELECT 1 FROM preset_stat_methods WHERE method_key = 'point_buy_35');

INSERT INTO preset_stat_methods (method_key, display_name, method_family, point_pool, min_base_score, max_base_score, set_count, min_total_floor, fixed_array_json, step_costs_json, summary)
SELECT 'point_buy_44', 'Point Buy — Epic Fantasy (44 Points, 10 Baseline)', 'point_buy', 44, 8, 18, 1, NULL, '[]'::jsonb,
       '{"8":-2,"9":-1,"10":0,"11":1,"12":2,"13":3,"14":5,"15":7,"16":9,"17":12,"18":15}'::jsonb,
       '44-point buy from a 10 baseline (optional drop to 8 for refund, up to 18) with smooth step scaling.'
WHERE NOT EXISTS (SELECT 1 FROM preset_stat_methods WHERE method_key = 'point_buy_44');

CREATE TABLE IF NOT EXISTS preset_spells_and_gear (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  item_key TEXT NOT NULL UNIQUE,
  entry_type TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'core_55e',
  display_name TEXT NOT NULL,
  tag_label TEXT NOT NULL DEFAULT '',
  cost_gp DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  is_component_under_10gp BOOLEAN NOT NULL DEFAULT FALSE,
  summary TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'spell_fireball', 'spell', 'core_55e', 'Fireball (3rd Level)', 'Evocation · DEX Save', 0.00, FALSE,
       'Classic burst of flame erupting in a 20-foot radius for high-impact area damage.'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'spell_fireball');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'spell_healing_word', 'spell', 'core_55e', 'Healing Word (1st Level)', 'Abjuration · Bonus Action', 0.00, FALSE,
       'Ranged bonus-action heal that picks up downed allies quickly without burning your main action.'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'spell_healing_word');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'spell_misty_step', 'spell', 'core_55e', 'Misty Step (2nd Level)', 'Conjuration · Bonus Action', 0.00, FALSE,
       'Instant short-range teleport that escapes grapples, hazards, or bad positioning.'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'spell_misty_step');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'spell_chromatic_orb_gem', 'component', 'core_55e', '50 gp Diamond (Chromatic Orb / Revivify Tier)', '10+ gp Material · Tracked', 50.00, FALSE,
       'High-value material component at or above the 10 gp threshold; always tracked explicitly.'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'spell_chromatic_orb_gem');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'gear_longsword_mastery', 'gear', 'core_55e', 'Longsword (Sap Mastery)', '15 gp · Martial Melee', 15.00, FALSE,
       'Versatile 1d8/1d10 blade with Sap mastery to impose disadvantage on a target''s next attack.'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'gear_longsword_mastery');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'gear_arrows_20', 'gear', 'core_55e', 'Quiver of 20 Arrows', '1 gp · <10 gp Ammo Toggle', 1.00, TRUE,
       'Standard ammunition under 10 gp; abstracted automatically when the ammo & <10 gp component toggle is on.'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'gear_arrows_20');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'gear_thieves_tools', 'gear', 'core_55e', 'Thieves'' Tools', '25 gp · Dexterity / Lockcraft', 25.00, FALSE,
       'Essential lockpicking, trap disarming, and security kit for scouts and infiltrators.'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'gear_thieves_tools');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'gear_explorer_pack', 'gear', 'core_55e', 'Explorer''s Pack (Recommended Starter)', '10 gp · Pack + Gold Path', 10.00, FALSE,
       'Traveler kit with backpack, bedroll, rations, rope, and torch gear for expedition starts.'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'gear_explorer_pack');
