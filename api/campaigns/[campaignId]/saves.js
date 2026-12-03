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
      "SELECT * FROM save_logs WHERE campaign_id = $1 ORDER BY created_at DESC LIMIT 50",
      [campaignId]
    );
    return res.json({ save_logs: rows });
  }

  const body = req.body || {};
  const saveId = String(body.save_id || "1.1").trim();
  const saveStatus = body.save_status === "failed" ? "failed" : "saved";
  const resolved = saveStatus === "saved"
    ? true
    : Boolean(body.resolved);

  const { rows } = await db.query(
    `INSERT INTO save_logs (
       campaign_id, save_id, save_status, error_summary, resolved, resolved_by_save_id, resolved_at
     ) VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [
      campaignId,
      saveId,
      saveStatus,
      body.error_summary ? String(body.error_summary) : null,
      resolved,
      body.resolved_by_save_id ? String(body.resolved_by_save_id) : (saveStatus === "saved" ? saveId : null),
      resolved ? new Date().toISOString() : null
    ]
  );

  if (saveStatus === "saved") {
    await db.query(
      `UPDATE campaigns SET active_save_id = $1, updated_at = NOW() WHERE campaign_id = $2`,
      [saveId, campaignId]
    );
    await db.query(
      `UPDATE save_logs
       SET resolved = TRUE,
           resolved_by_save_id = $1,
           resolved_at = NOW()
       WHERE campaign_id = $2
         AND save_status = 'failed'
         AND resolved = FALSE`,
      [saveId, campaignId]
    );
  }

  return res.status(201).json({ save: rows[0] });
}