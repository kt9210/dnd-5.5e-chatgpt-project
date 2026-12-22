-- 2024 core species movement: fix presets only; never rewrite existing characters.
UPDATE preset_species
SET speed_ft = 30
WHERE category = 'core_55e' AND species_key IN ('gnome', 'forest_gnome', 'rock_gnome', 'halfling') AND speed_ft = 25;
