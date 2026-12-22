import { db } from "hatchable";

export const access = "public";
export const methods = ["PATCH", "PUT"];

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  if (!campaignId) {
    return res.status(400).json({ error: "campaignId is required" });
  }

  const { rows: existingRows } = await db.query(
    "SELECT * FROM world_state WHERE campaign_id = $1",
    [campaignId]
  );
  if (!existingRows.length) {
    return res.status(404).json({ error: "World state not found for campaign" });
  }

  const cur = existingRows[0];
  const body = req.body || {};

  let mergedHouseRules = (cur.house_rules_json && typeof cur.house_rules_json === "object")
    ? { ...cur.house_rules_json }
    : {};
  if (body.house_rules_json && typeof body.house_rules_json === "object") {
    const prevSys = Array.isArray(mergedHouseRules.active_setting_and_ap_systems)
      ? mergedHouseRules.active_setting_and_ap_systems
      : [];
    const incomingSys = Array.isArray(body.house_rules_json.active_setting_and_ap_systems)
      ? body.house_rules_json.active_setting_and_ap_systems
      : [];
    mergedHouseRules = {
      ...mergedHouseRules,
      ...body.house_rules_json,
      active_setting_and_ap_systems: Array.from(new Set([...prevSys, ...incomingSys].filter(Boolean)))
    };
  }
  if (Array.isArray(body.active_setting_and_ap_systems)) {
    const prevSys = Array.isArray(mergedHouseRules.active_setting_and_ap_systems)
      ? mergedHouseRules.active_setting_and_ap_systems
      : [];
    mergedHouseRules.active_setting_and_ap_systems = Array.from(
      new Set([...prevSys, ...body.active_setting_and_ap_systems].filter(Boolean))
    );
  }

  let nextClocks = Array.isArray(body.world_clocks_json ?? cur.world_clocks_json)
    ? JSON.parse(JSON.stringify(body.world_clocks_json ?? cur.world_clocks_json))
    : [];
  const dayDelta = body.in_game_day !== undefined
    ? Math.max(0, (Number(body.in_game_day) || Number(cur.in_game_day)) - Number(cur.in_game_day))
    : 0;
  const tickAmount = body.advance_clocks_by !== undefined
    ? Math.max(0, Number(body.advance_clocks_by) || 0)
    : (body.advance_clocks ? Math.max(1, dayDelta || 1) : 0);

  if (tickAmount > 0 && Array.isArray(nextClocks)) {
    nextClocks = nextClocks.map((clk) => {
      if (!clk || typeof clk !== "object") return clk;
      const maxP = Math.max(1, Number(clk.progress_max) || 4);
      const curP = Math.max(0, Number(clk.progress_current) || 0);
      return {
        ...clk,
        progress_current: Math.min(maxP, curP + tickAmount)
      };
    });
  }

  const { rows: updatedRows } = await db.query(
    `UPDATE world_state
     SET current_location_id = $1,
         current_location_name = $2,
         in_game_day = $3,
         in_game_time = $4,
         weather = $5,
         no_coin_weight = TRUE,
         currency_mode = 'cp_sp_gp_only',
         track_encumbrance = $6,
         abstract_ammo_and_minor_components = $7,
         minor_component_threshold_gp = 10.00,
         track_everyday_junk = $8,
         combat_mode = $9,
         progression_mode = $10,
         dice_roll_mode = $11,
         world_clocks_json = $12::jsonb,
         faction_state_json = $13::jsonb,
         house_rules_json = $14::jsonb,
         updated_at = NOW()
     WHERE campaign_id = $15
     RETURNING *`,
    [
      body.current_location_id !== undefined ? body.current_location_id : cur.current_location_id,
      body.current_location_name !== undefined ? body.current_location_name : cur.current_location_name,
      body.in_game_day !== undefined ? Number(body.in_game_day) || cur.in_game_day : cur.in_game_day,
      body.in_game_time !== undefined ? String(body.in_game_time) : cur.in_game_time,
      body.weather !== undefined ? String(body.weather) : cur.weather,
      body.track_encumbrance !== undefined ? Boolean(body.track_encumbrance) : cur.track_encumbrance,
      body.abstract_ammo_and_minor_components !== undefined
        ? Boolean(body.abstract_ammo_and_minor_components)
        : cur.abstract_ammo_and_minor_components,
      body.track_everyday_junk !== undefined ? Boolean(body.track_everyday_junk) : cur.track_everyday_junk,
      body.combat_mode === "turn_by_turn" ? "turn_by_turn" : (body.combat_mode === "narrative" ? "narrative" : cur.combat_mode),
      body.progression_mode === "xp" ? "xp" : (body.progression_mode === "milestone" ? "milestone" : cur.progression_mode),
      body.dice_roll_mode === "dm_rolls" ? "dm_rolls" : (body.dice_roll_mode === "player_rolls" ? "player_rolls" : cur.dice_roll_mode),
      JSON.stringify(nextClocks),
      JSON.stringify(body.faction_state_json ?? cur.faction_state_json ?? []),
      JSON.stringify(mergedHouseRules),
      campaignId
    ]
  );

  let updatedWorld = updatedRows[0];
  if (body.current_location_name && String(body.current_location_name).trim()) {
    const locName = String(body.current_location_name).trim();
    const { rows: existingLocs } = await db.query(
      "SELECT id FROM locations WHERE campaign_id = $1 AND LOWER(name) = LOWER($2) LIMIT 1",
      [campaignId, locName]
    );
    let locId = existingLocs[0]?.id || updatedWorld.current_location_id || null;
    if (!existingLocs.length) {
      const { rows: createdLocs } = await db.query(
        `INSERT INTO locations (campaign_id, name, location_type, summary, notes, image_status)
         VALUES ($1, $2, 'location', $3, $4, 'pending')
         RETURNING id`,
        [
          campaignId,
          locName,
          `Discovered location: ${locName}.`,
          body.weather ? `Observed weather: ${String(body.weather).trim()}.` : null
        ]
      );
      locId = createdLocs[0]?.id || locId;
    }
    if (locId && locId !== updatedWorld.current_location_id) {
      const { rows: relinkedRows } = await db.query(
        "UPDATE world_state SET current_location_id = $1, updated_at = NOW() WHERE campaign_id = $2 RETURNING *",
        [locId, campaignId]
      );
      if (relinkedRows[0]) updatedWorld = relinkedRows[0];
    }
  }

  return res.json({ world_state: updatedWorld });
}
