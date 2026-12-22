import { db } from "hatchable";

export const access = "public";
export const methods = ["PATCH", "PUT", "DELETE"];

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  const itemId = req.params?.itemId;
  if (!campaignId || !itemId) {
    return res.status(400).json({ error: "campaignId and itemId are required" });
  }

  const { rows: existingRows } = await db.query(
    "SELECT * FROM inventory_items WHERE campaign_id = $1 AND id = $2",
    [campaignId, itemId]
  );
  if (!existingRows.length) {
    return res.status(404).json({ error: "Inventory item not found" });
  }

  if (req.method === "DELETE") {
    await db.query(
      "DELETE FROM inventory_items WHERE campaign_id = $1 AND id = $2",
      [campaignId, itemId]
    );
    return res.json({ deleted: true, id: itemId });
  }

  const cur = existingRows[0];
  const body = req.body || {};
  const { rows } = await db.query(
    `UPDATE inventory_items
     SET item_name = $1,
         item_category = $2,
         quantity = $3,
         is_equipped = $4,
         is_attuned = $5,
         value_cp = $6,
         value_sp = $7,
         value_gp = $8,
         is_minor_component_under_10gp = $9,
         is_everyday_junk = $10,
         notes = $11,
         updated_at = NOW()
     WHERE campaign_id = $12 AND id = $13
     RETURNING *`,
    [
      body.item_name !== undefined ? String(body.item_name).trim() : cur.item_name,
      body.item_category !== undefined ? String(body.item_category) : cur.item_category,
      body.quantity !== undefined ? Math.max(0, Number(body.quantity) || 0) : cur.quantity,
      body.is_equipped !== undefined ? Boolean(body.is_equipped) : cur.is_equipped,
      body.is_attuned !== undefined ? Boolean(body.is_attuned) : cur.is_attuned,
      body.value_cp !== undefined ? Math.max(0, Number(body.value_cp) || 0) : cur.value_cp,
      body.value_sp !== undefined ? Math.max(0, Number(body.value_sp) || 0) : cur.value_sp,
      body.value_gp !== undefined ? Math.max(0, Number(body.value_gp) || 0) : cur.value_gp,
      body.is_minor_component_under_10gp !== undefined
        ? Boolean(body.is_minor_component_under_10gp)
        : cur.is_minor_component_under_10gp,
      body.is_everyday_junk !== undefined ? Boolean(body.is_everyday_junk) : cur.is_everyday_junk,
      body.notes !== undefined ? String(body.notes) : cur.notes,
      campaignId,
      itemId
    ]
  );

  return res.json({ item: rows[0] });
}