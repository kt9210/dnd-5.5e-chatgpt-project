import { db, storage } from "hatchable";
import { getKnownApReference, playerWorldState } from "lib/ap-discovery.js";

export const access = "public";
export const methods = ["GET", "PATCH", "PUT", "DELETE"];

function buildDefaultCampaignName(level, characterName, subclassName, className) {
  const rawLevel = Number(level);
  const displayLevel = Number.isFinite(rawLevel) ? Math.max(1, Math.trunc(rawLevel)) : 1;
  const name = String(characterName || "").trim() || "Unnamed Character";
  const classLabel = [subclassName, className].map(value => String(value || "").trim()).filter(Boolean).join(" ");
  return [`Level ${displayLevel}`, name, classLabel].filter(Boolean).join(" — ");
}

function normalizeStringArray(val, fallback) {
  if (!Array.isArray(val)) return fallback;
  return Array.from(
    new Set(
      val
        .map((item) => (typeof item === "string" ? item.trim() : ""))
        .filter(Boolean)
    )
  );
}

function normalizeAdventureTier(val, fallback) {
  if (val === "standard_fantasy" || val === "high_fantasy" || val === "epic_fantasy") {
    return val;
  }
  return fallback || "standard_fantasy";
}

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  if (!campaignId) {
    return res.status(400).json({ error: "campaignId is required" });
  }

  if (req.method === "GET") {
    const includeHidden = req.query?.include_hidden === "true" && req.query?.source === "dm";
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
      db.query("SELECT * FROM npcs WHERE campaign_id = $1 AND ($2::boolean OR directory_status = 'introduced') ORDER BY created_at ASC", [campaignId, includeHidden]),
      db.query("SELECT * FROM inventory_items WHERE campaign_id = $1 ORDER BY created_at ASC", [campaignId]),
      db.query("SELECT * FROM locations WHERE campaign_id = $1 ORDER BY created_at ASC", [campaignId]),
      db.query("SELECT * FROM shops WHERE campaign_id = $1 ORDER BY created_at ASC", [campaignId]),
      db.query("SELECT * FROM quests_or_clocks WHERE campaign_id = $1 ORDER BY created_at ASC", [campaignId]),
      db.query("SELECT * FROM (SELECT * FROM session_logs WHERE campaign_id = $1 AND LOWER(event_type) = 'diary' UNION ALL (SELECT * FROM session_logs WHERE campaign_id = $1 AND LOWER(event_type) <> 'diary' ORDER BY created_at DESC LIMIT 250)) AS history ORDER BY created_at DESC", [campaignId]),
      db.query("SELECT * FROM save_logs WHERE campaign_id = $1 ORDER BY created_at DESC LIMIT 25", [campaignId])
    ]);

    const worldState = worldRes.rows[0] || null;
    if (worldState?.image_key && String(worldState.image_key).startsWith("campaigns/")) {
      try {
        worldState.image_url = await storage.url(worldState.image_key, { ttl: 3600 });
      } catch (_err) {
        // Keep stored URL if signing fails
      }
    }

    const character = charRes.rows[0] || null;
    if (character?.character_image_key && String(character.character_image_key).startsWith("campaigns/")) {
      try {
        character.character_image_url = await storage.url(character.character_image_key, { ttl: 3600 });
      } catch (_err) {
        // Keep stored URL if signing fails
      }
    }

    async function hydrateEntityImages(rows) {
      for (const row of rows || []) {
        if (row?.image_key && String(row.image_key).startsWith("campaigns/")) {
          try {
            row.image_url = await storage.url(row.image_key, { ttl: 3600 });
          } catch (_err) {
            // Keep stored URL if signing fails
          }
        }
      }
      return rows;
    }

    const [locations, npcs, shops] = await Promise.all([
      hydrateEntityImages(locRes.rows),
      hydrateEntityImages(npcsRes.rows),
      hydrateEntityImages(shopRes.rows)
    ]);

    let apReference=null;
    try {
      apReference=await getKnownApReference(campRows[0],worldState,{npcs,locations,inventory:invRes.rows,quests:questRes.rows});
    } catch(err) {
      console.error("AP discovery lookup failed",String(err));
      if(campRows[0].adventure_path_key)apReference={title:campRows[0].adventure_path_title||"Adventure Path",entries:[],unavailable:true};
    }
    return res.json({
      campaign: campRows[0],
      world_state: playerWorldState(worldState),
      ap_reference: apReference,
      character,
      npcs,
      inventory_items: invRes.rows,
      locations,
      shops,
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

  if (req.method === "DELETE") {
    await Promise.all([
      db.query("DELETE FROM world_state WHERE campaign_id = $1", [campaignId]),
      db.query("DELETE FROM characters WHERE campaign_id = $1", [campaignId]),
      db.query("DELETE FROM npcs WHERE campaign_id = $1", [campaignId]),
      db.query("DELETE FROM inventory_items WHERE campaign_id = $1", [campaignId]),
      db.query("DELETE FROM locations WHERE campaign_id = $1", [campaignId]),
      db.query("DELETE FROM shops WHERE campaign_id = $1", [campaignId]),
      db.query("DELETE FROM quests_or_clocks WHERE campaign_id = $1", [campaignId]),
      db.query("DELETE FROM session_logs WHERE campaign_id = $1", [campaignId]),
      db.query("DELETE FROM save_logs WHERE campaign_id = $1", [campaignId])
    ]);
    await db.query("DELETE FROM campaigns WHERE campaign_id = $1", [campaignId]);
    return res.json({ deleted: true, campaign_id: campaignId });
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
  if (nextCustomFlag && body.campaign_name && String(body.campaign_name).trim()) {
    nextName = String(body.campaign_name).trim();
  } else if (!nextCustomFlag) {
    nextName = buildDefaultCampaignName(
      pc.level || 1,
      pc.character_name,
      pc.subclass_name,
      pc.class_name
    );
  }

  const nextChatId = body.chat_id !== undefined
    ? (body.chat_id ? String(body.chat_id).trim() : null)
    : (current.chat_id ?? null);

  const nextStatus = body.status && ["active", "paused", "completed", "archived"].includes(body.status)
    ? body.status
    : current.status;

  // Validate linking and reactivation as well as creation. Renaming a campaign never changes its chat link.
  if (nextChatId && ["active", "paused"].includes(nextStatus) &&
      (nextChatId !== current.chat_id || !["active", "paused"].includes(current.status)) &&
      body.allow_duplicate_chat !== true) {
    const { rows: chatDupRows } = await db.query(
      "SELECT campaign_id FROM campaigns WHERE chat_id = $1 AND campaign_id <> $2 AND status IN ('active', 'paused') LIMIT 1",
      [nextChatId, campaignId]
    );
    if (chatDupRows.length) {
      return res.status(409).json({
        error: "Chat is already linked to an active or paused campaign",
        campaign_id: chatDupRows[0].campaign_id,
        chat_id: nextChatId
      });
    }
  }

  const lockRequested = Boolean(body.is_locked) || Boolean(body.scene_1_launched);
  const nextLocked = Boolean(current.is_locked) || lockRequested;
  const nextScene1 = Boolean(current.scene_1_launched) || lockRequested;

  const nextSaveId = body.active_save_id !== undefined
    ? (body.active_save_id ? String(body.active_save_id).trim() : null)
    : current.active_save_id;

  const nextSetting = body.setting_name !== undefined
    ? (body.setting_name ? String(body.setting_name).trim() : null)
    : current.setting_name;

  const nextAdventureTier = body.adventure_tier !== undefined
    ? normalizeAdventureTier(body.adventure_tier, current.adventure_tier)
    : normalizeAdventureTier(current.adventure_tier, "standard_fantasy");

  const nextApKey = body.adventure_path_key !== undefined
    ? (body.adventure_path_key ? String(body.adventure_path_key).trim() : null)
    : (current.adventure_path_key ?? null);

  let nextApTitle = body.adventure_path_title !== undefined
    ? (body.adventure_path_title ? String(body.adventure_path_title).trim() : null)
    : (current.adventure_path_title ?? null);

  if (body.adventure_path_key !== undefined && nextApKey && !nextApTitle) {
    try {
      const apRes = await db.query(
        "SELECT ap_title FROM preset_adventure_paths WHERE ap_key = $1 LIMIT 1",
        [nextApKey]
      );
      if (apRes.rows?.[0]?.ap_title) nextApTitle = apRes.rows[0].ap_title;
    } catch (_err) {
      // Ignore lookup fallback error
    }
  }
  if (body.adventure_path_key !== undefined && !nextApKey) {
    nextApTitle = null;
  }

  const allowedModes = nextApKey ? ["ap_hook", "random_hook"] : ["random_hook"];
  const requestedHookMode = body.hook_mode !== undefined ? body.hook_mode : (current.hook_mode || "random_hook");
  const nextHookMode = allowedModes.includes(requestedHookMode)
    ? requestedHookMode
    : (nextApKey ? "ap_hook" : "random_hook");

  const nextHookFlavors = normalizeStringArray(
    body.hook_flavors_json,
    current.hook_flavors_json || []
  );
  const nextWorldFlavors = normalizeStringArray(
    body.world_flavors_json,
    current.world_flavors_json || []
  );

  let nextHook = body.adventure_hook !== undefined
    ? (body.adventure_hook ? String(body.adventure_hook).trim() : null)
    : current.adventure_hook;

  if (!nextHook && (nextSetting || nextApTitle || nextHookFlavors.length)) {
    const settingLabel = nextSetting || "this world";
    const flavorLabel = nextHookFlavors.length ? ` with ${nextHookFlavors.join(" & ")} threads` : "";
    nextHook = nextApTitle
      ? `${nextApTitle} unfolds across ${settingLabel}${flavorLabel}.`
      : `A dynamic 5.5e hook emerges in ${settingLabel}${flavorLabel}.`;
  }

  const nextUpscaling = body.upscaling_mode !== undefined
    ? String(body.upscaling_mode).trim()
    : current.upscaling_mode;

  const { rows: updatedRows } = await db.query(
    `UPDATE campaigns
     SET campaign_name = $1,
         is_custom_name = $2,
         chat_id = $3,
         status = $4,
         is_locked = $5,
         scene_1_launched = $6,
         active_save_id = $7,
         setting_name = $8,
         adventure_hook = $9,
         upscaling_mode = $10,
         adventure_tier = $11,
         adventure_path_key = $12,
         adventure_path_title = $13,
         hook_mode = $14,
         hook_flavors_json = $15::jsonb,
         world_flavors_json = $16::jsonb,
         updated_at = NOW()
     WHERE campaign_id = $17
     RETURNING *`,
    [
      nextName,
      nextCustomFlag,
      nextChatId,
      nextStatus,
      nextLocked,
      nextScene1,
      nextSaveId,
      nextSetting,
      nextHook,
      nextUpscaling,
      nextAdventureTier,
      nextApKey,
      nextApTitle,
      nextHookMode,
      JSON.stringify(nextHookFlavors),
      JSON.stringify(nextWorldFlavors),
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
