INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'armor_leather', 'gear', 'armor', 'Leather Armor', 'AC 11 + DEX · Light · 10 gp', 10, false,
       'Light armor (AC 11 + DEX mod; no stealth penalty) · 10 gp'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'armor_leather');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'armor_studded_leather', 'gear', 'armor', 'Studded Leather Armor', 'AC 12 + DEX · Light · 45 gp', 45, false,
       'Light armor (AC 12 + DEX mod; no stealth penalty) · 45 gp'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'armor_studded_leather');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'armor_scale_mail', 'gear', 'armor', 'Scale Mail', 'AC 14 + DEX (max 2) · Medium · Stealth Disadv. · 50 gp', 50, false,
       'Medium armor (AC 14 + DEX mod up to +2; Disadvantage on Stealth) · 50 gp'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'armor_scale_mail');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'armor_breastplate', 'gear', 'armor', 'Breastplate', 'AC 14 + DEX (max 2) · Medium · No Stealth Disadv. · 400 gp', 400, false,
       'Medium armor (AC 14 + DEX mod up to +2; no Stealth disadvantage) · 400 gp'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'armor_breastplate');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'weapon_dagger', 'gear', 'weapon', 'Dagger', '1d4 piercing · Finesse, Light, Thrown · Nick · 2 gp', 2, false,
       '1d4 piercing · Finesse, Light, Thrown (20/60 ft) · Mastery: Nick · 2 gp'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'weapon_dagger');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'weapon_rapier', 'gear', 'weapon', 'Rapier', '1d8 piercing · Finesse · Vex · 25 gp', 25, false,
       '1d8 piercing · Finesse · Mastery: Vex · 25 gp'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'weapon_rapier');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'weapon_greataxe', 'gear', 'weapon', 'Greataxe', '1d12 slashing · Heavy, Two-Handed · Cleave · 30 gp', 30, false,
       '1d12 slashing · Heavy, Two-Handed · Mastery: Cleave · 30 gp'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'weapon_greataxe');

INSERT INTO preset_spells_and_gear (item_key, entry_type, category, display_name, tag_label, cost_gp, is_component_under_10gp, summary)
SELECT 'weapon_shortbow', 'gear', 'weapon', 'Shortbow', '1d6 piercing · Ammunition (80/320), Two-Handed · Vex · 25 gp', 25, false,
       '1d6 piercing · Ranged (80/320 ft), Two-Handed · Mastery: Vex · 25 gp'
WHERE NOT EXISTS (SELECT 1 FROM preset_spells_and_gear WHERE item_key = 'weapon_shortbow');
