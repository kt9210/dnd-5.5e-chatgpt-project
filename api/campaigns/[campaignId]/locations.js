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
      error: "Only the DM can create locations; players cannot add locations manually."
    });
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
