import { db } from "hatchable";

export const access = "public";
export const methods = ["GET", "PATCH"];

function buildDefaultCampaignName(level, characterName, subclassName, className) {
  const safeLevel = Number(level) || 1;
  const safeChar = (characterName || "Unnamed Adventurer").trim();
  const safeClass = (className || "Adventurer").trim();
  const safeSubclass = (subclassName || "").trim();
  const classPart = safeSubclass ? `${safeSubclass} ${safeClass}` : safeClass;
  return `Level ${safeLevel} — ${safeChar} — ${classPart}`;
}

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  if (!campaignId) {
    return res.status(400).json({ error: "campaignId is required" });
  }

  if (req.method === "GET") {
    const { rows: campRows } = await db.query(
      "SELECT * FROM campaigns WHERE campaign_id = $1",
      [campaignId]
    );
    if (!campRows.length) {
      return res.status(404).json({ error: "Campaign not found" });
    }

    const [
      worldRes,
      charRes,
      npcsRes,
      invRes,
      locRes,
      shopRes,
      questRes,
      logsRes,
      savesRes
    ] = await Promise.all([
      db.query("SELECT * FROM world_state WHERE campaign_id = $1", [campaignId]),
      db.query("SELECT * FROM characters WHERE campaign_id = $1", [campaignId]),
      db.query("SELECT * FROM npcs WHERE campaign_id = $1 ORDER BY created_at ASC", [campaignId]),
      db.query("SELECT * FROM inventory_items WHERE campaign_id = $1 ORDER BY created_at ASC", [campaignId]),
      db.query("SELECT * FROM locations WHERE campaign_id = $1 ORDER BY created_at ASC", [campaignId]),
      db.query("SELECT * FROM shops WHERE campaign_id = $1 ORDER BY created_at ASC", [campaignId]),
      db.query("SELECT * FROM quests_or_clocks WHERE campaign_id = $1 ORDER BY created_at ASC", [campaignId]),
      db.query("SELECT * FROM session_logs WHERE campaign_id = $1 ORDER BY created_at DESC LIMIT 25", [campaignId]),
      db.query("SELECT * FROM save_logs WHERE campaign_id = $1 ORDER BY created_at DESC LIMIT 25", [campaignId])
    ]);

    return res.json({
      campaign: campRows[0],
      world_state: worldRes.rows[0] || null,
      character: charRes.rows[0] || null,
      npcs: npcsRes.rows,
      inventory_items: invRes.rows,
      locations: locRes.rows,
      shops: shopRes.rows,
      quests_or_clocks: questRes.rows,
      session_logs: logsRes.rows,
      save_logs: savesRes.rows
    });
  }

  const { rows: existingRows } = await db.query(
    "SELECT * FROM campaigns WHERE campaign_id = $1",
    [campaignId]
  );
  if (!existingRows.length) {
    return res.status(404).json({ error: "Campaign not found" });
  }
  const current = existingRows[0];
  const body = req.body || {};

  const { rows: charRows } = await db.query(
    "SELECT character_name, class_name, subclass_name, level FROM characters WHERE campaign_id = $1",
    [campaignId]
  );
  const pc = charRows[0] || {};

  const nextCustomFlag = body.is_custom_name !== undefined
    ? Boolean(body.is_custom_name)
    : Boolean(current.is_custom_name);

  let nextName = current.campaign_name;
  if (body.campaign_name && String(body.campaign_name).trim()) {
    nextName = String(body.campaign_name).trim();
  } else if (!nextCustomFlag) {
    nextName = buildDefaultCampaignName(
      pc.level || 1,
      pc.character_name,
      pc.subclass_name,
      pc.class_name
    );
  }

  const nextNotebookTitle = body.notebook_title !== undefined
    ? (body.notebook_title ? String(body.notebook_title).trim() : null)
    : current.notebook_title;

  const nextStatus = body.status && ["active", "paused", "completed", "archived"].includes(body.status)
    ? body.status
    : current.status;

  const lockRequested = Boolean(body.is_locked) || Boolean(body.scene_1_launched);
  const nextLocked = Boolean(current.is_locked) || lockRequested;
  const nextScene1 = Boolean(current.scene_1_launched) || lockRequested;

  const nextSaveId = body.active_save_id !== undefined
    ? (body.active_save_id ? String(body.active_save_id).trim() : null)
    : current.active_save_id;

  const nextSetting = body.setting_name !== undefined
    ? (body.setting_name ? String(body.setting_name).trim() : null)
    : current.setting_name;

  const nextHook = body.adventure_hook !== undefined
    ? (body.adventure_hook ? String(body.adventure_hook).trim() : null)
    : current.adventure_hook;

  const nextUpscaling = body.upscaling_mode !== undefined
    ? String(body.upscaling_mode).trim()
    : current.upscaling_mode;

  const { rows: updatedRows } = await db.query(
    `UPDATE campaigns
     SET campaign_name = $1,
         is_custom_name = $2,
         notebook_title = $3,
         status = $4,
         is_locked = $5,
         scene_1_launched = $6,
         active_save_id = $7,
         setting_name = $8,
         adventure_hook = $9,
         upscaling_mode = $10,
         updated_at = NOW()
     WHERE campaign_id = $11
     RETURNING *`,
    [
      nextName,
      nextCustomFlag,
      nextNotebookTitle,
      nextStatus,
      nextLocked,
      nextScene1,
      nextSaveId,
      nextSetting,
      nextHook,
      nextUpscaling,
      campaignId
    ]
  );

  if (nextLocked) {
    await db.query(
      `UPDATE characters
       SET is_locked = TRUE,
           scene_1_launched = TRUE,
           updated_at = NOW()
       WHERE campaign_id = $1`,
      [campaignId]
    );
  }

  return res.json({ campaign: updatedRows[0] });
}