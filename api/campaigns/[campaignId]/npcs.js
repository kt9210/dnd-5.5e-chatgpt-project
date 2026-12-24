import { db, storage } from "hatchable";
import { isValidNpcTrustScore, NPC_TRUST_SCORE_ERROR } from "lib/npc-trust.js";

export const access = "public";
export const methods = ["GET", "POST", "PATCH", "PUT"];

const NPC_DIRECTORY_STATUSES = ["introduced", "unintroduced", "incidental"];

function normalizeLearnedDetails(existing, incoming, appendMode = true) {
  const base = Array.isArray(existing) ? existing.map((x) => String(x).trim()).filter(Boolean) : [];
  if (!Array.isArray(incoming)) return base;
  const cleaned = incoming.map((x) => String(x).trim()).filter(Boolean);
  const merged = appendMode ? [...base, ...cleaned] : cleaned;
  return Array.from(new Set(merged));
}

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  if (!campaignId) {
    return res.status(400).json({ error: "campaignId is required" });
  }

  if (req.method === "GET") {
    const includeHidden = req.query?.include_hidden === "true" && req.query?.source === "dm";
    const { rows } = await db.query(
      "SELECT * FROM npcs WHERE campaign_id = $1 AND ($2::boolean OR directory_status = 'introduced') ORDER BY created_at ASC",
      [campaignId, includeHidden]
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
      error: "Only the DM can create or update NPCs; players cannot modify NPCs manually."
    });
  }

  if (body.trust_score !== undefined && !isValidNpcTrustScore(body.trust_score)) {
    return res.status(422).json({ error: NPC_TRUST_SCORE_ERROR });
  }
  if (body.directory_status !== undefined && !NPC_DIRECTORY_STATUSES.includes(body.directory_status)) {
    return res.status(400).json({ error: "directory_status must be introduced, unintroduced, or incidental" });
  }

  if (req.method === "PATCH" || req.method === "PUT") {
    const npcId = String(body.npc_id || body.id || "").trim();
    const npcName = String(body.name || "").trim();
    if (!npcId && !npcName) {
      return res.status(400).json({ error: "npc_id (or id) or name is required to update an NPC" });
    }

    const { rows: existingRows } = npcId
      ? await db.query("SELECT * FROM npcs WHERE campaign_id = $1 AND id = $2 LIMIT 1", [campaignId, npcId])
      : await db.query("SELECT * FROM npcs WHERE campaign_id = $1 AND LOWER(name) = LOWER($2) LIMIT 1", [campaignId, npcName]);

    if (!existingRows.length) {
      return res.status(404).json({ error: "NPC not found in this campaign" });
    }

    const cur = existingRows[0];
    const appendDetails = body.replace_learned_details !== true;
    const nextDetails = body.learned_details_json !== undefined
      ? normalizeLearnedDetails(cur.learned_details_json, body.learned_details_json, appendDetails)
      : (Array.isArray(body.learned_details)
          ? normalizeLearnedDetails(cur.learned_details_json, body.learned_details, appendDetails)
          : (Array.isArray(cur.learned_details_json) ? cur.learned_details_json : []));

    const nextNotes = body.append_note && body.notes
      ? [cur.notes, String(body.notes).trim()].filter(Boolean).join("\n")
      : (body.notes !== undefined ? String(body.notes) : cur.notes);

    const { rows: updatedRows } = await db.query(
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
           directory_status = $14,
           updated_at = NOW()
       WHERE campaign_id = $12 AND id = $13
       RETURNING *`,
      [
        body.name !== undefined ? String(body.name).trim() || cur.name : cur.name,
        body.role_or_title !== undefined ? String(body.role_or_title).trim() : cur.role_or_title,
        body.location_id !== undefined ? (body.location_id || null) : cur.location_id,
        body.current_location_name !== undefined ? String(body.current_location_name).trim() : cur.current_location_name,
        JSON.stringify(nextDetails),
        nextNotes,
        body.relationship_status !== undefined ? String(body.relationship_status) : cur.relationship_status,
        body.trust_score !== undefined ? Number(body.trust_score) : cur.trust_score,
        body.is_companion !== undefined ? Boolean(body.is_companion) : cur.is_companion,
        body.companion_status !== undefined ? String(body.companion_status) : cur.companion_status,
        body.control_type !== undefined ? String(body.control_type) : cur.control_type,
        campaignId,
        cur.id,
        body.directory_status ?? cur.directory_status
      ]
    );

    const npc = updatedRows[0];
    if (npc?.image_key && String(npc.image_key).startsWith("campaigns/")) {
      try {
        npc.image_url = await storage.url(npc.image_key, { ttl: 3600 });
      } catch (_err) {
        // Keep stored URL if signing fails
      }
    }
    return res.json({ npc });
  }

  if (!body.name || !String(body.name).trim()) {
    return res.status(400).json({ error: "name is required" });
  }

  const imageUrl = body.image_url ? String(body.image_url).trim() : null;
  const imageStatus = body.image_status || (imageUrl ? "attached" : "pending");
  const initialDetails = normalizeLearnedDetails([], body.learned_details_json ?? body.learned_details ?? [], false);

  const { rows } = await db.query(
    `INSERT INTO npcs (
       campaign_id, name, role_or_title, location_id, current_location_name,
       learned_details_json, notes, relationship_status, trust_score,
       is_companion, companion_status, control_type, image_url, image_status, directory_status
     ) VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8, $9, $10, $11, $12, $13, $14, $15)
     RETURNING *`,
    [
      campaignId,
      String(body.name).trim(),
      body.role_or_title ? String(body.role_or_title).trim() : "",
      body.location_id || null,
      body.current_location_name ? String(body.current_location_name).trim() : "",
      JSON.stringify(initialDetails),
      body.notes ? String(body.notes) : "",
      body.relationship_status || "neutral",
      Number(body.trust_score) || 0,
      Boolean(body.is_companion),
      body.companion_status || (body.is_companion ? "traveling" : "none"),
      body.control_type || "organic_npc",
      imageUrl,
      imageStatus,
      body.directory_status ?? "introduced"
    ]
  );

  return res.status(201).json({ npc: rows[0] });
}
