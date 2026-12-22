import { db } from "hatchable";

export const access = "public";
export const methods = ["PATCH", "PUT", "DELETE"];

export default async function (req, res) {
  if (req.body?.source !== "dm") {
    return res.status(403).json({
      error: "Only the DM can update or remove quests or clocks; players cannot edit them manually."
    });
  }

  const campaignId = req.params?.campaignId;
  const entryId = req.params?.entryId;
  if (!campaignId || !entryId) {
    return res.status(400).json({ error: "campaignId and entryId are required" });
  }

  const { rows: existingRows } = await db.query(
    "SELECT * FROM quests_or_clocks WHERE campaign_id = $1 AND id = $2",
    [campaignId, entryId]
  );
  if (!existingRows.length) {
    return res.status(404).json({ error: "Quest or clock not found" });
  }

  if (req.method === "DELETE") {
    await db.query("DELETE FROM quests_or_clocks WHERE campaign_id = $1 AND id = $2", [campaignId, entryId]);
    return res.json({ deleted: true, id: entryId });
  }

  const cur = existingRows[0];
  const body = req.body || {};
  const nextMax = body.progress_max !== undefined
    ? Math.max(1, Number(body.progress_max) || cur.progress_max || 4)
    : Math.max(1, Number(cur.progress_max) || 4);
  const nextCurrent = body.progress_current !== undefined
    ? Math.max(0, Math.min(nextMax, Number(body.progress_current) || 0))
    : Math.max(0, Math.min(nextMax, Number(cur.progress_current) || 0));

  const { rows } = await db.query(
    `UPDATE quests_or_clocks
     SET entry_type = $1,
         scope = $2,
         title = $3,
         status = $4,
         progress_current = $5,
         progress_max = $6,
         notes = $7,
         updated_at = NOW()
     WHERE campaign_id = $8 AND id = $9
     RETURNING *`,
    [
      body.entry_type === "clock" ? "clock" : (body.entry_type === "quest" ? "quest" : cur.entry_type),
      body.scope === "world" ? "world" : (body.scope === "campaign" ? "campaign" : cur.scope),
      body.title !== undefined ? String(body.title).trim() : cur.title,
      body.status !== undefined ? String(body.status).trim() : cur.status,
      nextCurrent,
      nextMax,
      body.notes !== undefined ? String(body.notes) : cur.notes,
      campaignId,
      entryId
    ]
  );

  return res.json({ entry: rows[0] });
}
