import { db } from "hatchable";

export const access = "public";
export const methods = ["POST"];

const normalize = (value) => String(value || "").trim().replace(/\s+/g, " ").toLowerCase();
const sessionWhere = "campaign_id = $1 AND LOWER(event_type) = 'diary' AND details_json->>'session' = $2";

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  if (!campaignId) return res.status(400).json({ error: "campaignId is required" });
  const body = req.body || {};
  if (body.source !== "dm") return res.status(403).json({ error: "Only the DM can write Story Diaries" });
  const trigger = String(body.trigger || "session_end").trim();
  const force = body.force === true;
  const { rows: camps } = await db.query("SELECT campaign_name FROM campaigns WHERE campaign_id = $1", [campaignId]);
  if (!camps.length) return res.status(404).json({ error: "Campaign not found" });

  let session = Number(body.session);
  if (!Number.isSafeInteger(session) || session < 1) {
    const { rows } = await db.query(
      "SELECT details_json->>'session' AS session FROM session_logs WHERE campaign_id = $1 AND LOWER(event_type) <> 'diary' AND (details_json->>'session') ~ '^[1-9][0-9]*$'",
      [campaignId]
    );
    session = Math.max(1, ...rows.map(r => Number(r.session)).filter(n => Number.isSafeInteger(n)));
  }
  const key = String(session);
  const params = [campaignId, key];
  const { rows: existing } = await db.query(
    "SELECT * FROM session_logs WHERE " + sessionWhere + " ORDER BY created_at ASC", params);
  if (existing.length && !force) return res.json({ skipped: true, reason: "Diary already exists for this session", log: existing[0] });
  if (existing.length > 1 && force) return res.status(409).json({error:"Multiple legacy diary records exist for this session; reconcile the duplicate IDs before revising."});
  const { rows: events } = await db.query(
    "SELECT * FROM session_logs WHERE campaign_id = $1 AND LOWER(event_type) NOT IN ('diary', 'qa_test') AND (details_json->>'session' = $2 OR ($2 = '1' AND details_json->>'session' IS NULL)) ORDER BY created_at ASC",
    params
  );
  if (!events.length) return res.json({ skipped: true, reason: "No recorded gameplay for this session" });
  const narrative = typeof body.narrative === "string" ? body.narrative.trim() : "";
  if (!narrative) return res.status(422).json({ error: "A DM-authored first-person diary narrative is required", session });
  if (narrative.length > 12000) return res.status(400).json({ error: "Diary narrative too long" });
  const paragraphs = narrative.replace(/\r\n?/g, "\n").split(/\n[ \t]*\n+/).map(p => p.trim()).filter(Boolean);
  if (paragraphs.length < 2) return res.status(422).json({ error: "Story Diary requires at least two substantive paragraphs separated by a blank line", minimum_paragraphs: 2, paragraphs_received: paragraphs.length });
  if (!/\b(?:I|my|me|we|our|us|mine|ours)\b/.test(narrative)) return res.status(422).json({ error: "Write the Story Diary in the character's first-person voice." });
  if (events.some(event => normalize(event.summary) === normalize(narrative))) return res.status(422).json({ error: "A Story Diary must be original first-person prose, not a copied session log or recap." });

  const title = String(body.title || "").trim();
  const lock = { sql: "SELECT campaign_id FROM campaigns WHERE campaign_id = $1 FOR UPDATE", params: [campaignId] };
  if (existing.length && force) {
    const old = existing[0];
    const details = {...(old.details_json || {}), session, title: title || old.details_json?.title || "Story Diary", author:"chatgpt_dm", perspective:"first_person", revised_at: new Date().toISOString()};
    // Editorial rewrite keeps the log identity, original recorded day/location, and creation timestamp.
    const { results } = await db.transaction([lock, {sql:
      "UPDATE session_logs SET summary = $3, details_json = $4::jsonb WHERE campaign_id = $1 AND id = $2 AND LOWER(event_type) = 'diary' RETURNING *",
      params:[campaignId, old.id, narrative, JSON.stringify(details)]}]);
    if (!results[1]?.rows?.length) return res.status(409).json({ error: "Diary changed during rewrite; reload and retry" });
    return res.json({ skipped: false, rewritten: true, log: results[1].rows[0] });
  }
  const { rows: worlds } = await db.query("SELECT in_game_day, current_location_name FROM world_state WHERE campaign_id = $1", [campaignId]);
  const world = worlds[0] || {};
  const details = {title: title || ("Diary · " + (world.current_location_name || camps[0].campaign_name || "Session")), session, in_game_day: world.in_game_day ?? null, location_name: world.current_location_name || null, trigger, author:"chatgpt_dm", highlight:true, perspective:"first_person"};
  // Serialize all diary writes for this campaign; count across full history rather than the last 20 logs.
  const { results } = await db.transaction([lock, {sql:
    "INSERT INTO session_logs (campaign_id, event_type, summary, details_json) SELECT $1, 'diary', $3, $4::jsonb WHERE NOT EXISTS (SELECT 1 FROM session_logs WHERE " + sessionWhere + ") RETURNING *",
    params:[campaignId, key, narrative, JSON.stringify(details)]}]);
  if (results[1]?.rows?.length) return res.status(201).json({ skipped: false, log: results[1].rows[0] });
  const { rows: duplicate } = await db.query("SELECT * FROM session_logs WHERE " + sessionWhere + " ORDER BY created_at ASC LIMIT 1", params);
  return res.json({ skipped: true, reason: "Diary already exists for this session", log: duplicate[0] });
}
