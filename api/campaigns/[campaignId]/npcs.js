import { db, storage } from "hatchable";

export const access = "public";
export const methods = ["GET", "POST"];

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  if (!campaignId) {
    return res.status(400).json({ error: "campaignId is required" });
  }

  if (req.method === "GET") {
    const { rows } = await db.query(
      "SELECT * FROM npcs WHERE campaign_id = $1 ORDER BY created_at ASC",
      [campaignId]
    );
    for (const row of rows) {
      if (row?.image_key && String(row.image_key).startsWith("campaigns/")) {
        try {
          row.image_url = await storage.url(row.image_key, { ttl: 3600 });
        } catch (_err) {
          // Keep stored URL if signing fails
        }
      }
    }
    return res.json({ npcs: rows });
  }

  const body = req.body || {};
  if (body.source !== "dm") {
    return res.status(403).json({
      error: "Only the DM can create NPCs; players cannot add NPCs manually."
    });
  }

  if (!body.name || !String(body.name).trim()) {
    return res.status(400).json({ error: "name is required" });
  }

  const imageUrl = body.image_url ? String(body.image_url).trim() : null;
  const imageStatus = body.image_status || (imageUrl ? "attached" : "pending");

  const { rows } = await db.query(
    `INSERT INTO npcs (
       campaign_id, name, role_or_title, location_id, current_location_name,
       learned_details_json, notes, relationship_status, trust_score,
       is_companion, companion_status, control_type, image_url, image_status
     ) VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8, $9, $10, $11, $12, $13, $14)
     RETURNING *`,
    [
      campaignId,
      String(body.name).trim(),
      body.role_or_title ? String(body.role_or_title).trim() : "",
      body.location_id || null,
      body.current_location_name ? String(body.current_location_name).trim() : "",
      JSON.stringify(body.learned_details_json ?? []),
      body.notes ? String(body.notes) : "",
      body.relationship_status || "neutral",
      Number(body.trust_score) || 0,
      Boolean(body.is_companion),
      body.companion_status || (body.is_companion ? "traveling" : "none"),
      body.control_type || "organic_npc",
      imageUrl,
      imageStatus
    ]
  );

  return res.status(201).json({ npc: rows[0] });
}
