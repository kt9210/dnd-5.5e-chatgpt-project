INSERT INTO preset_backgrounds_and_feats (
  entry_key, entry_type, display_name, category, perk_label, summary, setting_key, ap_key, systems_json
)
VALUES
  (
    'bg_aetheris_sky_rigger',
    'background',
    'Sky-Rigger',
    'aetheris_spires',
    'Origin Feat: Skilled (or Alert)',
    'Trained on brass-ribbed viaducts, tether-lines, and storm-dock cranes across Aetheris Spires.',
    'aetheris_spires',
    NULL,
    '["sky_rail_navigation","tether_rigging","wind_ward_signals"]'::jsonb
  ),
  (
    'bg_aetheris_cipher_clerk',
    'background',
    'Cipher Clerk',
    'aetheris_spires',
    'Origin Feat: Observant / Magic Initiate',
    'Former ledger-keeper and ward-auditor for a rival patent-house who knows every loophole in the sky.',
    'aetheris_spires',
    NULL,
    '["patent_ledgers","ward_audits","dead_drop_ciphers"]'::jsonb
  ),
  (
    'bg_aetheris_conduit_lamplighter',
    'background',
    'Conduit Lamplighter',
    'aetheris_spires',
    'Origin Feat: Tough',
    'Tends resonant aether-beacons and emergency lanterns along the lower cloud-break decks.',
    'aetheris_spires',
    NULL,
    '["beacon_tuning","cloud_silt_craft","storm_shelter_lore"]'::jsonb
  ),
  (
    'bg_aetheris_vault_runner',
    'background',
    'Vault Runner',
    'aetheris_spires',
    'Origin Feat: Lucky',
    'Courier and break-in specialist moving sealed charters between treaty-bound spire vaults.',
    'aetheris_spires',
    NULL,
    '["vault_timetables","counter_ward_tricks","courier_routes"]'::jsonb
  )
ON CONFLICT (entry_key) DO UPDATE SET
  display_name = EXCLUDED.display_name,
  category = EXCLUDED.category,
  perk_label = EXCLUDED.perk_label,
  summary = EXCLUDED.summary,
  setting_key = EXCLUDED.setting_key,
  systems_json = EXCLUDED.systems_json;
