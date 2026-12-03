import { db } from "hatchable";

export const access = "public";
export const methods = ["GET", "POST"];

function buildDefaultCampaignName(level, characterName, subclassName, className) {
  const safeLevel = Number(level) || 1;
  const safeChar = (characterName || "Unnamed Adventurer").trim();
  const safeClass = (className || "Adventurer").trim();
  const safeSubclass = (subclassName || "").trim();
  const classPart = safeSubclass ? `${safeSubclass} ${safeClass}` : safeClass;
  return `Level ${safeLevel} — ${safeChar} — ${classPart}`;
}

export default async function (req, res) {
  if (req.method === "GET") {
    const { rows } = await db.query(
      `SELECT
         c.*,
         ch.character_name,
         ch.class_name,
         ch.subclass_name,
         ch.level AS character_level,
         ch.character_image_url,
         ch.image_status AS character_image_status,
         ch.is_locked AS character_is_locked,
         ws.combat_mode,
         ws.progression_mode,
         ws.dice_roll_mode,
         ws.current_location_name
       FROM campaigns c
       LEFT JOIN characters ch ON ch.campaign_id = c.campaign_id
       LEFT JOIN world_state ws ON ws.campaign_id = c.campaign_id
       ORDER BY c.updated_at DESC, c.created_at DESC`
    );

    const grouped = {
      active: [],
      paused: [],
      archived_and_completed: []
    };

    for (const row of rows) {
      if (row.status === "active") grouped.active.push(row);
      else if (row.status === "paused") grouped.paused.push(row);
      else grouped.archived_and_completed.push(row);
    }

    return res.json({ campaigns: rows, grouped });
  }

  const body = req.body || {};
  const campaignId = (body.campaign_id || `camp_${crypto.randomUUID().slice(0, 8)}`).trim();
  const isCustomName = Boolean(body.is_custom_name);
  const startingLevel = Number(body.starting_level) === 3 ? 3 : 1;
  const charName = (body.character_name || "").trim();
  const className = (body.class_name || "").trim();
  const subclassName = (body.subclass_name || "").trim();
  const defaultName = buildDefaultCampaignName(startingLevel, charName, subclassName, className);
  const campaignName = isCustomName && (body.campaign_name || "").trim()
    ? (body.campaign_name || "").trim()
    : defaultName;

  const status = ["active", "paused", "completed", "archived"].includes(body.status)
    ? body.status
    : "active";

  const { rows: createdRows } = await db.query(
    `INSERT INTO campaigns (
       campaign_id, campaign_name, is_custom_name, notebook_title, status,
       is_locked, scene_1_launched, active_save_id, setting_name, adventure_hook, upscaling_mode
     ) VALUES ($1, $2, $3, $4, $5, FALSE, FALSE, NULL, $6, $7, $8)
     RETURNING *`,
    [
      campaignId,
      campaignName,
      isCustomName,
      body.notebook_title ? String(body.notebook_title).trim() : null,
      status,
      body.setting_name ? String(body.setting_name).trim() : null,
      body.adventure_hook ? String(body.adventure_hook).trim() : null,
      body.upscaling_mode ? String(body.upscaling_mode).trim() : "builtin_5e_to_55e"
    ]
  );

  await db.query(
    `INSERT INTO world_state (
       campaign_id, current_location_name, combat_mode, progression_mode, dice_roll_mode,
       track_encumbrance, abstract_ammo_and_minor_components, track_everyday_junk
     ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     ON CONFLICT (campaign_id) DO NOTHING`,
    [
      campaignId,
      body.current_location_name ? String(body.current_location_name).trim() : null,
      body.combat_mode === "turn_by_turn" ? "turn_by_turn" : "narrative",
      body.progression_mode === "xp" ? "xp" : "milestone",
      body.dice_roll_mode === "dm_rolls" ? "dm_rolls" : "player_rolls",
      Boolean(body.track_encumbrance),
      body.abstract_ammo_and_minor_components === undefined ? true : Boolean(body.abstract_ammo_and_minor_components),
      Boolean(body.track_everyday_junk)
    ]
  );

  return res.status(201).json({ campaign: createdRows[0] });
}