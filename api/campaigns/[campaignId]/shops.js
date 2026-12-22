import { db, storage } from "hatchable";

export const access = "public";
export const methods = ["GET", "POST", "PATCH", "PUT"];

async function resolveOwnerNpc(campaignId, body, cur = null) {
  let ownerNpcId = body.owner_npc_id !== undefined
    ? (body.owner_npc_id ? String(body.owner_npc_id).trim() : null)
    : (cur?.owner_npc_id || null);

  let ownerName = body.owner_name !== undefined
    ? String(body.owner_name).trim()
    : (cur?.owner_name || "");

  let ownerRole = body.owner_role !== undefined
    ? String(body.owner_role).trim()
    : (cur?.owner_role || "");

  if (ownerNpcId) {
    const { rows } = await db.query(
      "SELECT id, name, role_or_title FROM npcs WHERE campaign_id = $1 AND id = $2 LIMIT 1",
      [campaignId, ownerNpcId]
    );
    if (rows.length) {
      if (!ownerName) ownerName = rows[0].name || "";
      if (!ownerRole) ownerRole = rows[0].role_or_title || "";
    }
  } else if (ownerName) {
    const { rows } = await db.query(
      "SELECT id, name, role_or_title FROM npcs WHERE campaign_id = $1 AND LOWER(name) = LOWER($2) LIMIT 1",
      [campaignId, ownerName]
    );
    if (rows.length) {
      ownerNpcId = rows[0].id;
      ownerName = rows[0].name || ownerName;
      if (!ownerRole) ownerRole = rows[0].role_or_title || "";
    }
  }

  return { ownerNpcId, ownerName, ownerRole };
}

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  if (!campaignId) {
    return res.status(400).json({ error: "campaignId is required" });
  }

  if (req.method === "GET") {
    const { rows } = await db.query(
      `SELECT s.*, n.name AS linked_owner_name, n.role_or_title AS linked_owner_role,
              n.relationship_status AS linked_owner_relationship, n.trust_score AS linked_owner_trust_score
       FROM shops s
       LEFT JOIN npcs n ON n.id = s.owner_npc_id AND n.campaign_id = s.campaign_id
       WHERE s.campaign_id = $1
       ORDER BY s.created_at ASC`,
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
      if (row.linked_owner_name && !row.owner_name) {
        row.owner_name = row.linked_owner_name;
      }
      if (row.linked_owner_role && !row.owner_role) {
        row.owner_role = row.linked_owner_role;
      }
    }
    return res.json({ shops: rows });
  }

  const body = req.body || {};
  if (body.source !== "dm") {
    return res.status(403).json({
      error: "Only the DM can create or update shops; players cannot modify shops manually."
    });
  }

  if (req.method === "PATCH" || req.method === "PUT") {
    const shopId = String(body.shop_id || body.id || "").trim();
    const shopName = String(body.shop_name || body.name || "").trim();
    if (!shopId && !shopName) {
      return res.status(400).json({ error: "shop_id (or id) or shop_name is required to update a shop" });
    }

    const { rows: existingRows } = shopId
      ? await db.query("SELECT * FROM shops WHERE campaign_id = $1 AND id = $2 LIMIT 1", [campaignId, shopId])
      : await db.query("SELECT * FROM shops WHERE campaign_id = $1 AND LOWER(shop_name) = LOWER($2) LIMIT 1", [campaignId, shopName]);

    if (!existingRows.length) {
      return res.status(404).json({ error: "Shop not found in this campaign" });
    }

    const cur = existingRows[0];
    const { ownerNpcId, ownerName, ownerRole } = await resolveOwnerNpc(campaignId, body, cur);

    let nextStock = Array.isArray(cur.stock_json) ? cur.stock_json : [];
    if (Array.isArray(body.stock_json)) {
      nextStock = body.append_stock ? [...nextStock, ...body.stock_json] : body.stock_json;
    } else if (Array.isArray(body.stock_items)) {
      nextStock = body.append_stock ? [...nextStock, ...body.stock_items] : body.stock_items;
    }

    const nextNotes = body.append_note && body.notes
      ? [cur.notes, String(body.notes).trim()].filter(Boolean).join("\n")
      : (body.notes !== undefined ? String(body.notes) : cur.notes);

    const { rows: updatedRows } = await db.query(
      `UPDATE shops
       SET shop_name = $1,
           location_id = $2,
           location_name = $3,
           owner_npc_id = $4,
           owner_name = $5,
           owner_role = $6,
           hours_or_notes = $7,
           stock_json = $8::jsonb,
           notes = $9,
           updated_at = NOW()
       WHERE campaign_id = $10 AND id = $11
       RETURNING *`,
      [
        shopName || cur.shop_name,
        body.location_id !== undefined ? (body.location_id || null) : cur.location_id,
        body.location_name !== undefined ? String(body.location_name).trim() : cur.location_name,
        ownerNpcId,
        ownerName,
        ownerRole,
        body.hours_or_notes !== undefined ? String(body.hours_or_notes).trim() : (cur.hours_or_notes || ""),
        JSON.stringify(nextStock),
        nextNotes,
        campaignId,
        cur.id
      ]
    );

    const shop = updatedRows[0];
    if (shop?.image_key && String(shop.image_key).startsWith("campaigns/")) {
      try {
        shop.image_url = await storage.url(shop.image_key, { ttl: 3600 });
      } catch (_err) {
        // Keep stored URL if signing fails
      }
    }
    return res.json({ shop });
  }

  if (!body.shop_name || !String(body.shop_name).trim()) {
    return res.status(400).json({ error: "shop_name is required" });
  }

  const { ownerNpcId, ownerName, ownerRole } = await resolveOwnerNpc(campaignId, body, null);
  const imageUrl = body.image_url ? String(body.image_url).trim() : null;
  const imageStatus = body.image_status || (imageUrl ? "attached" : "pending");

  const { rows } = await db.query(
    `INSERT INTO shops (
       campaign_id, shop_name, location_id, location_name,
       owner_npc_id, owner_name, owner_role, hours_or_notes,
       stock_json, notes, image_url, image_status
     ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11, $12)
     RETURNING *`,
    [
      campaignId,
      String(body.shop_name).trim(),
      body.location_id || null,
      body.location_name ? String(body.location_name).trim() : "",
      ownerNpcId,
      ownerName,
      ownerRole,
      body.hours_or_notes ? String(body.hours_or_notes).trim() : "",
      JSON.stringify(body.stock_json ?? body.stock_items ?? []),
      body.notes ? String(body.notes) : "",
      imageUrl,
      imageStatus
    ]
  );

  return res.status(201).json({ shop: rows[0] });
}
