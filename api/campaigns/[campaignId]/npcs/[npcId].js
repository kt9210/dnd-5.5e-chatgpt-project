import { db } from "hatchable";
import { isValidNpcTrustScore, NPC_TRUST_SCORE_ERROR } from "lib/npc-trust.js";

export const access = "public";
export const methods = ["PATCH", "PUT", "DELETE"];

const NPC_DIRECTORY_STATUSES = ["introduced", "unintroduced", "incidental"];

export default async function (req, res) {
  if (req.body?.source !== "dm") {
    return res.status(403).json({
      error: "Only the DM can update or remove NPCs; players cannot edit NPCs manually."
    });
  }

  const campaignId = req.params?.campaignId;
  const npcId = req.params?.npcId;
  if (!campaignId || !npcId) {
    return res.status(400).json({ error: "campaignId and npcId are required" });
  }

  const { rows: existingRows } = await db.query(
    "SELECT * FROM npcs WHERE campaign_id = $1 AND id = $2",
    [campaignId, npcId]
  );
  if (!existingRows.length) {
    return res.status(404).json({ error: "NPC not found" });
  }

  if (req.method === "DELETE") {
    await db.query("DELETE FROM npcs WHERE campaign_id = $1 AND id = $2", [campaignId, npcId]);
    return res.json({ deleted: true, id: npcId });
  }

  const cur = existingRows[0];
  const body = req.body || {};
  if (body.trust_score !== undefined && !isValidNpcTrustScore(body.trust_score)) {
    return res.status(422).json({ error: NPC_TRUST_SCORE_ERROR });
  }
  if (body.directory_status !== undefined && !NPC_DIRECTORY_STATUSES.includes(body.directory_status)) {
    return res.status(400).json({ error: "directory_status must be introduced, unintroduced, or incidental" });
  }
  const nextImageUrl = body.image_url !== undefined
    ? (body.image_url ? String(body.image_url).trim() : null)
    : cur.image_url;
  const nextImageStatus = body.image_status !== undefined
    ? String(body.image_status).trim()
    : (nextImageUrl ? "attached" : cur.image_status);
  const nextIsCompanion = body.is_companion !== undefined ? Boolean(body.is_companion) : cur.is_companion;

  const { rows } = await db.query(
    `UPDATE npcs
     SET name = $1,
         role_or_title = $2,
         location_id = $3,
         current_location_name = $4,
         learned_details_json = $5::jsonb,
         notes = $6,
         relationship_status = $7,
         trust_score = $8,
         is_companion = $9,
         companion_status = $10,
         control_type = $11,
         image_url = $12,
         image_status = $13,
         directory_status = $16,
         updated_at = NOW()
     WHERE campaign_id = $14 AND id = $15
     RETURNING *`,
    [
      body.name !== undefined ? String(body.name).trim() : cur.name,
      body.role_or_title !== undefined ? String(body.role_or_title).trim() : cur.role_or_title,
      body.location_id !== undefined ? body.location_id : cur.location_id,
      body.current_location_name !== undefined ? String(body.current_location_name).trim() : cur.current_location_name,
      JSON.stringify(body.learned_details_json ?? cur.learned_details_json ?? []),
      body.notes !== undefined ? String(body.notes) : cur.notes,
      body.relationship_status !== undefined ? String(body.relationship_status) : cur.relationship_status,
      body.trust_score !== undefined ? Number(body.trust_score) || 0 : cur.trust_score,
      nextIsCompanion,
      body.companion_status !== undefined
        ? String(body.companion_status)
        : (nextIsCompanion ? (cur.companion_status === "none" ? "traveling" : cur.companion_status) : "none"),
      body.control_type !== undefined ? String(body.control_type) : cur.control_type,
      nextImageUrl,
      nextImageStatus,
      campaignId,
      npcId,
      body.directory_status ?? cur.directory_status
    ]
  );

  return res.json({ npc: rows[0] });
}
