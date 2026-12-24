-- Complete the verified Ranger level-3 catalog with non-destructive, idempotent additions.
INSERT INTO preset_spells_and_gear (item_key,entry_type,category,display_name,tag_label,cost_gp,is_component_under_10gp,summary)
SELECT v.item_key,'spell','core_55e',v.display_name,v.tag_label,0,FALSE,v.summary FROM (VALUES
  ('spell_conjure_animals','Conjure Animals (3rd Level)','Conjuration · Concentration','Call on spectral animals to create a moving area of threat that damages creatures failing Dexterity saves.'),
  ('spell_conjure_barrage','Conjure Barrage (3rd Level)','Conjuration','Send a cone of spectral projectiles dealing force damage; Dexterity saves reduce damage.'),
  ('spell_daylight','Daylight (3rd Level)','Evocation','Create brilliant sunlight in an area or on an object; it can overcome spell-created darkness of sufficiently low level.'),
  ('spell_dispel_magic','Dispel Magic (3rd Level)','Abjuration','End spells affecting a target; stronger spells require a spellcasting ability check unless the casting slot is sufficient.'),
  ('spell_elemental_weapon','Elemental Weapon (3rd Level)','Transmutation · Concentration','Empower a nonmagical weapon with a bonus to attack rolls and additional elemental damage.'),
  ('spell_lightning_arrow','Lightning Arrow (3rd Level)','Transmutation','Transform a ranged attack into a lightning strike that also affects nearby creatures.'),
  ('spell_meld_into_stone','Meld into Stone (3rd Level)','Transmutation · Ritual','Enter a stone surface large enough to contain you, remaining concealed inside until you leave or are expelled.'),
  ('spell_nondetection','Nondetection (3rd Level)','Abjuration · Material','Protect a creature, object, or place against divination and magical scrying; requires consumed diamond dust.'),
  ('spell_plant_growth','Plant Growth (3rd Level)','Transmutation','Thicken ordinary vegetation to hinder movement, or enrich plants over a longer casting time.'),
  ('spell_protection_from_energy','Protection from Energy (3rd Level)','Abjuration · Concentration','Grant resistance to a selected energy damage type while the spell persists.'),
  ('spell_revivify','Revivify (3rd Level)','Necromancy · Material','Restore a recently dead creature to life with one hit point; requires a consumed diamond worth 300 gp.'),
  ('spell_speak_with_plants','Speak with Plants (3rd Level)','Transmutation','Communicate with nearby plants, learn local information, and influence vegetation.'),
  ('spell_summon_fey','Summon Fey (3rd Level)','Conjuration · Concentration · Material','Summon a fey spirit that acts in combat according to the spell''s rules; requires its specified component.'),
  ('spell_water_breathing','Water Breathing (3rd Level)','Transmutation · Ritual','Allow multiple willing creatures to breathe underwater for an extended duration.'),
  ('spell_water_walk','Water Walk (3rd Level)','Transmutation · Ritual','Let willing creatures move across liquid surfaces as if they were solid ground.'),
  ('spell_wind_wall','Wind Wall (3rd Level)','Evocation · Concentration','Create a wall of powerful wind that disrupts projectiles and small flying creatures and damages creatures when it appears.')
) AS v(item_key,display_name,tag_label,summary)
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear p WHERE p.item_key=v.item_key);
