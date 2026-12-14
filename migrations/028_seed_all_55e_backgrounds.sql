INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_artisan', 'background', 'Artisan (5.5e Upscaled)', 'core_55e', 'Crafter Origin Feat',
       'Skilled maker and guild craftsperson upscaled to 2024 5.5e background rules with Crafter origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_artisan');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_charlatan', 'background', 'Charlatan (5.5e Upscaled)', 'core_55e', 'Skilled Origin Feat',
       'Master of aliases, forged papers, and street cons upscaled to 2024 5.5e rules with Skilled origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_charlatan');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_entertainer', 'background', 'Entertainer (5.5e Upscaled)', 'core_55e', 'Musician Origin Feat',
       'Stage performer, storyteller, and crowd-pleaser upscaled to 2024 5.5e rules with Musician origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_entertainer');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_farmer', 'background', 'Farmer (5.5e Upscaled)', 'core_55e', 'Tough Origin Feat',
       'Hardy cultivator of fields and livestock upscaled to 2024 5.5e rules with Tough origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_farmer');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_guard', 'background', 'Guard (5.5e Upscaled)', 'core_55e', 'Alert Origin Feat',
       'Watchkeeper, patrol sentry, and law-enforcer upscaled to 2024 5.5e rules with Alert origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_guard');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_guide', 'background', 'Guide (5.5e Upscaled)', 'core_55e', 'Magic Initiate (Druid) Feat',
       'Wilderness scout and trailblazer upscaled to 2024 5.5e rules with Magic Initiate (Druid) origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_guide');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_hermit', 'background', 'Hermit (5.5e Upscaled)', 'core_55e', 'Healer Origin Feat',
       'Solitary seeker of quiet truths and herbal remedies upscaled to 2024 5.5e rules with Healer origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_hermit');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_merchant', 'background', 'Merchant (5.5e Upscaled)', 'core_55e', 'Lucky Origin Feat',
       'Caravan trader and commercial broker upscaled to 2024 5.5e rules with Lucky origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_merchant');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_noble', 'background', 'Noble (5.5e Upscaled)', 'core_55e', 'Skilled Origin Feat',
       'Highborn house scion or patron upscaled to 2024 5.5e rules with Skilled origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_noble');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_sailor', 'background', 'Sailor (5.5e Upscaled)', 'core_55e', 'Tavern Brawler Origin Feat',
       'Deckhand, navigator, and sea-faring crew upscaled to 2024 5.5e rules with Tavern Brawler origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_sailor');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_scribe', 'background', 'Scribe (5.5e Upscaled)', 'core_55e', 'Skilled Origin Feat',
       'Archivist, clerk, and record-keeper upscaled to 2024 5.5e rules with Skilled origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_scribe');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_folk_hero', 'background', 'Folk Hero (5.5e Upscaled)', 'core_55e', 'Tough Origin Feat',
       'Legacy common champion of the people upscaled to 2024 5.5e background rules with Tough origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_folk_hero');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_guild_artisan', 'background', 'Guild Artisan (5.5e Upscaled)', 'core_55e', 'Crafter Origin Feat',
       'Legacy guild craftsperson upscaled to 2024 5.5e background rules with Crafter origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_guild_artisan');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_outlander', 'background', 'Outlander (5.5e Upscaled)', 'core_55e', 'Alert Origin Feat',
       'Legacy frontier wanderer and hunter upscaled to 2024 5.5e background rules with Alert origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_outlander');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_urchin', 'background', 'Urchin (5.5e Upscaled)', 'core_55e', 'Lucky Origin Feat',
       'Legacy street survivor upscaled to 2024 5.5e background rules with Lucky origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_urchin');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_haunted_one', 'background', 'Haunted One (Ravenloft / 5.5e Upscaled)', 'expanded_55e', 'Alert Origin Feat',
       'Gothic dark-gift survivor upscaled to 2024 5.5e rules with Alert origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_haunted_one');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_dragonmarked_heir', 'background', 'Dragonmarked Heir (Eberron / 5.5e Upscaled)', 'expanded_55e', 'Magic Initiate Origin Feat',
       'Khorvaire house scion upscaled to 2024 5.5e rules with Magic Initiate origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_dragonmarked_heir');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_plane_touched', 'background', 'Plane-Touched (Planescape / 5.5e Upscaled)', 'expanded_55e', 'Magic Initiate Origin Feat',
       'Sigil and Outlands planar traveler upscaled to 2024 5.5e rules with Magic Initiate origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_plane_touched');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_knight_of_solamnia', 'background', 'Knight of Solamnia (Dragonlance / 5.5e Upscaled)', 'expanded_55e', 'Squire of Solamnia (5.5e Upscaled)',
       'Krynnish knightly order background upscaled to 2024 5.5e rules with Squire of Solamnia perk.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_knight_of_solamnia');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_mage_of_high_sorcery', 'background', 'Mage of High Sorcery (Dragonlance / 5.5e Upscaled)', 'expanded_55e', 'Initiate of High Sorcery (5.5e Upscaled)',
       'Tower of High Sorcery initiate upscaled to 2024 5.5e rules with Initiate of High Sorcery perk.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_mage_of_high_sorcery');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_thayan_outcast', 'background', 'Thayan Outcast (Forgotten Realms / 5.5e Upscaled)', 'expanded_55e', 'Magic Initiate (Wizard) Feat',
       'Exile or rival of Thay upscaled to 2024 5.5e rules with Magic Initiate (Wizard) origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_thayan_outcast');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_riftwarden', 'background', 'Riftwarden (Drakkenheim / Third-Party 5.5e Upscaled)', 'third_party_55e', 'Alert Origin Feat',
       'Third-party haze and delerium warden upscaled to 2024 5.5e rules with Alert origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_riftwarden');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_bleak_tracker', 'background', 'Bleak Tracker (Grim Hollow / Third-Party 5.5e Upscaled)', 'third_party_55e', 'Tough Origin Feat',
       'Third-party grim-dark monster tracker upscaled to 2024 5.5e rules with Tough origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_bleak_tracker');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_woodland_warder', 'background', 'Woodland Warder (Humblewood / Third-Party 5.5e Upscaled)', 'third_party_55e', 'Healer Origin Feat',
       'Third-party forest guardian upscaled to 2024 5.5e rules with Healer origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_woodland_warder');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_cinder_scholar', 'background', 'Cinder Scholar (2024–2026 Era / 5.5e Upscaled)', 'core_55e', 'Magic Initiate (Wizard) Feat',
       'Arcane researcher of modern 5.5e era campaigns upscaled to 2024 rules with Magic Initiate (Wizard).'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_cinder_scholar');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_astral_drifter', 'background', 'Astral Drifter (Spelljammer / 5.5e Upscaled)', 'expanded_55e', 'Lucky Origin Feat',
       'Wildspace and Astral Sea traveler upscaled to 2024 5.5e rules with Lucky origin feat.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_astral_drifter');
