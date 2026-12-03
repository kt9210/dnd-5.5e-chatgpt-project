INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
SELECT 'eberron', 'Eberron', 'established_5e', 'Magitech noir and post-war intrigue across Khorvaire, airships, dragonmarked houses, and warforged.', '["magitech","noir","intrigue"]'::jsonb, FALSE
WHERE NOT EXISTS (SELECT 1 FROM preset_worlds WHERE world_key = 'eberron');