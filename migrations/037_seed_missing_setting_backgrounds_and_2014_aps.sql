-- Fork-safe seed for missing setting-specific backgrounds/systems and 2014+ AP upscaling

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'bg_feywild_bargain_weaver', 'background', 'Feywild Bargain-Weaver (5.5e Upscaled)', 'expanded_55e', 'Fey Touched / Lucky Origin Feat',
       'Broker of twilight favors, hospitality oaths, and domain-bound pacts across Prismeer and the Feywild.',
       'feywild_prismeer', 'ap_feywild_witchlight_carnival_arc',
       '["Fey Bargains & Favors","Hospitality Laws","Domain Time-Warps"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_feywild_bargain_weaver');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'bg_athas_silt_runner', 'background', 'Silt-Runner (Dark Sun / 5.5e Upscaled)', 'expanded_55e', 'Alert Origin Feat',
       'Skiff scout and water-broker surviving the Silt Sea, obsidian city-states, and defiler wastelands.',
       'athas_tyr', 'ap_dark_sun_freedom_arc_55e',
       '["Water & Steel Scarcity","Defiler vs Preserver Strain","Gladiator Standing"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_athas_silt_runner');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'bg_exandria_cobalt_seeker', 'background', 'Cobalt Soul Seeker (Exandria / 5.5e Upscaled)', 'expanded_55e', 'Skilled Origin Feat',
       'Archivist and truth-hunter tracking Vestiges, Luxon beacons, and border treaties across Tal''Dorei and Wildemount.',
       'exandria', 'ap_2022_call_of_the_netherdeep',
       '["Faction Clocks & Rep","Ruidium & Dunamis Lore","Vestige Leads"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_exandria_cobalt_seeker');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'bg_radiant_concord_envoy', 'background', 'Concord Envoy (Radiant Citadel / 5.5e Upscaled)', 'expanded_55e', 'Magic Initiate Origin Feat',
       'Diplomat and jewel-ward courier bridging the Radiant Citadel and its linked civilizations.',
       'radiant_citadel', 'ap_2022_radiant_citadel',
       '["Concord Jewel Portals","Civilization Standing","Anthology Hooks"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_radiant_concord_envoy');

-- Ensure 2014 classic APs are explicitly linked and marked 5.5e upscaled
UPDATE preset_adventure_paths
SET world_key = COALESCE(world_key, 'forgotten_realms'),
    world_name = COALESCE(world_name, 'Forgotten Realms'),
    is_legacy_upscaled = TRUE
WHERE ap_key IN (
  'ap_2014_lost_mine_of_phandelver',
  'ap_2014_hoard_of_the_dragon_queen',
  'ap_2014_rise_of_tiamat'
);
