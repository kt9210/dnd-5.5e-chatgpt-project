INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2014_lost_mine_of_phandelver', 'forgotten_realms', 'Forgotten Realms', 'Lost Mine of Phandelver (5.5e Upscaled)',
       'Frontier starter adventure across Phandalin, Cragmaw Hideout, and Wave Echo Cave upscaled to 2024 5.5e rules.',
       'A dwarven guide hires you to escort supplies to Phandalin before vanishing near the High Road.',
       '["frontier","mystery","classic-5e"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2014_lost_mine_of_phandelver');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2014_hoard_of_the_dragon_queen', 'forgotten_realms', 'Forgotten Realms', 'Hoard of the Dragon Queen (5.5e Upscaled)',
       'Cult of the Dragon raids across Greenest and the road north toward Castle Naerytar upscaled to 2024 5.5e rules.',
       'Dragon attacks strike a frontier town at night while cultists gather draconic treasure along the trade roads.',
       '["dragons","cult-intrigue","classic-5e"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2014_hoard_of_the_dragon_queen');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2014_rise_of_tiamat', 'forgotten_realms', 'Forgotten Realms', 'The Rise of Tiamat (5.5e Upscaled)',
       'High-stakes council diplomacy and dragon cult confrontation across Faerun upscaled to 2024 5.5e rules.',
       'Factions summon proven adventurers to a high council as cultists move to free Tiamat from Avernus.',
       '["dragons","factions","high-stakes"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2014_rise_of_tiamat');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2015_princes_of_the_apocalypse', 'forgotten_realms', 'Forgotten Realms', 'Princes of the Apocalypse (5.5e Upscaled)',
       'Four elemental cults threaten the Dessarin Valley with rifts and temple dungeons upscaled to 2024 5.5e rules.',
       'Missing delegates and elemental weather anomalies draw investigators into the Dessarin Valley.',
       '["elemental","sandbox","classic-5e"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2015_princes_of_the_apocalypse');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2015_out_of_the_abyss', 'forgotten_realms', 'Forgotten Realms', 'Out of the Abyss (5.5e Upscaled)',
       'Survival and demon-lord madness across Underdark outposts from Velkynvelve to Menzoberranzan upscaled to 2024 5.5e rules.',
       'Held captive in a drow outpost deep beneath the earth, you must escape before madness claims the cavern.',
       '["underdark","survival","dark-fantasy"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2015_out_of_the_abyss');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2016_curse_of_strahd', 'ravenloft', 'Ravenloft (Domains of Dread)', 'Curse of Strahd (5.5e Upscaled)',
       'Gothic horror in Barovia ruled by vampire lord Strahd von Zarovich upscaled to 2024 5.5e rules.',
       'Mist seals off a dark valley where a fortune-teller''s reading points toward relics needed to survive the night.',
       '["gothic-horror","mystery","dark-fantasy"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2016_curse_of_strahd');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2016_storm_kings_thunder', 'forgotten_realms', 'Forgotten Realms', 'Storm King''s Thunder (5.5e Upscaled)',
       'Giant clans clash across the Sword Coast after the shattering of the Ordning upscaled to 2024 5.5e rules.',
       'Giant raids surge across frontier settlements while cloud and storm rulers seek allies in the North.',
       '["giants","frontier","sandbox"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2016_storm_kings_thunder');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2017_tales_from_the_yawning_portal', 'forgotten_realms', 'Forgotten Realms', 'Tales from the Yawning Portal (5.5e Upscaled)',
       'Anthology of seven classic dungeon crawls from Sunless Citadel to Tomb of Horrors upscaled to 2024 5.5e rules.',
       'Rumors at the Yawning Portal tavern point to sealed dungeons holding old-world treasures and deadly traps.',
       '["dungeon-crawl","anthology","classic-5e"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2017_tales_from_the_yawning_portal');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2017_tomb_of_annihilation', 'forgotten_realms', 'Forgotten Realms', 'Tomb of Annihilation (5.5e Upscaled)',
       'Jungle expedition across Chult and a lethal tomb to end the Death Curse upscaled to 2024 5.5e rules.',
       'Resurrection magic fails worldwide as a death curse drains the raised—pointing toward the jungles of Chult.',
       '["jungle","exploration","deadly-delve"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2017_tomb_of_annihilation');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2018_waterdeep_dragon_heist', 'forgotten_realms', 'Forgotten Realms', 'Waterdeep: Dragon Heist (5.5e Upscaled)',
       'Urban caper and faction intrigue in Waterdeep over a hidden cache of dragons (gold coins) upscaled to 2024 5.5e rules.',
       'A bar brawl and a dying informant draw you into Waterdeep''s street gangs and noble vault hunt.',
       '["heist","urban","intrigue"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2018_waterdeep_dragon_heist');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2018_dungeon_of_the_mad_mage', 'forgotten_realms', 'Forgotten Realms', 'Waterdeep: Dungeon of the Mad Mage (5.5e Upscaled)',
       'Twenty-three levels of Undermountain beneath Waterdeep shaped by Halaster Blackcloak upscaled to 2024 5.5e rules.',
       'A portal in the Yawning Portal opens onto the deep levels of Undermountain where rival delvers compete.',
       '["megadungeon","dungeon-crawl","arcane"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2018_dungeon_of_the_mad_mage');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2019_ghosts_of_saltmarsh', 'greyhawk', 'Greyhawk (World of Greyhawk)', 'Ghosts of Saltmarsh (5.5e Upscaled)',
       'Coastal smuggling, haunted ships, and sea-faring intrigue around Saltmarsh upscaled to 2024 5.5e rules.',
       'Town officials in Saltmarsh seek discreet help investigating haunted estates and contraband ships along the coast.',
       '["nautical","mystery","factions"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2019_ghosts_of_saltmarsh');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2019_dragon_of_icespire_peak', 'forgotten_realms', 'Forgotten Realms', 'Dragon of Icespire Peak (5.5e Upscaled)',
       'Frontier job board and white dragon threat around Phandalin and Icespire Hold upscaled to 2024 5.5e rules.',
       'A posting board in Phandalin offers urgent frontier jobs while a white dragon claims nearby peaks.',
       '["frontier","dragons","quest-board"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2019_dragon_of_icespire_peak');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2019_descent_into_avernus', 'forgotten_realms', 'Forgotten Realms', 'Baldur''s Gate: Descent into Avernus (5.5e Upscaled)',
       'Infernal intrigue in Baldur''s Gate followed by war-machine travel in Avernus upscaled to 2024 5.5e rules.',
       'Dark cultists and corrupted watch officers stir unrest in Baldur''s Gate before a city vanishes toward Avernus.',
       '["fiendish","planar","dark-fantasy"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2019_descent_into_avernus');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2020_rime_of_the_frostmaiden', 'forgotten_realms', 'Forgotten Realms', 'Icewind Dale: Rime of the Frostmaiden (5.5e Upscaled)',
       'Endless winter and horror across Icewind Dale''s Ten-Towns and glacial ruins upscaled to 2024 5.5e rules.',
       'Everlasting night and cruel sacrifices grip Icewind Dale as strange happenings mount across Ten-Towns.',
       '["arctic-horror","survival","mystery"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2020_rime_of_the_frostmaiden');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2020_candlekeep_mysteries', 'forgotten_realms', 'Forgotten Realms', 'Candlekeep Mysteries (5.5e Upscaled)',
       'Seventeen book-triggered mystery adventures rooted in Candlekeep''s library upscaled to 2024 5.5e rules.',
       'A curious tome uncovered in Candlekeep''s vaults reveals clues tied to a missing scholar and a live threat.',
       '["mystery","anthology","arcane"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2020_candlekeep_mysteries');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2021_wild_beyond_the_witchlight', 'forgotten_realms', 'Forgotten Realms', 'The Wild Beyond the Witchlight (5.5e Upscaled)',
       'Whimsical feywild carnival and domain journey through Prismeer upscaled to 2024 5.5e rules.',
       'A mysterious carnival arrives with stolen memories and a one-way passage into the Feywild.',
       '["feywild","whimsical","roleplay"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2021_wild_beyond_the_witchlight');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2021_strixhaven_curriculum_of_chaos', NULL, NULL, 'Strixhaven: A Curriculum of Chaos (5.5e Upscaled)',
       'Magical academy life, campus mysteries, and rival colleges upscaled to 2024 5.5e rules.',
       'Orientation at the magical college begins with campus clubs, studies, and an unexpected arcane disruption.',
       '["academy","arcane","mystery"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2021_strixhaven_curriculum_of_chaos');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2022_call_of_the_netherdeep', 'exandria', 'Exandria (Tal''Dorei & Wildemount)', 'Critical Role: Call of the Netherdeep (5.5e Upscaled)',
       'Rival adventurers, ruidium corruption, and a journey from Xhorhas into the Netherdeep upscaled to 2024 5.5e rules.',
       'A festival in Jigow and a strange red crystal draw you into a race against rival seekers.',
       '["rivalry","exandria","intrigue"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2022_call_of_the_netherdeep');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2022_radiant_citadel', NULL, NULL, 'Journeys Through the Radiant Citadel (5.5e Upscaled)',
       'Thirteen adventures connecting the Radiant Citadel to diverse worlds and concord jewels upscaled to 2024 5.5e rules.',
       'A concord jewel in the Radiant Citadel flickers with trouble from a linked land in need of help.',
       '["anthology","planar","adventure"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2022_radiant_citadel');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2022_dragons_of_stormwreck_isle', NULL, NULL, 'Dragons of Stormwreck Isle (5.5e Upscaled)',
       'Starter adventure on a storm-lashed island shaped by ancient draconic conflict upscaled to 2024 5.5e rules.',
       'An experienced guide brings you to a monastery on Stormwreck Isle as rival dragons stir nearby.',
       '["dragons","starter","island"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2022_dragons_of_stormwreck_isle');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2022_shadow_of_the_dragon_queen', 'dragonlance', 'Dragonlance (Krynn)', 'Dragonlance: Shadow of the Dragon Queen (5.5e Upscaled)',
       'War of the Lance campaign across Solamnia and Neraka against the Dragon Armies upscaled to 2024 5.5e rules.',
       'Dragon Army scouts push into a quiet town as war spreads across Krynn.',
       '["war","dragons","krynn"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2022_shadow_of_the_dragon_queen');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2023_tyranny_of_dragons', 'forgotten_realms', 'Forgotten Realms', 'Tyranny of Dragons (5.5e Upscaled)',
       'Complete two-part campaign uniting Hoard of the Dragon Queen and The Rise of Tiamat upscaled to 2024 5.5e rules.',
       'Cult raids and dragon sightings escalate across the realm as a grand plot takes shape.',
       '["dragons","epic-campaign","factions"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2023_tyranny_of_dragons');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2023_keys_from_the_golden_vault', NULL, NULL, 'Keys from the Golden Vault (5.5e Upscaled)',
       'Thirteen heist adventures dispatched via golden miniature lockboxes upscaled to 2024 5.5e rules.',
       'A miniature golden vault delivers a high-stakes job offer with clues and a clear objective.',
       '["heist","anthology","stealth"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2023_keys_from_the_golden_vault');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2023_phandelver_and_below', 'forgotten_realms', 'Forgotten Realms', 'Phandelver and Below: The Shattered Obelisk (5.5e Upscaled)',
       'Expanded Phandalin adventure turning into a Far Realm and obelisk mystery upscaled to 2024 5.5e rules.',
       'Strange incidents in Phandalin hint that an ancient obelisk threat is waking beneath the region.',
       '["mystery","far-realm","frontier"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2023_phandelver_and_below');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2023_turn_of_fortunes_wheel', 'planescape', 'Planescape (Outlands & Sigil)', 'Planescape: Turn of Fortune''s Wheel (5.5e Upscaled)',
       'Planar mystery across Sigil and the Outlands tied to shifting incarnations upscaled to 2024 5.5e rules.',
       'Strange echoes of past lives follow you through Sigil''s streets and portals.',
       '["planar","mystery","sigil"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2023_turn_of_fortunes_wheel');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2024_vecna_nest_of_the_eldritch_eye', NULL, NULL, 'Vecna: Nest of the Eldritch Eye',
       'Level 3 introduction adventure revealing clues of Vecna''s rising ritual.',
       'An investigation uncovers dark cult activity pointing toward a secret ritual site.',
       '["mystery","undead","vecna"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2024_vecna_nest_of_the_eldritch_eye');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2024_vecna_eve_of_ruin', NULL, NULL, 'Vecna: Eve of Ruin',
       'High-level multiverse campaign (Levels 10-20) racing across worlds to stop Vecna.',
       'Powerful allies call on you as Vecna prepares to rewrite reality across the multiverse.',
       '["high-level","multiverse","vecna"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2024_vecna_eve_of_ruin');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2024_quests_from_the_infinite_staircase', NULL, NULL, 'Quests from the Infinite Staircase',
       'Six classic adventures remastered for 5e/5.5e and linked by the Infinite Staircase.',
       'A wish-granting noble genie and a doorway in the Infinite Staircase open a path to classic realms.',
       '["anthology","classic","planar"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2024_quests_from_the_infinite_staircase');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2025_dragon_delves', NULL, NULL, 'Dragon Delves',
       'Ten dragon-themed adventures across tiers of play from levels 1 to 12.',
       'A lead on a dragon''s lair or hoard sets off a focused adventure in a dragon-haunted region.',
       '["dragons","anthology","delve"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2025_dragon_delves');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2025_heroes_of_the_borderlands', NULL, NULL, 'Heroes of the Borderlands',
       'Starter adventure featuring wilderness travel, a frontier keep, and the Caves of Chaos.',
       'Word of trouble in the borderlands and nearby caves calls for capable newcomers.',
       '["starter","frontier","dungeon-crawl"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2025_heroes_of_the_borderlands');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2026_arcana_unleashed_deadfall', 'forgotten_realms', 'Forgotten Realms', 'Arcana Unleashed: Deadfall',
       'High-level Forgotten Realms and Thay adventure (Levels 11-20) facing arcane peril.',
       'Arcane fallout and Thayan schemes demand high-level intervention across perilous territories.',
       '["high-level","arcane","forgotten-realms"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2026_arcana_unleashed_deadfall');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ap_2026_stranger_things_hellfire_club', NULL, NULL, 'Stranger Things: Welcome to the Hellfire Club',
       'Boxed adventure inspired by tabletop campaign nights and strange supernatural mysteries.',
       'A campaign night and mysterious local happenings pull you into a gripping adventure.',
       '["mystery","boxed-set","adventure"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ap_2026_stranger_things_hellfire_club');
