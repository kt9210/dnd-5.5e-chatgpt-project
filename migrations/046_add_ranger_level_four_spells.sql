-- Add all verified fourth-level Ranger spells without changing campaign records.
INSERT INTO preset_spells_and_gear (item_key,entry_type,category,display_name,tag_label,cost_gp,is_component_under_10gp,summary)
SELECT v.item_key,'spell','core_55e',v.display_name,v.tag_label,0,FALSE,v.summary FROM (VALUES
  ('spell_conjure_woodland_beings','Conjure Woodland Beings (4th Level)','Conjuration · Concentration','Surround yourself with protective woodland spirits that damage nearby enemies and help you move safely past them.'),
  ('spell_dominate_beast','Dominate Beast (4th Level)','Enchantment · Concentration','Attempt to charm and direct a Beast; it can resist with Wisdom saves.'),
  ('spell_freedom_of_movement','Freedom of Movement (4th Level)','Abjuration','Let a willing creature ignore difficult terrain and magical movement restrictions and escape ordinary restraints more readily.'),
  ('spell_grasping_vine','Grasping Vine (4th Level)','Conjuration · Concentration','Summon a grasping magical vine that strikes and pulls creatures toward it.'),
  ('spell_locate_creature','Locate Creature (4th Level)','Divination · Concentration','Sense the direction of a familiar creature within 1,000 feet unless a lead barrier blocks the path.'),
  ('spell_stoneskin','Stoneskin (4th Level)','Transmutation · Concentration · Material','Grant resistance to bludgeoning, piercing, and slashing damage using the required costly component.'),
  ('spell_summon_elemental','Summon Elemental (4th Level)','Conjuration · Concentration · Material','Call an elemental spirit with the spell''s specified form and component to act alongside you.')
) AS v(item_key,display_name,tag_label,summary)
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear p WHERE p.item_key=v.item_key);
