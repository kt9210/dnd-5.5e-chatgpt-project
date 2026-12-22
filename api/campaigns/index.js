import { db, storage } from "hatchable";

export const access = "public";
export const methods = ["GET", "POST"];

function buildDefaultCampaignName(level, characterName, subclassName, className, settingName, apTitle) {
  const seedText = `${settingName || ""} ${apTitle || ""} ${characterName || ""} ${subclassName || ""} ${className || ""} ${level || 1}`;
  let hash = 0;
  for (let i = 0; i < seedText.length; i++) {
    hash = (hash * 31 + seedText.charCodeAt(i)) >>> 0;
  }

  const apShortMap = {
    "phandelver and below": "Obelisk",
    "curse of strahd": "Mistbound",
    "dragon of icespire peak": "Frostwyrm",
    "ghosts of saltmarsh": "Saltmarsh",
    "rime of the frostmaiden": "Frostmaiden",
    "tomb of annihilation": "Chult",
    "waterdeep: dragon heist": "Dragon Heist",
    "dungeon of the mad mage": "Undermountain",
    "descent into avernus": "Avernus",
    "wild beyond the witchlight": "Witchlight",
    "tyranny of dragons": "Dragonfall",
    "vecna: eve of ruin": "Eve of Ruin",
    "shadow of the dragon queen": "Dragonlance"
  };

  const lowerAp = (apTitle || "").toLowerCase();
  const matchedApTag = Object.entries(apShortMap).find(([k]) => lowerAp.includes(k))?.[1] || "";

  const settingTitles = {
    "aetheris spires": ["Skyshard Crown", "Spires of Ash", "Gilded Tempest", "Cloudward Veil"],
    "eberron": ["Lightning & Rust", "Sharn After Dark", "Brass Cipher", "Cipherfall"],
    "ravenloft": ["Lanterns in the Fog", "Raven's Vow", "Bleak Nocturne", "Midnight Bell"],
    "forgotten realms": ["Sword Coast Echoes", "High Road Omen", "Whispering Ports", "Sunless Crown"],
    "exandria": ["Titan's Wake", "Starfall Accord", "Ashen Horizon", "Marrow Tide"],
    "greyhawk": ["Cairnwood Crown", "Iron Watch", "Flanaess Ember", "Ruined Keep"],
    "drakkenheim": ["Delerium Ash", "Crater Vow", "Violet Ruin", "Cathedral Dusk"]
  };

  const lowerSetting = (settingName || "").toLowerCase();
  const pool = settingTitles[lowerSetting] || ["Ashen Crown", "Iron Omen", "Starfall Vow", "Gilded Rift"];
  const baseTitle = pool[hash % pool.length];

  if (matchedApTag && !baseTitle.toLowerCase().includes(matchedApTag.toLowerCase())) {
    return `${baseTitle}: ${matchedApTag}`;
  }
  return baseTitle;
}

function normalizeStringArray(val) {
  if (!Array.isArray(val)) return [];
  return Array.from(
    new Set(
      val
        .map((item) => (typeof item === "string" ? item.trim() : ""))
        .filter(Boolean)
    )
  );
}

function normalizeAdventureTier(val) {
  if (val === "high_fantasy") return "high_fantasy";
  if (val === "epic_fantasy") return "epic_fantasy";
  return "standard_fantasy";
}

