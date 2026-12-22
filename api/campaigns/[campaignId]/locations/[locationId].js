import { db } from "hatchable";

export const access = "public";
export const methods = ["PATCH", "PUT", "DELETE"];

export default async function (req, res) {
  if (req.body?.source !== "dm") {
    return res.status(403).json({
      error: "Only the DM can update or remove locations; players cannot edit locations manually."
    });
  }

  const campaignId = req.params?.campaignId;
  const locationId = req.params?.locationId;
  if (!campaignId || !locationId) {
    return res.status(400).json({ error: "campaignId and locationId are required" });
  }

  const { rows: existingRows } = await db.query(
    "SELECT * FROM locations WHERE campaign_id = $1 AND id = $2",
    [campaignId, locationId]
  );
  if (!existingRows.length) {
    return res.status(404).json({ error: "Location not found" });
  }

  if (req.method === "DELETE") {
    await db.query("DELETE FROM locations WHERE campaign_id = $1 AND id = $2", [campaignId, locationId]);
    return res.json({ deleted: true, id: locationId });
  }

  const cur = existingRows[0];
  const body = req.body || {};
  const nextImageUrl = body.image_url !== undefined
    ? (body.image_url ? String(body.image_url).trim() : null)
    : cur.image_url;
  const nextImageStatus = body.image_status !== undefined
    ? String(body.image_status).trim()
    : (nextImageUrl ? "attached" : cur.image_status);

  const { rows } = await db.query(
    `UPDATE locations
     SET name = $1,
         location_type = $2,
         summary = $3,
         notes = $4,
         image_url = $5,
         image_status = $6,
         updated_at = NOW()
     WHERE campaign_id = $7 AND id = $8
     RETURNING *`,
    [
      body.name !== undefined ? String(body.name).trim() : cur.name,
      body.location_type !== undefined ? String(body.location_type).trim() : cur.location_type,
      body.summary !== undefined ? String(body.summary) : cur.summary,
      body.notes !== undefined ? String(body.notes) : cur.notes,
      nextImageUrl,
      nextImageStatus,
      campaignId,
      locationId
    ]
  );

  return res.json({ location: rows[0] });
}
