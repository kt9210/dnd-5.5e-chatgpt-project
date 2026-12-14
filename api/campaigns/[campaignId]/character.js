import { db } from "hatchable";

export const access = "public";
export const methods = ["GET", "PUT"];

function buildDefaultCampaignName(level, characterName, subclassName, className) {
  const safeLevel = Number(level) || 1;
  const safeChar = (characterName || "Unnamed Adventurer").trim();
  const safeClass = (className || "Adventurer").trim();
  const safeSubclass = (subclassName || "").trim();
  const classPart = safeSubclass ? `${safeSubclass} ${safeClass}` : safeClass;
  return `Level ${safeLevel} — ${safeChar} — ${classPart}`;
}

export default async function (req, res) {
  const campaignId = req.params?.campaignId;
  if (!campaignId) {
    return res.status(400).json({ error: "campaignId is required" });
  }

  const { rows: campRows } = await db.query(
    "SELECT * FROM campaigns WHERE campaign_id = $1",
    [campaignId]
  );
  if (!campRows.length) {
    return res.status(404).json({ error: "Campaign not found" });
  }
  const campaign = campRows[0];

  if (req.method === "GET") {
    const { rows } = await db.query(
      "SELECT * FROM characters WHERE campaign_id = $1",
      [campaignId]
    );
    return res.json({ character: rows[0] || null });
  }

  const body = req.body || {};
  const { rows: existingCharRows } = await db.query(
    "SELECT * FROM characters WHERE campaign_id = $1",
    [campaignId]
  );
  const existing = existingCharRows[0] || null;
  const isLocked = Boolean(campaign.is_locked) || Boolean(campaign.scene_1_launched) || Boolean(existing?.is_locked);

  if (isLocked && body.enforce_build_lock !== false) {
    const buildKeys = [
      "species_or_lineage",
      "class_name",
      "subclass_name",
      "starting_level",
      "stat_method",
      "base_str", "base_dex", "base_con", "base_int", "base_wis", "base_cha",
      "str_score", "dex_score", "con_score", "int_score", "wis_score", "cha_score",
      "starting_gear_mode", "starting_gold_allowance_gp"
    ];
    const attemptedBuildChange = buildKeys.some((k) => {
      if (body[k] === undefined || !existing) return false;
      return String(body[k]) !== String(existing[k]);
    });
    if (attemptedBuildChange) {
      return res.status(409).json({
        error: "Character build is locked after Scene 1 under the no-retcons rule",
        is_locked: true
      });
    }
  }

  const startingLevel = body.starting_level !== undefined
    ? (Number(body.starting_level) === 3 ? 3 : 1)
    : (existing?.starting_level || 1);

  const nextLevel = body.level !== undefined
    ? Math.max(1, Number(body.level) || startingLevel)
    : (existing?.level || startingLevel);

  const nextProficiency = body.proficiency_bonus !== undefined
    ? Number(body.proficiency_bonus)
    : (nextLevel >= 17 ? 6 : nextLevel >= 13 ? 5 : nextLevel >= 9 ? 4 : nextLevel >= 5 ? 3 : 2);

  const nextMaxHp = body.max_hp !== undefined
    ? Math.max(1, Number(body.max_hp) || 10)
    : (existing?.max_hp || 10);

  const rawHp = body.current_hp !== undefined
    ? Number(body.current_hp)
    : (existing ? Number(existing.current_hp) : nextMaxHp);
  const nextCurrentHp = Math.min(nextMaxHp, Math.max(0, Number.isFinite(rawHp) ? rawHp : nextMaxHp));

  const incomingTempHp = body.temp_hp !== undefined
    ? Math.max(0, Number(body.temp_hp) || 0)
    : (existing ? Number(existing.temp_hp) : 0);
  const nextTempHp = body.replace_temp_hp
    ? incomingTempHp
    : Math.max(existing ? Number(existing.temp_hp) : 0, incomingTempHp);

  const charName = body.character_name !== undefined
    ? String(body.character_name).trim()
    : (existing?.character_name || "");
  const genderIdentity = body.gender_identity !== undefined
    ? (body.gender_identity ? String(body.gender_identity).trim() : null)
    : (existing?.gender_identity ?? null);
  const pronouns = body.pronouns !== undefined
    ? (body.pronouns ? String(body.pronouns).trim() : null)
    : (existing?.pronouns ?? null);
  const species = body.species_or_lineage !== undefined
    ? String(body.species_or_lineage).trim()
    : (existing?.species_or_lineage || "");
  const className = body.class_name !== undefined
    ? String(body.class_name).trim()
    : (existing?.class_name || "");
  const subclassName = body.subclass_name !== undefined
    ? String(body.subclass_name).trim()
    : (existing?.subclass_name || "");

  const imageUrl = body.character_image_url !== undefined
    ? (body.character_image_url ? String(body.character_image_url).trim() : null)
    : (existing?.character_image_url || null);
  const imageStatus = body.image_status !== undefined
    ? String(body.image_status).trim()
    : (imageUrl ? "attached" : (existing?.image_status || "pending"));

  const startingAllowance = body.starting_gold_allowance_gp !== undefined
    ? Number(body.starting_gold_allowance_gp) || 0
    : (existing && Number(existing.starting_gold_allowance_gp) > 0
      ? Number(existing.starting_gold_allowance_gp)
      : (startingLevel === 3 ? 150 : 50));
  const remainingGold = body.remaining_starting_gold_gp !== undefined
    ? Number(body.remaining_starting_gold_gp) || 0
    : (existing && Number(existing.remaining_starting_gold_gp) > 0
      ? Number(existing.remaining_starting_gold_gp)
      : startingAllowance);

  const { rows: savedRows } = await db.query(
    `INSERT INTO characters (
       campaign_id, is_locked, scene_1_launched, character_name, gender_identity, pronouns, species_or_lineage,
       class_name, subclass_name, multiclass_json, starting_level, level, xp,
       proficiency_bonus, backstory, stat_method, rolled_sets_json,
       base_str, base_dex, base_con, base_int, base_wis, base_cha,
       str_score, dex_score, con_score, int_score, wis_score, cha_score,
       max_hp, current_hp, temp_hp, hit_dice_json, spell_slots_json,
       class_resources_json, conditions_json, character_image_url, character_image_key, image_status,
       starting_gear_mode, starting_gold_allowance_gp, remaining_starting_gold_gp,
       updated_at
     ) VALUES (
       $1, $2, $3, $4, $5, $6, $7,
       $8, $9, $10::jsonb, $11, $12, $13,
       $14, $15, $16, $17::jsonb,
       $18, $19, $20, $21, $22, $23,
       $24, $25, $26, $27, $28, $29,
       $30, $31, $32, $33::jsonb, $34::jsonb,
       $35::jsonb, $36::jsonb, $37, $38, $39,
       $40, $41, $42, NOW()
     )
     ON CONFLICT (campaign_id) DO UPDATE SET
       is_locked = EXCLUDED.is_locked,
       scene_1_launched = EXCLUDED.scene_1_launched,
       character_name = EXCLUDED.character_name,
       gender_identity = EXCLUDED.gender_identity,
       pronouns = EXCLUDED.pronouns,
       species_or_lineage = EXCLUDED.species_or_lineage,
       class_name = EXCLUDED.class_name,
       subclass_name = EXCLUDED.subclass_name,
       multiclass_json = EXCLUDED.multiclass_json,
       starting_level = EXCLUDED.starting_level,
       level = EXCLUDED.level,
       xp = EXCLUDED.xp,
       proficiency_bonus = EXCLUDED.proficiency_bonus,
       backstory = EXCLUDED.backstory,
       stat_method = EXCLUDED.stat_method,
       rolled_sets_json = EXCLUDED.rolled_sets_json,
       base_str = EXCLUDED.base_str,
       base_dex = EXCLUDED.base_dex,
       base_con = EXCLUDED.base_con,
       base_int = EXCLUDED.base_int,
       base_wis = EXCLUDED.base_wis,
       base_cha = EXCLUDED.base_cha,
       str_score = EXCLUDED.str_score,
       dex_score = EXCLUDED.dex_score,
       con_score = EXCLUDED.con_score,
       int_score = EXCLUDED.int_score,
       wis_score = EXCLUDED.wis_score,
       cha_score = EXCLUDED.cha_score,
       max_hp = EXCLUDED.max_hp,
       current_hp = EXCLUDED.current_hp,
       temp_hp = EXCLUDED.temp_hp,
       hit_dice_json = EXCLUDED.hit_dice_json,
       spell_slots_json = EXCLUDED.spell_slots_json,
       class_resources_json = EXCLUDED.class_resources_json,
       conditions_json = EXCLUDED.conditions_json,
       character_image_url = EXCLUDED.character_image_url,
       character_image_key = EXCLUDED.character_image_key,
       image_status = EXCLUDED.image_status,
       starting_gear_mode = EXCLUDED.starting_gear_mode,
       starting_gold_allowance_gp = EXCLUDED.starting_gold_allowance_gp,
       remaining_starting_gold_gp = EXCLUDED.remaining_starting_gold_gp,
       updated_at = NOW()
     RETURNING *`,
    [
      campaignId,
      isLocked,
      Boolean(campaign.scene_1_launched) || Boolean(existing?.scene_1_launched),
      charName,
      genderIdentity,
      pronouns,
      species,
      className,
      subclassName,
      JSON.stringify(body.multiclass_json ?? existing?.multiclass_json ?? []),
      startingLevel,
      nextLevel,
      body.xp !== undefined ? Number(body.xp) || 0 : (existing?.xp || 0),
      nextProficiency,
      body.backstory !== undefined ? String(body.backstory) : (existing?.backstory || ""),
      body.stat_method || existing?.stat_method || "point_buy_27",
      JSON.stringify(body.rolled_sets_json ?? existing?.rolled_sets_json ?? []),
      body.base_str !== undefined ? Number(body.base_str) : (existing?.base_str ?? 10),
      body.base_dex !== undefined ? Number(body.base_dex) : (existing?.base_dex ?? 10),
      body.base_con !== undefined ? Number(body.base_con) : (existing?.base_con ?? 10),
      body.base_int !== undefined ? Number(body.base_int) : (existing?.base_int ?? 10),
      body.base_wis !== undefined ? Number(body.base_wis) : (existing?.base_wis ?? 10),
      body.base_cha !== undefined ? Number(body.base_cha) : (existing?.base_cha ?? 10),
      body.str_score !== undefined ? Number(body.str_score) : (existing?.str_score ?? 10),
      body.dex_score !== undefined ? Number(body.dex_score) : (existing?.dex_score ?? 10),
      body.con_score !== undefined ? Number(body.con_score) : (existing?.con_score ?? 10),
      body.int_score !== undefined ? Number(body.int_score) : (existing?.int_score ?? 10),
      body.wis_score !== undefined ? Number(body.wis_score) : (existing?.wis_score ?? 10),
      body.cha_score !== undefined ? Number(body.cha_score) : (existing?.cha_score ?? 10),
      nextMaxHp,
      nextCurrentHp,
      nextTempHp,
      JSON.stringify(body.hit_dice_json ?? existing?.hit_dice_json ?? {}),
      JSON.stringify(body.spell_slots_json ?? existing?.spell_slots_json ?? {}),
      JSON.stringify(body.class_resources_json ?? existing?.class_resources_json ?? {}),
      JSON.stringify(body.conditions_json ?? existing?.conditions_json ?? []),
      imageUrl,
      body.character_image_key !== undefined
        ? (body.character_image_key ? String(body.character_image_key).trim() : null)
        : (existing?.character_image_key || null),
      imageStatus,
      body.starting_gear_mode === "gold_only" ? "gold_only" : (existing?.starting_gear_mode || "pack_plus_gold"),
      startingAllowance,
      remainingGold
    ]
  );

  if (!campaign.is_custom_name) {
    const autoName = buildDefaultCampaignName(nextLevel, charName, subclassName, className);
    await db.query(
      "UPDATE campaigns SET campaign_name = $1, updated_at = NOW() WHERE campaign_id = $2",
      [autoName, campaignId]
    );
  }

  return res.json({ character: savedRows[0] });
}