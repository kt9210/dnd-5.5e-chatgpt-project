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
      "SELECT * FROM (SELECT * FROM session_logs WHERE campaign_id = $1 AND LOWER(event_type) = 'diary' UNION ALL (SELECT * FROM session_logs WHERE campaign_id = $1 AND LOWER(event_type) <> 'diary' ORDER BY created_at DESC LIMIT 250)) AS history ORDER BY created_at DESC",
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

  const eventType = String(body.event_type || "note").trim().toLowerCase();
  if (eventType === "diary") return res.status(422).json({ error: "Use /diary/generate for one first-person Story Diary per session." });
  if (["recap", "session_recap", "chapter_recap", "session_end", "campaign_recap", "batch_recap"].includes(eventType)) {
    const paragraphCount = String(body.summary).trim().replace(/\r\n?/g, "\n").split(/\n[ \t]*\n+/).map(p => p.trim()).filter(Boolean).length;
    if (paragraphCount < 2) return res.status(422).json({ error: "Detailed campaign recaps require at least two substantive paragraphs separated by a blank line", minimum_paragraphs: 2, paragraphs_received: paragraphCount });
  }

  const { rows } = await db.query(
    `INSERT INTO session_logs (campaign_id, event_type, summary, details_json)
     VALUES ($1, $2, $3, $4::jsonb)
     RETURNING *`,
    [
      campaignId,
      eventType,
      String(body.summary).trim(),
      JSON.stringify(body.details_json ?? {})
    ]
  );

  return res.status(201).json({ log: rows[0] });
}
