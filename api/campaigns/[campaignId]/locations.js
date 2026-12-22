import { db, storage } from "hatchable";

export const access = "public";
export const methods = ["GET", "POST", "PATCH", "PUT"];

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  if (!campaignId) {
    return res.status(400).json({ error: "campaignId is required" });
  }

  if (req.method === "GET") {
    const { rows } = await db.query(
      "SELECT * FROM locations WHERE campaign_id = $1 ORDER BY created_at ASC",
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
    return res.json({ locations: rows });
  }

  const body = req.body || {};
  if (body.source !== "dm") {
    return res.status(403).json({
      error: "Only the DM can create or update locations; players cannot modify locations manually."
    });
  }

  if (req.method === "PATCH" || req.method === "PUT") {
    const locationId = String(body.location_id || body.id || "").trim();
    const locationName = String(body.name || body.location_name || "").trim();
    if (!locationId && !locationName) {
      return res.status(400).json({ error: "location_id (or id) or name is required to update a location" });
    }

    const { rows: existingRows } = locationId
      ? await db.query("SELECT * FROM locations WHERE campaign_id = $1 AND id = $2 LIMIT 1", [campaignId, locationId])
      : await db.query("SELECT * FROM locations WHERE campaign_id = $1 AND LOWER(name) = LOWER($2) LIMIT 1", [campaignId, locationName]);

    if (!existingRows.length) {
      return res.status(404).json({ error: "Location not found in this campaign" });
    }

    const cur = existingRows[0];
    const nextSummary = body.append_summary && body.summary
      ? [cur.summary, String(body.summary).trim()].filter(Boolean).join(" ")
      : (body.summary !== undefined ? String(body.summary) : cur.summary);

    const nextNotes = body.append_note && body.notes
      ? [cur.notes, String(body.notes).trim()].filter(Boolean).join("\n")
      : (body.notes !== undefined ? String(body.notes) : cur.notes);

    const { rows: updatedRows } = await db.query(
      `UPDATE locations
       SET name = $1,
           location_type = $2,
           summary = $3,
           notes = $4,
           updated_at = NOW()
       WHERE campaign_id = $5 AND id = $6
       RETURNING *`,
      [
        locationName || cur.name,
        body.location_type !== undefined ? String(body.location_type).trim() : cur.location_type,
        nextSummary,
        nextNotes,
        campaignId,
        cur.id
      ]
    );

    const location = updatedRows[0];
    if (location?.image_key && String(location.image_key).startsWith("campaigns/")) {
      try {
        location.image_url = await storage.url(location.image_key, { ttl: 3600 });
      } catch (_err) {
        // Keep stored URL if signing fails
      }
    }
    return res.json({ location });
  }

  const locationName = String(body.name || body.location_name || body.current_location_name || "").trim();
  if (!locationName) {
    return res.status(400).json({ error: "name is required" });
  }

  const imageUrl = body.image_url ? String(body.image_url).trim() : null;
  const imageStatus = body.image_status || (imageUrl ? "attached" : "pending");

  const { rows } = await db.query(
    `INSERT INTO locations (
       campaign_id, name, location_type, summary, notes, image_url, image_status
     ) VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [
      campaignId,
      locationName,
      body.location_type || "town",
      body.summary ? String(body.summary) : "",
      body.notes ? String(body.notes) : "",
      imageUrl,
      imageStatus
    ]
  );

  return res.status(201).json({ location: rows[0] });
}
