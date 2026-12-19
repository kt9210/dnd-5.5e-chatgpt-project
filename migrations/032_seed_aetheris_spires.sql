INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
VALUES (
  'aetheris_spires',
  'Aetheris Spires',
  'custom_homebrew',
  'Aetheris Spires is a high-altitude 5.5e realm where lantern-lit sky-rail hubs, clockwork observatories, and treaty-bound vaults float above whispering cloud seas. Rival patent-houses, phantom couriers, and misfired wards turn every dockside rumor into a high-stakes conspiracy. Across fractured spires and contested trade lanes, every alliance and heist reshapes the sky.',
  '["Arcane Intrigue", "sky-rail", "high-stakes"]'::jsonb,
  TRUE
)
ON CONFLICT (world_key) DO UPDATE SET
  world_name = EXCLUDED.world_name,
  world_category = 'custom_homebrew',
  summary = EXCLUDED.summary,
  tone_tags_json = EXCLUDED.tone_tags_json,
  is_custom_homebrew = TRUE;
