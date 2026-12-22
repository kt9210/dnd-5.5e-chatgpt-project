import { db, storage, ai } from "hatchable";

export const access = "public";
export const methods = ["GET", "PUT"];

function buildDefaultCampaignName(level, characterName, subclassName, className) {
  const rawLevel = Number(level);
  const displayLevel = Number.isFinite(rawLevel) ? Math.max(1, Math.trunc(rawLevel)) : 1;
  const name = String(characterName || "").trim() || "Unnamed Character";
  const classLabel = [subclassName, className].map(value => String(value || "").trim()).filter(Boolean).join(" ");
  return [`Level ${displayLevel}`, name, classLabel].filter(Boolean).join(" — ");
}

function computeDynamicStartingGoldGp({ startingLevel, className, backgroundName, gearMode, explicitAllowance }) {
  if (explicitAllowance !== undefined && explicitAllowance !== null && explicitAllowance !== "") {
    const num = Number(explicitAllowance);
    if (Number.isFinite(num) && num >= 0) return Math.round(num);
  }
  const lvl = Number(startingLevel) === 3 ? 3 : 1;
  const cls = (className || "").toLowerCase();
  const bg = (backgroundName || "").toLowerCase();

  let baseGp = lvl === 3 ? 150 : 50;
  if (lvl === 1) {
    if (cls.includes("monk") || bg.includes("acolyte") || bg.includes("wayfarer")) baseGp = 40;
    else if (cls.includes("bard") || cls.includes("rogue") || bg.includes("criminal")) baseGp = 60;
    else if (cls.includes("fighter") || cls.includes("paladin") || bg.includes("soldier")) baseGp = 75;
    else if (cls.includes("wizard") || cls.includes("artificer") || bg.includes("sage")) baseGp = 55;
  } else {
    if (cls.includes("fighter") || cls.includes("paladin") || cls.includes("barbarian")) baseGp = 180;
    else if (cls.includes("wizard") || cls.includes("artificer") || cls.includes("cleric") || cls.includes("druid")) baseGp = 165;
    else if (cls.includes("rogue") || cls.includes("bard") || cls.includes("ranger")) baseGp = 155;
  }

  if (gearMode === "gold_only") {
    baseGp += lvl === 3 ? 50 : 25;
  }
  return baseGp;
}

function compute55eMaxHp({ startingLevel, level, className, conScore, explicitMaxHp }) {
  if (explicitMaxHp !== undefined && explicitMaxHp !== null && explicitMaxHp !== "") {
    const num = Number(explicitMaxHp);
    if (Number.isFinite(num) && num > 0) return Math.round(num);
  }
  const effLevel = Math.max(1, Number(level) || Number(startingLevel) || 1);
  const conMod = Math.floor((Number(conScore ?? 10) - 10) / 2);
  const cls = (className || "").toLowerCase();
  let hitDie = 8;
  if (cls.includes("barbarian")) hitDie = 12;
  else if (cls.includes("fighter") || cls.includes("paladin") || cls.includes("ranger") || cls.includes("blood hunter")) hitDie = 10;
  else if (cls.includes("sorcerer") || cls.includes("wizard")) hitDie = 6;
  const perExtraLevel = Math.floor(hitDie / 2) + 1 + conMod;
  return Math.max(1, (hitDie + conMod) + ((effLevel - 1) * Math.max(1, perExtraLevel)));
}

