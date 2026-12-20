-- Fork-safe completion of 5.5e subclasses, general feats, fighting styles, epic boons, DB-persisted gear/spells, and 2014+ upscaling

-- 1. Expanded 5.5e Subclasses
INSERT INTO preset_subclasses (subclass_key, class_key, display_name, category, unlock_level, summary)
SELECT v.subclass_key, v.class_key, v.display_name, v.category, v.unlock_level, v.summary
FROM (VALUES
  ('world_tree', 'barbarian', 'Path of the World Tree', 'core_55e', 3, 'Vitality-weaving barbarian granting temporary HP, teleportation branches, and battlefield control.'),
  ('dance', 'bard', 'College of Dance', 'core_55e', 3, 'Unarmored acrobatic performer blending strikes, evasion, and Bardic Inspiration mobility.'),
  ('trickery', 'cleric', 'Trickery Domain', 'core_55e', 3, 'Illusion and blessing cleric excelling in stealth support, duplicates, and misdirection.'),
  ('war', 'cleric', 'War Domain', 'core_55e', 3, 'Frontline divine striker pairing bonus-action weapon attacks with guided accuracy.'),
  ('sea', 'druid', 'Circle of the Sea', 'core_55e', 3, 'Storm-and-tide druid projecting wrath of the sea emanations, knockback, and flight.'),
  ('stars', 'druid', 'Circle of the Stars', 'core_55e', 3, 'Star-map caster shifting between Archer, Chalice, and Dragon starry forms.'),
  ('champion', 'fighter', 'Champion', 'core_55e', 3, 'Expanded critical-hit warrior with athletic mastery, remarkability, and extra Heroic Inspiration.'),
  ('psi_warrior', 'fighter', 'Psi Warrior', 'core_55e', 3, 'Psionic knight shielding allies, leaping with telekinesis, and adding force dice to strikes.'),
  ('elements', 'monk', 'Warrior of the Elements', 'core_55e', 3, 'Elemental martial artist extending reach, pulling foes, and manifesting elemental auras.'),
  ('ancients', 'paladin', 'Oath of the Ancients', 'core_55e', 3, 'Fey-touched guardian granting spell-damage resistance, nature wards, and undying resolve.'),
  ('glory', 'paladin', 'Oath of Glory', 'core_55e', 3, 'Mythic athlete-paladin bolstering speed, inspiration, and heroic leaps.'),
  ('fey_wanderer', 'ranger', 'Fey Wanderer', 'core_55e', 3, 'Beguiling ranger adding psychic strikes, Charisma social clout, and Feywild reinforcements.'),
  ('beast_master', 'ranger', 'Beast Master', 'core_55e', 3, 'Primal companion ranger coordinating a scaling land, sky, or sea beast in combat.'),
  ('soulknife', 'rogue', 'Soulknife', 'core_55e', 3, 'Psionic infiltrator manifesting psychic blades, telepathy, and knack dice.'),
  ('thief', 'rogue', 'Thief', 'core_55e', 3, 'Fast-hands specialist using Fast Hands, Supreme Sneak, and Use Magic Device at higher tiers.'),
  ('aberrant_mind', 'sorcerer', 'Aberrant Sorcery', 'core_55e', 3, 'Far-Realm-touched caster with telepathy, psionic spells, and subtle manifestation.'),
  ('clockwork_soul', 'sorcerer', 'Clockwork Sorcery', 'core_55e', 3, 'Mechanus-aligned caster balancing ward dice, order spells, and bastion restoration.'),
  ('archfey', 'warlock', 'The Archfey Patron', 'core_55e', 3, 'Fey-court warlock trading misty steps, bewilderment, and glamour defenses.'),
  ('celestial', 'warlock', 'The Celestial Patron', 'core_55e', 3, 'Radiant pact warlock providing Healing Light pools, radiant bursts, and sanctuary.'),
  ('abjurer', 'wizard', 'School of Abjuration', 'core_55e', 3, 'Ward-weaving mage protecting allies with an Arcane Ward and counterspell mastery.'),
  ('illusionist', 'wizard', 'School of Illusion', 'core_55e', 3, 'Malleable-phantasm wizard reshaping illusions into tactile realities.'),
  ('artillerist', 'artificer', 'Artillerist (Expanded / 5.5e Upscaled)', 'expanded_55e', 3, 'Eldritch cannon engineer deploying temp-HP protectors, flamethrowers, and force ballistas.'),
  ('battle_smith', 'artificer', 'Battle Smith (Expanded / 5.5e Upscaled)', 'expanded_55e', 3, 'Arcane steel-defender artificer attacking with Intelligence and mending constructs.'),
  ('order_of_the_lycan', 'blood_hunter', 'Order of the Lycan (Third-Party / 5.5e Upscaled)', 'third_party_55e', 3, 'Hybrid predator embracing controlled lycanthropy for claw strikes, resilience, and crimson rites.')
) AS v(subclass_key, class_key, display_name, category, unlock_level, summary)
WHERE NOT EXISTS (
  SELECT 1 FROM preset_subclasses s WHERE s.subclass_key = v.subclass_key
);

