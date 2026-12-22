import { db } from "hatchable";

export const access = "public";
export const methods = ["POST"];

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  if (!campaignId) {
    return res.status(400).json({ error: "campaignId is required" });
  }

  const body = req.body || {};
  const sessionNum = Number(body.session) || null;
  const trigger = String(body.trigger || "manual").trim();
  const force = Boolean(body.force);

  const { rows: campRows } = await db.query(
    "SELECT * FROM campaigns WHERE campaign_id = $1 LIMIT 1",
    [campaignId]
  );
  if (!campRows.length) {
    return res.status(404).json({ error: "Campaign not found" });
  }
  const campaign = campRows[0];

  const [charRes, worldRes, logsRes, npcRes, questRes] = await Promise.all([
    db.query("SELECT * FROM characters WHERE campaign_id = $1 LIMIT 1", [campaignId]),
    db.query("SELECT * FROM world_state WHERE campaign_id = $1 LIMIT 1", [campaignId]),
    db.query(
      "SELECT event_type, summary, details_json, created_at FROM session_logs WHERE campaign_id = $1 ORDER BY created_at DESC LIMIT 20",
      [campaignId]
    ),
    db.query(
      "SELECT name, role_or_title, relationship_status, is_companion FROM npcs WHERE campaign_id = $1 ORDER BY is_companion DESC, updated_at DESC LIMIT 8",
      [campaignId]
    ),
    db.query(
      "SELECT title, status, progress_current, progress_max, scope FROM quests_or_clocks WHERE campaign_id = $1 ORDER BY updated_at DESC LIMIT 6",
      [campaignId]
    )
  ]);

  const character = charRes.rows[0] || {};
  const world = worldRes.rows[0] || {};
  const recentLogs = logsRes.rows || [];
  const npcs = npcRes.rows || [];
  const quests = questRes.rows || [];

  const existingDiary = recentLogs.filter(
    (l) => String(l.event_type || "").toLowerCase() === "diary"
  );
  const inferredSession =
    sessionNum ||
    Math.max(
      1,
      ...recentLogs.map((l) => Number(l.details_json?.session) || 0),
      existingDiary.length
    );

  const duplicate = existingDiary.find(
    (l) => Number(l.details_json?.session) === inferredSession
  );
  if (duplicate && !force) {
    return res.status(200).json({
      skipped: true,
      reason: `Diary entry for session ${inferredSession} already exists`,
      log: duplicate
    });
  }

  const sessionEvents = recentLogs.filter((l) => String(l.event_type || "").toLowerCase() !== "diary" && (Number(l.details_json?.session) === inferredSession || (!l.details_json?.session && inferredSession === 1)));
  if (!sessionEvents.length) return res.status(200).json({ skipped: true, reason: "No recorded gameplay for this session" });

  const narrative = typeof body.narrative === "string" ? body.narrative.trim() : "";
  if (body.source !== "dm" || !narrative) {
    return res.status(422).json({ error: "A ChatGPT DM-authored diary narrative is required", session: inferredSession });
  }
  if (narrative.length > 12000) return res.status(400).json({ error: "Diary narrative too long" });
  const paragraphCount = narrative.replace(/\r\n?/g, "\n").split(/\n[ \t]*\n+/).map(p => p.trim()).filter(Boolean).length;
  if (paragraphCount < 2) {
    return res.status(422).json({ error: "Story Diary requires at least two substantive paragraphs separated by a blank line", minimum_paragraphs: 2, paragraphs_received: paragraphCount });
  }

  const title =
    String(body.title || "").trim() ||
    `Diary · ${world.current_location_name || campaign.campaign_name || "Session Recap"}`;

  const detailsJson = {
    title,
    session: inferredSession,
    in_game_day: world.in_game_day ?? null,
    location_name: world.current_location_name || null,
    trigger,
    author: "chatgpt_dm",
    highlight: true
  };

  const { rows: inserted } = await db.query(
    `INSERT INTO session_logs (campaign_id, event_type, summary, details_json)
     VALUES ($1, 'diary', $2, $3::jsonb)
     RETURNING *`,
    [campaignId, narrative, JSON.stringify(detailsJson)]
  );

  return res.status(201).json({
    skipped: false,
    log: inserted[0]
  });
}
