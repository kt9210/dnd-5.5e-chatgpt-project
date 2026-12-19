import { db, storage } from "hatchable";
import crypto from "node:crypto";

export const access = "public";
export const methods = ["POST"];

const MAX_BYTES = 6 * 1024 * 1024;
const ALLOWED_MIMES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

export default async function (req, res) {
  const body = req.body || {};
  const campaignId = body.campaign_id ? String(body.campaign_id).trim() : "shared";
  const scope = ["character", "location", "npc", "shop", "world"].includes(body.scope)
    ? body.scope
    : "character";
  const entityId = body.entity_id ? String(body.entity_id).trim() : "";

  let buffer = null;
  let mimeType = "image/png";
  let ext = "png";

  const file = Array.isArray(req.files)
    ? req.files.find((f) => f.field === "file" || f.field === "image")
    : null;

  if (file && file.buffer) {
    buffer = file.buffer;
    mimeType = String(file.contentType || "image/png").toLowerCase();
    const rawExt = (file.filename || "").split(".").pop().toLowerCase();
    ext = ["jpg", "jpeg", "png", "webp", "gif"].includes(rawExt) ? rawExt : "png";
  } else if (typeof body.data_url === "string" && body.data_url.startsWith("data:")) {
    const match = body.data_url.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ error: "Invalid image data URL." });
    }
    mimeType = match[1].toLowerCase();
    if (mimeType === "image/jpeg") ext = "jpg";
    else if (mimeType === "image/webp") ext = "webp";
    else if (mimeType === "image/gif") ext = "gif";
    else ext = "png";
    buffer = Buffer.from(match[2], "base64");
  } else if (typeof body.image_url === "string" && /^https?:\/\//i.test(body.image_url.trim())) {
    const srcUrl = body.image_url.trim();
    const fetched = await fetch(srcUrl);
    if (!fetched.ok) {
      return res.status(400).json({ error: `Could not fetch image from URL (${fetched.status}).` });
    }
    mimeType = String(fetched.headers.get("content-type") || "image/png").split(";")[0].trim().toLowerCase();
    const urlExt = (srcUrl.split("?")[0].split(".").pop() || "").toLowerCase();
    if (mimeType === "image/jpeg" || urlExt === "jpg" || urlExt === "jpeg") ext = "jpg";
    else if (mimeType === "image/webp" || urlExt === "webp") ext = "webp";
    else if (mimeType === "image/gif" || urlExt === "gif") ext = "gif";
    else ext = "png";
    buffer = Buffer.from(await fetched.arrayBuffer());
  } else {
    return res.status(400).json({ error: "Provide an image file, image data URL, or image URL." });
  }

  if (!ALLOWED_MIMES.has(mimeType)) {
    return res.status(415).json({ error: "Unsupported image format. Use JPEG, PNG, WebP, or GIF." });
  }
  if (!buffer || buffer.length === 0) {
    return res.status(400).json({ error: "Uploaded image is empty." });
  }
  if (buffer.length > MAX_BYTES) {
    return res.status(413).json({ error: "Image exceeds maximum allowed size (6 MB)." });
  }

  const key = `campaigns/${campaignId}/${scope}/${crypto.randomUUID()}.${ext}`;
  const signedUrl = await storage.put(key, buffer, mimeType);
  let permanentUrl = signedUrl;
  try {
    permanentUrl = await storage.urlPermanent(key);
  } catch (_err) {
    permanentUrl = signedUrl;
  }

  let attached = false;
  if (campaignId !== "shared") {
    if (scope === "character") {
      try {
        const result = await db.query(
          `UPDATE characters
           SET character_image_key = $1,
               character_image_url = $2,
               image_status = 'attached',
               updated_at = NOW()
           WHERE campaign_id = $3
           RETURNING id`,
          [key, permanentUrl, campaignId]
        );
        attached = Boolean(result?.rows?.length || result?.rowCount || result?.changes);
      } catch (_err) {
        // Ignore if character row does not exist yet
      }
    } else if (scope === "world") {
      try {
        const result = await db.query(
          `UPDATE world_state
           SET image_key = $1,
               image_url = $2,
               image_status = 'attached',
               updated_at = NOW()
           WHERE campaign_id = $3
           RETURNING id`,
          [key, permanentUrl, campaignId]
        );
        attached = Boolean(result?.rows?.length || result?.rowCount || result?.changes);
      } catch (_err) {
        // Ignore if world_state row does not exist yet
      }
    } else if (entityId) {
      const tableMap = {
        location: "locations",
        npc: "npcs",
        shop: "shops"
      };
      const table = tableMap[scope];
      if (table) {
        try {
          const result = await db.query(
            `UPDATE ${table}
             SET image_key = $1,
                 image_url = $2,
                 image_status = 'attached',
                 updated_at = NOW()
             WHERE campaign_id = $3 AND id = $4
             RETURNING id`,
            [key, permanentUrl, campaignId, entityId]
          );
          attached = Boolean(result?.rows?.length || result?.rowCount || result?.changes);
        } catch (_err) {
          // Ignore if entity row does not exist
        }
      }
    }
  }

  return res.json({
    key,
    scope,
    entity_id: entityId || null,
    attached,
    url: permanentUrl,
    image_url: permanentUrl,
    preview_url: signedUrl,
    image_status: "attached",
    bytes: buffer.length,
    content_type: mimeType
  });
}
