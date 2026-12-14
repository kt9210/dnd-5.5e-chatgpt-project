INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'eberron_sharn_syndicates', 'eberron', 'Eberron', 'Whispers of Lower Sharn',
       'High-altitude noir in the City of Towers pitting dragonmarked syndicates, warforged enclaves, and planar schemers against each other.',
       'A skycoach courier vanishes above Lower Dura carrying a ciphered manifest tied to an outlawed arcane syndicate.',
       '["magitech","noir","intrigue"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'eberron_sharn_syndicates');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'fr_underdark_rift', 'forgotten_realms', 'Forgotten Realms', 'Beneath the Moonsea Vaults',
       'Classic Sword Coast and Moonsea intrigue blending ancient Netherese ruins, rival merchant houses, and subterranean hazards.',
       'Ancient ward-stones beneath a Moonsea ruin hum with unstable magic just as rival expeditions converge on the valley.',
       '["high-fantasy","factions","mystery"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'fr_underdark_rift');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'greyhawk_flanaess_ruins', 'greyhawk', 'Greyhawk (World of Greyhawk)', 'Vaults of the Cairn Hills (5.5e Upscaled)',
       'Classic sword-and-sorcery frontier delves and scheming border baronies upscaled into 2024 5.5e mechanics.',
       'Flooded barrows along the Cairn Hills spill old-empire relics onto the market, sparking quiet rivalries among local lords.',
       '["sword-and-sorcery","ruins","frontier"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'greyhawk_flanaess_ruins');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'ravenloft_mist_sanctum', 'ravenloft', 'Ravenloft (Domains of Dread)', 'Ledger of the Mistbound Abbey (5.5e Upscaled)',
       'Gothic horror investigation and survival where every bargain carries a shadow and no safe haven stays quiet for long.',
       'A sealed abbey bell tolls across the fog at midnight while a vanished archivist''s final ledger arrives with a single key.',
       '["gothic-horror","mystery","dark-fantasy"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'ravenloft_mist_sanctum');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'spelljammer_astral_drift', 'spelljammer', 'Spelljammer (Wildspace)', 'Corsairs of the Astral Reef',
       'Swashbuckling wildspace exploration across dead gods, asteroid ports, and helm-driven ships.',
       'A battered spelljamming hull drifts into port with a star-chart etched in celestial bronze and a crew offering half-share.',
       '["astral-exploration","swashbuckling","arcane"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'spelljammer_astral_drift');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'planescape_sigil_doors', 'planescape', 'Planescape (Outlands & Sigil)', 'Keys of the Shifting Wards',
       'Planar intrigue and faction politics across Sigil''s wards and the Outlands ring.',
       'A portal key unlocks three different doors in a single night, drawing faction agents and planar brokers into the open.',
       '["planar","intrigue","mythic"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'planescape_sigil_doors');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'exandria_wildemount_border', 'exandria', 'Exandria (Tal''Dorei & Wildemount)', 'Tides of the Marrow Valley',
       'Character-driven frontier and faction intrigue shaped by ancient calamities, arcane secrets, and shifting borders.',
       'A border envoy disappears near a contested valley ruin just as arcane anomalies stir in the nearby hills.',
       '["high-fantasy","intrigue","factions"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'exandria_wildemount_border');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'drakkenheim_delerium_run', 'drakkenheim', 'Drakkenheim (Third-Party)', 'Ash & Delerium in the Inner City',
       'Grim third-party ruin-delving and faction politics inside a haze-haunted city where delerium shapes every choice.',
       'A faction scout returns from the outer ruins with a fractured delerium crystal and word of a contested relic cache.',
       '["dark-fantasy","factions","survival"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'drakkenheim_delerium_run');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'humblewood_ember_watch', 'humblewood', 'Humblewood (Third-Party)', 'Embers Over the Wood',
       'Woodland adventure and community intrigue balancing forest spirits, birdfolk and humblefolk clans, and encroaching wildfires.',
       'Ash drifts over the woodland canopy at dawn as border wardens call for help investigating strange tremors near the ash-line.',
       '["woodland","factions","adventure"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'humblewood_ember_watch');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'grim_hollow_etharis_hunt', 'ghostfire_grim_hollow', 'Grim Hollow / Etharis (Third-Party)', 'Covenant of the Bleak March',
       'Grim-dark monster hunting and moral survival across a scarred frontier where dark transformations and tough bargains loom.',
       'A frontier town''s night-watch bells ring without a bell-ringer as a wounded hunter arrives seeking aid before dusk.',
       '["grim-dark","transformations","survival"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'grim_hollow_etharis_hunt');

INSERT INTO preset_adventure_paths (ap_key, world_key, world_name, ap_title, summary, default_hook, theme_tags_json, is_legacy_upscaled)
SELECT 'universal_heist_conclave', NULL, NULL, 'The Gilded Conclave Heist',
       'A adaptable high-stakes infiltration and heist hook that fits frontier cities, arcane enclaves, or faction hubs.',
       'A high-society gala masks an underground vault transfer that only opens during a brief arcane ward shift.',
       '["heist","intrigue","mystery"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_adventure_paths WHERE ap_key = 'universal_heist_conclave');
