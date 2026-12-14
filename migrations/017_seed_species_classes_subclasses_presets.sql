CREATE TABLE IF NOT EXISTS preset_species (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  species_key TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'core_55e',
  size_category TEXT NOT NULL DEFAULT 'Medium',
  speed_ft INTEGER NOT NULL DEFAULT 30,
  summary TEXT NOT NULL DEFAULT '',
  traits_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS preset_classes (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  class_key TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'core_55e',
  hit_die INTEGER NOT NULL DEFAULT 8,
  primary_abilities_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  subclass_level INTEGER NOT NULL DEFAULT 3,
  summary TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS preset_subclasses (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  subclass_key TEXT NOT NULL UNIQUE,
  class_key TEXT NOT NULL,
  display_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'core_55e',
  unlock_level INTEGER NOT NULL DEFAULT 3,
  summary TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS preset_backgrounds_and_feats (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  entry_key TEXT NOT NULL UNIQUE,
  entry_type TEXT NOT NULL,
  display_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'core_55e',
  perk_label TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'human', 'Human', 'core_55e', 'Medium', 30,
       'Adaptable pioneers gaining versatile resourcefulness, extra origin feat versatility, and rapid mastery.',
       '["Versatile","Resourceful","Origin Feat"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'human');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'elf', 'Elf (High / Wood / Drow)', 'core_55e', 'Medium', 30,
       'Keen-sensed dwellers of ancient groves, starlit spires, or the Underdark with trance, darkvision, and lineage spells.',
       '["Darkvision","Trance","Lineage Spells"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'elf');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'dwarf', 'Dwarf', 'core_55e', 'Medium', 30,
       'Resilient stone-kin built for endurance, poison resistance, darkvision, and tremorsense stonework awareness.',
       '["Darkvision","Poison Resilience","Stonecunning"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'dwarf');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'halfling', 'Halfling', 'core_55e', 'Small', 25,
       'Nimble and remarkably lucky travelers able to reroll natural 1s on d20 rolls and slip past larger foes.',
       '["Lucky","Brave","Nimble"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'halfling');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'dragonborn', 'Dragonborn', 'core_55e', 'Medium', 30,
       'Draconic-blooded champions wielding elemental breath weapons, resistance, and commanding presence.',
       '["Breath Weapon","Damage Resistance","Darkvision"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'dragonborn');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'gnome', 'Gnome (Forest / Rock)', 'core_55e', 'Small', 25,
       'Inventive, curious minds with gnomish cunning against mental magic and tinkering or illusion tricks.',
       '["Gnome Cunning","Darkvision","Tinker/Illusion"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'gnome');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'orc', 'Orc', 'core_55e', 'Medium', 30,
       'Relentless frontliners combining adrenaline dash bursts with tenacity that keeps them standing when dropped.',
       '["Adrenaline Rush","Relentless Endurance","Darkvision"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'orc');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'goliath', 'Goliath', 'core_55e', 'Medium', 35,
       'Towering giant-kin boasting extra reach/carry strength, fast movement, and giant ancestry boons.',
       '["Giant Ancestry","Large Form","35 ft Speed"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'goliath');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'tiefling', 'Tiefling (Abyssal / Chthonic / Infernal)', 'core_55e', 'Medium', 30,
       'Planar-touched heritage carrying fiendish or lower-plane magic, resistance, and darkvision.',
       '["Fiendish Legacy","Darkvision","Resistance"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'tiefling');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'aasimar', 'Aasimar', 'core_55e', 'Medium', 30,
       'Celestial-sparked souls bearing radiant or necrotic revelation bursts, healing hands, and celestial traits.',
       '["Celestial Revelation","Healing Hands","Necrotic/Radiant Res"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'aasimar');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'warforged', 'Warforged (Expanded / Eberron)', 'expanded_55e', 'Medium', 30,
       'Living constructs forged for war and craft with integrated protection, resilience, and tireless sentry rest.',
       '["Integrated Protection","Construct Resilience","Sentry Rest"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'warforged');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'tabaxi', 'Tabaxi (Expanded)', 'expanded_55e', 'Medium', 30,
       'Feline explorers pairing feline agility bursts with climbing speed and sharp perception.',
       '["Feline Agility","Climb Speed","Cat Claws"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'tabaxi');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'genasi', 'Genasi (Air / Earth / Fire / Water)', 'expanded_55e', 'Medium', 30,
       'Elemental-infused lineages channeling storm velocity, stone poise, flame surges, or tide magic.',
       '["Elemental Legacy","Resistance","Theme Magic"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'genasi');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'changeling', 'Changeling (Expanded / Eberron)', 'expanded_55e', 'Medium', 30,
       'Shape-shifting infiltrators who alter appearance and persona naturally for espionage and social play.',
       '["Shapechanger","Unsettling Visage","Persona Craft"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'changeling');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'mapach_corvum', 'Mapach & Corvum (Humblewood / Third-Party)', 'third_party_5e', 'Small', 30,
       'Scavenger-crafty raccoonfolk and sharp-witted corvid folk of Humblewood with woodland instincts.',
       '["Woodland Craft","Keen Senses","Third-Party 5.5e"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'mapach_corvum');

INSERT INTO preset_species (species_key, display_name, category, size_category, speed_ft, summary, traits_json)
SELECT 'dhampir_reborn', 'Dhampir & Reborn (Grim Hollow / Third-Party)', 'third_party_5e', 'Medium', 35,
       'Dark-touched survivors with spider-climb mobility, hunger or past-life traits, and grim-dark grit.',
       '["Spider Climb","Dark Grit","5.5e Upscaled"]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM preset_species WHERE species_key = 'dhampir_reborn');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'barbarian', 'Barbarian', 'core_55e', 12, '["STR","CON"]'::jsonb, 3,
       'Fierce primal warrior fueling weapon mastery, brutal strikes, and high-HP damage resistance with Rage.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'barbarian');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'bard', 'Bard', 'core_55e', 8, '["CHA","DEX"]'::jsonb, 3,
       'Versatile full caster weaving songcraft, Bardic Inspiration, skill versatility, and magical secrets.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'bard');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'cleric', 'Cleric', 'core_55e', 8, '["WIS","CON"]'::jsonb, 3,
       'Devoted divine caster balancing healing, radiant/warding magic, and domain-shaped frontline or support roles.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'cleric');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'druid', 'Druid', 'core_55e', 8, '["WIS","CON"]'::jsonb, 3,
       'Primal guardian commanding nature spells, Wild Shape forms, and elemental/beast adaptability.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'druid');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'fighter', 'Fighter', 'core_55e', 10, '["STR","DEX","CON"]'::jsonb, 3,
       'Tactical weapon and armor master with Action Surge, Second Wind, Weapon Mastery, and extra attacks.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'fighter');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'monk', 'Monk', 'core_55e', 8, '["DEX","WIS"]'::jsonb, 3,
       'Swift martial artist channeling Focus points, unarmored defense, deflecting blows, and agile strikes.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'monk');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'paladin', 'Paladin', 'core_55e', 10, '["STR","CHA"]'::jsonb, 3,
       'Oath-bound champion uniting heavy armor, Divine Smite magic, Lay on Hands, and protective auras.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'paladin');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'ranger', 'Ranger', 'core_55e', 10, '["DEX","WIS"]'::jsonb, 3,
       'Wilderness scout and precision striker blending Hunter''s Mark, weapon mastery, exploration, and nature magic.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'ranger');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'rogue', 'Rogue', 'core_55e', 8, '["DEX","INT","CHA"]'::jsonb, 3,
       'Cunning skirmisher and infiltrator delivering Sneak Attack burst, Cunning Action mobility, and skill mastery.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'rogue');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'sorcerer', 'Sorcerer', 'core_55e', 6, '["CHA","CON"]'::jsonb, 3,
       'Innate arcane conduit bending spell shape and timing with Metamagic and Sorcery Points.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'sorcerer');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'warlock', 'Warlock', 'core_55e', 8, '["CHA","CON"]'::jsonb, 3,
       'Pact-bound arcanist wielding Pact Magic, Eldritch Invocations, and patron-shaped spellcasting.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'warlock');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'wizard', 'Wizard', 'core_55e', 6, '["INT","CON"]'::jsonb, 3,
       'Scholarly master of the largest spellbook and ritual repertoire in 5.5e with Arcane Recovery.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'wizard');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'artificer', 'Artificer (Expanded / 5.5e Upscaled)', 'expanded_55e', 8, '["INT","CON"]'::jsonb, 3,
       'Inventor-arcanist crafting infusions/magic plans, infused gear, and specialized tools.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'artificer');

INSERT INTO preset_classes (class_key, display_name, category, hit_die, primary_abilities_json, subclass_level, summary)
SELECT 'blood_hunter', 'Blood Hunter (Third-Party / 5.5e Upscaled)', 'third_party_55e', 10, '["DEX","STR","INT","WIS"]'::jsonb, 3,
       'Hemocraft monster-slayer infusing weapons with crimson rites and blood maledicts against dark threats.'
WHERE NOT EXISTS (SELECT 1 FROM preset_classes WHERE class_key = 'blood_hunter');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'berserker', 'barbarian', 'Path of the Berserker', 'core_55e', 3,
       'Relentless fury maximizing raw melee burst and frenzy strikes during Rage.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'berserker');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'wild_heart', 'barbarian', 'Path of the Wild Heart', 'core_55e', 3,
       'Beast-attuned totem path shifting elemental/animal resistances and instincts on demand.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'wild_heart');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'lore', 'bard', 'College of Lore', 'core_55e', 3,
       'Master scholar of secrets using Cutting Words and extra skills/spells to outmaneuver foes.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'lore');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'valor', 'bard', 'College of Valor', 'core_55e', 3,
       'Battle-skald blending martial weapons, medium armor, inspiration support, and extra attacks.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'valor');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'life', 'cleric', 'Life Domain', 'core_55e', 3,
       'Premier restorative healer amplifying healing spells and heavy armor durability.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'life');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'light', 'cleric', 'Light Domain', 'core_55e', 3,
       'Radiant warding caster blasting foes with fire/radiant magic and Warding Flare defense.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'light');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'moon', 'druid', 'Circle of the Moon', 'core_55e', 3,
       'Combat shapeshifter transforming into potent beasts with bonus action agility and toughness.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'moon');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'land', 'druid', 'Circle of the Land', 'core_55e', 3,
       'Terrain-attuned spellcaster adding extra biome spell lists and natural recovery.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'land');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'battle_master', 'fighter', 'Battle Master', 'core_55e', 3,
       'Tactical duelist executing superiority maneuvers for trips, parries, feints, and commands.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'battle_master');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'eldritch_knight', 'fighter', 'Eldritch Knight', 'core_55e', 3,
       'Spellblade warrior weaving abjuration/evocation magic seamlessly into weapon attacks.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'eldritch_knight');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'open_hand', 'monk', 'Warrior of the Open Hand', 'core_55e', 3,
       'Pure martial purist knocking foes prone, pushing them back, or denying reactions on strikes.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'open_hand');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'shadow_monk', 'monk', 'Warrior of Shadow', 'core_55e', 3,
       'Stealthy shadow-step striker blending darkness spells with silent mobility.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'shadow_monk');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'devotion', 'paladin', 'Oath of Devotion', 'core_55e', 3,
       'Classic knight of honor bolstering sacred weapon strikes, charm immunity, and truth.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'devotion');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'vengeance', 'paladin', 'Oath of Vengeance', 'core_55e', 3,
       'Relentless hunter marking priority foes for advantage, pursuit, and punitive strikes.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'vengeance');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'gloom_stalker', 'ranger', 'Gloom Stalker', 'core_55e', 3,
       'Ambush predator gaining first-turn strike burst, darkvision edge, and dread menace.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'gloom_stalker');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'hunter', 'ranger', 'Hunter', 'core_55e', 3,
       'Adaptable monster-bane ranger tailoring offensive or defensive slayer tactics to enemies.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'hunter');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'assassin', 'rogue', 'Assassin', 'core_55e', 3,
       'First-strike specialist excelling in surprise, initiative advantage, and infiltration disguises.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'assassin');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'arcane_trickster', 'rogue', 'Arcane Trickster', 'core_55e', 3,
       'Illusion and enchantment trickster pairing Mage Hand legerdemain with sneaky magic.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'arcane_trickster');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'draconic', 'sorcerer', 'Draconic Sorcery', 'core_55e', 3,
       'Dragon-blooded caster with built-in draconic resilience, bonus HP per level, and element affinity.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'draconic');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'wild_magic', 'sorcerer', 'Wild Magic Sorcery', 'core_55e', 3,
       'Chaotic surge caster bending luck and unleashing unpredictable arcane surges.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'wild_magic');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'fiend', 'warlock', 'The Fiend Patron', 'core_55e', 3,
       'Infernal pact warlock gaining temporary HP on takedowns, dark one''s luck, and fiery power.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'fiend');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'great_old_one', 'warlock', 'The Great Old One Patron', 'core_55e', 3,
       'Eldritch telepath and psychic caster bending minds and perception from beyond the stars.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'great_old_one');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'evoker', 'wizard', 'School of Evocation', 'core_55e', 3,
       'Sculpted blaster shaping area damage around allies while maximizing spell impact.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'evoker');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'diviner', 'wizard', 'School of Divination', 'core_55e', 3,
       'Foresight mage rolling Portent dice to replace rolls across the adventuring day.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'diviner');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'armorer', 'artificer', 'Armorer (Expanded / 5.5e Upscaled)', 'expanded_55e', 3,
       'Arcane power-armor specialist switching between Guardian defender and Infiltrator stealth modes.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'armorer');

INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT 'order_of_the_mutant', 'blood_hunter', 'Order of the Mutant (Third-Party / 5.5e Upscaled)', 'third_party_55e', 3,
       'Alchemical mutagentic hunter brewing temporary ability/combat boosts with calculated trade-offs.'
WHERE NOT EXISTS (SELECT 1 FROM preset_subclasses WHERE subclass_key = 'order_of_the_mutant');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_wayfarer', 'background', 'Wayfarer', 'core_55e', 'Lucky Origin Feat',
       'Road-hardened wanderer and opportunist skilled in stealth, insight, and thieves'' tools.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_wayfarer');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_sage', 'background', 'Sage', 'core_55e', 'Magic Initiate (Wizard)',
       'Scholar of ancient lore, arcana, and history with early arcane cantrips and spell prep.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_sage');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_soldier', 'background', 'Soldier', 'core_55e', 'Savage Attacker Feat',
       'Frontline veteran trained in athletics, intimidation, gaming sets, and decisive weapon hits.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_soldier');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_criminal', 'background', 'Criminal', 'core_55e', 'Alert Origin Feat',
       'Heist planner and street operator bringing initiative edge, stealth, and thieves'' tools.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_criminal');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'bg_acolyte', 'background', 'Acolyte', 'core_55e', 'Magic Initiate (Cleric)',
       'Temple initiate and faith keeper bringing insight, religion, and supportive origin magic.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'bg_acolyte');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'feat_alert', 'origin_feat', 'Alert', 'core_55e', '+PB Initiative & Swap',
       'Adds proficiency bonus to initiative and lets you swap initiative order with a willing ally.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_alert');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'feat_lucky', 'origin_feat', 'Lucky', 'core_55e', 'Luck Points & Advantage',
       'Spend Luck points for advantage on d20 tests or disadvantage on incoming attacks.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_lucky');

INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary)
SELECT 'feat_tough', 'origin_feat', 'Tough', 'core_55e', '+2 Max HP / Level',
       'Boosts maximum hit points by +2 per character level for sturdy survivability.'
WHERE NOT EXISTS (SELECT 1 FROM preset_backgrounds_and_feats WHERE entry_key = 'feat_tough');
