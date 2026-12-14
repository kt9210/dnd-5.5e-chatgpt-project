INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'greyhawk', 'Greyhawk (World of Greyhawk)', 'established_5e',
       'Classic sword-and-sorcery frontier of ancient ruins, scheming city-states, and forgotten vaults across the Flanaess.',
       '["sword-and-sorcery","ruins","intrigue"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'greyhawk');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'ravenloft', 'Ravenloft (Domains of Dread)', 'established_5e',
       'Gothic horror domains ruled by darklords where survival hinges on paranoia, bargains, and eerie mysteries.',
       '["gothic-horror","mystery","dark-fantasy"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'ravenloft');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'dragonlance', 'Dragonlance (Krynn)', 'established_5e',
       'Mythic war, knights, and old-world magic across Ansalon as ancient dragons and orders rise again.',
       '["epic-fantasy","knights","war"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'dragonlance');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'spelljammer', 'Spelljammer (Wildspace)', 'established_5e',
       'Swashbuckling astromancy and helm-driven ships sailing between wildspace systems, astral ports, and bizarre worlds.',
       '["astral-exploration","swashbuckling","arcane"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'spelljammer');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'planescape', 'Planescape (Outlands & Sigil)', 'established_5e',
       'Philosophical planar intrigue centered on Sigil, the City of Doors, and the ring of outer planes.',
       '["planar","intrigue","mythic"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'planescape');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'dark_sun', 'Dark Sun (Athas)', 'established_5e',
       'Brutal desert survival on a sun-scorched world of sorcerer-kings, defiling magic, and scarce steel and water.',
       '["survival","post-apocalyptic","grim"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'dark_sun');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'exandria', 'Exandria (Tal''Dorei & Wildemount)', 'expanded_5e',
       'Character-driven high fantasy shaped by ancient calamities, shifting borders, arcane academies, and living pantheons.',
       '["high-fantasy","factions","character-drama"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'exandria');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'tal_dorei', 'Tal''Dorei Reborn', 'expanded_5e',
       'Verdant valleys, republic politics, and lingering draconic scars across Emon, Whitestone, and the Ashkeeper Peaks.',
       '["high-fantasy","intrigue","frontier"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'tal_dorei');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'wildemount', 'Wildemount', 'expanded_5e',
       'Cold-war tension between the Dwendalian Empire and Kryn Dynasty alongside dunamis anomalies and maritime intrigue.',
       '["intrigue","dunamis","frontier"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'wildemount');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'drakkenheim', 'Drakkenheim (Third-Party)', 'third_party_5e',
       'A ruined city haunted by haze, delerium madness, and rival factions vying for control of the fallen capital.',
       '["dark-fantasy","factions","survival"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'drakkenheim');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'humblewood', 'Humblewood (Third-Party)', 'third_party_5e',
       'A rich woodland realm of birdfolk and humblefolk facing encroaching fires, ancient spirits, and forest politics.',
       '["woodland","factions","adventure"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'humblewood');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'ghostfire_grim_hollow', 'Grim Hollow / Etharis (Third-Party)', 'third_party_5e',
       'Grim dark fantasy where transformations, moral weight, and perilous frontier expeditions define every expedition.',
       '["grim-dark","transformations","survival"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'ghostfire_grim_hollow');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'homebrew_frontier_template', 'Frontier & Ruin Sandbox (Homebrew Starter)', 'custom_homebrew',
       'A flexible starter frontier packed with uncharted ruins, rival syndicates, and room to customize themes as you play.',
       '["frontier","sandbox","homebrew"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'homebrew_frontier_template');

INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'homebrew_planar_heist_template', 'Aether & Heist Syndicate (Homebrew Starter)', 'custom_homebrew',
       'High-stakes capers, arcane vaults, and shifting alliances ready to expand into your own permanent world.',
       '["heist","arcane","homebrew"]'::jsonb, TRUE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'homebrew_planar_heist_template');
