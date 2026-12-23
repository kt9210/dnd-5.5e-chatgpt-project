-- Fill the two verified second-level Ranger/Druid spell catalog omissions.
INSERT INTO preset_spells_and_gear (item_key,entry_type,category,display_name,tag_label,cost_gp,is_component_under_10gp,summary)
SELECT 'spell_spike_growth','spell','core_55e','Spike Growth (2nd Level)','Transmutation · Concentration',0,FALSE,'Turns a patch of ground into damaging difficult terrain; moving through it deals 2d4 piercing damage per 5 feet.'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key='spell_spike_growth');
INSERT INTO preset_spells_and_gear (item_key,entry_type,category,display_name,tag_label,cost_gp,is_component_under_10gp,summary)
SELECT 'spell_pass_without_trace','spell','core_55e','Pass without Trace (2nd Level)','Abjuration · Concentration',0,FALSE,'Obscures a group’s passage and grants affected creatures a +10 bonus to Stealth checks.'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key='spell_pass_without_trace');
