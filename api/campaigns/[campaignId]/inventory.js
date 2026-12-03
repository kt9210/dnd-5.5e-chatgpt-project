import { db } from "hatchable";

export const access = "public";
export const methods = ["GET", "POST"];

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  if (!campaignId) {
    return res.status(400).json({ error: "campaignId is required" });
  }

  if (req.method === "GET") {
    const { rows } = await db.query(
      "SELECT * FROM inventory_items WHERE campaign_id = $1 ORDER BY created_at ASC",
      [campaignId]
    );
    return res.json({ inventory_items: rows });
  }

  const body = req.body || {};
  if (!body.item_name || !String(body.item_name).trim()) {
    return res.status(400).json({ error: "item_name is required" });
  }

  const { rows } = await db.query(
    `INSERT INTO inventory_items (
       campaign_id, item_name, item_category, quantity, is_equipped, is_attuned,
       value_cp, value_sp, value_gp, is_minor_component_under_10gp, is_everyday_junk, notes
     ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
     RETURNING *`,
    [
      campaignId,
      String(body.item_name).trim(),
      body.item_category || "gear",
      Math.max(1, Number(body.quantity) || 1),
      Boolean(body.is_equipped),
      Boolean(body.is_attuned),
      Math.max(0, Number(body.value_cp) || 0),
      Math.max(0, Number(body.value_sp) || 0),
      Math.max(0, Number(body.value_gp) || 0),
      Boolean(body.is_minor_component_under_10gp),
      Boolean(body.is_everyday_junk),
      body.notes ? String(body.notes) : ""
    ]
  );

  return res.status(201).json({ item: rows[0] });
}