-- 2. General Feats, Fighting Styles, and Epic Boons
INSERT INTO preset_backgrounds_and_feats (entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json)
SELECT v.entry_key, v.entry_type, v.display_name, v.category, v.perk_label, v.summary, NULL, NULL, '[]'::jsonb
FROM (VALUES
  ('feat_gen_war_caster', 'general_feat', 'War Caster', 'core_55e', '+1 INT/WIS/CHA · Concentration', 'Advantage on Concentration saves, somatic casting with arms full, and spell opportunity attacks.'),
  ('feat_gen_gwm', 'general_feat', 'Great Weapon Master', 'core_55e', '+1 STR · Heavy Bonus Damage', 'Add Proficiency Bonus to Heavy weapon damage once per turn and unlock bonus cleave strikes.'),
  ('feat_gen_sentinel', 'general_feat', 'Sentinel', 'core_55e', '+1 STR/DEX · Lock Down Foes', 'Reduce speed to 0 on opportunity hits and punish attacks against nearby allies.'),
  ('feat_gen_fey_touched', 'general_feat', 'Fey-Touched', 'core_55e', '+1 INT/WIS/CHA · Misty Step', 'Learn Misty Step plus one 1st-level Divination or Enchantment spell.'),
  ('feat_gen_telekinetic', 'general_feat', 'Telekinetic', 'core_55e', '+1 INT/WIS/CHA · Bonus Shove', 'Invisible Mage Hand and bonus-action 5 ft telekinetic shoves or pulls.'),
  ('feat_gen_resilient', 'general_feat', 'Resilient', 'core_55e', '+1 Ability · Save Proficiency', 'Gain saving throw proficiency in one chosen ability score.'),
  ('fs_archery', 'fighting_style', 'Archery', 'core_55e', '+2 Ranged Attack Rolls', 'Gain a +2 bonus to attack rolls made with Ranged weapons.'),
  ('fs_defense', 'fighting_style', 'Defense', 'core_55e', '+1 AC While Armored', 'Gain a +1 bonus to AC while wearing Armor.'),
  ('fs_dueling', 'fighting_style', 'Dueling', 'core_55e', '+2 One-Handed Damage', 'Deal +2 damage with a one-handed Melee weapon when no other weapon is held.'),
  ('fs_great_weapon', 'fighting_style', 'Great Weapon Fighting', 'core_55e', 'Reroll 1s & 2s on Damage', 'Treat 1s and 2s on Heavy/Two-Handed weapon damage dice as 3.'),
  ('fs_protection', 'fighting_style', 'Protection', 'core_55e', 'Shield Reaction Impose Disadv.', 'Use a Shield reaction to impose Disadvantage on an attack against an adjacent ally.'),
  ('boon_combat_prowess', 'epic_boon', 'Boon of Combat Prowess', 'core_55e', '+1 Ability · Auto-Hit / Lv. 19+', 'Turn a missed attack roll into a hit once per turn (or per rest at higher tiers).'),
  ('boon_dimensional_travel', 'epic_boon', 'Boon of Dimensional Travel', 'core_55e', '+1 Ability · Teleport Strike', 'Teleport up to 30 ft immediately after Attack or Magic actions.'),
  ('boon_fate', 'epic_boon', 'Boon of Fate', 'core_55e', '+1 Ability · 2d4 Fate Die', 'Add or subtract 2d4 from a d20 test for yourself or a nearby creature.'),
  ('boon_night_sight', 'epic_boon', 'Boon of Night Sight', 'core_55e', '+1 Ability · 300 ft Darkvision', 'Extend Darkvision to 300 ft, piercing magical darkness.')
) AS v(entry_key, entry_type, display_name, category, perk_label, summary)
WHERE NOT EXISTS (
  SELECT 1 FROM preset_backgrounds_and_feats b WHERE b.entry_key = v.entry_key
);

