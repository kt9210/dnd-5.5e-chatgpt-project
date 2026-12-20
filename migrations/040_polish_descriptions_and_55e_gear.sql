-- Fork-safe polish for cinematic 5.5e descriptions and up-to-date inventory catalog

-- 1. Polish Quarterstaff & Artificer/gear descriptions to 5.5e standards
UPDATE preset_spells_and_gear
SET tag_label = '1d6 bludgeoning · Versatile · Topple · 2 sp',
    summary = 'Simple staff usable as an arcane focus or Topple melee weapon; balanced for 5.5e skirmishers (2 sp).'
WHERE item_key = 'weapon_quarterstaff';

UPDATE preset_spells_and_gear
SET summary = 'Versatile 1d8/1d10 blade with Sap mastery—imposes disadvantage on a foe''s next attack roll.'
WHERE item_key = 'gear_longsword_mastery';

UPDATE preset_spells_and_gear
SET summary = 'Essential lockpicking, trap disarming, and security kit for 5.5e scouts, burglars, and infiltrators.'
WHERE item_key = 'gear_thieves_tools';

UPDATE preset_spells_and_gear
SET summary = 'Expedition pack with backpack, bedroll, rations, rope, and lanterns for 5.5e frontier starts.'
WHERE item_key = 'gear_explorer_pack';

-- 2. Add missing 5.5e starter consumables & utility items (fork-safe)
INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT v.item_key, v.entry_type, v.category, v.display_name, v.tag_label, v.cost_gp, v.is_under_10gp, v.summary
FROM (VALUES
  ('gear_potion_greater_healing', 'gear', 'gear', 'Potion of Greater Healing', '100 gp · Consumable', 100, false, 'Restores 4d4 + 4 hit points as a Bonus Action under 5.5e potion rules.'),
  ('gear_scroll_revivify_ward', 'component', 'component', 'Spell Component Pouch', '25 gp · Focus', 25, false, 'Watertight pouch containing 5.5e non-costed material components for spellcasting.'),
  ('weapon_rapier_nick_brace', 'gear', 'weapon', 'Rapier & Dagger Brace (Vex / Nick)', '27 gp · Martial + Simple', 27, false, 'Paired finesse loadout combining Vex advantage setups with Nick off-hand pressure.'),
  ('kit_cartographer_folio', 'gear', 'kit', 'Expedition Cartographer''s Kit', '15 gp · Kit', 15, false, 'Drafting instruments, ink, and vellum for charting ruins, weather fronts, and bastion routes.')
) AS v(item_key, entry_type, category, display_name, tag_label, cost_gp, is_under_10gp, summary)
WHERE NOT EXISTS (
  SELECT 1 FROM preset_spells_and_gear g WHERE g.item_key = v.item_key
);

-- 3. Ensure any remaining short/terse class or world summaries get cinematic 5.5e framing
UPDATE preset_classes
SET summary = 'Inventor-arcanist crafting 5.5e magic plans, infused gear, and specialized tools with tactical field utility.'
WHERE class_key = 'artificer'
  AND summary LIKE '%infusions%';
