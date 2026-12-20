import { db, ai } from "hatchable";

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

  const minorEvents = recentLogs
    .filter((l) => String(l.event_type || "").toLowerCase() !== "diary")
    .slice(0, 8)
    .map((l) => `- [${l.event_type}] ${l.summary}`)
    .join("\n");

  const npcSummary = npcs
    .map((n) => `${n.name} (${n.role_or_title || "contact"}, ${n.relationship_status || "neutral"})`)
    .join(", ");

  const questSummary = quests
    .map((q) => `${q.title} [${q.status || "active"}]`)
    .join(", ");

  const minorEventCount = recentLogs.filter((l) => String(l.event_type || "").toLowerCase() !== "diary").length;
  const targetParagraphs = minorEventCount >= 6 || body.extra_context ? 3 : (minorEventCount >= 3 ? 2 : 1);

  const prompt = [
    "Write a first-person in-character campaign diary entry for the Story Diary tab.",
    "Tone: cinematic, atmospheric, grounded, like a real journal after a session—NOT a DM recap, NOT a bullet list, and NEVER use 'Scene 1' or game-system jargon.",
    `Length: write ${targetParagraphs} full paragraph${targetParagraphs === 1 ? "" : "s"} (minimum 1, maximum 3 full paragraphs, separated by blank lines) scaled to how much occurred this session.`,
    `Character: ${character.character_name || "Adventurer"} (Lv.${character.level || 1} ${[character.subclass_name, character.class_name].filter(Boolean).join(" ") || "Adventurer"})`,
    `Campaign: ${campaign.campaign_name || "Campaign"} in ${campaign.setting_name || "an uncharted realm"}`,
    `Location: ${world.current_location_name || "current location"} (Day ${world.in_game_day || 1}, ${world.weather || "clear"})`,
    npcSummary ? `Key people: ${npcSummary}` : "",
    questSummary ? `Active stakes: ${questSummary}` : "",
    minorEvents ? `Recent minor logs:\n${minorEvents}` : "",
    body.extra_context ? `Additional context: ${String(body.extra_context).trim()}` : ""
  ]
    .filter(Boolean)
    .join("\n");

  const splitParagraphs = (txt) =>
    String(txt || "")
      .split(/\n\s*\n+/)
      .map((p) => p.replace(/\s+/g, " ").trim())
      .filter(Boolean);

  let narrative = "";
  try {
    const aiOut = await ai.generateText({
      prompt,
      maxTokens: 520,
      temperature: 0.8
    });
    narrative = String(aiOut?.text || aiOut || "").trim();
  } catch (_) {
    narrative = "";
  }

  let paragraphs = splitParagraphs(narrative);
  if (!paragraphs.length) {
    const loc = world.current_location_name || "the current district";
    const pc = character.character_name || "I";
    const leadEvent = recentLogs.find((l) => l.event_type !== "diary")?.summary || "the road stayed quiet.";
    paragraphs = [`${loc} held its breath as dusk settled over the lanterns, and ${pc} took stock of what the day had actually cost. ${leadEvent}`];
  }

  if (paragraphs.length > 3) {
    paragraphs = [
      paragraphs[0],
      paragraphs[1],
      paragraphs.slice(2).join(" ")
    ];
  }

  const fallbackPool = [
    `Around ${world.current_location_name || "camp"}, the conversations carried more weight than the steel at my hip—every promise made in the dark leaves a debt someone has to collect.`,
    `Before turning in on Day ${world.in_game_day || 1}, I checked the gear and the remaining stakes on our ledger, knowing tomorrow's road won't wait for us to finish hesitating.`
  ];
  while (paragraphs.length < targetParagraphs) {
    paragraphs.push(fallbackPool[(paragraphs.length - 1) % fallbackPool.length]);
  }
  narrative = paragraphs.join("\n\n");

  const title =
    String(body.title || "").trim() ||
    `Diary · ${world.current_location_name || campaign.campaign_name || "Session Recap"}`;

  const detailsJson = {
    title,
    session: inferredSession,
    in_game_day: world.in_game_day ?? null,
    location_name: world.current_location_name || null,
    trigger,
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