-- 3. DB-Persisted Kits, Tools, Armor, Weapons, Consumables, Components & Spells
INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT v.item_key, v.entry_type, v.category, v.display_name, v.tag_label, v.cost_gp, v.is_under_10gp, v.summary
FROM (VALUES
  ('pack_burglar', 'gear', 'kit', 'Burglar''s Pack', '16 gp · Kit', 16, false, 'Backpack, ball bearings, string, bell, candles, crowbar, hammer, pitons, lantern, oil, rations, tinderbox, waterskin, rope.'),
  ('pack_diplomat', 'gear', 'kit', 'Diplomat''s Pack', '39 gp · Kit', 39, false, 'Chest, fine clothes, ink, ink pens, lamp, oil, paper, perfume, sealing wax, soap.'),
  ('pack_dungeoneer', 'gear', 'kit', 'Dungeoneer''s Pack', '12 gp · Kit', 12, false, 'Backpack, crowbar, hammer, pitons, torches, tinderbox, rations, waterskin, hempen rope.'),
  ('pack_entertainer', 'gear', 'kit', 'Entertainer''s Pack', '40 gp · Kit', 40, false, 'Backpack, bedroll, costumes, candles, rations, waterskin, disguise kit.'),
  ('pack_priest', 'gear', 'kit', 'Priest''s Pack', '19 gp · Kit', 19, false, 'Backpack, blanket, candles, tinderbox, alms box, incense, censer, vestments, rations, waterskin.'),
  ('pack_scholar', 'gear', 'kit', 'Scholar''s Pack', '40 gp · Kit', 40, false, 'Backpack, lore book, ink, ink pen, parchment, sand, small knife.'),
  ('kit_healer', 'gear', 'kit', 'Healer''s Kit', '5 gp · 10 Uses', 5, true, 'Pouch of bandages and salves; stabilize a dying creature without a Medicine check (10 uses).'),
  ('kit_disguise', 'gear', 'kit', 'Disguise Kit', '25 gp · Kit', 25, false, 'Cosmetics, hair dye, and prosthetics for crafting identities and theatrical covers.'),
  ('kit_forgery', 'gear', 'kit', 'Forgery Kit', '15 gp · Kit', 15, false, 'Parchments, inks, seals, and nibs for replicating documents, charters, and signatures.'),
  ('kit_poisoner', 'gear', 'kit', 'Poisoner''s Kit', '50 gp · Kit', 50, false, 'Vials, mortar, and glass pipettes for harvesting and applying toxins.'),
  ('kit_herbalism', 'gear', 'kit', 'Herbalism Kit', '5 gp · Kit', 5, true, 'Pouches and shears for identifying flora and brewing antitoxins or potions of healing.'),
  ('tool_smith', 'gear', 'tool', 'Smith''s Tools', '20 gp · Artisan', 20, false, 'Hammers, tongs, and charcoal gear for forging, repairing armor, and crafting metal weapons.'),
  ('tool_tinker', 'gear', 'tool', 'Tinker''s Tools', '50 gp · Artisan', 50, false, 'Precision drivers, wire, and solder for clockwork devices, locks, and gadgets.'),
  ('tool_alchemist', 'gear', 'tool', 'Alchemist''s Supplies', '50 gp · Artisan', 50, false, 'Glassware, burners, and reagents for distilling acids, solvents, and alchemical fire.'),
  ('tool_cartographer', 'gear', 'tool', 'Cartographer''s Tools', '15 gp · Artisan', 15, false, 'Drafting pens, dividers, and vellum for charting ruins, coastlines, and travel routes.'),
  ('tool_navigator', 'gear', 'tool', 'Navigator''s Tools', '25 gp · Tool', 25, false, 'Sextant, compass, and star tables for sea, sky-rail, and wildspace bearings.'),
  ('tool_lute', 'gear', 'tool', 'Lute / Musical Instrument', '35 gp · Instrument', 35, false, 'Stringed or wind instrument for tavern performances, morale, and bardic casting.'),
  ('armor_padded', 'gear', 'armor', 'Padded Armor', 'AC 11 + DEX · Light · 5 gp', 5, true, 'Light quilted armor (Disadvantage on Stealth) · 5 gp'),
  ('armor_hide', 'gear', 'armor', 'Hide Armor', 'AC 12 + DEX (max 2) · Medium · 10 gp', 10, false, 'Thick pelts for frontier bruisers · 10 gp'),
  ('armor_chain_shirt', 'gear', 'armor', 'Chain Shirt', 'AC 13 + DEX (max 2) · Medium · 50 gp', 50, false, 'Flexible mail shirt with no Stealth disadvantage · 50 gp'),
  ('armor_half_plate', 'gear', 'armor', 'Half Plate Armor', 'AC 15 + DEX (max 2) · Medium · 750 gp', 750, false, 'Heavy-duty contoured plates (Disadvantage on Stealth) · 750 gp'),
  ('armor_chain_mail', 'gear', 'armor', 'Chain Mail', 'AC 16 · Heavy · 75 gp', 75, false, 'Interlocking steel rings (STR 13, Disadvantage on Stealth) · 75 gp'),
  ('armor_splint', 'gear', 'armor', 'Splint Armor', 'AC 17 · Heavy · 200 gp', 200, false, 'Metal strips riveted to backing (STR 15) · 200 gp'),
  ('armor_plate', 'gear', 'armor', 'Plate Armor', 'AC 18 · Heavy · 1500 gp', 1500, false, 'Full articulated knight plate (STR 15) · 1500 gp'),
  ('armor_shield', 'gear', 'armor', 'Shield', '+2 AC · 10 gp', 10, false, 'Strapped or strapped-buckler shield for +2 Armor Class · 10 gp'),
  ('weapon_greatsword', 'gear', 'weapon', 'Greatsword', '2d6 slashing · Heavy, Two-Handed · Graze · 50 gp', 50, false, 'Two-handed blade with Graze mastery · 50 gp'),
  ('weapon_battleaxe', 'gear', 'weapon', 'Battleaxe', '1d8 slashing · Versatile · Topple · 10 gp', 10, false, 'One- or two-handed axe with Topple mastery · 10 gp'),
  ('weapon_longbow', 'gear', 'weapon', 'Longbow', '1d8 piercing · Ammunition (150/600) · Slow · 50 gp', 50, false, 'Long-range war bow with Slow mastery · 50 gp'),
  ('weapon_hand_crossbow', 'gear', 'weapon', 'Hand Crossbow', '1d6 piercing · Light, Loading · Vex · 75 gp', 75, false, 'Concealable one-handed crossbow with Vex mastery · 75 gp'),
  ('weapon_quarterstaff', 'gear', 'weapon', 'Quarterstaff', '1d6 bludgeoning · Versatile · Topple · ~1 gp', 1, true, 'Simple staff usable as arcane focus or Topple melee · ~1 gp'),
  ('gear_rope_hempen', 'gear', 'gear', 'Hempen Rope (50 ft)', '1 gp · Gear', 1, true, 'Sturdy climbing and binding rope · 1 gp'),
  ('gear_lantern_hooded', 'gear', 'gear', 'Hooded Lantern', '5 gp · Gear', 5, true, 'Shutterable lamp casting 30 ft bright light · 5 gp'),
  ('gear_crowbar', 'gear', 'gear', 'Crowbar', '2 gp · Gear', 2, true, 'Grants advantage on Strength checks where leverage applies · 2 gp'),
  ('gear_potion_healing', 'gear', 'gear', 'Potion of Healing', '50 gp · Consumable', 50, false, 'Restores 2d4 + 2 hit points when consumed · 50 gp'),
  ('gear_grappling_hook', 'gear', 'gear', 'Grappling Hook', '2 gp · Gear', 2, true, 'Steel anchor hook for battlements, rooftops, and shafts · 2 gp'),
  ('comp_spell_focus', 'component', 'component', 'Arcane Focus (Crystal / Wand)', '10 gp · Focus', 10, false, 'Channels arcane spells without non-costed material components · 10 gp'),
  ('comp_holy_symbol', 'component', 'component', 'Holy Symbol (Amulet / Reliquary)', '5 gp · Focus', 5, true, 'Divine focus for clerics and paladins · 5 gp'),
  ('comp_diamond_300', 'component', 'component', '300 gp Diamond (Revivify / Raise)', '300 gp · Material', 300, false, 'High-tier diamond for resurrection rites · 300 gp'),
  ('spell_guidance', 'spell', 'cantrip', 'Guidance (Cantrip)', 'Divination · Cantrip', 0, false, 'Add 1d4 to an ability check once before the spell ends.'),
  ('spell_eldritch_blast', 'spell', 'cantrip', 'Eldritch Blast (Cantrip)', 'Evocation · Cantrip', 0, false, 'Beam of crackling force dealing 1d10 force damage.'),
  ('spell_shield', 'spell', 'spell', 'Shield (1st Level)', 'Abjuration · Reaction', 0, false, '+5 AC reaction against an incoming hit and Magic Missile immunity.'),
  ('spell_bless', 'spell', 'spell', 'Bless (1st Level)', 'Enchantment · Concentration', 0, false, 'Up to three creatures add 1d4 to attack rolls and saving throws.')
) AS v(item_key, entry_type, category, display_name, tag_label, cost_gp, is_under_10gp, summary)
WHERE NOT EXISTS (
  SELECT 1 FROM preset_spells_and_gear g WHERE g.item_key = v.item_key
);

-- 4. 2014+ Upscaling Sweep for Adventure Paths
UPDATE preset_adventure_paths
SET is_legacy_upscaled = TRUE,
    ap_title = CASE
      WHEN ap_title NOT LIKE '%5.5e Upscaled%' THEN ap_title || ' (5.5e Upscaled)'
      ELSE ap_title
    END
WHERE ap_key LIKE 'ap_201%'
   OR ap_key LIKE 'ap_2020%'
   OR ap_key LIKE 'ap_2021%'
   OR ap_key LIKE 'ap_2022%'
   OR ap_key LIKE 'ap_2023%';