function compute55eSpellSlots(level, className, subclassName = "") {
  const lvl = Math.max(1, Number(level) || 1);
  const cls = (className || "").toLowerCase();
  const sub = (subclassName || "").toLowerCase();
  const isFullCaster = ["bard", "cleric", "druid", "sorcerer", "wizard"].some((k) => cls.includes(k));
  const isHalfCaster = ["paladin", "ranger", "artificer"].some((k) => cls.includes(k));
  const isThirdCaster =
    (cls.includes("fighter") && sub.includes("eldritch knight")) ||
    (cls.includes("rogue") && sub.includes("arcane trickster"));
  if (cls.includes("warlock")) {
    const slots = lvl >= 17 ? 4 : (lvl >= 11 ? 3 : (lvl >= 2 ? 2 : 1));
    const slotLevel = lvl >= 9 ? 5 : (lvl >= 7 ? 4 : (lvl >= 5 ? 3 : (lvl >= 3 ? 2 : 1)));
    return { pact_slots: slots, pact_slot_level: slotLevel };
  }
  if (isFullCaster) {
    if (lvl >= 20) return { level_1: 4, level_2: 3, level_3: 3, level_4: 3, level_5: 3, level_6: 2, level_7: 2, level_8: 1, level_9: 1 };
    if (lvl >= 19) return { level_1: 4, level_2: 3, level_3: 3, level_4: 3, level_5: 3, level_6: 2, level_7: 1, level_8: 1, level_9: 1 };
    if (lvl >= 18) return { level_1: 4, level_2: 3, level_3: 3, level_4: 3, level_5: 3, level_6: 1, level_7: 1, level_8: 1, level_9: 1 };
    if (lvl >= 17) return { level_1: 4, level_2: 3, level_3: 3, level_4: 3, level_5: 2, level_6: 1, level_7: 1, level_8: 1, level_9: 1 };
    if (lvl >= 16) return { level_1: 4, level_2: 3, level_3: 3, level_4: 3, level_5: 2, level_6: 1, level_7: 1, level_8: 1 };
    if (lvl >= 15) return { level_1: 4, level_2: 3, level_3: 3, level_4: 3, level_5: 2, level_6: 1, level_7: 1, level_8: 1 };
    if (lvl >= 13) return { level_1: 4, level_2: 3, level_3: 3, level_4: 3, level_5: 2, level_6: 1, level_7: 1 };
    if (lvl >= 11) return { level_1: 4, level_2: 3, level_3: 3, level_4: 3, level_5: 2, level_6: 1 };
    if (lvl >= 10) return { level_1: 4, level_2: 3, level_3: 3, level_4: 3, level_5: 2 };
    if (lvl >= 9) return { level_1: 4, level_2: 3, level_3: 3, level_4: 3, level_5: 1 }
    if (lvl >= 8) return { level_1: 4, level_2: 3, level_3: 3, level_4: 2 };
    if (lvl >= 7) return { level_1: 4, level_2: 3, level_3: 3, level_4: 1 };
    if (lvl >= 6) return { level_1: 4, level_2: 3, level_3: 3 };
    if (lvl >= 5) return { level_1: 4, level_2: 3, level_3: 2 };
    if (lvl >= 4) return { level_1: 4, level_2: 3 };
    if (lvl >= 3) return { level_1: 4, level_2: 2 };
    if (lvl === 2) return { level_1: 3 };
    return { level_1: 2 };
  }
  if (isHalfCaster) {
    if (lvl >= 17) return { level_1: 4, level_2: 3, level_3: 3, level_4: 3, level_5: lvl >= 19 ? 2 : 1 };
    if (lvl >= 13) return { level_1: 4, level_2: 3, level_3: 3, level_4: lvl >= 15 ? 2 : 1 };
    if (lvl >= 9) return { level_1: 4, level_2: 3, level_3: lvl >= 11 ? 3 : 2 };
    if (lvl >= 5) return { level_1: 4, level_2: lvl >= 7 ? 3 : 2 };
    return { level_1: lvl >= 3 ? 3 : 2 };
  }
  if (isThirdCaster && lvl >= 3) {
    if (lvl >= 19) return { level_1: 4, level_2: 3, level_3: 3, level_4: 1 };
    if (lvl >= 16) return { level_1: 4, level_2: 3, level_3: 3 };
    if (lvl >= 13) return { level_1: 4, level_2: 3, level_3: 2 };
    if (lvl >= 10) return { level_1: 4, level_2: 3 };
    if (lvl >= 7) return { level_1: 4, level_2: 2 };
    return { level_1: lvl >= 4 ? 3 : 2 };
  }
  return {};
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
    const character = rows[0] || null;
    if (character?.character_image_key && String(character.character_image_key).startsWith("campaigns/")) {
      try {
        character.character_image_url = await storage.url(character.character_image_key, { ttl: 3600 });
      } catch (_err) {
        // Keep stored URL if signing fails
      }
    }
    return res.json({ character });
  }

  const body = req.body || {};
  const { rows: existingCharRows } = await db.query(
    "SELECT * FROM characters WHERE campaign_id = $1",
    [campaignId]
  );
  const existing = existingCharRows[0] || null;
  const isLocked = Boolean(campaign.is_locked) || Boolean(campaign.scene_1_launched) || Boolean(existing?.is_locked);

  const isLevelUpCommit =
    body.level_up === true &&
    Boolean(existing) &&
    Number(body.level) === Number(existing.level || 1) + 1 &&
    Boolean(existing.class_resources_json?.level_up_pending);

  if (isLocked && body.enforce_build_lock !== false && !isLevelUpCommit) {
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

  const partialUpdate = Boolean(existing) && (body.partial_update === true || body.character_name === undefined);

  const startingLevel = body.starting_level !== undefined
    ? (Number(body.starting_level) === 3 ? 3 : 1)
    : (existing?.starting_level || 1);

  const nextLevel = body.level !== undefined
    ? Math.max(1, Number(body.level) || startingLevel)
    : (existing?.level || startingLevel);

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

  const conScore = body.con_score !== undefined ? Number(body.con_score) : (existing?.con_score ?? 10);
  const nextProficiency = body.proficiency_bonus !== undefined
    ? Number(body.proficiency_bonus)
    : (nextLevel >= 17 ? 6 : nextLevel >= 13 ? 5 : nextLevel >= 9 ? 4 : nextLevel >= 5 ? 3 : 2);

  const nextMaxHp = compute55eMaxHp({
    startingLevel,
    level: nextLevel,
    className,
    conScore,
    explicitMaxHp: body.max_hp
  });

  const rawHp = body.current_hp !== undefined
    ? Number(body.current_hp)
    : (existing ? Number(existing.current_hp) : nextMaxHp);
  const nextCurrentHp = Math.min(nextMaxHp, Math.max(0, Number.isFinite(rawHp) ? rawHp : nextMaxHp));

  const incomingTempHp = body.temp_hp !== undefined
    ? Math.max(0, Number(body.temp_hp) || 0)
    : (existing ? Number(existing.temp_hp) : 0);
  const nextTempHp = (body.replace_temp_hp || body.set_temp_hp || body.clear_temp_hp)
    ? incomingTempHp
    : Math.max(existing ? Number(existing.temp_hp) : 0, incomingTempHp);

  const imageUrl = body.character_image_url !== undefined
    ? (body.character_image_url ? String(body.character_image_url).trim() : null)
    : (existing?.character_image_url || null);
  const imageStatus = body.image_status !== undefined
    ? String(body.image_status).trim()
    : (imageUrl ? "attached" : (existing?.image_status || "pending"));

  const gearMode = body.starting_gear_mode === "gold_only"
    ? "gold_only"
    : (body.starting_gear_mode === "pack_plus_gold" ? "pack_plus_gold" : (existing?.starting_gear_mode || "pack_plus_gold"));
  const existingResources = (body.class_resources_json && typeof body.class_resources_json === "object")
    ? body.class_resources_json
    : ((existing?.class_resources_json && typeof existing.class_resources_json === "object") ? existing.class_resources_json : {});
  const bgName = existingResources.background_name || "";

  const startingAllowance = computeDynamicStartingGoldGp({
    startingLevel,
    className,
    backgroundName: bgName,
    gearMode,
    explicitAllowance: body.starting_gold_allowance_gp !== undefined
      ? body.starting_gold_allowance_gp
      : (existing && Number(existing.starting_gold_allowance_gp) > 0 ? existing.starting_gold_allowance_gp : undefined)
  });

  const starterPresetList = Array.isArray(existingResources.selected_presets)
    ? existingResources.selected_presets.map((s) => String(s || "").trim()).filter(Boolean)
    : [];

  let starterPresetRows = [];
  if (starterPresetList.length) {
    const resPresets = await db.query(
      "SELECT display_name, entry_type, category, cost_gp, is_component_under_10gp, summary FROM preset_spells_and_gear WHERE display_name = ANY($1::text[])",
      [starterPresetList]
    );
    starterPresetRows = resPresets.rows || [];
  }
  const starterPresetMap = new Map(starterPresetRows.map((p) => [p.display_name, p]));

  function inferItemCostGp(itemName, preset) {
    if (preset && preset.cost_gp !== undefined && preset.cost_gp !== null && Number(preset.cost_gp) > 0) {
      return Math.round(Number(preset.cost_gp));
    }
    const gpMatch = String(itemName || "").match(/(\d+(?:\.\d+)?)\s*gp/i);
    if (gpMatch) {
      return Math.max(0, Math.round(Number(gpMatch[1])));
    }
    const lower = String(itemName || "").toLowerCase();
    if (lower.includes("scale mail")) return 50;
    if (lower.includes("studded leather")) return 45;
    if (lower.includes("chain shirt")) return 50;
    if (lower.includes("longsword")) return 15;
    if (lower.includes("thieves' tools") || lower.includes("thieves tools")) return 25;
    if (lower.includes("dagger")) return 2;
    return 0;
  }

  function inferItemCategory(itemName, preset) {
    const rawCat = String(preset?.category || preset?.entry_type || "").toLowerCase();
    const lowerName = String(itemName || "").toLowerCase();
    if (rawCat.includes("armor") || lowerName.includes("armor") || lowerName.includes("mail") || lowerName.includes("breastplate") || lowerName.includes("chain shirt")) {
      return "armor";
    }
    if (rawCat.includes("weapon") || lowerName.includes("sword") || lowerName.includes("dagger") || lowerName.includes("axe") || lowerName.includes("bow") || lowerName.includes("rapier")) {
      return "weapon";
    }
    if (rawCat.includes("component") || preset?.entry_type === "component" || lowerName.includes("diamond") || lowerName.includes("pearl")) {
      return "spell_component";
    }
    if (rawCat.includes("spell") || preset?.entry_type === "spell" || lowerName.includes("(cantrip)") || lowerName.includes("(level 1)") || lowerName.includes("(level 2)") || lowerName.includes("(level 3)") || lowerName.includes("level)")) {
      return "spell";
    }
    if (lowerName.includes("tools")) {
      return "tools";
    }
    return "gear";
  }

  function inferMinorComponentUnder10Gp(itemName, preset, costGp) {
    if (preset && preset.is_component_under_10gp !== undefined && preset.is_component_under_10gp !== null) {
      return Boolean(preset.is_component_under_10gp);
    }
    const lowerName = String(itemName || "").toLowerCase();
    const isComponentLike = lowerName.includes("component") || lowerName.includes("reagent") || lowerName.includes("incense") || lowerName.includes("chalk") || lowerName.includes("diamond") || lowerName.includes("pearl") || String(preset?.entry_type || "").toLowerCase() === "component";
    return isComponentLike && Number(costGp) < 10;
  }

  let remainingGold = startingAllowance;
  if (body.remaining_starting_gold_gp !== undefined) {
    remainingGold = Math.max(0, Number(body.remaining_starting_gold_gp) || 0);
  } else if (starterPresetList.length) {
    const spentOnPresets = starterPresetList.reduce(
      (sum, name) => sum + inferItemCostGp(name, starterPresetMap.get(name)),
      0
    );
    remainingGold = Math.max(0, startingAllowance - spentOnPresets);
  } else if (body.class_resources_json && Array.isArray(body.class_resources_json.selected_presets) && body.class_resources_json.selected_presets.length === 0) {
    remainingGold = startingAllowance;
  } else if (existing && Number(existing.remaining_starting_gold_gp) > 0 && body.starting_gold_allowance_gp === undefined) {
    remainingGold = Math.min(startingAllowance, Number(existing.remaining_starting_gold_gp));
  }

  const resForValidation = {
    ...(existing?.class_resources_json && typeof existing.class_resources_json === "object" ? existing.class_resources_json : {}),
    ...(body.class_resources_json && typeof body.class_resources_json === "object" ? body.class_resources_json : {})
  };
  const cantripsIn = Array.isArray(resForValidation.cantrips) ? resForValidation.cantrips.filter(Boolean) : [];
  const knownIn = Array.isArray(resForValidation.known_spells) ? resForValidation.known_spells.filter(Boolean) : [];
  const subLowerVal = String(subclassName || "").toLowerCase();
  const cantripsMax = Number.isFinite(Number(resForValidation.cantrips_max)) && Number(resForValidation.cantrips_max) >= 0
    ? Number(resForValidation.cantrips_max)
    : (subLowerVal.includes("eldritch knight") ? (nextLevel >= 10 ? 3 : (nextLevel >= 3 ? 2 : 0)) : 0);
  const knownMax = Number.isFinite(Number(resForValidation.known_spells_max)) && Number(resForValidation.known_spells_max) > 0
    ? Number(resForValidation.known_spells_max)
    : (subLowerVal.includes("eldritch knight") ? (nextLevel >= 19 ? 13 : (nextLevel >= 16 ? 11 : (nextLevel >= 13 ? 10 : (nextLevel >= 10 ? 7 : (nextLevel >= 7 ? 5 : (nextLevel >= 3 ? 3 : 0)))))) : 0);
  if (cantripsMax > 0 && cantripsIn.length > cantripsMax) {
    return res.status(400).json({ error: `Cantrips known (${cantripsIn.length}) exceeds cap (${cantripsMax}).` });
  }
  if (knownMax > 0 && knownIn.length > knownMax) {
    return res.status(400).json({ error: `Known spells (${knownIn.length}) exceeds cap (${knownMax}).` });
  }

  const leveledUp = Boolean(existing) && Number(nextLevel) > Number(existing.level || 1);
  if (leveledUp && existingResources && typeof existingResources === "object") {
    const prevBook = Array.isArray(existing?.class_resources_json?.spellbook_spells)
      ? existing.class_resources_json.spellbook_spells
      : [];
    const curBook = Array.isArray(existingResources.spellbook_spells)
      ? existingResources.spellbook_spells
      : [];
    const subBook = Array.isArray(existingResources.spellbook)
      ? existingResources.spellbook
      : [];
    const addedBook = Array.isArray(existingResources.last_level_up?.spellbook_added)
      ? existingResources.last_level_up.spellbook_added
      : [];
    const mergedBook = Array.from(
      new Set([...prevBook, ...curBook, ...subBook, ...addedBook].map((s) => String(s || "").trim()).filter(Boolean))
    );
    existingResources.spellbook_spells = mergedBook;
  }
  // Recalculate when an unlocked builder changes class/subclass/level; don't refill spent slots during active play.
  const draftBuildChanged = !isLocked && Boolean(existing) && (
    className !== existing.class_name || subclassName !== existing.subclass_name ||
    nextLevel !== Number(existing.level) || startingLevel !== Number(existing.starting_level)
  );
  const slotMaxima = compute55eSpellSlots(nextLevel, className, subclassName);
  const computedSpellSlots = body.spell_slots_json !== undefined
    ? body.spell_slots_json
    : (!existing || leveledUp || draftBuildChanged || (!isLocked && !Object.keys(existing.spell_slots_json || {}).length)
      ? slotMaxima
      : (existing.spell_slots_json || {}));
  if (body.spell_slots_json === undefined && (!existing || leveledUp || draftBuildChanged || !isLocked)) {
    existingResources.spell_slot_maxima = slotMaxima;
  }

  // Persist the corrected core species speed for new drafts, including selected lineage labels.
  // Preserve explicit speed overrides and all previously locked characters.
  const speciesKey = species.toLowerCase().replace(/[^a-z]+/g, " ").trim();
  const isCoreGnome = ["gnome", "gnome forest rock", "forest gnome", "rock gnome", "gnome forest gnome", "gnome rock gnome"].includes(speciesKey);
  const isCoreHalfling = speciesKey === "halfling";
  if (!isLocked && (isCoreGnome || isCoreHalfling) &&
      (existingResources.speed_ft === undefined || existingResources.speed_ft === null ||
       (Number(existingResources.speed_ft) === 25 && body.class_resources_json?.speed_ft === undefined))) {
    existingResources.speed_ft = 30;
  }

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
      JSON.stringify(computedSpellSlots),
      JSON.stringify(existingResources),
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
    const autoName = buildDefaultCampaignName(
      nextLevel,
      charName,
      subclassName,
      className
    );
    await db.query(
      "UPDATE campaigns SET campaign_name = $1, updated_at = NOW() WHERE campaign_id = $2",
      [autoName, campaignId]
    );
  }

  const selectedPresets = Array.isArray(body.class_resources_json?.selected_presets)
    ? body.class_resources_json.selected_presets.map((s) => String(s || "").trim()).filter(Boolean)
    : (!partialUpdate && Array.isArray(existingResources.selected_presets)
      ? existingResources.selected_presets.map((s) => String(s || "").trim()).filter(Boolean)
      : []);

  if (selectedPresets.length || (!partialUpdate && existing && Array.isArray(existing.class_resources_json?.selected_presets) && existing.class_resources_json.selected_presets.length)) {
    const { rows: presetRows } = await db.query(
      "SELECT display_name, entry_type, category, cost_gp, is_component_under_10gp, summary FROM preset_spells_and_gear WHERE display_name = ANY($1::text[])",
      [selectedPresets]
    );
    const presetMap = new Map(presetRows.map((p) => [p.display_name, p]));
    const { rows: currentInv } = await db.query(
      "SELECT id, item_name, notes FROM inventory_items WHERE campaign_id = $1",
      [campaignId]
    );
    const starterByName = new Map(
      currentInv
        .filter((row) => String(row.notes || "").startsWith("Starter build selection"))
        .map((row) => [row.item_name, row])
    );

    const existingByName = new Map(
      currentInv.map((row) => [String(row.item_name || "").trim().toLowerCase(), row])
    );

    const desiredSet = new Set(selectedPresets.map((n) => n.toLowerCase()));
    for (const [existingName, existingRow] of starterByName.entries()) {
      if (!desiredSet.has(String(existingName || "").trim().toLowerCase())) {
        await db.query(
          "DELETE FROM inventory_items WHERE id = $1 AND campaign_id = $2",
          [existingRow.id, campaignId]
        );
      }
    }

    for (const itemName of selectedPresets) {
      const lowerName = itemName.toLowerCase();
      if (starterByName.has(itemName) || existingByName.has(lowerName)) continue;
      const preset = starterPresetMap.get(itemName);
      const itemCategory = inferItemCategory(itemName, preset);
      const costGp = inferItemCostGp(itemName, preset);
      const isMinorComp = inferMinorComponentUnder10Gp(itemName, preset, costGp);
      const noteText = preset?.summary
        ? `Starter build selection (${gearMode}) · ${preset.summary}`
        : `Starter build selection (${gearMode})`;

      await db.query(
        `INSERT INTO inventory_items (
           campaign_id, item_name, item_category, quantity, is_equipped, is_attuned,
           value_cp, value_sp, value_gp, is_minor_component_under_10gp, is_everyday_junk, notes
         ) VALUES ($1, $2, $3, 1, FALSE, FALSE, 0, 0, $4, $5, FALSE, $6)`,
        [campaignId, itemName, itemCategory, costGp, isMinorComp, noteText]
      );
    }
  }

  if (leveledUp && body.auto_diary === true) {
    try {
      const { rows: existingDiary } = await db.query(
        `SELECT id FROM session_logs
         WHERE campaign_id = $1 AND event_type = 'diary'
           AND (details_json->>'session')::int = $2
         LIMIT 1`,
        [campaignId, nextLevel]
      );
      if (!existingDiary.length) {
        const { rows: worldRows } = await db.query(
          "SELECT current_location_name, in_game_day, weather FROM world_state WHERE campaign_id = $1 LIMIT 1",
          [campaignId]
        );
        const ws = worldRows[0] || {};
        const addedSpells = Array.isArray(existingResources.last_level_up?.spellbook_added)
          ? existingResources.last_level_up.spellbook_added.join(", ")
          : "";
        const asiSummary = existingResources.last_level_up?.asi_summary || "";
        const prompt = [
          "Write a concise 2-paragraph first-person D&D 5.5e character diary entry marking a level-up.",
          `Character: ${charName || "Adventurer"} (Lv.${existing.level} -> Lv.${nextLevel} ${[subclassName, className].filter(Boolean).join(" ")})`,
          `Campaign: ${campaign.campaign_name || "Campaign"} in ${campaign.setting_name || "Aetheris Spires"}`,
          `Location: ${ws.current_location_name || "current district"} (Day ${ws.in_game_day || 1})`,
          asiSummary ? `Advancement: ${asiSummary}` : "",
          addedSpells ? `New spells inked: ${addedSpells}` : ""
        ].filter(Boolean).join("\n");
        let summary = "";
        try {
          const aiOut = await ai.generateText({ prompt, maxTokens: 320, temperature: 0.75 });
          summary = String(aiOut?.text || aiOut || "").trim();
        } catch (_) {}
        if (!summary) {
          summary = `Reached Level ${nextLevel} in ${ws.current_location_name || "the campaign"}. ${asiSummary ? `${asiSummary}. ` : ""}The ledger of what I can bend and endure just shifted again.`;
        }
        await db.query(
          `INSERT INTO session_logs (campaign_id, event_type, summary, details_json)
           VALUES ($1, 'diary', $2, $3::jsonb)`,
          [
            campaignId,
            summary,
            JSON.stringify({
              title: `Diary · Level ${nextLevel}`,
              session: nextLevel,
              in_game_day: ws.in_game_day ?? null,
              location_name: ws.current_location_name || null,
              trigger: "level_up",
              highlight: true
            })
          ]
        );
      }
    } catch (_) {}
  }

  return res.json({ character: savedRows[0] });
}
