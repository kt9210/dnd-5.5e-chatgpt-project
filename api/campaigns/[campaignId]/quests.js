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

  const { rows } = await db.query(
    `INSERT INTO quests_or_clocks (
       campaign_id, entry_type, scope, title, status, progress_current, progress_max, notes
     ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [
      campaignId,
      body.entry_type === "clock" ? "clock" : "quest",
      body.scope === "world" ? "world" : "campaign",
      String(body.title).trim(),
      body.status || "active",
      Number(body.progress_current) || 0,
      Math.max(1, Number(body.progress_max) || 4),
      body.notes ? String(body.notes) : ""
    ]
  );

  return res.status(201).json({ entry: rows[0] });
}
