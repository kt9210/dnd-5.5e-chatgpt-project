import { ai, db, storage } from "hatchable";

export const access = "public";
export const methods = ["POST"];

const SCOPE_CONFIG = {
  character: {
    table: "characters",
    idCol: "campaign_id",
    urlCol: "character_image_url",
    keyCol: "character_image_key",
  },
  world: {
    table: "world_state",
    idCol: "campaign_id",
    urlCol: "image_url",
    keyCol: "image_key",
  },
  npc: {
    table: "npcs",
    idCol: "id",
    urlCol: "image_url",
    keyCol: "image_key",
  },
  location: {
    table: "locations",
    idCol: "id",
    urlCol: "image_url",
    keyCol: "image_key",
  },
  shop: {
    table: "shops",
    idCol: "id",
    urlCol: "image_url",
    keyCol: "image_key",
  },
};

function buildPrompt({ scope, name, subtitle, setting, campaignName, customPrompt }) {
  if (customPrompt && String(customPrompt).trim()) {
    return String(customPrompt).trim();
  }
  const world = setting || "Forgotten Realms";
  const ctx = campaignName ? ` in ${campaignName}` : "";
  if (scope === "npc") {
    return `Fantasy RPG character portrait of ${name}${subtitle ? `, ${subtitle}` : ""}, ${world}${ctx}, detailed painted D&D 5.5e bust framing, dramatic warm lighting, rich textures, no text or watermarks.`;
  }
  if (scope === "location") {
    return `Fantasy RPG location concept art of ${name}${subtitle ? `, ${subtitle}` : ""}, ${world}${ctx}, wide atmospheric D&D 5.5e environment painting, volumetric lighting, no text or watermarks.`;
  }
  if (scope === "shop") {
    return `Fantasy RPG storefront and interior illustration of ${name}${subtitle ? `, ${subtitle}` : ""}, ${world}${ctx}, cozy lantern-lit D&D 5.5e merchant stall with goods on display, no text or watermarks.`;
  }
  if (scope === "world") {
    return `Epic fantasy world panorama for ${name || world}${ctx}, ${world}, D&D 5.5e painterly landscape, atmospheric lighting, no text or watermarks.`;
  }
  return `Fantasy RPG hero portrait of ${name}${subtitle ? `, ${subtitle}` : ""}, ${world}${ctx}, detailed painted D&D 5.5e character art, no text or watermarks.`;
}

function extractImageBuffer(genResult) {
  const images = Array.isArray(genResult?.images) ? genResult.images : [];
  const first = images[0];
  if (first) {
    if (first.buffer && Buffer.isBuffer(first.buffer)) {
      return { buffer: first.buffer, mimeType: first.mimeType || "image/png" };
    }
    if (typeof first.base64 === "string" && first.base64.length > 0) {
      return {
        buffer: Buffer.from(first.base64, "base64"),
        mimeType: first.mimeType || "image/png",
      };
    }
    if (typeof first.dataUrl === "string" && first.dataUrl.startsWith("data:")) {
      const m = first.dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (m) {
        return { buffer: Buffer.from(m[2], "base64"), mimeType: m[1].toLowerCase() };
      }
    }
  }
  return null;
}

