import { db } from "hatchable";

export const access = "public";
export const methods = ["DELETE"];

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  const logId = req.params?.logId;
  if (!campaignId || !logId) {
    return res.status(400).json({ error: "campaignId and logId are required" });
  }

  const { rows: existingRows } = await db.query(
    "SELECT id FROM session_logs WHERE campaign_id = $1 AND id = $2",
    [campaignId, logId]
  );
  if (!existingRows.length) {
    return res.status(404).json({ error: "Log entry not found" });
  }

  await db.query("DELETE FROM session_logs WHERE campaign_id = $1 AND id = $2", [campaignId, logId]);
  return res.json({ deleted: true, id: logId });
}
