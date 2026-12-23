import { db, storage } from "hatchable";

export const access = "public";
export const methods = ["GET", "POST", "PATCH", "PUT"];

// Modest, mundane frontier assortments. DM may request a profile; explicit existing
// quantities and prices always win, including sold-out stock. No refresh on GET.
const SHOP_STOCK_PROFILES = {
  "general_goods": [
    [
      "Rations (day)",
      0.5,
      18,
      "Food & travel"
    ],
    [
      "Oil flask",
      0.1,
      12,
      "Lighting & fuel"
    ],
    [
      "Hempen Rope (50 ft)",
      1,
      6,
      "Exploration gear"
    ],
    [
      "Backpack",
      2,
      5,
      "Food & travel"
    ],
    [
      "Bedroll",
      1,
      6,
      "Food & travel"
    ],
    [
      "Blanket",
      0.5,
      8,
      "Food & travel"
    ],
    [
      "Waterskin",
      0.2,
      10,
      "Food & travel"
    ],
    [
      "Tent",
      2,
      3,
      "Food & travel"
    ],
    [
      "Traveler's Clothes",
      2,
      5,
      "Food & travel"
    ],
    [
      "Iron Pot",
      2,
      3,
      "Food & travel"
    ],
    [
      "Explorer's Pack",
      10,
      2,
      "Equipment packs"
    ],
    [
      "Dungeoneer's Pack",
      12,
      1,
      "Equipment packs"
    ],
    [
      "Torch",
      0.01,
      30,
      "Lighting & fuel"
    ],
    [
      "Candle",
      0.01,
      24,
      "Lighting & fuel"
    ],
    [
      "Tinderbox",
      0.5,
      8,
      "Lighting & fuel"
    ],
    [
      "Lamp",
      0.5,
      4,
      "Lighting & fuel"
    ],
    [
      "Hooded Lantern",
      5,
      3,
      "Lighting & fuel"
    ],
    [
      "Crowbar",
      2,
      4,
      "Exploration gear"
    ],
    [
      "Grappling Hook",
      2,
      3,
      "Exploration gear"
    ],
    [
      "Block and Tackle",
      1,
      2,
      "Exploration gear"
    ],
    [
      "Shovel",
      2,
      4,
      "Exploration gear"
    ],
    [
      "Iron Spikes",
      1,
      6,
      "Exploration gear"
    ],
    [
      "Climber's Kit",
      25,
      1,
      "Exploration gear"
    ],
    [
      "Healer's Kit",
      5,
      3,
      "Medical supplies"
    ],
    [
      "Bucket",
      0.05,
      6,
      "Utility goods"
    ],
    [
      "Sack",
      0.01,
      12,
      "Utility goods"
    ],
    [
      "Pouch",
      0.5,
      8,
      "Utility goods"
    ],
    [
      "Parchment",
      0.1,
      20,
      "Writing & maps"
    ],
    [
      "Paper",
      0.2,
      10,
      "Writing & maps"
    ],
    [
      "Map or Scroll Case",
      1,
      4,
      "Writing & maps"
    ],
    [
      "Ink Pen",
      0.02,
      8,
      "Writing & maps"
    ],
    [
      "Ink",
      10,
      2,
      "Writing & maps"
    ],
    [
      "Map",
      1,
      3,
      "Writing & maps"
    ]
  ],
  "arms_and_armor": [
    [
      "Potion of Healing",
      50,
      1,
      "Medical supplies"
    ],
    [
      "Arrows (20)",
      1,
      10,
      "Ammunition"
    ],
    [
      "Shield",
      10,
      3,
      "Armor & shields"
    ],
    [
      "Dagger",
      2,
      6,
      "Melee weapons"
    ],
    [
      "Handaxe",
      5,
      4,
      "Melee weapons"
    ],
    [
      "Spear",
      1,
      4,
      "Melee weapons"
    ],
    [
      "Quarterstaff",
      0.2,
      5,
      "Melee weapons"
    ],
    [
      "Mace",
      5,
      3,
      "Melee weapons"
    ],
    [
      "Shortsword",
      10,
      3,
      "Melee weapons"
    ],
    [
      "Longsword",
      15,
      3,
      "Melee weapons"
    ],
    [
      "Rapier",
      25,
      2,
      "Melee weapons"
    ],
    [
      "Battleaxe",
      10,
      2,
      "Melee weapons"
    ],
    [
      "Warhammer",
      15,
      2,
      "Melee weapons"
    ],
    [
      "Greatsword",
      50,
      1,
      "Melee weapons"
    ],
    [
      "Shortbow",
      25,
      3,
      "Ranged weapons"
    ],
    [
      "Longbow",
      50,
      2,
      "Ranged weapons"
    ],
    [
      "Light Crossbow",
      25,
      2,
      "Ranged weapons"
    ],
    [
      "Heavy Crossbow",
      50,
      1,
      "Ranged weapons"
    ],
    [
      "Crossbow Bolts (20)",
      1,
      7,
      "Ammunition"
    ],
    [
      "Quiver",
      1,
      5,
      "Ammunition"
    ],
    [
      "Crossbow Bolt Case",
      1,
      4,
      "Ammunition"
    ],
    [
      "Padded Armor",
      5,
      3,
      "Armor & shields"
    ],
    [
      "Leather Armor",
      10,
      4,
      "Armor & shields"
    ],
    [
      "Studded Leather Armor",
      45,
      2,
      "Armor & shields"
    ],
    [
      "Hide Armor",
      10,
      2,
      "Armor & shields"
    ],
    [
      "Chain Shirt",
      50,
      2,
      "Armor & shields"
    ],
    [
      "Scale Mail",
      50,
      2,
      "Armor & shields"
    ],
    [
      "Chain Mail",
      75,
      1,
      "Armor & shields"
    ],
    [
      "Manacles",
      2,
      3,
      "Field equipment"
    ],
    [
      "Caltrops",
      1,
      4,
      "Field equipment"
    ],
    [
      "Healer's Kit",
      5,
      2,
      "Medical supplies"
    ],
    [
      "Smith's Tools",
      20,
      1,
      "Field equipment"
    ]
  ]
};
function stockKey(item) {
  const n = String(typeof item === "string" ? item : (item?.name || item?.item_name || "")).trim().toLowerCase().replace(/[’']/g,"").replace(/\s+/g," ");
  if (["rations","rations (day)","ration (day)"].includes(n)) return "rations (day)";
  if (["rope","rope (50 ft)","hempen rope","hempen rope (50 ft)"].includes(n)) return "hempen rope (50 ft)";
  if (["oil","oil flask","oil (flask)"].includes(n)) return "oil flask";
  if (["quiver of 20 arrows","arrows","arrows (20)"].includes(n)) return "arrows (20)";
  return n;
}
function mergeStockProfile(existing, profile) {
  const rows = SHOP_STOCK_PROFILES[profile];
  if (!rows) return existing;
  const catalog = rows.map(([name,price_gp,quantity,category]) => ({name,price_gp,quantity,category}));
  const byKey = new Map(catalog.map(row=>[stockKey(row),row]));
  const seen = new Set(existing.map(stockKey));
  return [
    ...existing.map(item => typeof item !== "object" || item === null || item.category || !byKey.has(stockKey(item)) ? item : {...item,category:byKey.get(stockKey(item)).category}),
    ...catalog.filter(item=>!seen.has(stockKey(item)))
  ];
}
function inferredStockProfile(name) {
  const n=String(name||"").toLowerCase();
  if (/\b(armory|armoury|blacksmith|smithy|weapons?|armou?r)\b/.test(n)) return "arms_and_armor";
  if (/\b(provisions?|general store|general goods|general supplies)\b/.test(n)) return "general_goods";
  return null;
}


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

  if (body.stock_profile !== undefined && !["general_goods","arms_and_armor","custom"].includes(body.stock_profile)) {
    return res.status(400).json({error:"stock_profile must be general_goods, arms_and_armor, or custom."});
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

    if (body.stock_profile && body.stock_profile !== "custom") nextStock = mergeStockProfile(nextStock,body.stock_profile);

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
  const providedStock = Array.isArray(body.stock_json) ? body.stock_json : (Array.isArray(body.stock_items) ? body.stock_items : []);
  // A full custom list is authoritative; sparse new conventional merchants receive
  // a starter assortment, unless the DM explicitly selects custom.
  const chosenProfile = body.stock_profile ?? (providedStock.length < 5 ? inferredStockProfile(body.shop_name) : null);
  const initialStock = chosenProfile && chosenProfile !== "custom" ? mergeStockProfile(providedStock,chosenProfile) : providedStock;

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
      JSON.stringify(initialStock),
      body.notes ? String(body.notes) : "",
      imageUrl,
      imageStatus
    ]
  );

  return res.status(201).json({ shop: rows[0] });
}
