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
      "SELECT * FROM shops WHERE campaign_id = $1 ORDER BY created_at ASC",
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
    return res.json({ shops: rows });
  }

  const body = req.body || {};
  if (body.source !== "dm") {
    return res.status(403).json({
      error: "Only the DM can create shops; players cannot add shops manually."
    });
  }

  if (!body.shop_name || !String(body.shop_name).trim()) {
    return res.status(400).json({ error: "shop_name is required" });
  }

  const imageUrl = body.image_url ? String(body.image_url).trim() : null;
  const imageStatus = body.image_status || (imageUrl ? "attached" : "pending");

  const { rows } = await db.query(
    `INSERT INTO shops (
       campaign_id, shop_name, location_id, location_name, stock_json, notes, image_url, image_status
     ) VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7, $8)
     RETURNING *`,
    [
      campaignId,
      String(body.shop_name).trim(),
      body.location_id || null,
      body.location_name ? String(body.location_name).trim() : "",
      JSON.stringify(body.stock_json ?? []),
      body.notes ? String(body.notes) : "",
      imageUrl,
      imageStatus
    ]
  );

  return res.status(201).json({ shop: rows[0] });
}
