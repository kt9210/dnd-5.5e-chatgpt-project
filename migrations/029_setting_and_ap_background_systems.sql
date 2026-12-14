ALTER TABLE preset_backgrounds_and_feats
  ADD COLUMN IF NOT EXISTS setting_key TEXT,
  ADD COLUMN IF NOT EXISTS ap_key TEXT,
  ADD COLUMN IF NOT EXISTS systems_json JSONB NOT NULL DEFAULT '[]'::jsonb;

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'bg_strixhaven_lorehold', 'background', 'Lorehold Student (Strixhaven / 5.5e Upscaled)', 'expanded_55e', 'Strixhaven Initiate (5.5e Upscaled)',
       'Archaeology and history student at Lorehold College, upscaled to 2024 5.5e rules with campus exams, jobs, and extracurricular systems.',
       'strixhaven', 'ap_2021_strixhaven_curriculum_of_chaos',
       '["Campus Terms & Exams","Part-Time Jobs & Extracurriculars","College Standing & Relationship Points"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_strixhaven_lorehold');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'bg_strixhaven_prismari', 'background', 'Prismari Student (Strixhaven / 5.5e Upscaled)', 'expanded_55e', 'Strixhaven Initiate (5.5e Upscaled)',
       'Expressive elemental and performing arts student at Prismari College, upscaled to 2024 5.5e rules with campus life and creative showcase systems.',
       'strixhaven', 'ap_2021_strixhaven_curriculum_of_chaos',
       '["Campus Terms & Exams","Part-Time Jobs & Extracurriculars","College Standing & Relationship Points"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_strixhaven_prismari');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'bg_strixhaven_quandrix', 'background', 'Quandrix Student (Strixhaven / 5.5e Upscaled)', 'expanded_55e', 'Strixhaven Initiate (5.5e Upscaled)',
       'Mathematical and fractal magic student at Quandrix College, upscaled to 2024 5.5e rules with academic study and campus systems.',
       'strixhaven', 'ap_2021_strixhaven_curriculum_of_chaos',
       '["Campus Terms & Exams","Part-Time Jobs & Extracurriculars","College Standing & Relationship Points"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_strixhaven_quandrix');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'bg_strixhaven_silverquill', 'background', 'Silverquill Student (Strixhaven / 5.5e Upscaled)', 'expanded_55e', 'Strixhaven Initiate (5.5e Upscaled)',
       'Eloquence, shadow, and light-word student at Silverquill College, upscaled to 2024 5.5e rules with debate, exams, and campus standing.',
       'strixhaven', 'ap_2021_strixhaven_curriculum_of_chaos',
       '["Campus Terms & Exams","Part-Time Jobs & Extracurriculars","College Standing & Relationship Points"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_strixhaven_silverquill');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'bg_strixhaven_witherbloom', 'background', 'Witherbloom Student (Strixhaven / 5.5e Upscaled)', 'expanded_55e', 'Strixhaven Initiate (5.5e Upscaled)',
       'Life, death, and botanical magic student at Witherbloom College, upscaled to 2024 5.5e rules with campus terms, jobs, and clubs.',
       'strixhaven', 'ap_2021_strixhaven_curriculum_of_chaos',
       '["Campus Terms & Exams","Part-Time Jobs & Extracurriculars","College Standing & Relationship Points"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_strixhaven_witherbloom');

UPDATE preset_backgrounds_and_feats
SET setting_key = 'ravenloft',
    systems_json = '["Dark Gifts & Curses","Domains of Dread Survival & Fear"]'::jsonb
WHERE entry_key = 'bg_haunted_one';

UPDATE preset_backgrounds_and_feats
SET setting_key = 'eberron',
    systems_json = '["Dragonmark Least/Lesser/Greater Progression","House Standing & Khorvaire Intrigue"]'::jsonb
WHERE entry_key = 'bg_dragonmarked_heir';

UPDATE preset_backgrounds_and_feats
SET setting_key = 'planescape',
    ap_key = 'ap_2023_turn_of_fortunes_wheel',
    systems_json = '["Sigil Factions & Planar Portals","Incarnation Echoes & Outlands Rules"]'::jsonb
WHERE entry_key = 'bg_plane_touched';

UPDATE preset_backgrounds_and_feats
SET setting_key = 'spelljammer',
    systems_json = '["Wildspace & Astral Navigation","Spelljamming Helms & Crew Roles"]'::jsonb
WHERE entry_key = 'bg_astral_drifter';

UPDATE preset_backgrounds_and_feats
SET setting_key = 'dragonlance',
    ap_key = 'ap_2022_shadow_of_the_dragon_queen',
    systems_json = '["Knightly Orders & Squire/Knight/Rose Progression","Dragon Army Warfront & Krynn Lore"]'::jsonb
WHERE entry_key = 'bg_knight_of_solamnia';

UPDATE preset_backgrounds_and_feats
SET setting_key = 'dragonlance',
    ap_key = 'ap_2022_shadow_of_the_dragon_queen',
    systems_json = '["Lunar Phases & Towers of High Sorcery","White/Red/Black Robe Standing"]'::jsonb
WHERE entry_key = 'bg_mage_of_high_sorcery';

UPDATE preset_backgrounds_and_feats
SET setting_key = 'forgotten_realms',
    ap_key = 'ap_2026_arcana_unleashed_deadfall',
    systems_json = '["Red Wizards & Thayan Faction Standing","High-Arcane & Forbidden Lore"]'::jsonb
WHERE entry_key = 'bg_thayan_outcast';

UPDATE preset_backgrounds_and_feats
SET setting_key = 'ghostfire_grim_hollow',
    systems_json = '["Transformations & Corruption/Strain","Grim-Dark Frontier Survival"]'::jsonb
WHERE entry_key = 'bg_bleak_tracker';

UPDATE preset_backgrounds_and_feats
SET setting_key = 'drakkenheim',
    systems_json = '["Delerium Contamination & Haze","Inner City Faction Clocks"]'::jsonb
WHERE entry_key = 'bg_riftwarden';

UPDATE preset_backgrounds_and_feats
SET setting_key = 'humblewood',
    systems_json = '["Woodland Clans & Birdfolk/Humblefolk Standing","Ember Wildfire & Forest Spirit Clocks"]'::jsonb
WHERE entry_key = 'bg_woodland_warder';
