INSERT INTO preset_stat_methods (method_key, display_name, method_family, point_pool, min_base_score, max_base_score, set_count, min_total_floor, fixed_array_json, step_costs_json, summary, adventure_tier)
SELECT 'high_fantasy_array', 'High Fantasy Array', 'array', NULL, 10, 17, 1, 79, '[17,16,14,13,11,8]'::jsonb, '{}'::jsonb,
       'Assign the High Fantasy array numbers across your ability scores without altering their values.',
       'high_fantasy'
WHERE NOT EXISTS (SELECT 1 FROM preset_stat_methods WHERE method_key = 'high_fantasy_array');

INSERT INTO preset_stat_methods (method_key, display_name, method_family, point_pool, min_base_score, max_base_score, set_count, min_total_floor, fixed_array_json, step_costs_json, summary, adventure_tier)
SELECT 'rolled_high_fantasy', 'Rolled High Fantasy (5 Sets)', 'rolled', NULL, 3, 18, 5, 76, '[]'::jsonb, '{}'::jsonb,
       'Pick one whole 5-set roll tuned for High Fantasy and assign those numbers without altering their values.',
       'high_fantasy'
WHERE NOT EXISTS (SELECT 1 FROM preset_stat_methods WHERE method_key = 'rolled_high_fantasy');
