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
      "SELECT * FROM session_logs WHERE campaign_id = $1 ORDER BY created_at DESC LIMIT 250",
      [campaignId]
    );
    return res.json({ session_logs: rows });
  }

  const body = req.body || {};
  if (body.source !== "dm") {
    return res.status(403).json({
      error: "Only the DM can create session notes or logs; players cannot record session notes manually."
    });
  }

  if (!body.summary || !String(body.summary).trim()) {
    return res.status(400).json({ error: "summary is required" });
  }

  const { rows } = await db.query(
    `INSERT INTO session_logs (campaign_id, event_type, summary, details_json)
     VALUES ($1, $2, $3, $4::jsonb)
     RETURNING *`,
    [
      campaignId,
      body.event_type || "note",
      String(body.summary).trim(),
      JSON.stringify(body.details_json ?? {})
    ]
  );

  return res.status(201).json({ log: rows[0] });
}
