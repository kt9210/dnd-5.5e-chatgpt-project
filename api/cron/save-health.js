import { db } from "hatchable";

export const access = "scheduler";
export const schedule = "0 * * * *";

export default async function (req, res) {
  const { rows: unresolvedFailures } = await db.query(
    `SELECT
       sl.id,
       sl.campaign_id,
       c.campaign_name,
       c.active_save_id,
       sl.save_id AS failed_save_id,
       sl.error_summary,
       sl.created_at AS failed_at,
       (
         SELECT COUNT(*)::int
         FROM session_logs sess
         WHERE sess.campaign_id = sl.campaign_id
           AND sess.created_at > sl.created_at
       ) AS subsequent_session_events,
       (
         SELECT s2.save_id
         FROM save_logs s2
         WHERE s2.campaign_id = sl.campaign_id
           AND s2.save_status = 'saved'
           AND s2.created_at >= sl.created_at
         ORDER BY s2.created_at ASC
         LIMIT 1
       ) AS matching_later_save_id
     FROM save_logs sl
     JOIN campaigns c ON c.campaign_id = sl.campaign_id
     WHERE sl.save_status = 'failed'
       AND sl.resolved = FALSE
     ORDER BY sl.created_at ASC`
  );

  const warnings = [];
  for (const row of unresolvedFailures) {
    if (row.matching_later_save_id) {
      await db.query(
        `UPDATE save_logs
         SET resolved = TRUE,
             resolved_by_save_id = $1,
             resolved_at = NOW()
         WHERE id = $2`,
        [row.matching_later_save_id, row.id]
      );
    } else {
      warnings.push({
        campaign_id: row.campaign_id,
        campaign_name: row.campaign_name,
        failed_save_id: row.failed_save_id,
        active_save_id: row.active_save_id,
        subsequent_session_events: Number(row.subsequent_session_events) || 0,
        error_summary: row.error_summary || "Unresolved save mismatch detected",
        failed_at: row.failed_at
      });
    }
  }

  return res.json({
    checked_at: new Date().toISOString(),
    unresolved_count: warnings.length,
    warnings
  });
}