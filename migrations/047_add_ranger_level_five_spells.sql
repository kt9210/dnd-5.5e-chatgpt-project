-- Add the six core 2024 Ranger fifth-level spell presets without changing campaign records.
INSERT INTO preset_spells_and_gear (item_key,entry_type,category,display_name,tag_label,cost_gp,is_component_under_10gp,summary)
SELECT v.item_key,'spell','core_55e',v.display_name,v.tag_label,0,FALSE,v.summary FROM (VALUES
  ('spell_commune_with_nature','Commune with Nature (5th Level)','Divination · Ritual','Learn three selected facts about the nearby natural environment; ritual casting requires no spell slot.'),
  ('spell_conjure_volley','Conjure Volley (5th Level)','Conjuration','Conjure a shower of spectral projectiles; creatures in its area make Dexterity saves against force damage.'),
  ('spell_greater_restoration','Greater Restoration (5th Level)','Abjuration · Costly Material','Remove a specified debilitating condition or effect with the required diamond dust.'),
  ('spell_steel_wind_strike','Steel Wind Strike (5th Level)','Conjuration · Material','Make melee spell attacks with spectral weapon strikes against multiple targets, then reposition.'),
  ('spell_swift_quiver','Swift Quiver (5th Level)','Transmutation · Concentration · Material','Magically supply ammunition and make additional ranged attacks as provided by the spell.'),
  ('spell_tree_stride','Tree Stride (5th Level)','Conjuration · Concentration','Travel between suitable living trees of the same kind within the spell''s range.')
) AS v(item_key,display_name,tag_label,summary)
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear p WHERE p.item_key=v.item_key);
