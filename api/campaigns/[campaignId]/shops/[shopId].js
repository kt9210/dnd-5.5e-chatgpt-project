import { db } from "hatchable";

export const access = "public";
export const methods = ["PATCH", "PUT", "DELETE"];

export default async function (req, res) {
  if (req.body?.source !== "dm") {
    return res.status(403).json({
      error: "Only the DM can update or remove shops; players cannot edit shops manually."
    });
  }

  const campaignId = req.params?.campaignId;
  const shopId = req.params?.shopId;
  if (!campaignId || !shopId) {
    return res.status(400).json({ error: "campaignId and shopId are required" });
  }

  const { rows: existingRows } = await db.query(
    "SELECT * FROM shops WHERE campaign_id = $1 AND id = $2",
    [campaignId, shopId]
  );
  if (!existingRows.length) {
    return res.status(404).json({ error: "Shop not found" });
  }

  if (req.method === "DELETE") {
    await db.query("DELETE FROM shops WHERE campaign_id = $1 AND id = $2", [campaignId, shopId]);
    return res.json({ deleted: true, id: shopId });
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
    `UPDATE shops
     SET shop_name = $1,
         location_id = $2,
         location_name = $3,
         stock_json = $4::jsonb,
         notes = $5,
         image_url = $6,
         image_status = $7,
         updated_at = NOW()
     WHERE campaign_id = $8 AND id = $9
     RETURNING *`,
    [
      body.shop_name !== undefined ? String(body.shop_name).trim() : cur.shop_name,
      body.location_id !== undefined ? body.location_id : cur.location_id,
      body.location_name !== undefined ? String(body.location_name).trim() : cur.location_name,
      JSON.stringify(body.stock_json ?? cur.stock_json ?? []),
      body.notes !== undefined ? String(body.notes) : cur.notes,
      nextImageUrl,
      nextImageStatus,
      campaignId,
      shopId
    ]
  );

  return res.json({ shop: rows[0] });
}
