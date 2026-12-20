-- Fork-safe seed for setting-aligned 5.5e species and origin feats

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json, blurb)
SELECT 'githyanki_zerai', 'Gith (Githyanki / Githzerai)', 'expanded_55e', 'Medium', 30,
       'Astral-forged psionic warriors and monastic minds shaped by the Astral Sea, Limbo, and Planescape.',
       '["Psionics","Astral Step","Mental Defense"]'::jsonb,
       'Blade-bound corsairs of the Astral Sea and disciplined monks of Limbo. Built for planar raiders, psionic duelists, and outcasts of the Great Wheel.'
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'githyanki_zerai');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json, blurb)
SELECT 'shifter', 'Shifter (Eberron / 5.5e Upscaled)', 'expanded_55e', 'Medium', 30,
       'Bestial-blooded frontier trackers who channel temporary shifts for speed, claws, resilience, or senses.',
       '["Shifting","Bestial Instinct","Darkvision"]'::jsonb,
       'Wild-hearted descendants of lycanthropes across Khorvaire and frontier marches. Great for rangers, skirmishers, and pack-bound survivors.'
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'shifter');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json, blurb)
SELECT 'fairy_harengon', 'Feywild Kin (Fairy / Harengon)', 'expanded_55e', 'Small', 30,
       'Twilight-touched flyers and leapers carrying Feywild magic, rabbit-hop mobility, and prankster wit.',
       '["Fey Magic","Hop / Flight","Charm Resistance"]'::jsonb,
       'Winged fairies and bounding harengon from Prismeer and the Feywild. Ideal for scouts, bards, and bargain-makers.'
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'fairy_harengon');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json, blurb)
SELECT 'owlin_leonin', 'Academy & Mythic Kin (Owlin / Leonin)', 'expanded_55e', 'Medium', 30,
       'Silent-winged scholars and roaring pride-guardians suited for campus intrigue, arenas, and mythic quests.',
       '["Silent Feathers / Roar","Darkvision","5.5e Upscaled"]'::jsonb,
       'Feathered night-students and lion-hearted champions fitting Strixhaven, Theros-inspired arcs, and planar academies.'
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'owlin_leonin');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json, blurb)
SELECT 'thri_kreen_mul', 'Wasteland Kin (Thri-Kreen / Mul)', 'third_party_55e', 'Medium', 35,
       'Chitinous desert hunters and tireless labor-born survivors tuned for Dark Sun and harsh frontier survival.',
       '["Chitin / Grit","Psionic Carapace","Endurance"]'::jsonb,
       'Mantis-kin psionic nomads and dwarven-human muls forged by Athas''s sun, arenas, and silt seas.'
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'thri_kreen_mul');

-- Core 5.5e Origin Feats missing from preset_backgrounds_and_feats
INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'feat_crafter', 'origin_feat', 'Crafter', 'core_55e', 'Fast Crafting & Discounts',
       'Proficiency with three artisan tools, 20% crafting discount, and rapid temporary gear fabrication.',
       NULL, NULL, '[]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_crafter');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'feat_healer', 'origin_feat', 'Healer', 'core_55e', 'Battle Medic & Rerolls',
       'Reroll low healing dice and stabilize or restore HP using a Healer''s Kit in combat.',
       NULL, NULL, '[]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_healer');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'feat_magic_initiate_wizard', 'origin_feat', 'Magic Initiate (Wizard)', 'core_55e', '2 Cantrips + 1st-Lv Spell',
       'Learn two Wizard cantrips and one 1st-level Wizard spell castable once per long rest or with slots.',
       NULL, NULL, '[]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_magic_initiate_wizard');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'feat_magic_initiate_cleric', 'origin_feat', 'Magic Initiate (Cleric)', 'core_55e', '2 Cantrips + 1st-Lv Spell',
       'Learn two Cleric cantrips and one 1st-level Cleric spell for support, wards, or guidance.',
       NULL, NULL, '[]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_magic_initiate_cleric');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'feat_magic_initiate_druid', 'origin_feat', 'Magic Initiate (Druid)', 'core_55e', '2 Cantrips + 1st-Lv Spell',
       'Learn two Druid cantrips and one 1st-level Druid spell for nature utility and primal defense.',
       NULL, NULL, '[]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_magic_initiate_druid');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'feat_musician', 'origin_feat', 'Musician', 'core_55e', 'Heroic Inspiration Song',
       'Grant Heroic Inspiration to allies after a Short or Long Rest with instrument proficiency.',
       NULL, NULL, '[]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_musician');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'feat_savage_attacker', 'origin_feat', 'Savage Attacker', 'core_55e', 'Weapon Damage Reroll',
       'Roll weapon damage dice twice once per turn and use either total.',
       NULL, NULL, '[]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_savage_attacker');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'feat_skilled', 'origin_feat', 'Skilled', 'core_55e', '3 Skill/Tool Proficiencies',
       'Gain proficiency in any combination of three skills or tools.',
       NULL, NULL, '[]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_skilled');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT 'feat_tavern_brawler', 'origin_feat', 'Tavern Brawler', 'core_55e', 'Unarmed Dice & Shoves',
       'Deal 1d4 + STR unarmed damage and push targets 5 ft on hit.',
       NULL, NULL, '[]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_tavern_brawler');