export default async function (req, res) {
  if (req.method === "GET") {
    const chatIdFilter = req.query?.chat_id ? String(req.query.chat_id).trim() : null;
    const baseSelect = `SELECT
         c.*,
         ch.character_name,
         ch.class_name,
         ch.subclass_name,
         ch.level AS character_level,
         ch.class_resources_json,
         COALESCE((ch.class_resources_json->>'level_up_pending')::boolean, false) AS level_up_pending,
         ch.character_image_url,
         ch.character_image_key,
         ch.image_status AS character_image_status,
         ch.is_locked AS character_is_locked,
         ws.combat_mode,
         ws.progression_mode,
         ws.dice_roll_mode,
         ws.current_location_name
       FROM campaigns c
       LEFT JOIN characters ch ON ch.campaign_id = c.campaign_id
       LEFT JOIN world_state ws ON ws.campaign_id = c.campaign_id`;
    const { rows } = chatIdFilter
      ? await db.query(`${baseSelect} WHERE c.chat_id = $1 ORDER BY c.updated_at DESC, c.created_at DESC`, [chatIdFilter])
      : await db.query(`${baseSelect} ORDER BY c.updated_at DESC, c.created_at DESC`);

    const grouped = {
      active: [],
      paused: [],
      archived_and_completed: []
    };

    for (const row of rows) {
      if (row.character_image_key && String(row.character_image_key).startsWith("campaigns/")) {
        try {
          row.character_image_url = await storage.url(row.character_image_key, { ttl: 3600 });
        } catch (_err) {
          // Keep stored URL if signing fails
        }
      }
      if (row.status === "active") grouped.active.push(row);
      else if (row.status === "paused") grouped.paused.push(row);
      else grouped.archived_and_completed.push(row);
    }

    return res.json({ campaigns: rows, grouped });
  }

  const body = req.body || {};
  const campaignId = (body.campaign_id || `camp_${crypto.randomUUID().slice(0, 8)}`).trim();
  const { rows: dupRows } = await db.query(
    "SELECT campaign_id FROM campaigns WHERE campaign_id = $1 LIMIT 1",
    [campaignId]
  );
  if (dupRows.length) {
    return res.status(409).json({
      error: `Campaign ${campaignId} already exists`,
      campaign_id: campaignId
    });
  }

  const isCustomName = Boolean(body.is_custom_name);
  const startingLevel = Number(body.starting_level) === 3 ? 3 : 1;
  const charName = (body.character_name || "").trim();
  const className = (body.class_name || "").trim();
  const subclassName = (body.subclass_name || "").trim();
  const defaultName = buildDefaultCampaignName(startingLevel, charName, subclassName, className);
  const campaignName = isCustomName && (body.campaign_name || "").trim()
    ? (body.campaign_name || "").trim()
    : defaultName;

  const status = ["active", "paused", "completed", "archived"].includes(body.status)
    ? body.status
    : "active";

  const adventureTier = normalizeAdventureTier(body.adventure_tier);
  const rawSettingName = typeof body.setting_name === "string" ? body.setting_name.trim() : "";
  if (!rawSettingName) return res.status(400).json({ error: "Select or create a campaign world before creating a campaign." });
  let isSavedHomebrewWorld = false;
  if (rawSettingName) {
    try {
      const worldRes = await db.query(
        "SELECT is_custom_homebrew FROM preset_worlds WHERE LOWER(world_name) = LOWER($1) LIMIT 1",
        [rawSettingName]
      );
      isSavedHomebrewWorld = Boolean(worldRes.rows?.[0]?.is_custom_homebrew);
    } catch (_err) {
      isSavedHomebrewWorld = false;
    }
  }
  const isHomebrewCampaign = Boolean(body.save_homebrew_world || body.is_homebrew || isSavedHomebrewWorld);
  const apKey = isHomebrewCampaign
    ? null
    : (body.adventure_path_key ? String(body.adventure_path_key).trim() : null);
  let apTitle = isHomebrewCampaign
    ? null
    : (body.adventure_path_title ? String(body.adventure_path_title).trim() : null);
  let hookText = body.adventure_hook ? String(body.adventure_hook).trim() : null;

  let matchedAp = null;
  if (apKey) {
    try {
      const apRes = await db.query(
        "SELECT * FROM preset_adventure_paths WHERE ap_key = $1 LIMIT 1",
        [apKey]
      );
      matchedAp = apRes.rows?.[0] || null;
      if (matchedAp) {
        const aliasMap = {
          "tal'dorei": "exandria",
          "wildemount": "exandria",
          "ghostfire grim hollow": "ghostfire_grim_hollow",
          "grim hollow": "ghostfire_grim_hollow",
          "dungeons of drakkenheim": "drakkenheim"
        };
        const rawSetting = (rawSettingName || "").toLowerCase().trim();
        const expectedWorldKey = aliasMap[rawSetting] || rawSetting.replace(/[^a-z0-9]+/g, "_");
        const apWorldKey = String(matchedAp.world_key || "").toLowerCase().trim();
        if (!apWorldKey || (expectedWorldKey && apWorldKey !== expectedWorldKey)) {
          return res.status(400).json({
            error: `Adventure path ${matchedAp.ap_title} does not belong to setting ${rawSettingName || "unspecified"}`
          });
        }
        if (!apTitle) {
          apTitle = matchedAp.ap_title;
        }
      }
    } catch (_err) {
      matchedAp = null;
    }
  }

  const allowedModes = apKey ? ["ap_hook", "random_hook"] : ["random_hook"];
  const hookMode = allowedModes.includes(body.hook_mode)
    ? body.hook_mode
    : (apKey ? "ap_hook" : "random_hook");

  const hookFlavors = normalizeStringArray(body.hook_flavors_json);
  const worldFlavors = normalizeStringArray(body.world_flavors_json);

  if (!hookText && hookMode === "ap_hook" && matchedAp?.default_hook) {
    hookText = matchedAp.default_hook;
  }

  const settingName = body.setting_name ? String(body.setting_name).trim() : null;
  const derivedSystems = new Set(
    Array.isArray(body.house_rules_json?.active_setting_and_ap_systems)
      ? body.house_rules_json.active_setting_and_ap_systems.map((s) => String(s || "").trim()).filter(Boolean)
      : []
  );

  if (apKey) {
    try {
      const apBgRes = await db.query(
        "SELECT systems_json FROM preset_backgrounds_and_feats WHERE LOWER(ap_key) = LOWER($1)",
        [apKey]
      );
      for (const r of apBgRes.rows || []) {
        if (Array.isArray(r.systems_json)) {
          r.systems_json.forEach((sys) => sys && derivedSystems.add(String(sys).trim()));
        }
      }
    } catch (_err) {
      // Ignore optional system lookup issue
    }
  }

  if (settingName) {
    const settingSlug = settingName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
    try {
      const setBgRes = await db.query(
        "SELECT setting_key, systems_json FROM preset_backgrounds_and_feats WHERE setting_key IS NOT NULL"
      );
      for (const r of setBgRes.rows || []) {
        const sk = String(r.setting_key || "").toLowerCase();
        if (sk && (settingSlug === sk || settingSlug.includes(sk) || sk.includes(settingSlug)) && Array.isArray(r.systems_json)) {
          r.systems_json.forEach((sys) => sys && derivedSystems.add(String(sys).trim()));
        }
      }
    } catch (_err) {
      // Ignore optional system lookup issue
    }
  }

  const mergedHouseRules = {
    ...(body.house_rules_json && typeof body.house_rules_json === "object" ? body.house_rules_json : {}),
    active_setting_and_ap_systems: Array.from(derivedSystems)
  };

  if (body.save_homebrew_world && settingName) {
    const worldKey = settingName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "") || `homebrew_${crypto.randomUUID().slice(0, 6)}`;
    const flavorList = worldFlavors.length ? worldFlavors : ["homebrew", "dm-generated"];
    const flavorPhrase = flavorList.join(", ");
    const lowerFlavors = flavorList.map((f) => String(f || "").toLowerCase());

    const pickThemeMotif = () => {
      if (lowerFlavors.some((f) => f.includes("arcane") || f.includes("magitech") || f.includes("intrigue"))) {
        return {
          landmark: "Lantern-lit sky-docks, clockwork observatories, and treaty-bound vaults suspended over whispering cloud seas.",
          faction: "Scholars' syndicates, gilded patent-houses, and phantom couriers trade secrets worth more than crowns.",
          magicTone: "Volatile wards, brass-and-lightning ciphers, and high-stakes espionage across every spire."
        };
      }
      if (lowerFlavors.some((f) => f.includes("horror") || f.includes("grim") || f.includes("gothic"))) {
        return {
          landmark: "Ossuary lighthouses, ash-choked toll roads, and manor estates that remember every oath broken inside them.",
          faction: "Relic-hunters, toll-barons, and quiet debt-collectors bargain in candlelight where names carry power.",
          magicTone: "Cursed heirlooms, lingering blood-oaths, and omens that sharpen every shadow."
        };
      }
      if (lowerFlavors.some((f) => f.includes("frontier") || f.includes("survival") || f.includes("wild"))) {
        return {
          landmark: "Sun-bleached caravan cairns, living leviathan ribs, and storm-carved passes beyond the last map line.",
          faction: "Trail-wardens, salvage clans, and sky-pilots carve territory out of sheer nerve and local favors.",
          magicTone: "Untamed ley-storms, frontier relics, and hard-won alliances along the edge of the map."
        };
      }
      return {
        landmark: "Sunken reliquaries, star-crossed border towns, and crooked bridges humming with unfinished magic.",
        faction: "Eccentric patrons, folk-heroes, and rival guilds tug at the same volatile crossroads.",
        magicTone: "Wayward artifacts, shifting omens, and bold legends forged in the wake of every choice."
      };
    };

    const motif = pickThemeMotif();
    const summaryText = body.homebrew_summary
      ? String(body.homebrew_summary).trim()
      : `${settingName} is a vivid 5.5e realm where ${flavorPhrase} collide across ${motif.landmark.toLowerCase()} Rival patent-houses, secret orders, and whispered relics turn every dockside rumor into a high-stakes conspiracy. Across shifting borders and contested trade lanes, every alliance reshapes the horizon.`;
    const loreBlocksJson = [
      { label: "Landmarks & Frontiers", text: motif.landmark },
      { label: "Factions & Power", text: motif.faction },
      { label: "Magic & Tone", text: motif.magicTone }
    ];
    try {
      await db.query(
        `INSERT INTO preset_worlds (world_key, world_name, world_category, summary, tone_tags_json, is_custom_homebrew)
         VALUES ($1, $2, 'custom_homebrew', $3, $4::jsonb, TRUE)
         ON CONFLICT (world_key) DO UPDATE SET
           summary = CASE
             WHEN preset_worlds.summary IS NULL OR preset_worlds.summary = '' THEN EXCLUDED.summary
             ELSE EXCLUDED.summary
           END,
           tone_tags_json = EXCLUDED.tone_tags_json,
           is_custom_homebrew = TRUE`,
        [worldKey, settingName, summaryText, JSON.stringify(flavorList)]
      );
    } catch (_err) {
      // Ignore duplicate/constraint race
    }
    mergedHouseRules.homebrew_lore_blocks = loreBlocksJson;
  }

  const rawChatId = body.chat_id !== undefined && body.chat_id !== null ? String(body.chat_id).trim() : "";
  const chatId = rawChatId ? rawChatId : null;
  if (chatId && body.allow_duplicate_chat !== true) {
    const { rows: chatDupRows } = await db.query(
      "SELECT campaign_id, campaign_name FROM campaigns WHERE chat_id = $1 AND status IN ('active', 'paused') LIMIT 1",
      [chatId]
    );
    if (chatDupRows.length) {
      return res.status(409).json({
        error: `Chat ${chatId} is already linked to campaign ${chatDupRows[0].campaign_id}`,
        campaign_id: chatDupRows[0].campaign_id,
        chat_id: chatId
      });
    }
  }

  const { rows: createdRows } = await db.query(
    `INSERT INTO campaigns (
       campaign_id, campaign_name, is_custom_name, chat_id, status,
       is_locked, scene_1_launched, active_save_id, setting_name, adventure_hook, upscaling_mode,
       adventure_tier, adventure_path_key, adventure_path_title, hook_mode, hook_flavors_json, world_flavors_json
     ) VALUES ($1, $2, $3, $4, $5, FALSE, FALSE, NULL, $6, $7, $8, $9, $10, $11, $12, $13::jsonb, $14::jsonb)
     RETURNING *`,
    [
      campaignId,
      campaignName,
      isCustomName,
      chatId,
      status,
      settingName,
      hookText,
      body.upscaling_mode ? String(body.upscaling_mode).trim() : "builtin_5e_to_55e",
      adventureTier,
      apKey,
      apTitle,
      hookMode,
      JSON.stringify(hookFlavors),
      JSON.stringify(worldFlavors)
    ]
  );

  if (charName || className || subclassName || body.starting_level !== undefined) {
    const initLevel = startingLevel;
    const initProf = initLevel >= 17 ? 6 : initLevel >= 13 ? 5 : initLevel >= 9 ? 4 : initLevel >= 5 ? 3 : 2;
    const initHp = body.max_hp !== undefined ? Math.max(1, Number(body.max_hp) || 10) : (initLevel === 3 ? 22 : 12);
    await db.query(
      `INSERT INTO characters (
         campaign_id, is_locked, scene_1_launched, character_name, species_or_lineage,
         class_name, subclass_name, starting_level, level, proficiency_bonus,
         max_hp, current_hp, updated_at
       ) VALUES ($1, FALSE, FALSE, $2, $3, $4, $5, $6, $6, $7, $8, $8, NOW())
       ON CONFLICT (campaign_id) DO NOTHING`,
      [
        campaignId,
        charName,
        body.species_or_lineage ? String(body.species_or_lineage).trim() : "",
        className,
        subclassName,
        initLevel,
        initProf,
        initHp
      ]
    );
  }

  const rawHbImage = body.homebrew_image_url ? String(body.homebrew_image_url).trim() : "";
  const isSafeImageUrl = rawHbImage && (
    rawHbImage.startsWith("https://")
    || rawHbImage.startsWith("http://")
    || rawHbImage.startsWith("/")
    || rawHbImage.startsWith("data:image/")
  );
  const worldImageUrl = isHomebrewCampaign
    ? (isSafeImageUrl ? rawHbImage : "/worlds/homebrew-default.webp")
    : null;
  const worldImageStatus = worldImageUrl ? "attached" : "pending";

  const campaignSettingSlug = settingName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  const isAetherisSpires = campaignSettingSlug.includes("aetheris") || String(body.homebrew_world_key || "").toLowerCase() === "aetheris_spires";
  const initialLocationName = body.current_location_name
    ? String(body.current_location_name).trim()
    : (isAetherisSpires ? "Cinder-Lantern Sky-Dock" : null);

  await db.query(
    `INSERT INTO world_state (
       campaign_id, current_location_name, combat_mode, progression_mode, dice_roll_mode,
       track_encumbrance, abstract_ammo_and_minor_components, track_everyday_junk, house_rules_json,
       image_url, image_status
     ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11)
     ON CONFLICT (campaign_id) DO NOTHING`,
    [
      campaignId,
      initialLocationName,
      body.combat_mode === "turn_by_turn" ? "turn_by_turn" : "narrative",
      body.progression_mode === "xp" ? "xp" : "milestone",
      body.dice_roll_mode === "player_rolls" ? "player_rolls" : "dm_rolls",
      Boolean(body.track_encumbrance),
      body.abstract_ammo_and_minor_components === undefined ? true : Boolean(body.abstract_ammo_and_minor_components),
      Boolean(body.track_everyday_junk),
      JSON.stringify(mergedHouseRules),
      worldImageUrl,
      worldImageStatus
    ]
  );

  if (isAetherisSpires) {
    const locRows = await db.query(
      `INSERT INTO locations (campaign_id, name, location_type, summary, notes, image_url, image_key, image_status)
       VALUES
         ($1, 'Cinder-Lantern Sky-Dock', 'sky_port', 'Brass-ribbed transfer platform where cloud-skiffs berth beneath swaying signal lanterns.', 'Busy patent-house checkpoint with courier manifests and storm-bell towers.', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached'),
         ($1, 'Observatory of the Seventh Gear', 'spire_sanctum', 'Clockwork astrolabe dome suspended above the mist-line, tracking shifting ley-currents.', 'Rival astronomers argue over a missing cipher-plate from the Meridian Vault.', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached'),
         ($1, 'Sunken Charter Vaults', 'ruin_vault', 'Treaty-bound reliquaries anchored beneath the lower viaducts where old accords still hum.', 'Ward-locks flicker whenever sky-rail trains pass overhead.', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached'),
         ($1, 'Glass-Harbor Promenade', 'district', 'Terraced sky-gardens and conservatory arcades where diplomats trade favors over spiced tea.', 'Whispering galleries carry secrets straight into the patent-house boxes.', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached'),
         ($1, 'Bellwrights Foundry', 'workshop', 'Soot-warmed gimbal forge hammering counterweight bells, lightning-rods, and rail brakes.', 'Master smiths keep a back-room ledger of unapproved prototypes.', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached')
       RETURNING id, name`,
      [campaignId]
    );
    const byName = new Map((locRows.rows || []).map((r) => [r.name, r.id]));
    const dockId = byName.get("Cinder-Lantern Sky-Dock") || null;
    const obsId = byName.get("Observatory of the Seventh Gear") || null;
    const vaultId = byName.get("Sunken Charter Vaults") || null;
    const promId = byName.get("Glass-Harbor Promenade") || null;
    const forgeId = byName.get("Bellwrights Foundry") || null;

    await db.query(
      `INSERT INTO npcs (campaign_id, name, role_or_title, location_id, current_location_name, learned_details_json, notes, relationship_status, trust_score, is_companion, companion_status, control_type, image_url, image_key, image_status)
       VALUES
         ($1, 'Vespera Thorne', 'Patent-House Auditor', $2, 'Cinder-Lantern Sky-Dock', '["Carries a counter-signed rail charter","Watches the Seventh Gear couriers"]'::jsonb, 'Sharp-eyed broker who pays in clean gp or hard favors.', 'neutral', 0, FALSE, 'none', 'organic_npc', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached'),
         ($1, 'Corin Pendulum', 'Clockwork Lamplighter', $3, 'Observatory of the Seventh Gear', '["Knows every blind spot along the upper viaduct","Keeps spare brass fuses"]'::jsonb, 'Chatty night-shift keeper with a notebook of misfired wards.', 'friendly', 1, FALSE, 'none', 'organic_npc', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached'),
         ($1, 'Mirelle Vance', 'Phantom Courier', $2, 'Cinder-Lantern Sky-Dock', '["Smuggles sealed ledgers between spires","Owes a debt to the Charter Vaults"]'::jsonb, 'Moves across tether-lines before dawn without leaving a manifest.', 'cautious', 0, FALSE, 'none', 'organic_npc', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached'),
         ($1, 'Archivist Solenne Krell', 'Keeper of the Accord', $4, 'Sunken Charter Vaults', '["Guards the Meridian resonance keys","Distrusts sky-rail magnates"]'::jsonb, 'Speaks in riddles tied to pre-skyfall treaties.', 'cautious', 0, FALSE, 'none', 'organic_npc', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached'),
         ($1, 'Bram Copper-Tide', 'Master Bellwright', $5, 'Bellwrights Foundry', '["Forged the Seventh Gear gimbal locks","Trades favors for storm-glass"]'::jsonb, 'Gruff artisan whose bells warn of incoming squalls.', 'friendly', 1, FALSE, 'none', 'organic_npc', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached')`,
      [campaignId, dockId, obsId, vaultId, forgeId]
    );

    await db.query(
      `INSERT INTO shops (campaign_id, shop_name, location_id, location_name, stock_json, notes, hours_or_notes, image_url, image_key, image_status)
       VALUES
         ($1, 'Gilded Tether & Rigging', $2, 'Cinder-Lantern Sky-Dock', '[{"name":"Silk Grapnel Line","cost_gp":12},{"name":"Storm-Signal Lantern","cost_gp":8},{"name":"Brass Piton Set","cost_gp":4}]'::jsonb, 'Sky-rail hardware, harnesses, and counterweight gear.', 'Open until the last sky-bell', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached'),
         ($1, 'Resonance & Cipher Apothecary', $3, 'Observatory of the Seventh Gear', '[{"name":"Healing Draught","cost_gp":50},{"name":"Ward-Chalk Stick","cost_gp":6},{"name":"Tuning Fork Vial","cost_gp":15}]'::jsonb, 'Distilled vials, ward-inks, and astrolabe lubricants.', 'By chime or sealed token', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached'),
         ($1, 'Cloud-Tea & Charter Exchange', $4, 'Glass-Harbor Promenade', '[{"name":"Sky-Leaf Infusion","cost_sp":4},{"name":"Waxed Courier Tube","cost_gp":2},{"name":"Brass Tally Token","cost_cp":50}]'::jsonb, 'Diplomatic refreshments, dead-drop seals, and copper-to-gold ledger notes.', 'Mid-chime through twilight', '/worlds/aetheris-spires.webp', 'aetheris_spires', 'attached')`,
      [campaignId, dockId, obsId, promId]
    );

    await db.query(
      `INSERT INTO quests_or_clocks (campaign_id, entry_type, scope, title, status, progress_current, progress_max, notes)
       VALUES
         ($1, 'clock', 'world', 'Patent-House Truce Fracture', 'active', 1, 6, 'Escalates as rival consortia contest the Meridian Charter.'),
         ($1, 'clock', 'world', 'Ley-Spire Ward Drift', 'active', 0, 4, 'Tracks harmonic instability across the upper sky-rail spans.'),
         ($1, 'clock', 'world', 'Black-Market Conduit Smuggling', 'active', 1, 5, 'Phantom couriers siphon residuum beneath the viaduct bells.'),
         ($1, 'quest', 'campaign', 'Manifest on the Midnight Span', 'active', 0, 3, 'Recover the missing courier seal before dawn bell at Cinder-Lantern Sky-Dock.')`,
      [campaignId]
    );

    await db.query(
      `INSERT INTO session_logs (campaign_id, event_type, summary, details_json)
       VALUES ($1, 'scene', 'Arrived at Cinder-Lantern Sky-Dock as Aetheris Spires bells chime across the cloud sea.', '{"world_key":"aetheris_spires","starter_pack":true}'::jsonb)`,
      [campaignId]
    );
  }

  return res.status(201).json({ campaign: createdRows[0] });
}
