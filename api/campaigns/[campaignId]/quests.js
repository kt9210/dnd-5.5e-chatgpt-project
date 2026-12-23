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
      "SELECT * FROM quests_or_clocks WHERE campaign_id = $1 ORDER BY created_at ASC",
      [campaignId]
    );
    return res.json({ quests_or_clocks: rows });
  }

  const body = req.body || {};
  if (body.source !== "dm") {
    return res.status(403).json({
      error: "Only the DM can create quests or clocks; players cannot add them manually."
    });
  }

  if (!body.title || !String(body.title).trim()) {
    return res.status(400).json({ error: "title is required" });
  }

  const type = body.entry_type === "clock" ? "clock" : "quest";
  const scope = body.scope === "world" ? "world" : "campaign";
  const title = String(body.title).trim().replace(/\s+/g, " ");
  const match = "campaign_id = $1 AND entry_type = $2 AND scope = $3 AND LOWER(regexp_replace(BTRIM(title), '[[:space:]]+', ' ', 'g')) = LOWER($4)";
  const { results } = await db.transaction([
    { sql: "SELECT campaign_id FROM campaigns WHERE campaign_id = $1 FOR UPDATE", params: [campaignId] },
    { sql: `INSERT INTO quests_or_clocks (campaign_id, entry_type, scope, title, status, progress_current, progress_max, notes)
      SELECT $1,$2,$3,$4,$5,$6,$7,$8 WHERE NOT EXISTS (SELECT 1 FROM quests_or_clocks WHERE ${match}) RETURNING *`,
      params: [campaignId,type,scope,title,body.status || "active",Number(body.progress_current) || 0,Math.max(1,Number(body.progress_max)||4),body.notes ? String(body.notes) : ""] }
  ]);
  if (results[1]?.rows?.length) return res.status(201).json({ entry: results[1].rows[0], skipped: false });
  const { rows } = await db.query("SELECT * FROM quests_or_clocks WHERE " + match + " ORDER BY created_at ASC LIMIT 1", [campaignId,type,scope,title]);
  return res.json({ entry: rows[0], skipped: true, reason: "Quest or clock already exists; update its existing ID instead" });
}