export default async function (req, res) {
  const body = req.body || {};
  const campaignId = String(body.campaign_id || req.params?.campaignId || "").trim();
  const scope = String(body.scope || "").trim();
  const entityId = String(body.entity_id || "").trim();

  if (!campaignId) {
    return res.status(400).json({ error: "campaign_id is required" });
  }
  if (!SCOPE_CONFIG[scope]) {
    return res.status(400).json({ error: "scope must be one of: character, world, npc, location, shop" });
  }
  if (["npc", "location", "shop"].includes(scope) && !entityId) {
    return res.status(400).json({ error: `entity_id is required for scope ${scope}` });
  }

  const campRes = await db.query(
    "SELECT campaign_id, campaign_name, setting_name FROM campaigns WHERE campaign_id = $1 LIMIT 1",
    [campaignId]
  );
  const campaign = campRes?.rows?.[0];
  if (!campaign) {
    return res.status(404).json({ error: "Campaign not found" });
  }

  const cfg = SCOPE_CONFIG[scope];
  let entity = null;
  if (scope === "character") {
    const r = await db.query(
      "SELECT id, character_name AS name, class_name AS subtitle FROM characters WHERE campaign_id = $1 LIMIT 1",
      [campaignId]
    );
    entity = r?.rows?.[0] || null;
  } else if (scope === "world") {
    const r = await db.query(
      "SELECT id, current_location_name AS name, weather AS subtitle FROM world_state WHERE campaign_id = $1 LIMIT 1",
      [campaignId]
    );
    entity = r?.rows?.[0] || null;
  } else if (scope === "npc") {
    const r = await db.query(
      "SELECT id, name, role_or_title AS subtitle FROM npcs WHERE campaign_id = $1 AND id = $2 LIMIT 1",
      [campaignId, entityId]
    );
    entity = r?.rows?.[0] || null;
  } else if (scope === "location") {
    const r = await db.query(
      "SELECT id, name, location_type AS subtitle FROM locations WHERE campaign_id = $1 AND id = $2 LIMIT 1",
      [campaignId, entityId]
    );
    entity = r?.rows?.[0] || null;
  } else if (scope === "shop") {
    const r = await db.query(
      "SELECT id, shop_name AS name, owner_role AS subtitle FROM shops WHERE campaign_id = $1 AND id = $2 LIMIT 1",
      [campaignId, entityId]
    );
    entity = r?.rows?.[0] || null;
  }

  if (!entity) {
    return res.status(404).json({ error: `Target ${scope} not found in campaign` });
  }

  if (typeof ai?.generateImage !== "function") {
    return res.status(501).json({
      error: "Hatchable SDK ai.generateImage is not available in this runtime.",
      scope,
      entity_id: entity.id,
    });
  }

  const prompt = buildPrompt({
    scope,
    name: entity.name,
    subtitle: entity.subtitle,
    setting: campaign.setting_name,
    campaignName: campaign.campaign_name,
    customPrompt: body.prompt,
  });

  try {
    const genResult = await ai.generateImage({
      prompt,
      aspectRatio: scope === "location" || scope === "world" ? "16:9" : "1:1",
    });
    const extracted = extractImageBuffer(genResult);
    if (!extracted || !extracted.buffer.length) {
      return res.status(502).json({ error: "Image generator returned no image bytes." });
    }

    const ext = extracted.mimeType.includes("jpeg")
      ? "jpg"
      : extracted.mimeType.includes("webp")
        ? "webp"
        : "png";
    const key = `campaigns/${campaignId}/${scope}/${entity.id}.${ext}`;
    await storage.put(key, extracted.buffer, extracted.mimeType);

    let permanentUrl = null;
    try {
      permanentUrl = await storage.urlPermanent(key);
    } catch (_err) {
      permanentUrl = await storage.url(key, { ttl: 86400 });
    }

    if (scope === "character" || scope === "world") {
      await db.query(
        `UPDATE ${cfg.table}
         SET ${cfg.keyCol} = $1, ${cfg.urlCol} = $2, image_status = 'attached', updated_at = NOW()
         WHERE campaign_id = $3`,
        [key, permanentUrl, campaignId]
      );
    } else {
      await db.query(
        `UPDATE ${cfg.table}
         SET ${cfg.keyCol} = $1, ${cfg.urlCol} = $2, image_status = 'attached', updated_at = NOW()
         WHERE campaign_id = $3 AND id = $4`,
        [key, permanentUrl, campaignId, entity.id]
      );
    }

    return res.json({
      ok: true,
      campaign_id: campaignId,
      scope,
      entity_id: entity.id,
      image_key: key,
      image_url: permanentUrl,
      image_status: "attached",
    });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "Failed to generate and attach image.",
      scope,
      entity_id: entity.id,
    });
  }
}
