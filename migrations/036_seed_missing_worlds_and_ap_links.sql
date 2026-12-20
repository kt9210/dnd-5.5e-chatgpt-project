INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'strixhaven', 'Strixhaven (Arcavios Academy)', 'expanded_5e',
       'Magical university of five colleges—Lorehold, Prismari, Quandrix, Silverquill, and Witherbloom—blending campus exams, clubs, and planar mysteries.',
       '["academy","arcane","campus_intrigue"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'strixhaven');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'radiant_citadel', 'Radiant Citadel (Concord Jewels)', 'expanded_5e',
       'Astral-anchored sanctuary city linked by concord jewels to diverse civilizations, festivals, and planar adventures.',
       '["planar","anthology","exploration"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'radiant_citadel');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'wildspace_multiverse', 'Multiverse & Anthology Hubs (Infinite Staircase / Golden Vault)', 'expanded_5e',
       'Cross-world hubs for heists, doorway crawls, and multiversal crises including Vecna, Golden Vault, and Infinite Staircase.',
       '["multiverse","heist","anthology"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'wildspace_multiverse');

UPDATE preset_adventure_paths
SET world_key = 'strixhaven',
    world_name = 'Strixhaven (Arcavios Academy)'
WHERE ap_key = 'ap_2021_strixhaven_curriculum_of_chaos'
  AND (world_key IS NULL OR world_key = '');

UPDATE preset_adventure_paths
SET world_key = 'radiant_citadel',
    world_name = 'Radiant Citadel (Concord Jewels)'
WHERE ap_key = 'ap_2022_radiant_citadel'
  AND (world_key IS NULL OR world_key = '');

UPDATE preset_adventure_paths
SET world_key = 'wildspace_multiverse',
    world_name = 'Multiverse & Anthology Hubs (Infinite Staircase / Golden Vault)'
WHERE ap_key IN (
  'ap_2024_quests_from_the_infinite_staircase',
  'ap_2023_keys_from_the_golden_vault',
  'ap_2024_vecna_eve_of_ruin',
  'ap_2024_vecna_nest_of_the_eldritch_eye',
  'ap_2026_stranger_things_hellfire_club'
) AND (world_key IS NULL OR world_key = '');
