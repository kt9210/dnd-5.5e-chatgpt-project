const API = window.__HATCHABLE__?.api || "/api";

const ABILITY_KEYS = ["str", "dex", "con", "int", "wis", "cha"];

const FLAVOR_OPTIONS = [
  "Mystery & Investigation",
  "Faction Intrigue",
  "Frontier & Exploration",
  "Heist & Job",
  "Dark & Noir",
  "Mythic & Planar"
];

const HOMEBREW_THEME_OPTIONS = [
  "Magitech & Arcana",
  "Frontier & Exploration",
  "Faction Intrigue",
  "Grim & Dark",
  "Heist & Caper",
  "Mythic & Planar"
];

const FALLBACK_SPECIES = [
  { species_key: "human", display_name: "Human", category: "core_55e", size_category: "Medium", speed_ft: 30, summary: "Versatile pioneers with origin feat flexibility and adaptable mastery.", traits_json: ["Versatile", "Origin Feat"] },
  { species_key: "elf", display_name: "Elf", category: "core_55e", size_category: "Medium", speed_ft: 30, summary: "Keen-sensed travelers with darkvision, trance, and lineage magic.", traits_json: ["Darkvision", "Trance"] },
  { species_key: "dwarf", display_name: "Dwarf", category: "core_55e", size_category: "Medium", speed_ft: 30, summary: "Resilient stone-kin with darkvision, poison toughness, and stonework sense.", traits_json: ["Darkvision", "Poison Resilience"] },
  { species_key: "halfling", display_name: "Halfling", category: "core_55e", size_category: "Small", speed_ft: 30, summary: "Nimble and lucky adventurers who reroll natural 1s on d20 tests.", traits_json: ["Lucky", "Nimble"] },
  { species_key: "dragonborn", display_name: "Dragonborn", category: "core_55e", size_category: "Medium", speed_ft: 30, summary: "Draconic champions with elemental breath, resistance, and darkvision.", traits_json: ["Breath Weapon", "Resistance"] },
  { species_key: "gnome", display_name: "Gnome", category: "core_55e", size_category: "Small", speed_ft: 30, summary: "Curious minds with mental-magic resistance and arcane or tinker tricks.", traits_json: ["Gnome Cunning", "Darkvision"] },
  { species_key: "orc", display_name: "Orc", category: "core_55e", size_category: "Medium", speed_ft: 30, summary: "Relentless strikers combining dash bursts with endurance.", traits_json: ["Adrenaline Rush", "Relentless"] },
  { species_key: "goliath", display_name: "Goliath", category: "core_55e", size_category: "Medium", speed_ft: 35, summary: "Giant-blooded athletes with extra speed and giant ancestry boons.", traits_json: ["Giant Ancestry", "35 ft Speed"] },
  { species_key: "tiefling", display_name: "Tiefling", category: "core_55e", size_category: "Medium", speed_ft: 30, summary: "Lower-plane-touched lineages with darkvision, resistance, and innate spells.", traits_json: ["Darkvision", "Legacy Spells"] },
  { species_key: "aasimar", display_name: "Aasimar", category: "core_55e", size_category: "Medium", speed_ft: 30, summary: "Celestial-sparked souls with healing hands and celestial revelation.", traits_json: ["Healing Hands", "Celestial Surge"] }
];

const FALLBACK_CLASSES = [
  { class_key: "barbarian", display_name: "Barbarian", category: "core_55e", hit_die: 12, primary_abilities_json: ["STR", "CON"], summary: "Primal frontline warrior powered by Rage, Weapon Mastery, and high HP." },
  { class_key: "bard", display_name: "Bard", category: "core_55e", hit_die: 8, primary_abilities_json: ["CHA", "DEX"], summary: "Charismatic full caster weaving Bardic Inspiration, skills, and spells." },
  { class_key: "cleric", display_name: "Cleric", category: "core_55e", hit_die: 8, primary_abilities_json: ["WIS", "CON"], summary: "Divine spellcaster blending healing, warding magic, and domain power." },
  { class_key: "druid", display_name: "Druid", category: "core_55e", hit_die: 8, primary_abilities_json: ["WIS", "CON"], summary: "Primal nature caster commanding Wild Shape and elemental spells." },
  { class_key: "fighter", display_name: "Fighter", category: "core_55e", hit_die: 10, primary_abilities_json: ["STR", "DEX"], summary: "Tactical martial specialist with Action Surge, Second Wind, and masteries." },
  { class_key: "monk", display_name: "Monk", category: "core_55e", hit_die: 8, primary_abilities_json: ["DEX", "WIS"], summary: "Agile martial artist channeling Focus, speed, and deflected strikes." },
  { class_key: "paladin", display_name: "Paladin", category: "core_55e", hit_die: 10, primary_abilities_json: ["STR", "CHA"], summary: "Oath-sworn champion combining heavy armor, smites, healing, and auras." },
  { class_key: "ranger", display_name: "Ranger", category: "core_55e", hit_die: 10, primary_abilities_json: ["DEX", "WIS"], summary: "Wilderness scout and precision striker blending Hunter's Mark and magic." },
  { class_key: "rogue", display_name: "Rogue", category: "core_55e", hit_die: 8, primary_abilities_json: ["DEX"], summary: "Stealthy striker and skill expert delivering Sneak Attack and Cunning Action." },
  { class_key: "sorcerer", display_name: "Sorcerer", category: "core_55e", hit_die: 6, primary_abilities_json: ["CHA", "CON"], summary: "Innate arcane caster shaping spells with Metamagic and Sorcery Points." },
  { class_key: "warlock", display_name: "Warlock", category: "core_55e", hit_die: 8, primary_abilities_json: ["CHA", "CON"], summary: "Pact-bound arcanist wielding Pact Magic and Eldritch Invocations." },
  { class_key: "wizard", display_name: "Wizard", category: "core_55e", hit_die: 6, primary_abilities_json: ["INT", "CON"], summary: "Scholarly arcane master with broad spellbook versatility and rituals." }
];

const FALLBACK_SUBCLASSES = [
  { subclass_key: "berserker", class_key: "barbarian", display_name: "Path of the Berserker", summary: "Frenzied melee striker maximizing raw Rage attacks." },
  { subclass_key: "lore", class_key: "bard", display_name: "College of Lore", summary: "Master of secrets, skills, and Cutting Words." },
  { subclass_key: "life", class_key: "cleric", display_name: "Life Domain", summary: "Focused healer amplifying restorative magic and durability." },
  { subclass_key: "moon", class_key: "druid", display_name: "Circle of the Moon", summary: "Combat shapeshifter transforming into potent beasts." },
  { subclass_key: "battle_master", class_key: "fighter", display_name: "Battle Master", summary: "Tactical duelist using superiority maneuvers in combat." },
  { subclass_key: "open_hand", class_key: "monk", display_name: "Warrior of the Open Hand", summary: "Martial purist knocking foes prone, pushing, or disrupting reactions." },
  { subclass_key: "devotion", class_key: "paladin", display_name: "Oath of Devotion", summary: "Honor-bound knight bolstering sacred strikes and resolve." },
  { subclass_key: "gloom_stalker", class_key: "ranger", display_name: "Gloom Stalker", summary: "Ambush stalker with strong opening strikes and shadow craft." },
  { subclass_key: "assassin", class_key: "rogue", display_name: "Assassin", summary: "First-strike infiltrator excelling in surprise and disguises." },
  { subclass_key: "draconic", class_key: "sorcerer", display_name: "Draconic Sorcery", summary: "Dragon-blooded caster with bonus toughness and elemental affinity." },
  { subclass_key: "fiend", class_key: "warlock", display_name: "The Fiend Patron", summary: "Infernal pact caster gaining temp HP on takedowns and fiery magic." },
  { subclass_key: "evoker", class_key: "wizard", display_name: "School of Evocation", summary: "Sculpted blaster shaping area spells safely around allies." }
];

const FALLBACK_STAT_METHODS = [
  { method_key: "point_buy_27", display_name: "Point Buy", adventure_tier: "standard_fantasy", summary: "Assign ability points without exposing the fixed pool count until play." },
  { method_key: "standard_array", display_name: "Standard Array", adventure_tier: "standard_fantasy", summary: "Assign standard 5.5e ability numbers without altering their values." },
  { method_key: "rolled_standard", display_name: "Rolled Standard (5 Sets)", adventure_tier: "standard_fantasy", summary: "Pick one whole 5-set roll and assign numbers as-is without altering values." },
  { method_key: "point_buy_35", display_name: "Point Buy", adventure_tier: "high_fantasy", summary: "Assign ability points on a 10 baseline without revealing point counts upfront." },
  { method_key: "high_fantasy_array", display_name: "High Fantasy Array", adventure_tier: "high_fantasy", summary: "Assign the High Fantasy array numbers across abilities without altering their values." },
  { method_key: "rolled_high_fantasy", display_name: "Rolled High Fantasy (5 Sets)", adventure_tier: "high_fantasy", summary: "Pick one whole 5-set roll tuned for High Fantasy and assign numbers without altering values." },
  { method_key: "point_buy_44", display_name: "Point Buy", adventure_tier: "epic_fantasy", summary: "Assign ability points on a 10 baseline for high-power epic play." },
  { method_key: "avantris_array", display_name: "Avantris Array", adventure_tier: "epic_fantasy", summary: "Assign the high-heroic array numbers without altering their values." },
  { method_key: "rolled_avantris", display_name: "Rolled Avantris (5 Sets)", adventure_tier: "epic_fantasy", summary: "Pick one whole 5-set roll and assign numbers as-is without altering values." }
];

let state = {
  view: "overview",
  campaignId: null,
  activeTab: "main",
  campaignsGrouped: { active: [], paused: [], archived_and_completed: [] },
  presets: {
    preset_worlds: [],
    preset_stat_methods: [],
    preset_adventure_paths: [],
    preset_species: [],
    preset_classes: [],
    preset_subclasses: [],
    preset_backgrounds_and_feats: [],
    preset_spells_and_gear: []
  },
  detail: null,
  apDetailKey: null,
  apReturnWorldKey: null,
  apReturnWorldTitle: "",
  worldDetailKey: null,
  popupEntity: null,
  questReturnTab: "quests",
  questArchiveView: "active",
  questFilterTab: "all",
  questArchiveSearch: "",
  questArchivePage: 1,
  invCategoryTab: "all",
  inventoryEquipPending: new Map(),
  inventoryEquipNotices: new Map(),
  npcDirectoryFilters: { category:"all", search:"", location:"all", faction:"all" },
  validationError: "",
  notice: "",
  newCampaignOpen: false,
  newCampaignTab: "world",
  worldBannerExpanded: false,
  setupTab: "identity",
  autoOpenedFirstCampaign: false,
  draftNew: {
    worldSelection: "",
    isHomebrew: false,
    homebrewName: "",
    homebrewSummary: "",
    homebrewImageUrl: "",
    saveHomebrewWorld: true,
    worldFlavors: [],
    adventurePathKey: "",
    hookMode: "random_hook",
    hookFlavors: [],
    adventureTier: "standard_fantasy",
    diceRollMode: "dm_rolls",
    combatMode: "narrative",
    progressionMode: "milestone"
  },
  setupForm: null
};

function esc(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderIcon(url, label) {
  return renderArtThumb(url, label, "entity", "");
}

function getThemePalette(key) {
  const s = String(key || "").toLowerCase();
  if (s.includes("ravenloft") || s.includes("gothic") || s.includes("horror") || s.includes("grim")) {
    return { bg1: "#2a1628", bg2: "#5a2444", fg: "#f4b8d0", glyph: "☾" };
  }
  if (s.includes("eberron") || s.includes("magitech") || s.includes("drakkenheim")) {
    return { bg1: "#182838", bg2: "#2c5b6f", fg: "#8ce2f4", glyph: "⚙" };
  }
  if (s.includes("strixhaven") || s.includes("academy") || s.includes("arcana")) {
    return { bg1: "#271b3d", bg2: "#6b3fa0", fg: "#e3c5ff", glyph: "✦" };
  }
  if (s.includes("planescape") || s.includes("spelljammer") || s.includes("astral")) {
    return { bg1: "#13223b", bg2: "#3b4fa3", fg: "#b5d0ff", glyph: "❖" };
  }
  if (s.includes("dragonlance") || s.includes("krynn") || s.includes("soldier") || s.includes("fighter")) {
    return { bg1: "#332214", bg2: "#8a5a2b", fg: "#ffd494", glyph: "⚔" };
  }
  if (s.includes("druid") || s.includes("ranger") || s.includes("feywild") || s.includes("humblewood")) {
    return { bg1: "#142e24", bg2: "#286b52", fg: "#93f0c2", glyph: "❧" };
  }
  return { bg1: "#2a2112", bg2: "#7d581c", fg: "#f7cf73", glyph: "◈" };
}

const WORLD_ART_MAP = {
  dark_sun: "/worlds/dark_sun.webp",
  athas_tyr: "/worlds/tyr.webp",
  dragonlance: "/worlds/dragonlance.webp",
  drakkenheim: "/worlds/drakkenheim.webp",
  eberron: "/worlds/eberron.webp",
  eberron_khorvaire: "/worlds/khorvaire.webp",
  exandria: "/worlds/exandria.webp",
  forgotten_realms: "/worlds/forgotten_realms.webp",
  baldurs_gate: "/worlds/baldurs_gate.webp",
  chult: "/worlds/chult.webp",
  icewind_dale: "/worlds/icewind_dale.webp",
  kara_tur: "/worlds/kara_tur.webp",
  maztica: "/worlds/maztica.webp",
  waterdeep: "/worlds/waterdeep.webp",
  zakhara: "/worlds/zakhara.webp",
  greyhawk: "/worlds/greyhawk.webp",
  ghostfire_grim_hollow: "/worlds/grim_hollow.webp",
  ghostfire_sebary: "/worlds/sebastian_crowe.webp",
  humblewood: "/worlds/humblewood.webp",
  planescape: "/worlds/planescape.webp",
  astral_sea: "/worlds/astral_sea.webp",
  feywild_prismeer: "/worlds/feywild.webp",
  mechanus_limbo: "/worlds/mechanus.webp",
  council_of_wyrms: "/worlds/council_of_wyrms.webp",
  abyss_demonwebs: "/worlds/the_abyss.webp",
  nine_hells_avernus: "/worlds/nine_hells.webp",
  shadowfell: "/worlds/shadowfell.webp",
  ravenloft: "/worlds/ravenloft.webp",
  spelljammer: "/worlds/spelljammer.webp",
  tal_dorei: "/worlds/tal_dorei_reborn.webp",
  wildemount: "/worlds/wildemount.webp",
  aetheris_spires: "/worlds/aetheris_spires.webp",
  mystara: "/worlds/mystara.webp",
  birthright: "/worlds/birthright.webp",
  kobold_midgard: "/worlds/midgard.webp"
};

function resolveWorldArtPath(keyOrName) {
  const raw = String(keyOrName || "").trim().toLowerCase();
  if (!raw) return "/worlds/homebrew-default.webp";
  if (WORLD_ART_MAP[raw]) return WORLD_ART_MAP[raw];
  const slug = raw.replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  if (WORLD_ART_MAP[slug]) return WORLD_ART_MAP[slug];
  if (slug.includes("athas") || slug.includes("tyr")) return WORLD_ART_MAP.athas_tyr;
  if (slug.includes("dark_sun")) return WORLD_ART_MAP.dark_sun;
  if (slug.includes("sebary") || slug.includes("sebastian_crowe")) return WORLD_ART_MAP.ghostfire_sebary;
  if (slug.includes("grim_hollow")) return WORLD_ART_MAP.ghostfire_grim_hollow;
  if (slug.includes("chult")) return WORLD_ART_MAP.chult;
  if (slug.includes("icewind")) return WORLD_ART_MAP.icewind_dale;
  if (slug.includes("waterdeep")) return WORLD_ART_MAP.waterdeep;
  if (slug.includes("baldur")) return WORLD_ART_MAP.baldurs_gate;
  if (slug.includes("kara_tur")) return WORLD_ART_MAP.kara_tur;
  if (slug.includes("maztica")) return WORLD_ART_MAP.maztica;
  if (slug.includes("zakhara")) return WORLD_ART_MAP.zakhara;
  if (slug.includes("forgotten_realms")) return WORLD_ART_MAP.forgotten_realms;
  if (slug.includes("birthright")) return WORLD_ART_MAP.birthright;
  if (slug.includes("dragonlance")) return WORLD_ART_MAP.dragonlance;
  if (slug.includes("midgard")) return WORLD_ART_MAP.kobold_midgard;
  if (slug.includes("drakkenheim")) return WORLD_ART_MAP.drakkenheim;
  if (slug.includes("khorvaire")) return WORLD_ART_MAP.eberron_khorvaire;
  if (slug.includes("eberron")) return WORLD_ART_MAP.eberron;
  if (slug.includes("exandria")) return WORLD_ART_MAP.exandria;
  if (slug.includes("mystara")) return WORLD_ART_MAP.mystara;
  if (slug.includes("greyhawk")) return WORLD_ART_MAP.greyhawk;
  if (slug.includes("humblewood")) return WORLD_ART_MAP.humblewood;
  if (slug.includes("astral")) return WORLD_ART_MAP.astral_sea;
  if (slug.includes("feywild") || slug.includes("prismeer")) return WORLD_ART_MAP.feywild_prismeer;
  if (slug.includes("mechanus") || slug.includes("limbo")) return WORLD_ART_MAP.mechanus_limbo;
  if (slug.includes("wyrms")) return WORLD_ART_MAP.council_of_wyrms;
  if (slug.includes("planescape")) return WORLD_ART_MAP.planescape;
  if (slug.includes("avernus") || slug.includes("nine_hells")) return WORLD_ART_MAP.nine_hells_avernus;
  if (slug.includes("abyss")) return WORLD_ART_MAP.abyss_demonwebs;
  if (slug.includes("shadowfell")) return WORLD_ART_MAP.shadowfell;
  if (slug.includes("ravenloft")) return WORLD_ART_MAP.ravenloft;
  if (slug.includes("spelljammer")) return WORLD_ART_MAP.spelljammer;
  if (slug.includes("tal_dorei")) return WORLD_ART_MAP.tal_dorei;
  if (slug.includes("wildemount")) return WORLD_ART_MAP.wildemount;
  if (slug.includes("aetheris_spires")) return WORLD_ART_MAP.aetheris_spires;
  return "/worlds/homebrew-default.webp";
}

const SPECIES_ART_MAP = {
  aasimar: "/species/aasimar.webp",
  dragonborn: "/species/dragonborn.webp",
  dwarf: "/species/dwarf.webp",
  elf: "/species/high_elf.webp",
  high_elf: "/species/high_elf.webp",
  wood_elf: "/species/wood_elf.webp",
  drow: "/species/drow.webp",
  gnome: "/species/rock_gnome.webp",
  forest_gnome: "/species/forest_gnome.webp",
  rock_gnome: "/species/rock_gnome.webp",
  goliath: "/species/goliath.webp",
  halfling: "/species/halfling.webp",
  human: "/species/human.webp",
  orc: "/species/orc.webp",
  tiefling: "/species/infernal_tiefling.webp",
  abyssal_tiefling: "/species/abyssal_tiefling.webp",
  chthonic_tiefling: "/species/chthonic_tiefling.webp",
  infernal_tiefling: "/species/infernal_tiefling.webp",
  changeling: "/species/changeling.webp",
  genasi: "/species/air_genasi.webp",
  air_genasi: "/species/air_genasi.webp",
  earth_genasi: "/species/earth_genasi.webp",
  fire_genasi: "/species/fire_genasi.webp",
  water_genasi: "/species/water_genasi.webp",
  tabaxi: "/species/tabaxi.webp",
  warforged: "/species/warforged.webp",
  dhampir: "/species/dhampir.webp",
  reborn: "/species/reborn.webp",
  dhampir_reborn: "/species/dhampir.webp",
  mapach: "/species/mapach.webp",
  corvum: "/species/corvum.webp",
  mapach_corvum: "/species/mapach.webp"
};

function resolveSpeciesArtPath(keyOrName) {
  const raw = String(keyOrName || "").trim().toLowerCase();
  if (!raw) return "";
  if (SPECIES_ART_MAP[raw]) return SPECIES_ART_MAP[raw];
  const slug = raw.replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  if (SPECIES_ART_MAP[slug]) return SPECIES_ART_MAP[slug];
  if (slug.includes("high_elf")) return SPECIES_ART_MAP.high_elf;
  if (slug.includes("wood_elf")) return SPECIES_ART_MAP.wood_elf;
  if (slug.includes("drow")) return SPECIES_ART_MAP.drow;
  if (slug.includes("elf")) return SPECIES_ART_MAP.elf;
  if (slug.includes("forest_gnome")) return SPECIES_ART_MAP.forest_gnome;
  if (slug.includes("rock_gnome")) return SPECIES_ART_MAP.rock_gnome;
  if (slug.includes("gnome")) return SPECIES_ART_MAP.gnome;
  if (slug.includes("abyssal")) return SPECIES_ART_MAP.abyssal_tiefling;
  if (slug.includes("chthonic")) return SPECIES_ART_MAP.chthonic_tiefling;
  if (slug.includes("infernal")) return SPECIES_ART_MAP.infernal_tiefling;
  if (slug.includes("tiefling")) return SPECIES_ART_MAP.tiefling;
  if (slug.includes("air_genasi")) return SPECIES_ART_MAP.air_genasi;
  if (slug.includes("earth_genasi")) return SPECIES_ART_MAP.earth_genasi;
  if (slug.includes("fire_genasi")) return SPECIES_ART_MAP.fire_genasi;
  if (slug.includes("water_genasi")) return SPECIES_ART_MAP.water_genasi;
  if (slug.includes("genasi")) return SPECIES_ART_MAP.genasi;
  if (slug.includes("reborn")) return SPECIES_ART_MAP.reborn;
  if (slug.includes("dhampir")) return SPECIES_ART_MAP.dhampir;
  if (slug.includes("corvum")) return SPECIES_ART_MAP.corvum;
  if (slug.includes("mapach")) return SPECIES_ART_MAP.mapach;
  for (const [k, v] of Object.entries(SPECIES_ART_MAP)) {
    if (slug.includes(k)) return v;
  }
  return "";
}

// List previews do not change the persisted narrative.
function descriptionPreview(value, limit = 190) {
  const clean = String(value || "").trim().replace(/\s+/g, " ");
  if (clean.length <= limit) return clean;
  const chunk = clean.slice(0, limit);
  const lastSpace = chunk.lastIndexOf(" ");
  return (lastSpace > limit * 0.65 ? chunk.slice(0, lastSpace) : chunk).trimEnd() + "…";
}

function renderDescriptionPreview(value) {
  const preview = descriptionPreview(value);
  return preview ? '<div class="tile-sub entity-preview">' + esc(preview) + '</div>' : "";
}

// Artwork is shown at its natural aspect ratio; the original stored image
// can be opened without the dossier's display-size limits.
function safeArtworkUrl(url) {
  const src = String(url || "").trim();
  return /^(https?:\/\/|\/(?!\/)|data:image\/(?:png|jpeg|webp|gif);)/i.test(src) ? src : "";
}

async function refreshDossierArt(img) {
  if (img.dataset.refreshing === "1") return;
  const container = img.closest(".dossier-artwork");
  if (img.dataset.imageKey && img.dataset.retried !== "1") {
    img.dataset.refreshing = "1";
    img.dataset.retried = "1";
    try {
      const r = await fetch("/api/uploads/url?key=" + encodeURIComponent(img.dataset.imageKey));
      const d = r.ok ? await r.json() : null;
      if (d && safeArtworkUrl(d.url)) {
        img.dataset.refreshing = "0";
        img.src = d.url;
        return;
      }
    } catch (_) {}
    img.dataset.refreshing = "0";
  }
  img.onerror = null;
  if (container) {
    container.classList.add("artwork-unavailable");
    const caption = document.createElement("span");
    caption.className = "tile-sub";
    caption.textContent = "Artwork is temporarily unavailable.";
    container.replaceChildren(caption);
  }
}

function renderDossierArt(url, label, shape = "portrait", key = "") {
  const src = safeArtworkUrl(url);
  if (!src && !key) return "";
  const title = String(label || "Campaign artwork");
  const imageTag = '<img alt="' + esc(title) + '" data-image-key="' + esc(key) + '" ' +
    (src ? 'src="' + esc(src) + '" ' : '') +
    'onerror="refreshDossierArt(this)" ' + (!src && key ? 'data-load-art="true" ' : '') + '/>';
  return '<figure class="dossier-artwork ' + (shape === "landscape" ? "landscape" : "portrait") + '">' +
    '<button type="button" class="dossier-art-button" aria-label="Enlarge ' + esc(title) + '" onclick="openArtwork(this)">' +
    imageTag + '<span class="art-expand-label">View full image ↗</span></button></figure>';
}

function openArtwork(button) {
  const img = button.querySelector("img");
  if (!img || !img.complete || !img.naturalWidth || !safeArtworkUrl(img.currentSrc || img.src)) return;
  const previous = document.getElementById("campaign-art-lightbox");
  if (previous) { if (previous.open) previous.close(); previous.remove(); }
  const dialog = document.createElement("dialog");
  dialog.id = "campaign-art-lightbox";
  dialog.className = "campaign-art-lightbox";
  dialog.setAttribute("aria-label", img.alt || "Campaign artwork");
  const header = document.createElement("div");
  header.className = "art-lightbox-header";
  const title = document.createElement("strong");
  title.textContent = img.alt || "Campaign artwork";
  const original = document.createElement("a");
  original.textContent = "Open original ↗";
  original.href = img.currentSrc || img.src;
  original.target = "_blank";
  original.rel = "noopener noreferrer";
  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "✕ Close";
  close.addEventListener("click", () => dialog.close());
  header.append(title, original, close);
  const full = document.createElement("img");
  full.className = "art-lightbox-image";
  full.src = img.currentSrc || img.src;
  full.alt = img.alt;
  dialog.append(header, full);
  dialog.addEventListener("close", () => { dialog.remove(); if (button.isConnected) button.focus({preventScroll:true}); });
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  document.body.append(dialog);
  dialog.showModal();
  close.focus();
}

function renderArtThumb(url, label, kind = "world", sizeClass = "", imageKey = "") {
  const pal = getThemePalette(`${kind} ${label}`);
  const initial = (label || "?").trim().charAt(0).toUpperCase() || "?";
  const svg = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${pal.bg1}"/><stop offset="100%" stop-color="${pal.bg2}"/>
    </linearGradient></defs>
    <rect width="64" height="64" rx="12" fill="url(#g)"/>
    <circle cx="32" cy="32" r="21" fill="none" stroke="${pal.fg}" stroke-opacity="0.35" stroke-width="1.5"/>
    <text x="32" y="27" text-anchor="middle" fill="${pal.fg}" font-size="15" font-family="Georgia,serif">${pal.glyph}</text>
    <text x="32" y="47" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="system-ui,sans-serif">${esc(initial)}</text>
  </svg>`;
  const compactSvg = svg.replace(/\s*\n\s*/g, " ");
  const fallbackSrc = `data:image/svg+xml;utf8,${encodeURIComponent(compactSvg)}`;
  const rawImgSrc = url || (kind === "world" ? resolveWorldArtPath(label) : (kind === "species" ? resolveSpeciesArtPath(label) : ""));
  const isSafeNonWorldUrl = rawImgSrc
    && !String(rawImgSrc).includes("raw.githubusercontent.com")
    && (
      String(rawImgSrc).startsWith("https://")
      || String(rawImgSrc).startsWith("http://")
      || String(rawImgSrc).startsWith("/")
      || String(rawImgSrc).startsWith("data:image/")
    );
  const imgSrc = kind === "world"
    ? resolveWorldArtPath(label)
    : (kind === "species" ? resolveSpeciesArtPath(label) : (isSafeNonWorldUrl ? rawImgSrc : ""));
  if (imgSrc) {
    const posStyle = kind === "world" ? "object-position: 62% center;" : "object-position: center 20%;";
    const keyAttr = imageKey ? ` data-image-key="${esc(imageKey)}"` : "";
    const retryOrFallback = imageKey
      ? `if(!this.dataset.keyRetried){this.dataset.keyRetried='1';fetch('/api/uploads/url?key='+encodeURIComponent(this.dataset.imageKey)).then(r=>r.ok?r.json():null).then(d=>{if(d&&d.url){this.src=d.url;}else{this.onerror=null;this.src=${esc(JSON.stringify(fallbackSrc))};}}).catch(()=>{this.onerror=null;this.src=${esc(JSON.stringify(fallbackSrc))};});}else{this.onerror=null;this.src=${esc(JSON.stringify(fallbackSrc))};}`
      : `this.onerror=null;this.src=${esc(JSON.stringify(fallbackSrc))};`;
    return `<div class="art-thumb ${sizeClass}"><img src="${esc(imgSrc)}" alt="${esc(label)}" style="${posStyle}"${keyAttr} onerror="${retryOrFallback}" /></div>`;
  }
  return `<div class="art-thumb ${sizeClass}">${svg}</div>`;
}

function renderWorldHeroArt(worldName, label) {
  const pal = getThemePalette(`world ${worldName}`);
  const safeLabel = esc(label || worldName || "Setting");
  const artPath = resolveWorldArtPath(worldName);
  const fallbackSvg = `<svg viewBox="0 0 800 220" xmlns="http://www.w3.org/2000/svg" aria-label="${safeLabel}">
      <defs>
        <linearGradient id="wb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${pal.bg1}"/>
          <stop offset="58%" stop-color="${pal.bg2}"/>
          <stop offset="100%" stop-color="#11151d"/>
        </linearGradient>
      </defs>
      <rect width="800" height="220" fill="url(#wb)"/>
      <circle cx="660" cy="64" r="95" fill="${pal.fg}" fill-opacity="0.12"/>
      <circle cx="660" cy="64" r="56" fill="none" stroke="${pal.fg}" stroke-opacity="0.35" stroke-width="2"/>
      <polygon points="0,220 150,115 290,175 430,90 590,170 800,85 800,220" fill="#0d1017" fill-opacity="0.65"/>
      <polygon points="90,220 220,145 360,220" fill="${pal.fg}" fill-opacity="0.08"/>
      <text x="28" y="42" fill="${pal.fg}" font-size="14" font-weight="700" letter-spacing="2" font-family="system-ui,sans-serif">${pal.glyph} SETTING ATLAS PREVIEW</text>
      <text x="28" y="186" fill="#ffffff" font-size="28" font-weight="800" font-family="Georgia,serif">${safeLabel}</text>
    </svg>`;
  const compactFallback = fallbackSvg.replace(/\s*\n\s*/g, " ");
  const fallbackSrc = `data:image/svg+xml;utf8,${encodeURIComponent(compactFallback)}`;
  return `<div class="world-banner-hero" style="height:auto; min-height:220px; max-height:460px; padding:12px; background:#0b0e14; display:flex; align-items:center; justify-content:center;">
    <img src="${esc(artPath)}" alt="${safeLabel} atlas artwork" style="width:100%; max-height:436px; height:auto; object-fit:contain; display:block; border-radius:8px;" onerror="this.onerror=null;this.src=${esc(JSON.stringify(fallbackSrc))};" />
  </div>`;
}

function getSpeciesList() {
  return (state.presets.preset_species && state.presets.preset_species.length)
    ? state.presets.preset_species
    : FALLBACK_SPECIES;
}

function getClassesList() {
  return (state.presets.preset_classes && state.presets.preset_classes.length)
    ? state.presets.preset_classes
    : FALLBACK_CLASSES;
}

function getSubclassesList() {
  return (state.presets.preset_subclasses && state.presets.preset_subclasses.length)
    ? state.presets.preset_subclasses
    : FALLBACK_SUBCLASSES;
}

function getStatMethodsList() {
  return (state.presets.preset_stat_methods && state.presets.preset_stat_methods.length)
    ? state.presets.preset_stat_methods
    : FALLBACK_STAT_METHODS;
}

function getStatMethodsForTier(tier) {
  const activeTier = tier || "standard_fantasy";
  const all = getStatMethodsList();
  const filtered = all.filter((m) => {
    const mTier = m.adventure_tier || (
      ["point_buy_35", "high_fantasy_array", "rolled_high_fantasy"].includes(m.method_key)
        ? "high_fantasy"
        : (["point_buy_44", "avantris_array", "rolled_avantris"].includes(m.method_key)
          ? "epic_fantasy"
          : "standard_fantasy")
    );
    return mTier === activeTier || mTier === "all";
  });
  return filtered.length ? filtered : all;
}

function getBackgroundsList() {
  const allBgs = (state.presets.preset_backgrounds_and_feats || []).filter((x) => x.entry_type === "background");
  const f = state.setupForm;
  if (!f) return allBgs;

  const worldSlug = String(f.worldName || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  const apKey = String(f.adventurePathKey || "").toLowerCase();

  return allBgs.filter((bg) => {
    const bgSetting = String(bg.setting_key || "").toLowerCase();
    const bgAp = String(bg.ap_key || "").toLowerCase();
    if (!bgSetting && !bgAp) return true;
    const matchesAp = apKey && bgAp && bgAp === apKey;
    const matchesSetting = worldSlug && bgSetting && (
      worldSlug === bgSetting ||
      worldSlug.includes(bgSetting) ||
      bgSetting.includes(worldSlug)
    );
    return Boolean(matchesAp || matchesSetting);
  });
}

function getOriginFeatsList() {
  return (state.presets.preset_backgrounds_and_feats || []).filter((x) => x.entry_type === "origin_feat");
}

const EXPANDED_GEAR_CATALOG = [
  // Kits & Packs
  { item_key: "pack_burglar", entry_type: "gear", category: "kit", display_name: "Burglar's Pack", tag_label: "16 gp · Kit", cost_gp: 16, summary: "Backpack, ball bearings, string, bell, candles, crowbar, hammer, pitons, lantern, oil, rations, tinderbox, waterskin, rope." },
  { item_key: "pack_diplomat", entry_type: "gear", category: "kit", display_name: "Diplomat's Pack", tag_label: "39 gp · Kit", cost_gp: 39, summary: "Chest, fine clothes, ink, ink pens, lamp, oil, paper, perfume, sealing wax, soap." },
  { item_key: "pack_dungeoneer", entry_type: "gear", category: "kit", display_name: "Dungeoneer's Pack", tag_label: "12 gp · Kit", cost_gp: 12, summary: "Backpack, crowbar, hammer, pitons, torches, tinderbox, rations, waterskin, hempen rope." },
  { item_key: "pack_entertainer", entry_type: "gear", category: "kit", display_name: "Entertainer's Pack", tag_label: "40 gp · Kit", cost_gp: 40, summary: "Backpack, bedroll, costumes, candles, rations, waterskin, disguise kit." },
  { item_key: "pack_priest", entry_type: "gear", category: "kit", display_name: "Priest's Pack", tag_label: "19 gp · Kit", cost_gp: 19, summary: "Backpack, blanket, candles, tinderbox, alms box, incense, censer, vestments, rations, waterskin." },
  { item_key: "pack_scholar", entry_type: "gear", category: "kit", display_name: "Scholar's Pack", tag_label: "40 gp · Kit", cost_gp: 40, summary: "Backpack, lore book, ink, ink pen, parchment, sand, small knife." },
  { item_key: "kit_healer", entry_type: "gear", category: "kit", display_name: "Healer's Kit", tag_label: "5 gp · 10 Uses", cost_gp: 5, summary: "Pouch of bandages and salves; stabilize a dying creature without a Medicine check (10 uses)." },
  { item_key: "kit_disguise", entry_type: "gear", category: "kit", display_name: "Disguise Kit", tag_label: "25 gp · Kit", cost_gp: 25, summary: "Cosmetics, hair dye, and prosthetics for crafting identities and theatrical covers." },
  { item_key: "kit_forgery", entry_type: "gear", category: "kit", display_name: "Forgery Kit", tag_label: "15 gp · Kit", cost_gp: 15, summary: "Parchments, inks, seals, and nibs for replicating documents, charters, and signatures." },
  { item_key: "kit_poisoner", entry_type: "gear", category: "kit", display_name: "Poisoner's Kit", tag_label: "50 gp · Kit", cost_gp: 50, summary: "Vials, mortar, and glass pipettes for harvesting and applying toxins." },
  { item_key: "kit_herbalism", entry_type: "gear", category: "kit", display_name: "Herbalism Kit", tag_label: "5 gp · Kit", cost_gp: 5, summary: "Pouches and shears for identifying flora and brewing antitoxins or potions of healing." },
  // Tools
  { item_key: "tool_smith", entry_type: "gear", category: "tool", display_name: "Smith's Tools", tag_label: "20 gp · Artisan", cost_gp: 20, summary: "Hammers, tongs, and charcoal gear for forging, repairing armor, and crafting metal weapons." },
  { item_key: "tool_tinker", entry_type: "gear", category: "tool", display_name: "Tinker's Tools", tag_label: "50 gp · Artisan", cost_gp: 50, summary: "Precision drivers, wire, and solder for clockwork devices, locks, and gadgets." },
  { item_key: "tool_alchemist", entry_type: "gear", category: "tool", display_name: "Alchemist's Supplies", tag_label: "50 gp · Artisan", cost_gp: 50, summary: "Glassware, burners, and reagents for distilling acids, solvents, and alchemical fire." },
  { item_key: "tool_cartographer", entry_type: "gear", category: "tool", display_name: "Cartographer's Tools", tag_label: "15 gp · Artisan", cost_gp: 15, summary: "Drafting pens, dividers, and vellum for charting ruins, coastlines, and travel routes." },
  { item_key: "tool_navigator", entry_type: "gear", category: "tool", display_name: "Navigator's Tools", tag_label: "25 gp · Tool", cost_gp: 25, summary: "Sextant, compass, and star tables for sea, sky-rail, and wildspace bearings." },
  { item_key: "tool_lute", entry_type: "gear", category: "tool", display_name: "Lute / Musical Instrument", tag_label: "35 gp · Instrument", cost_gp: 35, summary: "Stringed or wind instrument for tavern performances, morale, and bardic casting." },
  // Armor & Shields
  { item_key: "armor_padded", entry_type: "gear", category: "armor", display_name: "Padded Armor", tag_label: "AC 11 + DEX · Light · 5 gp", cost_gp: 5, summary: "Light quilted armor (Disadvantage on Stealth) · 5 gp" },
  { item_key: "armor_hide", entry_type: "gear", category: "armor", display_name: "Hide Armor", tag_label: "AC 12 + DEX (max 2) · Medium · 10 gp", cost_gp: 10, summary: "Thick pelts for frontier bruisers · 10 gp" },
  { item_key: "armor_chain_shirt", entry_type: "gear", category: "armor", display_name: "Chain Shirt", tag_label: "AC 13 + DEX (max 2) · Medium · 50 gp", cost_gp: 50, summary: "Flexible mail shirt with no Stealth disadvantage · 50 gp" },
  { item_key: "armor_half_plate", entry_type: "gear", category: "armor", display_name: "Half Plate Armor", tag_label: "AC 15 + DEX (max 2) · Medium · 750 gp", cost_gp: 750, summary: "Heavy-duty contoured plates (Disadvantage on Stealth) · 750 gp" },
  { item_key: "armor_chain_mail", entry_type: "gear", category: "armor", display_name: "Chain Mail", tag_label: "AC 16 · Heavy · 75 gp", cost_gp: 75, summary: "Interlocking steel rings (STR 13, Disadvantage on Stealth) · 75 gp" },
  { item_key: "armor_splint", entry_type: "gear", category: "armor", display_name: "Splint Armor", tag_label: "AC 17 · Heavy · 200 gp", cost_gp: 200, summary: "Metal strips riveted to backing (STR 15) · 200 gp" },
  { item_key: "armor_plate", entry_type: "gear", category: "armor", display_name: "Plate Armor", tag_label: "AC 18 · Heavy · 1500 gp", cost_gp: 1500, summary: "Full articulated knight plate (STR 15) · 1500 gp" },
  { item_key: "armor_shield", entry_type: "gear", category: "armor", display_name: "Shield", tag_label: "+2 AC · 10 gp", cost_gp: 10, summary: "Strapped or strapped-buckler shield for +2 Armor Class · 10 gp" },
  // Weapons
  { item_key: "weapon_greatsword", entry_type: "gear", category: "weapon", display_name: "Greatsword", tag_label: "2d6 slashing · Heavy, Two-Handed · Graze · 50 gp", cost_gp: 50, summary: "Two-handed blade with Graze mastery · 50 gp" },
  { item_key: "weapon_battleaxe", entry_type: "gear", category: "weapon", display_name: "Battleaxe", tag_label: "1d8 slashing · Versatile · Topple · 10 gp", cost_gp: 10, summary: "One- or two-handed axe with Topple mastery · 10 gp" },
  { item_key: "weapon_longbow", entry_type: "gear", category: "weapon", display_name: "Longbow", tag_label: "1d8 piercing · Ammunition (150/600) · Slow · 50 gp", cost_gp: 50, summary: "Long-range war bow with Slow mastery · 50 gp" },
  { item_key: "weapon_hand_crossbow", entry_type: "gear", category: "weapon", display_name: "Hand Crossbow", tag_label: "1d6 piercing · Light, Loading · Vex · 75 gp", cost_gp: 75, summary: "Concealable one-handed crossbow with Vex mastery · 75 gp" },
  { item_key: "weapon_quarterstaff", entry_type: "gear", category: "weapon", display_name: "Quarterstaff", tag_label: "1d6 bludgeoning · Versatile · Topple · 2 sp", cost_gp: 1, summary: "Simple staff usable as arcane focus or Topple melee · ~1 gp" },
  // Adventuring Gear
  { item_key: "gear_rope_hempen", entry_type: "gear", category: "gear", display_name: "Hempen Rope (50 ft)", tag_label: "1 gp · Gear", cost_gp: 1, summary: "Sturdy climbing and binding rope · 1 gp" },
  { item_key: "gear_lantern_hooded", entry_type: "gear", category: "gear", display_name: "Hooded Lantern", tag_label: "5 gp · Gear", cost_gp: 5, summary: "Shutterable lamp casting 30 ft bright light · 5 gp" },
  { item_key: "gear_crowbar", entry_type: "gear", category: "gear", display_name: "Crowbar", tag_label: "2 gp · Gear", cost_gp: 2, summary: "Grants advantage on Strength checks where leverage applies · 2 gp" },
  { item_key: "gear_potion_healing", entry_type: "gear", category: "gear", display_name: "Potion of Healing", tag_label: "50 gp · Consumable", cost_gp: 50, summary: "Restores 2d4 + 2 hit points when consumed · 50 gp" },
  { item_key: "gear_grappling_hook", entry_type: "gear", category: "gear", display_name: "Grappling Hook", tag_label: "2 gp · Gear", cost_gp: 2, summary: "Steel anchor hook for battlements, rooftops, and shafts · 2 gp" },
  // Components
  { item_key: "comp_spell_focus", entry_type: "component", category: "component", display_name: "Arcane Focus (Crystal / Wand)", tag_label: "10 gp · Focus", cost_gp: 10, summary: "Channels arcane spells without non-costed material components · 10 gp" },
  { item_key: "comp_holy_symbol", entry_type: "component", category: "component", display_name: "Holy Symbol (Amulet / Reliquary)", tag_label: "5 gp · Focus", cost_gp: 5, summary: "Divine focus for clerics and paladins · 5 gp" },
  { item_key: "comp_diamond_300", entry_type: "component", category: "component", display_name: "300 gp Diamond (Revivify / Raise)", tag_label: "300 gp · Material", cost_gp: 300, summary: "High-tier diamond for resurrection rites · 300 gp" },
  // Spells (expanded 5.5e starters)
  { item_key: "spell_guidance", entry_type: "spell", category: "cantrip", display_name: "Guidance (Cantrip)", tag_label: "Divination · Cantrip", cost_gp: 0, summary: "Add 1d4 to an ability check once before the spell ends." },
  { item_key: "spell_eldritch_blast", entry_type: "spell", category: "cantrip", display_name: "Eldritch Blast (Cantrip)", tag_label: "Evocation · Cantrip", cost_gp: 0, summary: "Beam of crackling force dealing 1d10 force damage." },
  { item_key: "spell_shield", entry_type: "spell", category: "spell", display_name: "Shield (1st Level)", tag_label: "Abjuration · Reaction", cost_gp: 0, summary: "+5 AC reaction against an incoming hit and Magic Missile immunity." },
  { item_key: "spell_bless", entry_type: "spell", category: "spell", display_name: "Bless (1st Level)", tag_label: "Enchantment · Concentration", cost_gp: 0, summary: "Up to three creatures add 1d4 to attack rolls and saving throws." }
];

function getSpellsAndGearList() {
  const dbList = Array.isArray(state.presets.preset_spells_and_gear) ? state.presets.preset_spells_and_gear : [];
  const seen = new Set(dbList.map((it) => String(it.display_name || "").toLowerCase()));
  const merged = dbList.slice();
  for (const extra of EXPANDED_GEAR_CATALOG) {
    const key = String(extra.display_name || "").toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(extra);
    }
  }
  return merged;
}

function getWorldDescriptor(worldName) {
  const worlds = state.presets.preset_worlds || [];
  const found = worlds.find((w) => w.world_name === worldName);
  if (!found) {
    return {
      summary: "Choose a world from the selector to read its setting overview and themes.",
      tags: []
    };
  }
  const tags = Array.isArray(found.tone_tags_json) ? found.tone_tags_json : [];
  return {
    summary: found.summary || "Established 5.5e setting ready for campaign setup.",
    tags
  };
}

function isHomebrewWorldName(worldName) {
  if (!worldName || worldName === "__homebrew__") return true;
  const raw = String(worldName).trim().toLowerCase();
  const worlds = Array.isArray(state.presets?.preset_worlds) ? state.presets.preset_worlds : [];
  const matched = worlds.find((w) => w.world_name && w.world_name.toLowerCase() === raw);
  return Boolean(matched?.is_custom_homebrew);
}

function getSettingCustomRules(worldName, apKey = "") {
  const s = `${worldName || ""} ${apKey || ""}`.toLowerCase();
  if (s.includes("feywild") || s.includes("prismeer") || s.includes("witchlight")) {
    return {
      label: "Feywild & Prismeer Rules",
      bullets: [
        "Fae bargains, memory thefts, and hospitality laws carry real social/mechanical stakes.",
        "Time-warps and shifting domain moods can alter travel pacing and rest recovery.",
        "Whimsical hazards favor cleverness, riddles, and charms over straight attrition."
      ]
    };
  }
  if (s.includes("strixhaven")) {
    return {
      label: "Strixhaven Academy Rules",
      bullets: [
        "Campus terms, exams, jobs, and extracurricular clubs run alongside adventure arcs.",
        "College standing and relationship points shape NPC allies and rivals.",
        "Mage Tower / intramural challenges reward creative spellcraft and teamwork."
      ]
    };
  }
  if (s.includes("ravenloft") || s.includes("barovia") || s.includes("strahd")) {
    return {
      label: "Domains of Dread Rules",
      bullets: [
        "Mists, Dark Gifts, fear/stress pressure, and fragile sanctuaries define survival.",
        "Relics and folklore clues matter more than brute-force dungeon clearing."
      ]
    };
  }
  if (s.includes("eberron") || s.includes("sharn") || s.includes("khorvaire")) {
    return {
      label: "Eberron Magitech & Noir Rules",
      bullets: [
        "Dragonmarked houses, lightning rails, airships, and espionage clocks drive leads.",
        "Wide-magic utility is common; high-level arcana remains rare and politicized."
      ]
    };
  }
  if (s.includes("drakkenheim") || s.includes("delerium")) {
    return {
      label: "Drakkenheim Contamination Rules",
      bullets: [
        "Haze exposure, delerium mutations, and 5-faction clocks shape ruin delves.",
        "Extraction timing and faction leverage are as important as combat HP."
      ]
    };
  }
  if (s.includes("grim_hollow") || s.includes("etharis")) {
    return {
      label: "Grim Hollow Transformation Rules",
      bullets: [
        "Transformations, corruption/strain, and grim frontier supply scarcity apply.",
        "Moral compromises and lingering scars carry long-term narrative weight."
      ]
    };
  }
  if (s.includes("dark_sun") || s.includes("athas") || s.includes("tyr")) {
    return {
      label: "Dark Sun / Athas Survival Rules",
      bullets: [
        "Water, steel, and metal scarcity shape every expedition across the Silt Sea and Tyr.",
        "Defiler vs. preserver spell strain, psionics, and gladiator standing carry real stakes."
      ]
    };
  }
  if (s.includes("exandria") || s.includes("tal_dorei") || s.includes("wildemount") || s.includes("netherdeep")) {
    return {
      label: "Exandria Faction & Relic Rules",
      bullets: [
        "Faction clocks, rival parties, and border treaties drive alliances across Tal'Dorei and Wildemount.",
        "Ruidium corruption, dunamis anomalies, and Vestige leads evolve over time."
      ]
    };
  }
  if (s.includes("radiant_citadel")) {
    return {
      label: "Radiant Citadel Concord Rules",
      bullets: [
        "Concord Jewel portals link the Citadel to distinct civilizations and anthology arcs.",
        "Civilization standing and festival diplomacy unlock safe harbors and leads."
      ]
    };
  }
  if (s.includes("dragonlance") || s.includes("krynn")) {
    return {
      label: "Dragonlance War & Order Rules",
      bullets: [
        "Knightly orders (Squire/Knight/Rose) and Towers of High Sorcery standing shape allies.",
        "Dragon Army warfronts and lunar phases influence operations across Ansalon."
      ]
    };
  }
  if (s.includes("planescape") || s.includes("sigil") || s.includes("fortunes_wheel")) {
    return {
      label: "Planescape & Sigil Rules",
      bullets: [
        "Faction philosophy, portal keys, and Outlands alignment shifts govern travel.",
        "Incarnation echoes and multiversal bargains carry persistent consequences."
      ]
    };
  }
  if (s.includes("spelljammer") || s.includes("wildspace") || s.includes("astral")) {
    return {
      label: "Wildspace & Spelljamming Rules",
      bullets: [
        "Spelljamming helms, crew roles, air envelopes, and gravity planes drive ship-to-ship play.",
        "Astral color pools and dead-god sanctums reward chart navigation and salvage."
      ]
    };
  }
  if (s.includes("humblewood")) {
    return {
      label: "Humblewood Canopy & Ember Rules",
      bullets: [
        "Birdfolk and humblefolk clan standing shapes barter, shelter, and council votes.",
        "Ember wildfire clocks and forest-spirit bargains pressure frontier routes."
      ]
    };
  }
  if (s.includes("aetheris")) {
    return {
      label: "Aetheris Spires Conduit & Charter Rules",
      bullets: [
        "Patent-house ledgers, ward audits, and sky-rail timetables govern heists and extraction.",
        "Resonant conduits and counter-ward tricks create high-altitude risk/reward."
      ]
    };
  }
  if (s.includes("forgotten_realms") || s.includes("faerun") || s.includes("deadfall") || s.includes("waterdeep") || s.includes("baldurs_gate")) {
    return {
      label: "Forgotten Realms Faction & Arcana Rules",
      bullets: [
        "Harpers, Lords' Alliance, Zhentarim, and Thayan/regional factions track reputation.",
        "High-arcana vaults, relic wards, and frontier charters anchor multi-tier hooks."
      ]
    };
  }
  return null;
}

function getFilteredAps(worldName) {
  if (isHomebrewWorldName(worldName)) return [];
  const aps = state.presets.preset_adventure_paths || [];
  const rawLower = String(worldName || "").toLowerCase().trim();
  const aliasMap = {
    "tal'dorei": "exandria",
    "wildemount": "exandria",
    "ghostfire grim hollow": "ghostfire_grim_hollow",
    "grim hollow": "ghostfire_grim_hollow",
    "dungeons of drakkenheim": "drakkenheim",
    "strixhaven (arcavios academy)": "strixhaven",
    "radiant citadel (concord jewels)": "radiant_citadel",
    "multiverse & anthology hubs (infinite staircase / golden vault)": "wildspace_multiverse"
  };
  const keyGuess = aliasMap[rawLower] || rawLower.replace(/[^a-z0-9]+/g, "_");
  const matches = aps.filter((ap) => {
    const sameName = ap.world_name && ap.world_name.toLowerCase() === rawLower;
    const sameKey = ap.world_key && ap.world_key.toLowerCase() === keyGuess;
    return sameName || sameKey;
  });
  if (matches.length) return matches;
  if (rawLower.includes("feywild") || rawLower.includes("prismeer")) {
    return aps.filter((ap) => {
      const k = String(ap.ap_key || "").toLowerCase();
      const t = String(ap.ap_title || "").toLowerCase();
      return k.includes("witchlight") || k.includes("feywild") || t.includes("witchlight") || t.includes("prismeer");
    });
  }
  return matches;
}

function getClassKeyByName(className) {
  const target = (className || "").trim().toLowerCase();
  const match = getClassesList().find(
    (c) => c.display_name.toLowerCase() === target || c.class_key.toLowerCase() === target || target.startsWith(c.class_key.toLowerCase() + " ")
  );
  return match ? match.class_key : "";
}

function getFilteredSubclasses(className) {
  const clsKey = getClassKeyByName(className);
  const subs = getSubclassesList();
  if (!clsKey) return subs;
  const scoped = subs.filter((s) => s.class_key === clsKey);
  return scoped.length ? scoped : subs;
}

function getPointBuyStepCost(score, methodKey) {
  const s = Number(score);
  if (methodKey === "point_buy_35") {
    const map = { 8: -2, 9: -1, 10: 0, 11: 1, 12: 2, 13: 3, 14: 5, 15: 7, 16: 9 };
    return map[s] ?? 0;
  }
  if (methodKey === "point_buy_44") {
    const map = { 8: -2, 9: -1, 10: 0, 11: 1, 12: 2, 13: 3, 14: 5, 15: 7, 16: 9, 17: 12, 18: 15 };
    return map[s] ?? 0;
  }
  const map27 = { 8: -1, 9: 0, 10: 1, 11: 2, 12: 3, 13: 4, 14: 5, 15: 7 };
  return map27[s] ?? 0;
}

function getPointBuyBudget(methodKey) {
  if (methodKey === "point_buy_35") return { pool: 35, min: 8, max: 16, baseDefault: 10 };
  if (methodKey === "point_buy_44") return { pool: 44, min: 8, max: 18, baseDefault: 10 };
  return { pool: 27, min: 8, max: 15, baseDefault: 8 };
}

function calcMod(score) {
  const m = Math.floor((Number(score || 10) - 10) / 2);
  return m >= 0 ? `+${m}` : `${m}`;
}

function initSetupFormFromDetail() {
  const d = state.detail || {};
  const c = d.campaign || {};
  const ch = d.character || {};
  const ws = d.world_state || {};

  const worlds = state.presets.preset_worlds || [];
  const speciesList = getSpeciesList();
  const classesList = getClassesList();

  const defaultWorld = c.setting_name || worlds[0]?.world_name || "Forgotten Realms";
  const defaultSpecies = ch.species_or_lineage || speciesList[0]?.display_name || "Human";
  const defaultClass = ch.class_name || classesList[0]?.display_name || "Fighter";
  const defaultLevel = Number(ch.starting_level || ch.level) === 3 ? 3 : 1;
  const defaultMethod = ch.stat_method || "point_buy_27";

  const stats = {};
  for (const k of ABILITY_KEYS) {
    const raw = ch[`${k}_score`] ?? ch[`base_${k}`] ?? 10;
    stats[k] = Number(raw) || 10;
  }

  const parsedSlots = Array.isArray(ch.class_resources_json?.selected_presets)
    ? ch.class_resources_json.selected_presets
    : [];

  state.setupForm = {
    campaignName: c.campaign_name || "",
    isCustomName: Boolean(c.is_custom_name),
    worldName: defaultWorld,
    adventureTier: c.adventure_tier || "standard_fantasy",
    adventurePathKey: c.adventure_path_key || "",
    hookMode: (c.adventure_path_key && c.hook_mode === "ap_hook") ? "ap_hook" : "random_hook",
    hookFlavors: Array.isArray(c.hook_flavors_json) ? [...c.hook_flavors_json] : [],
    characterName: ch.character_name || "",
    speciesName: defaultSpecies,
    className: defaultClass,
    subclassName: ch.subclass_name || "",
    backgroundName: ch.class_resources_json?.background_name || "",
    originFeatName: ch.class_resources_json?.origin_feat_name || "",
    startingLevel: defaultLevel,
    gearCategory: "all",
    statMethod: defaultMethod,
    stats,
    maxHp: Number(ch.max_hp) || (defaultLevel === 3 ? 22 : 12),
    selectedGearAndSpells: parsedSlots,
    characterImageUrl: ch.character_image_url || "",
    characterImageKey: ch.character_image_key || "",
    imageSourceMode: ch.character_image_key ? "browse" : "url",
    ageText: ch.class_resources_json?.age_text || "",
    genderIdentity: ch.gender_identity || "",
    pronouns: ch.pronouns || "",
    backstory: ch.backstory || "",
    combatMode: ws.combat_mode === "turn_by_turn" ? "turn_by_turn" : "narrative",
    progressionMode: ws.progression_mode === "xp" ? "xp" : "milestone",
    diceRollMode: ws.dice_roll_mode === "player_rolls" ? "player_rolls" : "dm_rolls",
    trackEncumbrance: Boolean(ws.track_encumbrance),
    abstractAmmoAndMinorComponents: ws.abstract_ammo_and_minor_components === undefined ? true : Boolean(ws.abstract_ammo_and_minor_components),
    trackEverydayJunk: Boolean(ws.track_everyday_junk)
  };
}

function ensureDraftDefaults() {
  const worlds = state.presets.preset_worlds || [];
  if (!state.draftNew.worldSelection) {
    state.draftNew.worldSelection = worlds[0]?.world_name || "Forgotten Realms";
  }
  state.draftNew.isHomebrew = state.draftNew.worldSelection === "__homebrew__";
  const aps = getFilteredAps(state.draftNew.worldSelection);
  if (state.draftNew.adventurePathKey && !aps.some((a) => a.ap_key === state.draftNew.adventurePathKey)) {
    state.draftNew.adventurePathKey = "";
  }
  if (!state.draftNew.adventurePathKey && state.draftNew.hookMode === "ap_hook") {
    state.draftNew.hookMode = "random_hook";
  }
  if (!state.draftNew.diceRollMode) {
    state.draftNew.diceRollMode = "dm_rolls";
  }
}

async function loadInitial() {
  const pathMatch = window.location.pathname.match(/^\/campaigns\/([^/]+)\/setup$/);
  const queryId = new URLSearchParams(window.location.search).get("campaign_id");
  const targetId = pathMatch?.[1] || queryId;

  const [campRes, presetRes] = await Promise.all([
    fetch(`${API}/campaigns`),
    fetch(`${API}/presets`)
  ]);
  const campJson = await campRes.json();
  const presetJson = await presetRes.json();
  state.campaignsGrouped = campJson.grouped || { active: [], paused: [], archived_and_completed: [] };
  state.presets = presetJson || {
    preset_worlds: [],
    preset_stat_methods: [],
    preset_adventure_paths: [],
    preset_species: [],
    preset_classes: [],
    preset_subclasses: [],
    preset_backgrounds_and_feats: [],
    preset_spells_and_gear: []
  };
  ensureDraftDefaults();

  const totalCampaigns =
    (state.campaignsGrouped.active?.length || 0) +
    (state.campaignsGrouped.paused?.length || 0) +
    (state.campaignsGrouped.archived_and_completed?.length || 0);

  if (targetId) {
    await loadCampaign(targetId, pathMatch ? "setup" : "dashboard");
  } else if (totalCampaigns === 0 && !state.autoOpenedFirstCampaign) {
    state.autoOpenedFirstCampaign = true;
    state.newCampaignOpen = true;
    showOverview();
  } else {
    showOverview();
  }
}

async function loadCampaign(campaignId, targetView = "dashboard") {
  if (state.campaignId !== campaignId || state.view === "overview") resetDashboardNavigation();
  state.campaignId = campaignId;
  state.view = targetView;
  state.validationError = "";
  state.notice = "";
  state.newCampaignOpen = false;
  const res = await fetch(`${API}/campaigns/${encodeURIComponent(campaignId)}`);
  if (!res.ok) {
    state.detail = null;
    showOverview();
    return;
  }
  state.detail = await res.json();
  initSetupFormFromDetail();
  document.getElementById("btn-setup").style.display = "inline-block";
  document.getElementById("btn-dash").style.display = "inline-block";
  render();
}

function showOverview() {
  state.view = "overview";
  state.campaignId = null;
  state.detail = null;
  state.setupForm = null;
  document.getElementById("btn-setup").style.display = "none";
  document.getElementById("btn-dash").style.display = "none";
  fetch(`${API}/campaigns`)
    .then((r) => r.json())
    .then((d) => {
      state.campaignsGrouped = d.grouped || { active: [], paused: [], archived_and_completed: [] };
      render();
    });
}

function openNewCampaignModal() {
  ensureDraftDefaults();
  state.newCampaignOpen = true;
  state.validationError = "";
  if (state.view !== "overview") {
    state.view = "overview";
    state.campaignId = null;
    state.detail = null;
    state.setupForm = null;
    document.getElementById("btn-setup").style.display = "none";
    document.getElementById("btn-dash").style.display = "none";
  }
  render();
}

function closeNewCampaignModal() {
  state.newCampaignOpen = false;
  render();
}

function selectWorldCardByIndex(idx) {
  const worlds = Array.isArray(state.presets?.preset_worlds) ? state.presets.preset_worlds : [];
  const w = worlds[Number(idx)];
  if (!w) return;
  state.draftNew.worldSelection = w.world_name;
  state.draftNew.isHomebrew = false;
  const aps = getFilteredAps(w.world_name);
  if (state.draftNew.adventurePathKey && !aps.some((a) => a.ap_key === state.draftNew.adventurePathKey)) {
    state.draftNew.adventurePathKey = "";
    state.draftNew.hookMode = "random_hook";
  }
  openWorldReader(w.world_key || w.world_name, w.world_name);
}

function onNewWorldChange(val) {
  state.draftNew.worldSelection = val;
  state.draftNew.isHomebrew = val === "__homebrew__";
  if (isHomebrewWorldName(val)) {
    state.draftNew.adventurePathKey = "";
    state.draftNew.hookMode = "random_hook";
    render();
    return;
  }
  const aps = getFilteredAps(val);
  if (state.draftNew.adventurePathKey && !aps.some((a) => a.ap_key === state.draftNew.adventurePathKey)) {
    state.draftNew.adventurePathKey = "";
    state.draftNew.hookMode = "random_hook";
  }
  render();
}

function onNewApChange(apKey) {
  state.draftNew.adventurePathKey = apKey;
  if (!apKey && state.draftNew.hookMode === "ap_hook") {
    state.draftNew.hookMode = "random_hook";
  } else if (apKey) {
    state.draftNew.hookMode = "ap_hook";
  }
  render();
}

function setNewHookMode(mode) {
  if (mode === "ap_hook" && !state.draftNew.adventurePathKey) return;
  state.draftNew.hookMode = mode;
  render();
}

function toggleArrayItem(arr, item) {
  const idx = arr.indexOf(item);
  if (idx >= 0) arr.splice(idx, 1);
  else arr.push(item);
  render();
}

function inventoryEquipNotice(campaignId, kind, message) {
  state.inventoryEquipNotices.set(String(campaignId), { kind, message });
}

async function toggleInventoryEquipped(itemId,nextEquipped) {
  const cid=String(state.campaignId || "");
  const id=String(itemId || "");
  const detail=state.detail;
  if (!cid || !id || String(detail?.campaign?.campaign_id || "") !== cid) return;
  if (state.inventoryEquipPending.has(cid)) return;
  const target=(Array.isArray(detail.inventory_items)?detail.inventory_items:[]).find(it=>String(it.id)===id && String(it.campaign_id)===cid);
  if (!target) {
    inventoryEquipNotice(cid,"warn","That item is no longer in this campaign's inventory. Refresh and try again.");
    render();
    return;
  }
  const desired=Boolean(nextEquipped);
  if (Boolean(target.is_equipped)===desired) return;
  if (desired && Number(target.quantity) <= 0) {
    inventoryEquipNotice(cid,"warn","You cannot equip an item you no longer carry.");
    render();
    return;
  }
  state.inventoryEquipPending.set(cid,id);
  state.inventoryEquipNotices.delete(cid);
  render();
  const route=`${API}/campaigns/${encodeURIComponent(cid)}/inventory`;
  let savedItem=null;
  let saveError="";
  let verifiedRows=null;
  let verificationError="";
  try {
    const resp=await fetch(`${route}/${encodeURIComponent(id)}`, {method:"PUT", headers:{"Content-Type":"application/json"},body:JSON.stringify({is_equipped:desired})});
    const data=await resp.json().catch(()=>({}));
    if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
    const item=data.item;
    if (!item || String(item.id)!==id || String(item.campaign_id)!==cid || item.is_equipped!==desired) throw new Error("The inventory API did not confirm the requested status.");
    savedItem=item;
  } catch (err) { saveError=err?.message || "Inventory update failed."; }
  // Re-read the authoritative inventory even when the write response was lost.
  // A successful PUT alone is not enough to claim it was persisted to the correct item.
  try {
    const resp=await fetch(route,{cache:"no-store"});
    const data=await resp.json().catch(()=>({}));
    if (!resp.ok || !Array.isArray(data.inventory_items)) throw new Error(data.error || `Inventory refresh failed (HTTP ${resp.status}).`);
    if (data.inventory_items.some(it=>String(it.campaign_id)!==cid)) throw new Error("Inventory refresh returned another campaign's item.");
    verifiedRows=data.inventory_items;
  } catch(err) { verificationError=err?.message || "Could not verify the inventory."; }
  const isCurrent=String(state.campaignId || "")===cid && String(state.detail?.campaign?.campaign_id || "")===cid;
  if (isCurrent && verifiedRows) {
    state.detail.inventory_items=verifiedRows;
  } else if (isCurrent && savedItem) {
    state.detail.inventory_items=(state.detail.inventory_items || []).map(it=>String(it.id)===id ? savedItem : it);
  }
  if (verifiedRows) {
    const confirmed=verifiedRows.find(it=>String(it.id)===id);
    if (confirmed && confirmed.is_equipped===desired) {
      inventoryEquipNotice(cid,"ok",`${confirmed.item_name || target.item_name} ${desired ? "equipped" : "unequipped"}.`);
    } else {
      inventoryEquipNotice(cid,"warn",`Couldn't ${desired ? "equip" : "unequip"} ${target.item_name}. ${saveError || "The saved inventory does not match the requested status."}`);
    }
  } else if (savedItem) {
    inventoryEquipNotice(cid,"warn",`${target.item_name}: update acknowledged, but inventory readback could not be verified. Refresh to confirm.`);
  } else {
    inventoryEquipNotice(cid,"warn",`Couldn't confirm ${desired ? "equipping" : "unequipping"} ${target.item_name}. ${saveError || verificationError || "Refresh and try again."}`);
  }
  state.inventoryEquipPending.delete(cid);
  if (isCurrent) render();
}

function setNewDiceMode(mode) {
  state.draftNew.diceRollMode = mode === "player_rolls" ? "player_rolls" : "dm_rolls";
  render();
}

function getApHookOptions(chosenAp) {
  if (!chosenAp) return [];
  const title = String(chosenAp.ap_title || "Adventure Path").trim();
  const baseHook = String(chosenAp.default_hook || `${title} opening hook.`).trim();
  const key = `${chosenAp.ap_key || ""} ${title}`.toLowerCase();
  const options = [
    {
      id: "default",
      label: "Primary Opening Hook",
      text: baseHook
    }
  ];

  if (key.includes("strixhaven")) {
    options.push(
      {
        id: "college_intro",
        label: "College Orientation & Clubs",
        text: "Arrival at Strixhaven's Biblioplex sparks a campus-wide rivalry between colleges while an extracurricular club uncovers a strange arcane leak."
      },
      {
        id: "faculty_summons",
        label: "Faculty Detention / Mystery",
        text: "A late-night study session in the study halls goes sideways, leaving the party with a dean's sealed dossier and an exam-week deadline."
      }
    );
  } else if (key.includes("witchlight") || key.includes("feywild") || key.includes("prismeer")) {
    options.push(
      {
        id: "lost_things",
        label: "Lost Things (Classic Hook)",
        text: "Years ago as children, the party visited the Witchlight Carnival and lost something precious—now it has returned to reclaim what was taken."
      },
      {
        id: "warlocks_quest",
        label: "Warlock's Quest (Classic Hook)",
        text: "A mysterious patron dispatches the party into the Witchlight Carnival to recover a missing archfey heirloom before rival brokers intervene."
      },
      {
        id: "carnival_ticket",
        label: "Stolen Keepsake Bargain",
        text: "A carnival barker trades a glowing ticket for an oath—pulling the party straight into Prismeer's shifting domains."
      },
      {
        id: "domain_rift",
        label: "Twilight Mirror Crossing",
        text: "A hall-of-mirrors shortcut across the Witchlight Carnival deposits the party between rival archfey courts with no clear exit."
      }
    );
  } else if (key.includes("strahd") || key.includes("ravenloft") || key.includes("mistbound")) {
    options.push(
      {
        id: "tarokka_reading",
        label: "Madam Eva's Tarokka Reading",
        text: "A lantern-lit reading binds the party's fates to three Barovian relics before the Mists close tighter around the valley."
      },
      {
        id: "buried_letter",
        label: "Buried Burgomaster's Plea",
        text: "A blood-sealed letter pulled from a courier's satchel begs the party to escort a noble heir past the gates before nightfall."
      }
    );
  } else if (key.includes("avernus") || key.includes("nine_hells") || key.includes("tiamat")) {
    options.push(
      {
        id: "hellrider_convoy",
        label: "Hellrider Convoy Ambush",
        text: "Infernal war-machines hijack a refuge convoy, forcing the party to bargain with devils or salvage a soul-coin engine."
      },
      {
        id: "council_conclave",
        label: "High Council Accord",
        text: "Rival factions summon the party to a tense war council where every alliance demands a draconic or infernal concession."
      }
    );
  } else if (key.includes("dragon_heist") || key.includes("vault_of_dragons") || key.includes("golden_vault") || key.includes("heist")) {
    options.push(
      {
        id: "syndicate_double_cross",
        label: "Syndicate Double-Cross",
        text: "Two rival crews hire the party for the same vault job—turning a tavern ledger into a high-wire urban standoff."
      },
      {
        id: "gala_infiltration",
        label: "Gala Ward Blackout",
        text: "A masked benefactor schedules the heist during a brief arcane ward drop, leaving minutes to crack the inner lockbox."
      }
    );
  } else if (key.includes("frostmaiden") || key.includes("icewind") || key.includes("dark_sun") || key.includes("athas") || key.includes("out_of_the_abyss") || key.includes("underdark")) {
    options.push(
      {
        id: "ration_crisis",
        label: "Supply & Ration Crisis",
        text: "A blizzard, silt-storm, or cavern collapse severs trade routes—turning every torch, water skin, and safe camp into leverage."
      },
      {
        id: "prison_break_pact",
        label: "Desperate Pact Escape",
        text: "Captors and rivals fracture in the dark, offering a risky shortcut out if the party accepts a lingering price."
      }
    );
  } else if (key.includes("netherdeep") || key.includes("exandria") || key.includes("wildemount")) {
    options.push(
      {
        id: "rival_party_draft",
        label: "Rival Adventurer Draft",
        text: "A charismatic rival crew claims the same relic contract in public—sparking a tournament-to-ruins rivalry across Exandria."
      },
      {
        id: "ruidium_whisper",
        label: "Ruidium Resonance Lead",
        text: "A crimson shard hums in response to a party member's backstory, drawing Cobalt Soul and syndicate eyes at once."
      }
    );
  } else if (key.includes("eberron") || key.includes("sharn") || key.includes("lightning_rail") || key.includes("artificers")) {
    options.push(
      {
        id: "manifest_heist",
        label: "Forged House Manifest",
        text: "A courier drops a dragonmarked manifest linking a lightning-rail derailment to a rogue artificer enclave."
      },
      {
        id: "sky_dock_sabotage",
        label: "Sky-Dock Sabotage",
        text: "Elemental conduits flare across the towers just as rival houses blame each other for an impending treaty breach."
      }
    );
  } else if (key.includes("planescape") || key.includes("sigil") || key.includes("fortunes_wheel") || key.includes("infinite_staircase") || key.includes("vecna") || key.includes("radiant_citadel") || key.includes("spelljammer") || key.includes("astral")) {
    options.push(
      {
        id: "portal_key_paradox",
        label: "Unstable Portal Key",
        text: "A stolen key opens onto a shifting threshold where faction brokers, dead-god echoes, and rival travelers collide."
      },
      {
        id: "echo_convergence",
        label: "Multiversal Echo Convergence",
        text: "Fragments of prior timelines bleed into the opening scene, forcing the party to decide which version of events to trust."
      }
    );
  } else if (key.includes("drakkenheim") || key.includes("grim_hollow") || key.includes("bleak_march")) {
    options.push(
      {
        id: "quarantine_breach",
        label: "Quarantine Breach & Clocks",
        text: "A contaminated relic slips past the cordon while five factions race to claim the ruins before nightfall."
      },
      {
        id: "oath_of_scars",
        label: "Oath Under Scrutiny",
        text: "An inquisitor or patron demands proof of loyalty in a haunted border town where every cure carries a cost."
      }
    );
  } else if (key.includes("dragonlance") || key.includes("krynn") || key.includes("saltmarsh") || key.includes("tiamat")) {
    options.push(
      {
        id: "warfront_dispatch",
        label: "Warfront Dispatch",
        text: "Border scouts bring word of an impending muster—giving the party a narrow window to fortify allies or strike first."
      },
      {
        id: "charter_of_oaths",
        label: "Charter of Rival Oaths",
        text: "Competing orders offer conflicting mandates for the same crisis, testing honor against survival."
      }
    );
  } else {
    options.push(
      {
        id: "faction_insider",
        label: "Faction Broker Angle",
        text: `Before ${title} formally begins, a local patron slips the party an encrypted charter pointing to the real power behind the opening threat.`
      },
      {
        id: "cold_open",
        label: "In Media Res Escalation",
        text: `Skip the tavern preamble—the opening crisis of ${title} is already unfolding in the streets and demands immediate 5.5e action.`
      }
    );
  }
  return options;
}

function buildAutoCampaignTitle(d, chosenAp, chosenSetting) {
  if (chosenAp && chosenAp.ap_title) {
    return String(chosenAp.ap_title).trim();
  }
  const cleanSetting = String(chosenSetting || "Homebrew World").replace(/\s*\([^)]*\)\s*/g, "").trim() || "Homebrew World";
  const flavors = Array.isArray(d?.worldFlavors) && d.worldFlavors.length
    ? d.worldFlavors
    : (Array.isArray(d?.hookFlavors) ? d.hookFlavors : []);
  if (flavors.length) {
    const label = flavors.slice(0, 2).map((t) => String(t).replace(/[-_]+/g, " ").replace(/\b\w/g, (m) => m.toUpperCase())).join(" & ");
    return `${cleanSetting}: ${label} Chronicles`;
  }
  if (d?.isHomebrew) {
    return `${cleanSetting} Chronicles`;
  }
  return `${cleanSetting} — Frontier Chronicle`;
}

async function submitNewCampaign() {
  ensureDraftDefaults();
  const d = state.draftNew;
  const hbNameInput = document.getElementById("nw-hb-name");
  const hbSumInput = document.getElementById("nw-hb-summary");
  const hbImgInput = document.getElementById("nw-hb-image-url");
  if (hbNameInput) d.homebrewName = hbNameInput.value.trim();
  if (hbSumInput) d.homebrewSummary = hbSumInput.value.trim();
  if (hbImgInput) d.homebrewImageUrl = hbImgInput.value.trim();

  const chosenSetting = d.isHomebrew
    ? (d.homebrewName || "Homebrew World")
    : d.worldSelection;

  const aps = state.presets.preset_adventure_paths || [];
  const chosenAp = aps.find((a) => a.ap_key === d.adventurePathKey) || null;
  const apHookOpts = getApHookOptions(chosenAp);
  const selectedApHook = apHookOpts[Number(d.apHookOptionIndex) || 0] || apHookOpts[0] || null;
  const autoCampaignTitle = buildAutoCampaignTitle(d, chosenAp, chosenSetting);

  const computedHook = (d.hookMode === "ap_hook" && chosenAp)
    ? (selectedApHook?.text || chosenAp.default_hook || `${chosenAp.ap_title} opening hook.`)
    : `Random 5.5e hook in ${chosenSetting}${d.hookFlavors.length ? ` with ${d.hookFlavors.join(" + ")} themes` : " with varied 5.5e themes"}.`;

  const rawHbImg = String(d.homebrewImageUrl || "").trim();
  const safeHbImg = rawHbImg && (rawHbImg.startsWith("https://") || rawHbImg.startsWith("http://") || rawHbImg.startsWith("/") || rawHbImg.startsWith("data:image/"))
    ? rawHbImg
    : "/worlds/homebrew-default.webp";

  const res = await fetch(`${API}/campaigns`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      campaign_name: autoCampaignTitle,
      setting_name: chosenSetting,
      upscaling_mode: "builtin_5e_to_55e",
      adventure_tier: d.adventureTier || "standard_fantasy",
      adventure_path_key: chosenAp ? chosenAp.ap_key : null,
      adventure_path_title: chosenAp ? chosenAp.ap_title : null,
      hook_mode: chosenAp && d.hookMode === "ap_hook" ? "ap_hook" : "random_hook",
      hook_flavors_json: d.hookFlavors,
      world_flavors_json: d.isHomebrew ? d.worldFlavors : [],
      adventure_hook: computedHook,
      is_homebrew: Boolean(d.isHomebrew),
      save_homebrew_world: Boolean(d.isHomebrew && d.saveHomebrewWorld && d.homebrewName),
      homebrew_summary: d.homebrewSummary || null,
      homebrew_image_url: d.isHomebrew ? safeHbImg : null,
      dice_roll_mode: d.diceRollMode || "dm_rolls",
      combat_mode: d.combatMode || "narrative",
      progression_mode: d.progressionMode || "milestone"
    })
  });
  const data = await res.json();
  if (data.campaign?.campaign_id) {
    state.newCampaignOpen = false;
    history.pushState({}, "", `/campaigns/${encodeURIComponent(data.campaign.campaign_id)}/setup`);
    await loadCampaign(data.campaign.campaign_id, "setup");
  }
}

function renderNewCampaignPanel() {
  if (!state.newCampaignOpen) return "";
  ensureDraftDefaults();
  const d = state.draftNew;
  const worlds = state.presets.preset_worlds || [];
  const worldOptionsHtml = [
    ...worlds.map((w) =>
      `<option value="${esc(w.world_name)}" ${!d.isHomebrew && d.worldSelection === w.world_name ? "selected" : ""}>${esc(w.world_name)}${w.is_custom_homebrew ? " (Saved Homebrew)" : ""}</option>`
    ),
    `<option value="__homebrew__" ${d.isHomebrew ? "selected" : ""}>Homebrew (Create New World)</option>`
  ].join("");

  const descriptor = d.isHomebrew
    ? {
        summary: "Design a fresh homebrew setting and save it to your permanent worlds list so it stays ready across future campaigns.",
        tags: ["homebrew", "custom-world"]
      }
    : getWorldDescriptor(d.worldSelection);

  const aps = getFilteredAps(d.worldSelection);
  const apOptionsHtml = [
    `<option value="" ${!d.adventurePathKey ? "selected" : ""}>None (Open World / Sandbox)</option>`,
    ...aps.map((ap) =>
      `<option value="${esc(ap.ap_key)}" ${d.adventurePathKey === ap.ap_key ? "selected" : ""}>${esc(ap.ap_title)}${ap.is_legacy_upscaled ? " · 5.5e Upscaled" : ""}</option>`
    )
  ].join("");

  const hasAp = Boolean(d.adventurePathKey);
  const showHookFlavors = !hasAp || d.hookMode === "random_hook";
  const activeTab = state.newCampaignTab || "world";

  const linkedApCardsHtml = aps.length ? `
    <div class="field" style="margin-top:4px;">
      <label>Adventure Paths in This World (Click a card to select it)</label>
      <div class="visual-card-grid">
        <button type="button" class="visual-card ${!d.adventurePathKey ? "selected" : ""}" onclick="onNewApChange('')">
          <div class="visual-card-head">
            ${renderArtThumb("", "Sandbox", "world", "sm")}
            <div>
              <div class="visual-card-title">None (Open World / Sandbox)</div>
              <div class="visual-card-sub">Freeform exploration driven by DM hooks.</div>
            </div>
          </div>
          <div class="visual-card-meta"><span class="badge ok">Sandbox</span></div>
        </button>
        ${aps.map((ap) => {
          const isPicked = d.adventurePathKey === ap.ap_key;
          const tags = Array.isArray(ap.theme_tags_json) ? ap.theme_tags_json : [];
          return `
            <button type="button" class="visual-card ${isPicked ? "selected" : ""}" onclick="onNewApChange('${esc(ap.ap_key)}')">
              <div class="visual-card-head">
                ${renderArtThumb("", ap.ap_title, "ap", "sm")}
                <div class="visual-card-title">${esc(ap.ap_title)}</div>
              </div>
              <div class="visual-card-sub">${esc(ap.summary || "")}</div>
              <div class="visual-card-meta">
                ${ap.is_legacy_upscaled ? `<span class="badge warn">5.5e Upscaled</span>` : `<span class="badge ok">5.5e Ready</span>`}
                ${tags.slice(0, 2).map((tg) => `<span class="badge">${esc(tg)}</span>`).join("")}
              </div>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  ` : `<div class="tile-sub" style="margin-bottom:10px;">No preset Adventure Paths are tied to this world yet—use Open World / Sandbox or Random Hook to start right away.</div>`;

  function renderWorldDrawer(title, summary, tags, worldKey) {
    const isHomebrewDrawer = worldKey === "homebrew";
    const worldMeta = (state.presets?.preset_worlds || []).find(
      (w) => (w.world_key && String(w.world_key).toLowerCase() === String(worldKey || "").toLowerCase())
        || (w.world_name && w.world_name.toLowerCase() === String(title || "").toLowerCase())
    );
    const isCustomHomebrew = Boolean(isHomebrewDrawer || worldMeta?.is_custom_homebrew);
    const isTalDorei = String(worldKey || title || "").toLowerCase().includes("tal_dorei")
      || String(title || "").toLowerCase().includes("tal'dorei");
    const isExandria = String(worldKey || title || "").toLowerCase().includes("exandria")
      || String(title || "").toLowerCase().includes("exandria");
    const isWildemount = String(worldKey || title || "").toLowerCase().includes("wildemount")
      || String(title || "").toLowerCase().includes("wildemount");
    const editionLabel = isCustomHomebrew
      ? "Homebrew Edition · Dust Jacket"
      : "5.5e World Atlas · Dust Jacket";

    const drawerAps = (isTalDorei || isExandria || isWildemount)
      ? (state.presets?.preset_adventure_paths || []).filter((ap) => {
          const wk = String(ap.world_key || "").toLowerCase();
          const slug = String(ap.ap_key || "").toLowerCase();
          return wk === "exandria" || wk === "tal_dorei" || wk === "wildemount" || slug.includes("netherdeep") || slug.includes("wildemount") || slug.includes("tal_dorei");
        })
      : aps;

    const apLinksHtml = isCustomHomebrew
      ? `<div class="tile-sub" style="color:var(--text);">Homebrew worlds do not attach preset Adventure Paths—adventures are DM-generated around your selected world themes.</div>`
      : (drawerAps.length
          ? `<div style="display:flex; flex-direction:column; gap:8px;">
              ${drawerAps.map((ap) => {
                const lvlText = ap.level_range || (ap.min_level && ap.max_level ? `Lv ${ap.min_level}–${ap.max_level}` : "");
                const apBlurb = ap.summary || ap.default_hook || "Campaign arc ready for 5.5e play.";
                return `
                  <div style="padding:10px 12px; border-radius:10px; background:rgba(255,255,255,0.03); border:1px solid rgba(212,175,55,0.18);">
                    <div class="row" style="justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                      <button type="button" class="link-btn" style="font-weight:700; text-align:left;" onclick="event.stopPropagation(); openApReader('${esc(ap.ap_key)}');">
                        ${esc(ap.ap_title)} →
                      </button>
                      <div class="row" style="gap:6px;">
                        ${lvlText ? `<span class="badge info">${esc(lvlText)}</span>` : ""}
                        <span class="badge ${ap.is_legacy_upscaled ? "warn" : "ok"}">${ap.is_legacy_upscaled ? "5.5e Upscaled" : "5.5e Ready"}</span>
                      </div>
                    </div>
                    <div class="tile-sub" style="color:var(--text); margin-top:6px; line-height:1.45;">${esc(apBlurb)}</div>
                  </div>
                `;
              }).join("")}
            </div>`
          : `<div class="tile-sub" style="color:var(--text);">No preset Adventure Paths are tied to this world yet—use Open World / Sandbox for DM-generated hooks.</div>`);

    const worldHighlights = Array.isArray(worldMeta?.tone_tags_json) && worldMeta.tone_tags_json.length
      ? worldMeta.tone_tags_json
      : tags;

    const loreNotesHtml = isTalDorei
      ? `
        <div class="world-banner-lore" style="margin-top:12px; padding-bottom:12px; border-bottom:1px solid rgba(212,175,55,0.22); display:flex; flex-direction:column; gap:6px;">
          <div><strong style="color:var(--text);">Landmarks &amp; Capitals:</strong> Emon (Tal'Dorei Council), Whitestone (Sun Tree &amp; de Rolo keep), Westruun, Kraghammer, and the Ashkeeper Peaks.</div>
          <div><strong style="color:var(--text);">Post-Conclave Era:</strong> Rebuilding after the Chroma Conclave's devastation—political intrigue, faction treaties, and lingering draconic scars shape every border.</div>
          <div><strong style="color:var(--text);">Magic &amp; Faith:</strong> High fantasy with active arcane orders, residuum/vestige lore, and the Prime Deities alongside Betrayer whispers.</div>
        </div>
      `
      : (isExandria
        ? `
          <div class="world-banner-lore" style="margin-top:12px; padding-bottom:12px; border-bottom:1px solid rgba(212,175,55,0.22); display:flex; flex-direction:column; gap:6px;">
            <div><strong style="color:var(--text);">Continents &amp; Realms:</strong> Tal'Dorei, Wildemount, Issylra, and Marquet—spanning republic councils, Dwendalian/Kryn borders, and ancient ruins.</div>
            <div><strong style="color:var(--text);">Calamity Legacy:</strong> Ages of titan warfare and arcane fallout left Vestiges of Divergence, residuum sites, and contested histories.</div>
            <div><strong style="color:var(--text);">Pantheon &amp; Tone:</strong> Character-driven high fantasy where Prime Deities, Betrayer Gods, and mortal factions collide.</div>
          </div>
        `
        : (isWildemount
          ? `
            <div class="world-banner-lore" style="margin-top:12px; padding-bottom:12px; border-bottom:1px solid rgba(212,175,55,0.22); display:flex; flex-direction:column; gap:6px;">
              <div><strong style="color:var(--text);">Regions &amp; Powers:</strong> The Dwendalian Empire, Kryn Dynasty of Xhorhas, Menagerie Coast, and the Greying Wildlands.</div>
              <div><strong style="color:var(--text);">Cold War &amp; Dunamis:</strong> Fragile truces, espionage, and Luxon beacon magic fuel cross-border intrigue.</div>
            </div>
          `
          : ""));

    const expandToDustJacketBlurb = (rawText, worldKeyVal, titleVal, isHb) => {
      const base = String(rawText || "").trim();
      const key = String(worldKeyVal || titleVal || "").toLowerCase();
      if (isHb || key.includes("homebrew")) {
        const prefix = base || "A bespoke setting shaped by your table's alliances, ruins, and factions.";
        return `${prefix} Because this world is homebrew, there are no fixed adventure-path rails—the DM weaves arcs, NPC rivalries, and escalating threats directly from your chosen themes. Every tavern rumor, frontier border, and relic hunt stays adaptable to your party's decisions.`;
      }
      if (key.includes("tal_dorei") || key.includes("tal'dorei")) {
        return "Verdant valleys, republic politics, and lingering draconic scars stretch across Emon, Whitestone, and the Ashkeeper Peaks. Years after the Chroma Conclave's fall, fragile treaties, old noble debts, and resurgent cults turn every road into a political or monster-hunting gamble. Arcane academies and Vestige rumors keep ambitions high from quiet border towns to the highest councils.";
      }
      if (key.includes("exandria")) {
        return "Character-driven high fantasy shaped by ancient calamities, shifting borders, arcane academies, and living pantheons. Across continents like Tal'Dorei, Wildemount, Issylra, and Marquet, mortal ambitions collide with lingering titan scars, residuum sites, and contested relics. Prime Deities and Betrayer whispers still tug at both kings and outcasts.";
      }
      if (key.includes("wildemount")) {
        return "Cold-war tension between the Dwendalian Empire and the Kryn Dynasty hangs over frozen crags, border fortresses, and bustling ports. Spies, Luxon beacons, and dunamancy experiments blur the line between peacekeepers and saboteurs. Out on the Menagerie Coast and Greying Wildlands, privateers and ruin-seekers carve out fortunes between empires.";
      }
      if (key.includes("dark_sun") || key.includes("athas")) {
        return "Brutal desert survival on a sun-scorched world where metal is rarer than blood and every drop of water is contested. Sorcerer-kings rule city-states from obsidian ziggurats while defilers ash the soil and psionics fill the silence left by dead gods. Survival here demands grit, rationing, and uneasy alliances.";
      }
      if (key.includes("ravenloft") || key.includes("barovia")) {
        return "Gothic horror domains ruled by tragic, monstrous darklords where mist seals the borders and escapes rarely stay permanent. Every lantern-lit village hides old bloodlines, paranoia, and bargains that cost more than gold. Hope survives as flickering candles pushed back by encroaching dread.";
      }
      if (key.includes("eberron")) {
        return "Magitech noir and post-war intrigue where lightning rails, airships, and dragonmarked houses power everyday civilization. Beneath the brass-and-lantern sheen of Sharn and Breland, treaty-breakers, warforged veterans, and espionage syndicates fight a quieter Second War. Cleverness and leverage often beat brute force.";
      }
      if (key.includes("greyhawk")) {
        return "Classic sword-and-sorcery fantasy across the Flanaess, where rival duchies, mercenaries, and independent city-states guard uneasy borders. Ancient tombs, archmage towers, and forgotten temples sit just beyond the trade lanes. Politics and dungeon-delving stay tightly braided from the Free City outward.";
      }
      if (key.includes("grim_hollow") || key.includes("etharis")) {
        return "Grim-dark survival across haunted moorlands and fractured principalities where transformations, curses, and moral compromises define the road. Institutions are brittle or corrupt, leaving ordinary folk to rely on hard-won steel and desperate oaths. Every victory leaves a mark on the people who survive it.";
      }
      if (key.includes("drakkenheim")) {
        return "A ruined gothic cathedral city haunted by haze, delerium mutations, and rival factions scrambling for control of the crater. Five major powers—from monastic orders to royal claimants—turn every street into a three-way standoff. Fortune and madness share the exact same fallout zone.";
      }
      const fallbackSentence = base || "An established 5.5e campaign world rich with regional factions, ancient ruins, and competing agendas.";
      return `${fallbackSentence} Rival powers, shifting borders, and whispered prophecies give your table immediate stakes from session one. Whether you chase vault secrets or broker alliances, every choice echoes across the map.`;
    };

    const jacketBlurb = expandToDustJacketBlurb(summary, worldKey, title, isCustomHomebrew);
    const popupKey = worldKey || title;

    return `
      <div class="world-inline-drawer" style="border-left:3px solid var(--accent); background:linear-gradient(180deg, rgba(26,30,41,0.98), rgba(13,16,23,0.99)); box-shadow:0 16px 36px rgba(0,0,0,0.44);">
        ${renderWorldHeroArt(popupKey, title)}
        <div class="world-banner-body" style="padding:18px 20px;">
          <div class="row" style="justify-content:space-between; align-items:flex-start; gap:10px;">
            <div>
              <div class="tile-sub" style="letter-spacing:0.14em; text-transform:uppercase; font-size:0.72rem; color:var(--accent);">${esc(editionLabel)}</div>
              <div style="font-family:'Cinzel',Georgia,serif; font-weight:700; font-size:1.25rem; margin-top:2px;">${esc(title)}</div>
            </div>
            <div class="row" style="gap:6px;">
              <button type="button" class="filter-chip" onclick="event.stopPropagation(); openWorldReader('${esc(popupKey)}', '${esc(title)}');">Pop Up ↗</button>
              <button type="button" class="filter-chip active" onclick="event.stopPropagation(); state.worldBannerExpanded=false; render();">Collapse ▲</button>
            </div>
          </div>
          <div class="tile-sub" style="color:var(--text); margin-top:10px; font-style:italic; line-height:1.6;">“${esc(jacketBlurb)}”</div>
          <div class="row" style="gap:6px; margin-top:10px; flex-wrap:wrap;">
            ${worldHighlights.map((t) => `<span class="badge info">${esc(t)}</span>`).join("")}
          </div>
          ${loreNotesHtml}
          <div class="world-banner-lore" style="margin-top:14px; padding-top:12px; border-top:1px solid rgba(212,175,55,0.24);">
            <div style="font-family:'Cinzel',Georgia,serif; font-size:0.86rem; letter-spacing:0.06em; text-transform:uppercase; color:var(--accent); margin-bottom:8px;">Inside This World</div>
            ${apLinksHtml}
          </div>
        </div>
      </div>
    `;
  }

  const worldCatTab = state.worldCategoryTab || "all";
  const worldCategories = [
    ["all", "All", worlds.length],
    ["established_5e", "Established", worlds.filter((w) => !w.is_custom_homebrew && w.world_category === "established_5e").length],
    ["expanded_5e", "Expanded", worlds.filter((w) => !w.is_custom_homebrew && w.world_category === "expanded_5e").length],
    ["third_party_5e", "Third-Party", worlds.filter((w) => !w.is_custom_homebrew && w.world_category === "third_party_5e").length],
    ["homebrew", "Homebrew", worlds.filter((w) => Boolean(w.is_custom_homebrew) || w.world_category === "custom_homebrew").length + 1]
  ];
  const filteredWorlds = worlds.filter((w) => {
    const isHb = Boolean(w.is_custom_homebrew) || w.world_category === "custom_homebrew";
    if (worldCatTab === "homebrew") return isHb;
    if (worldCatTab === "all") return true;
    return !isHb && w.world_category === worldCatTab;
  });
  const worldTabHtml = `
    <div class="row" style="gap:6px; flex-wrap:wrap; margin-bottom:10px;">
      ${worldCategories.map(([k, lbl, cnt]) => {
        const active = worldCatTab === k;
        return `<button type="button" class="subtab-btn ${active ? "active" : ""}" style="cursor:pointer;" onclick="state.worldCategoryTab='${k}'; render();">${esc(lbl)} <span class="badge" style="margin-left:4px;">${cnt}</span></button>`;
      }).join("")}
    </div>
    <div class="world-card-grid">
      ${filteredWorlds.map((w) => {
        const idx = worlds.indexOf(w);
        const picked = !d.isHomebrew && d.worldSelection === w.world_name;
        const tags = Array.isArray(w.tone_tags_json) ? w.tone_tags_json : [];
        const primaryTheme = tags[0] || "5.5e";
        const extraTagBadges = tags.slice(1, 3).map((tg) => `<span class="badge">${esc(tg)}</span>`).join(" ");
        return `
          <button type="button" class="world-card-h ${picked ? "selected" : ""}" data-world-idx="${idx}" onclick="selectWorldCardByIndex(${idx});">
            ${renderArtThumb("", w.world_name, "world", "sm")}
            <div class="world-card-h-body">
              <div class="world-card-h-title">${esc(w.world_name)}</div>
              <div class="world-card-h-sub">${esc(w.summary || (w.is_custom_homebrew ? "Homebrew" : "5.5e Setting"))}</div>
              ${w.is_custom_homebrew ? `<div style="margin-top:4px; display:flex; flex-wrap:wrap; gap:4px;"><span class="badge warn">Homebrew</span>${extraTagBadges}</div>` : ""}
            </div>
            <div class="world-card-h-meta">
              <span class="badge info">${esc(primaryTheme)}</span>
              <span class="badge">Lore ↗</span>
            </div>
          </button>
        `;
      }).join("")}
      ${(worldCatTab === "all" || worldCatTab === "homebrew") ? `
      <button type="button" class="world-card-h ${d.isHomebrew ? "selected" : ""}" onclick="state.draftNew.worldSelection='__homebrew__'; state.draftNew.isHomebrew=true; state.draftNew.adventurePathKey=''; state.draftNew.hookMode='random_hook'; openWorldReader('homebrew', d.homebrewName || 'Homebrew World');">
        ${renderArtThumb("", "Homebrew", "homebrew", "sm")}
        <div class="world-card-h-body">
          <div class="world-card-h-title">Homebrew World</div>
          ${d.isHomebrew && d.worldFlavors?.length ? `<div style="margin-top:4px; display:flex; flex-wrap:wrap; gap:4px;">${d.worldFlavors.slice(0, 3).map((tg) => `<span class="badge">${esc(tg)}</span>`).join("")}</div>` : ""}
          <div class="world-card-h-sub" style="margin-top:4px;">Homebrew · Create &amp; save a new setting with themes to your worlds list</div>
        </div>
        <div class="world-card-h-meta">
          <span class="badge warn">Homebrew</span>
          <span class="badge">Lore ↗</span>
        </div>
      </button>` : ""}
    </div>

    ${d.isHomebrew ? `
      <div class="card" style="background:var(--surface-2);">
        <h3>Homebrew World Details &amp; Theme Checkboxes</h3>
        <div class="row">
          <div class="field">
            <label>Homebrew World Name</label>
            <input id="nw-hb-name" value="${esc(d.homebrewName)}" placeholder="e.g. Shattered Spires of Aetheria" />
          </div>
          <div class="field">
            <label>Short Setting Note (1–2 sentences)</label>
            <input id="nw-hb-summary" value="${esc(d.homebrewSummary)}" placeholder="Sky-bound city-states and clockwork skyships..." />
          </div>
        </div>
        <div class="row">
          <div class="field">
            <label>World Image Option (Optional)</label>
            <div class="row" style="gap:8px; align-items:center;">
              <input id="nw-hb-image-url" value="${esc(d.homebrewImageUrl || "")}" placeholder="https://... or /worlds/aetheris-spires.webp (defaults to homebrew art)" />
              <button type="button" onclick="state.draftNew.homebrewImageUrl=''; render();">Use Default</button>
            </div>
            <div class="tile-sub" style="margin-top:4px;">Leave blank to use the default homebrew artwork (<code>/worlds/homebrew-default.webp</code>).</div>
          </div>
        </div>
        <label>Select Homebrew Themes (Check all that fit)</label>
        <div class="checkbox-grid">
          ${HOMEBREW_THEME_OPTIONS.map((theme) => {
            const checked = d.worldFlavors.includes(theme);
            return `<label class="check-chip"><input type="checkbox" ${checked ? "checked" : ""} onchange="toggleArrayItem(state.draftNew.worldFlavors, '${esc(theme)}')" /> ${esc(theme)}</label>`;
          }).join("")}
        </div>
      </div>
    ` : ""}
    <div class="row" style="justify-content:flex-end;">
      <button class="primary" onclick="state.newCampaignTab='ap'; render();">Next: Adventure Path &amp; Hook →</button>
    </div>
  `;

  const apTabHtml = `
    ${linkedApCardsHtml}
    <div class="row" style="justify-content:space-between;">
      <button onclick="state.newCampaignTab='world'; render();">← Back to World</button>
      <button class="primary" onclick="state.newCampaignTab='hook'; render();">Next: Hook &amp; Tone →</button>
    </div>
  `;

  const hookTabHtml = `
    ${(() => {
      const settingRules = getSettingCustomRules(d.isHomebrew ? d.homebrewName : d.worldSelection, d.adventurePathKey);
      if (!settingRules) return "";
      return `
        <div class="descriptor-box" style="margin-bottom:12px;">
          <div style="font-weight:700; margin-bottom:4px;">${esc(settingRules.label)}</div>
          <ul style="margin:0; padding-left:18px; line-height:1.5;">
            ${settingRules.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </div>
      `;
    })()}
    <div class="field">
      <label>Hook Mode (No manual custom hook typing)</label>
      <div class="visual-card-grid">
        ${hasAp ? `
          <button type="button" class="visual-card ${d.hookMode === "ap_hook" ? "selected" : ""}" onclick="setNewHookMode('ap_hook')">
            <div class="visual-card-title">AP Hook</div>
            <div class="visual-card-sub">Launch straight into the selected Adventure Path's opening premise.</div>
          </button>
        ` : ""}
        <button type="button" class="visual-card ${(!hasAp || d.hookMode === "random_hook") ? "selected" : ""}" onclick="setNewHookMode('random_hook')">
          <div class="visual-card-title">Random Hook</div>
          <div class="visual-card-sub">Generate a dynamic opening hook blended with your selected flavors.</div>
        </button>
      </div>
      ${(() => {
        const chosenAp = (state.presets.preset_adventure_paths || []).find((a) => a.ap_key === d.adventurePathKey) || null;
        const apHookOpts = getApHookOptions(chosenAp);
        const activeHookIdx = Number(d.apHookOptionIndex) || 0;
        if (hasAp && d.hookMode === "ap_hook" && apHookOpts.length > 1) {
          return `
            <div style="margin-top:10px;">
              <label>AP Hook Options (Pick an opening angle)</label>
              <div class="visual-card-grid">
                ${apHookOpts.map((opt, idx) => `
                  <button type="button" class="visual-card ${idx === activeHookIdx ? "selected" : ""}" onclick="state.draftNew.apHookOptionIndex=${idx}; render();">
                    <div class="visual-card-title">${esc(opt.label)}</div>
                    <div class="visual-card-sub">${esc(opt.text)}</div>
                  </button>
                `).join("")}
              </div>
            </div>
          `;
        }
        return showHookFlavors
          ? `
            <label>Random Hook Flavor Options (Check one or more)</label>
            <div class="checkbox-grid">
              ${FLAVOR_OPTIONS.map((flavor) => {
                const checked = d.hookFlavors.includes(flavor);
                return `<label class="check-chip"><input type="checkbox" ${checked ? "checked" : ""} onchange="toggleArrayItem(state.draftNew.hookFlavors, '${esc(flavor)}')" /> ${esc(flavor)}</label>`;
              }).join("")}
            </div>
          `
          : `<div class="tile-sub">Using the selected Adventure Path hook. Switch to Random Hook above to pick flavor checkboxes.</div>`;
      })()}
    </div>

    <div class="field">
      <label>Adventure Style / Power Tone</label>
      <div class="visual-card-grid">
        ${[
          ["standard_fantasy", "Standard Fantasy", "Balanced 5.5e point-buy and core hero progression."],
          ["high_fantasy", "High Fantasy", "Elevated baseline stats and heroic set-piece scale."],
          ["epic_fantasy", "Epic Fantasy", "Mythic power budgets and larger-than-life stakes."]
        ].map(([k, title, sub]) => `
          <button type="button" class="visual-card ${d.adventureTier === k ? "selected" : ""}" onclick="state.draftNew.adventureTier='${k}'; render();">
            <div class="visual-card-title">${title}</div>
            <div class="visual-card-sub">${sub}</div>
          </button>
        `).join("")}
      </div>
    </div>

    <div class="row" style="justify-content:space-between;">
      <button onclick="state.newCampaignTab='ap'; render();">← Back to Adventure Path</button>
      <button class="primary" onclick="state.newCampaignTab='rules'; render();">Next: Roll Mode &amp; Create →</button>
    </div>
  `;

  const rulesTabHtml = `
    <div class="field">
      <label>DM Prompt &amp; Roll Mode (Defaults to DM Prompt)</label>
      <div class="visual-card-grid">
        <button type="button" class="visual-card ${d.diceRollMode !== "player_rolls" ? "selected" : ""}" onclick="setNewDiceMode('dm_rolls')">
          <div class="visual-card-title">DM Prompt &amp; Roll Assist</div>
          <div class="visual-card-sub">DM handles routine prompts and roll cadence smoothly.</div>
        </button>
        <button type="button" class="visual-card ${d.diceRollMode === "player_rolls" ? "selected" : ""}" onclick="setNewDiceMode('player_rolls')">
          <div class="visual-card-title">Player Rolls &amp; Reports</div>
          <div class="visual-card-sub">You roll physical/digital dice and report results in chat.</div>
        </button>
      </div>
    </div>

    <div class="row" style="justify-content:space-between; align-items:center; margin-top:12px;">
      <button onclick="state.newCampaignTab='hook'; render();">← Back to Hook &amp; Tone</button>
      <button class="primary" onclick="submitNewCampaign()">Create Campaign &amp; Open Builder</button>
    </div>
  `;

  return `
    <div class="card" style="border-color: var(--accent);">
      <div class="row" style="justify-content:space-between; align-items:center; margin-bottom:10px;">
        <div>
          <h3>Campaign Builder — Step-by-Step Cards</h3>
          <div class="tile-sub">World: <strong>${esc(d.isHomebrew ? (d.homebrewName || "Homebrew") : d.worldSelection)}</strong> · AP: <strong>${esc(d.adventurePathKey ? (aps.find((a) => a.ap_key === d.adventurePathKey)?.ap_title || d.adventurePathKey) : "Sandbox")}</strong></div>
        </div>
        <button onclick="closeNewCampaignModal()">Close</button>
      </div>

      <div class="subtabs">
        <button type="button" class="subtab-btn ${activeTab === "world" ? "active" : ""}" onclick="state.newCampaignTab='world'; render();">1. World</button>
        <button type="button" class="subtab-btn ${activeTab === "ap" ? "active" : ""}" onclick="state.newCampaignTab='ap'; render();">2. Adventure Path</button>
        <button type="button" class="subtab-btn ${activeTab === "hook" ? "active" : ""}" onclick="state.newCampaignTab='hook'; render();">3. Hook &amp; Tone</button>
        <button type="button" class="subtab-btn ${activeTab === "rules" ? "active" : ""}" onclick="state.newCampaignTab='rules'; render();">4. Roll Mode &amp; Create</button>
      </div>

      ${activeTab === "world" ? worldTabHtml : (activeTab === "ap" ? apTabHtml : (activeTab === "hook" ? hookTabHtml : rulesTabHtml))}
    </div>
  `;
}

function openSetup() {
  if (!state.campaignId) return;
  if (!state.setupForm && state.detail) initSetupFormFromDetail();
  state.view = "setup";
  state.validationError = "";
  render();
}

// Return to the selected campaign's home screen, not the last dashboard tab.
function questArchiveBucket(q) {
  const st = String(q?.status || "active").trim().toLowerCase();
  if (["completed","done","resolved"].includes(st)) return "completed";
  if (["failed","abandoned","cancelled","canceled"].includes(st)) return "failed";
  if (["archived","closed"].includes(st)) return "archived";
  return "active";
}
function openQuestList(view = "active", filter = "all") {
  state.activeTab = "quests";
  state.focusQuestId = "";
  state.questReturnTab = "quests";
  state.questReturnFaction = "";
  state.popupEntity = null;
  state.questArchiveView = view === "archive" ? "archive" : "active";
  state.questFilterTab = filter;
  state.questArchiveSearch = "";
  state.questArchivePage = 1;
  render();
}

function resetDashboardNavigation() {
  state.activeTab = "main";
  state.npcDirectoryFilters = npcDirectoryDefaults();
  state.popupEntity = null;
  state.focusQuestId = "";
  state.focusNpcId = "";
  state.focusLocationId = "";
  state.focusShopId = "";
  state.questReturnTab = "quests";
  state.questReturnFaction = "";
  state.questArchiveView = "active";
  state.questFilterTab = "all";
  state.questArchiveSearch = "";
  state.questArchivePage = 1;
  state.diaryModalLogId = "";
  state.spellPickerOpen = false;
  state.worldDetailKey = null;
  state.worldDetailTitle = "";
  state.apDetailKey = null;
  state.apReturnWorldKey = null;
  state.apReturnWorldTitle = "";
  state.speciesDetailKey = null;
  state.speciesDetailTitle = "";
  try {
    if (/^#(?:world|ap)=/.test(window.location.hash)) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  } catch (_) {}
}

function openDashboard() {
  if (!state.campaignId) return;
  resetDashboardNavigation();
  state.view = "dashboard";
  render();
  window.scrollTo({top:0, behavior:"auto"});
}

function renderTileGroup(title, list) {
  const cards = (list || []).map((c) => {
    const label = c.character_name || c.campaign_name;
    const status = String(c.status || "active").toLowerCase();
    const statusClass = status === "active" ? "ok" : (status === "paused" ? "warn" : "muted-status");
    const pcParts = [];
    if (c.character_level) pcParts.push(`Lv ${c.character_level}`);
    if (c.character_name) pcParts.push(c.character_name);
    const cls = c.character_class || c.class_name || "";
    const sub = c.character_subclass || c.subclass_name || "";
    const classLabel = [sub, cls].filter(Boolean).join(" ");
    if (classLabel) pcParts.push(classLabel);
    const pcLine = pcParts.length ? pcParts.join(" · ") : "No PC yet";
    const resFlag = Boolean(
      c.class_resources_json &&
      typeof c.class_resources_json === "object" &&
      c.class_resources_json.level_up_pending
    );
    const hasLevelUpBubble = Boolean(c.level_up_pending || c.pending_level_up || resFlag);
    const nextLvl = (Number(c.character_level) || 1) + 1;
    return `
      <div class="tile status-${esc(status)}" onclick="loadCampaign('${esc(c.campaign_id)}', ${c.is_locked ? "'dashboard'" : "'setup'"})">
        ${(c.character_image_status === "attached" && c.character_image_url)
          ? renderArtThumb(c.character_image_url, label, "pc", "", c.character_image_key || "")
          : renderArtThumb("", c.setting_name || label, "world", "", "")}
        <div style="min-width:0; flex:1;">
          <div class="tile-title">${esc(c.campaign_name)}</div>
          <div class="tile-sub">${esc(c.setting_name || "Unset World")}</div>
          <div class="tile-sub" style="margin-top:3px; color:var(--accent);">${esc(pcLine)}</div>
          <div class="choice-tags" style="margin-top:6px;">
            <span class="badge ${statusClass}">${esc(status)}</span>
            <span class="badge ${c.is_locked ? "info" : "warn"}">${c.is_locked ? "Scene 1 Locked" : "Draft"}</span>
            ${hasLevelUpBubble ? `<span class="badge warn" style="border:1px solid rgba(245,158,11,0.65); background:rgba(245,158,11,0.18); color:#fcd34d;">Level Up → Lv.${nextLvl}</span>` : ""}
          </div>
          <div class="row" style="margin-top:8px; justify-content:flex-end;">
            <button type="button" class="btn" style="padding:4px 10px; font-size:0.78rem; color:#fca5a5; border-color:rgba(239,68,68,0.45); background:rgba(127,29,29,0.22); cursor:pointer;" onclick="event.stopPropagation(); openDeleteCampaignModal('${esc(c.campaign_id)}', '${esc(c.campaign_name || "Untitled Campaign")}');">Delete</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
  return `<h2>${esc(title)} <span class="badge">${(list || []).length}</span></h2><div class="grid">${cards || '<div class="empty">None yet</div>'}</div>`;
}

function renderOverview() {
  const g = state.campaignsGrouped || {};
  const active = Array.isArray(g.active) ? g.active : [];
  const paused = Array.isArray(g.paused) ? g.paused : [];
  const archived = Array.isArray(g.archived_and_completed) ? g.archived_and_completed : [];
  const totalCount = active.length + paused.length + archived.length;

  const emptyCampaignsBanner = totalCount === 0
    ? `
      <div class="card" style="border-color: var(--accent); margin-bottom: 14px;">
        <div class="row" style="justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
          <div>
            <h3 style="margin:0 0 4px;">No Campaigns Yet</h3>
            <div class="tile-sub">Start a new D&amp;D 5.5e campaign to pick your world, Adventure Path, hook, and character sheet.</div>
          </div>
          <button type="button" class="primary" onclick="openNewCampaignModal();">+ New Campaign</button>
        </div>
      </div>
    `
    : "";

  document.getElementById("app").innerHTML = `
    ${emptyCampaignsBanner}
    ${renderNewCampaignPanel()}
    ${renderTileGroup("Active Campaigns", active)}
    ${renderTileGroup("Paused Campaigns", paused)}
    ${renderTileGroup("Archived & Completed", archived)}
  `;
}

function roll4d6DropLowestSet() {
  const scores = [];
  for (let i = 0; i < 6; i++) {
    const dice = [0, 0, 0, 0].map(() => Math.floor(Math.random() * 6) + 1);
    dice.sort((a, b) => a - b);
    scores.push(dice[1] + dice[2] + dice[3]);
  }
  scores.sort((a, b) => b - a);
  return scores;
}

function getDefaultStatMethodForTier(tier) {
  if (tier === "high_fantasy") return "point_buy_35";
  if (tier === "epic_fantasy") return "point_buy_44";
  return "point_buy_27";
}

function onAdventureTierChange(tierKey, isLocked) {
  if (!state.setupForm || isLocked) return;
  state.setupForm.adventureTier = tierKey;
  const tierMethods = getStatMethodsForTier(tierKey);
  const currentStillValid = tierMethods.some((m) => m.method_key === state.setupForm.statMethod);
  if (!currentStillValid) {
    const preferredKey = getDefaultStatMethodForTier(tierKey);
    const chosen = tierMethods.find((m) => m.method_key === preferredKey) || tierMethods[0];
    if (chosen) {
      applyStatMethodPreset(chosen.method_key, false);
      return;
    }
  }
  render();
}

function getArrayPoolForMethod(methodKey) {
  const preset = getStatMethodsList().find((m) => m.method_key === methodKey) || null;
  if (Array.isArray(preset?.fixed_array_json) && preset.fixed_array_json.length === 6) {
    return preset.fixed_array_json.map((n) => Number(n));
  }
  if (methodKey === "avantris_array") return [18, 17, 16, 14, 12, 10];
  if (methodKey === "high_fantasy_array") return [17, 16, 14, 13, 11, 8];
  if (methodKey === "standard_array") return [15, 14, 13, 12, 10, 8];
  return null;
}

function isArrayStatMethod(methodKey) {
  const preset = getStatMethodsList().find((m) => m.method_key === methodKey) || null;
  return preset?.method_family === "array" || Boolean(getArrayPoolForMethod(methodKey));
}

function isRolledStatMethod(methodKey) {
  const preset = getStatMethodsList().find((m) => m.method_key === methodKey) || null;
  return preset?.method_family === "rolled" || String(methodKey || "").startsWith("rolled_");
}

function getActiveStatPool(form) {
  if (!form) return null;
  if (isRolledStatMethod(form.statMethod)) {
    const sets = Array.isArray(form.rolledSets) && form.rolledSets.length ? form.rolledSets : null;
    if (sets) {
      const idx = Math.max(0, Math.min(sets.length - 1, Number(form.rolledSetIndex) || 0));
      if (Array.isArray(sets[idx]) && sets[idx].length === 6) {
        return sets[idx].map((n) => Number(n));
      }
    }
  }
  if (isArrayStatMethod(form.statMethod)) {
    if (Array.isArray(form.arrayPool) && form.arrayPool.length === 6) {
      return form.arrayPool.map((n) => Number(n));
    }
    return getArrayPoolForMethod(form.statMethod);
  }
  return null;
}

function assignArrayStatValue(abilityKey, newValue, isLocked) {
  if (!state.setupForm || isLocked) return;
  const f = state.setupForm;
  const nextVal = Number(newValue);
  if (!Number.isFinite(nextVal)) return;
  const prevVal = Number(f.stats[abilityKey] ?? 10);
  if (prevVal === nextVal) return;

  // Swap with another ability that currently holds nextVal so the 6-value array stays intact
  const donorKey = ABILITY_KEYS.find((k) => k !== abilityKey && Number(f.stats[k]) === nextVal);
  f.stats[abilityKey] = nextVal;
  if (donorKey) {
    f.stats[donorKey] = prevVal;
  }
  render();
}

function applyStatMethodPreset(methodKey, isLocked) {
  if (!state.setupForm || isLocked) return;
  const f = state.setupForm;
  f.statMethod = methodKey;
  const preset = getStatMethodsList().find((m) => m.method_key === methodKey) || null;
  const fixedArr = getArrayPoolForMethod(methodKey);

  if (fixedArr) {
    f.arrayPool = fixedArr.slice();
    ABILITY_KEYS.forEach((k, idx) => { f.stats[k] = fixedArr[idx]; });
  } else if (String(methodKey || "").startsWith("rolled_")) {
    const floor = Number(preset?.min_total_floor) || 0;
    const sets = [];
    for (let s = 0; s < 5; s++) {
      let set = roll4d6DropLowestSet();
      let guard = 0;
      while (floor > 0 && set.reduce((a, b) => a + b, 0) < floor && guard < 25) {
        set = roll4d6DropLowestSet();
        guard++;
      }
      sets.push(set);
    }
    f.rolledSets = sets;
    f.rolledSetIndex = 0;
    ABILITY_KEYS.forEach((k, idx) => { f.stats[k] = sets[0][idx]; });
  } else if (methodKey === "point_buy_35" || methodKey === "point_buy_44") {
    ABILITY_KEYS.forEach((k) => { f.stats[k] = 10; });
  } else {
    ABILITY_KEYS.forEach((k) => { f.stats[k] = 8; });
  }
  render();
}

function selectRolledStatSet(setIdx, isLocked) {
  if (!state.setupForm || isLocked) return;
  const sets = Array.isArray(state.setupForm.rolledSets) ? state.setupForm.rolledSets : [];
  const chosen = sets[Number(setIdx)];
  if (!chosen || chosen.length !== 6) return;
  state.setupForm.rolledSetIndex = Number(setIdx);
  ABILITY_KEYS.forEach((k, idx) => { state.setupForm.stats[k] = chosen[idx]; });
  render();
}

function adjustStat(abilityKey, delta, isLocked) {
  if (!state.setupForm || isLocked) return;
  const f = state.setupForm;
  const cur = Number(f.stats[abilityKey] ?? 10);
  const next = cur + delta;
  if (f.statMethod.startsWith("point_buy")) {
    const cfg = getPointBuyBudget(f.statMethod);
    if (next < cfg.min || next > cfg.max) return;
    const spentNow = ABILITY_KEYS.reduce((sum, k) => sum + getPointBuyStepCost(f.stats[k], f.statMethod), 0);
    const spentNext = spentNow - getPointBuyStepCost(cur, f.statMethod) + getPointBuyStepCost(next, f.statMethod);
    if (spentNext > cfg.pool) return;
    f.stats[abilityKey] = next;
    render();
    return;
  }
  // For array/rolled methods, swap values between this ability and the next ability without altering values
  const idx = ABILITY_KEYS.indexOf(abilityKey);
  const swapKey = ABILITY_KEYS[(idx + 1) % ABILITY_KEYS.length];
  const temp = f.stats[abilityKey];
  f.stats[abilityKey] = f.stats[swapKey];
  f.stats[swapKey] = temp;
  render();
}

async function handleImageBrowseChange(fileInput) {
  if (!state.setupForm || !fileInput?.files?.length) return;
  const file = fileInput.files[0];
  state.validationError = "";

  const reader = new FileReader();
  reader.onload = async () => {
    const rawDataUrl = typeof reader.result === "string" ? reader.result : "";
    if (!rawDataUrl) return;

    const img = new Image();
    img.onload = async () => {
      const maxDim = 1024;
      let w = img.width || 512;
      let h = img.height || 512;
      if (w > maxDim || h > maxDim) {
        if (w >= h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.85);

      try {
        const res = await fetch(`${API}/uploads/image`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            campaign_id: state.campaignId || "shared",
            scope: "character",
            data_url: compressedDataUrl
          })
        });
        const data = await res.json();
        if (!res.ok) {
          state.validationError = data.error || "Could not upload selected image.";
          render();
          return;
        }
        state.setupForm.characterImageKey = data.key || "";
        state.setupForm.characterImageUrl = data.preview_url || data.url || compressedDataUrl;
        if (state.detail && state.detail.character) {
          state.detail.character.character_image_key = state.setupForm.characterImageKey;
          state.detail.character.character_image_url = state.setupForm.characterImageUrl;
          state.detail.character.image_status = "attached";
        }
        state.notice = "Character artwork uploaded from device.";
        render();
      } catch (_err) {
        state.validationError = "Network error while uploading image.";
        render();
      }
    };
    img.src = rawDataUrl;
  };
  reader.readAsDataURL(file);
}

async function handleEntityImageUpload(fileInput, scope, entityId = "") {
  if (!state.campaignId || !fileInput?.files?.length) return;
  const file = fileInput.files[0];
  state.validationError = "";

  const reader = new FileReader();
  reader.onload = async () => {
    const rawDataUrl = typeof reader.result === "string" ? reader.result : "";
    if (!rawDataUrl) return;

    const img = new Image();
    img.onload = async () => {
      const maxDim = 1024;
      let w = img.width || 512;
      let h = img.height || 512;
      if (w > maxDim || h > maxDim) {
        if (w >= h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.85);

      try {
        const res = await fetch(`${API}/uploads/image`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            campaign_id: state.campaignId,
            scope,
            entity_id: entityId || undefined,
            data_url: compressedDataUrl
          })
        });
        const data = await res.json();
        if (!res.ok) {
          state.validationError = data.error || "Could not upload artwork.";
          render();
          return;
        }
        const nextUrl = data.preview_url || data.url || compressedDataUrl;
        const nextKey = data.key || "";
        if (state.detail) {
          if (scope === "world" && state.detail.world_state) {
            state.detail.world_state.image_url = nextUrl;
            state.detail.world_state.image_key = nextKey;
            state.detail.world_state.image_status = "attached";
          } else if (scope === "location" && Array.isArray(state.detail.locations)) {
            const target = state.detail.locations.find((x) => x.id === entityId);
            if (target) { target.image_url = nextUrl; target.image_key = nextKey; target.image_status = "attached"; }
          } else if (scope === "npc" && Array.isArray(state.detail.npcs)) {
            const target = state.detail.npcs.find((x) => x.id === entityId);
            if (target) { target.image_url = nextUrl; target.image_key = nextKey; target.image_status = "attached"; }
          } else if (scope === "shop" && Array.isArray(state.detail.shops)) {
            const target = state.detail.shops.find((x) => x.id === entityId);
            if (target) { target.image_url = nextUrl; target.image_key = nextKey; target.image_status = "attached"; }
          }
        }
        state.notice = `${scope.charAt(0).toUpperCase() + scope.slice(1)} artwork uploaded and attached.`;
        render();
      } catch (_err) {
        state.validationError = "Network error while uploading artwork.";
        render();
      }
    };
    img.src = rawDataUrl;
  };
  reader.readAsDataURL(file);
}

function getItemCostGp(item) {
  if (typeof item?.cost_gp === "number") return Number(item.cost_gp) || 0;
  const tag = String(item?.tag_label || "");
  const match = tag.match(/(\d+(?:\.\d+)?)\s*gp/i);
  return match ? Number(match[1]) || 0 : 0;
}

function getItemCategoryGroup(item) {
  const cat = String(item?.category || item?.entry_type || "gear").toLowerCase();
  const name = String(item?.display_name || "").toLowerCase();
  if (cat.includes("armor") || name.includes("armor") || name.includes("shield") || name.includes("chain mail") || name.includes("plate")) return "armor";
  if (cat.includes("weapon") || name.includes("sword") || name.includes("axe") || name.includes("bow") || name.includes("crossbow") || name.includes("dagger") || name.includes("rapier") || name.includes("quarterstaff")) return "weapon";
  if (cat.includes("kit") || cat.includes("pack") || name.includes("pack") || name.includes("kit")) return "kit";
  if (cat.includes("tool") || name.includes("tools") || name.includes("supplies") || name.includes("instrument") || name.includes("lute")) return "tool";
  if (cat.includes("component") || item?.entry_type === "component") return "component";
  if (cat.includes("spell") || item?.entry_type === "spell" || cat.includes("cantrip")) return "spell";
  return "gear";
}

function sellGearItem(itemName, isLocked) {
  if (!state.setupForm || isLocked) return;
  const list = Array.isArray(state.setupForm.selectedGearAndSpells) ? state.setupForm.selectedGearAndSpells : [];
  const idx = list.indexOf(itemName);
  if (idx === -1) return;
  list.splice(idx, 1);
  render();
}

function estimateStartingBudgetGp(f) {
  const lvl = Number(f?.startingLevel) === 3 ? 3 : 1;
  const cls = String(f?.className || "").toLowerCase();
  const bg = String(f?.backgroundName || "").toLowerCase();
  let gp = lvl === 3 ? 150 : 50;
  if (lvl === 1) {
    if (cls.includes("monk") || bg.includes("acolyte") || bg.includes("wayfarer")) gp = 40;
    else if (cls.includes("bard") || cls.includes("rogue") || bg.includes("criminal")) gp = 60;
    else if (cls.includes("fighter") || cls.includes("paladin") || bg.includes("soldier")) gp = 75;
    else if (cls.includes("wizard") || cls.includes("artificer") || bg.includes("sage")) gp = 55;
  } else {
    if (cls.includes("fighter") || cls.includes("paladin") || cls.includes("barbarian")) gp = 180;
    else if (cls.includes("wizard") || cls.includes("artificer") || cls.includes("cleric") || cls.includes("druid")) gp = 165;
    else if (cls.includes("rogue") || cls.includes("bard") || cls.includes("ranger")) gp = 155;
  }
  if (f?.startingGearMode === "gold_only") gp += lvl === 3 ? 50 : 25;
  return gp;
}

function getSpellTierInfo(f) {
  const lvl = Number(f?.startingLevel) === 3 ? 3 : 1;
  const cls = String(f?.className || "").toLowerCase();
  const sub = String(f?.subclassName || "").toLowerCase();

  const isFullCaster = ["bard", "cleric", "druid", "sorcerer", "wizard"].some((k) => cls.includes(k));
  const isHalfCaster = ["paladin", "ranger", "artificer"].some((k) => cls.includes(k));
  const isWarlock = cls.includes("warlock");
  const isSpellcaster = isFullCaster || isHalfCaster || isWarlock || sub.includes("eldritch knight") || sub.includes("arcane trickster");

  let maxSpellLevel = 0;
  let slotSummary = "No spell slots at this starting build";

  if (isFullCaster) {
    maxSpellLevel = lvl >= 3 ? 2 : 1;
    slotSummary = lvl >= 3 ? "Cantrips + Level 1 & Level 2 spells" : "Cantrips + Level 1 spells";
  } else if (isWarlock) {
    maxSpellLevel = lvl >= 3 ? 2 : 1;
    slotSummary = lvl >= 3 ? "Cantrips + Level 1–2 Pact Magic" : "Cantrips + Level 1 Pact Magic";
  } else if (isHalfCaster) {
    maxSpellLevel = 1;
    slotSummary = lvl >= 3 ? "3 Level 1 spell slots" : "2 Level 1 spell slots";
  } else if ((sub.includes("eldritch knight") || sub.includes("arcane trickster")) && lvl >= 3) {
    maxSpellLevel = 1;
    slotSummary = "Cantrips + Level 1 subclass spells";
  }

  return { isSpellcaster, maxSpellLevel, slotSummary, cls, sub, lvl };
}

function getSpellItemLevel(item) {
  const txt = `${item?.display_name || ""} ${item?.tag_label || ""} ${item?.summary || ""}`.toLowerCase();
  if (txt.includes("cantrip")) return 0;
  const match = txt.match(/(\d+)(?:st|nd|rd|th)?\s*level/i);
  if (match) return Number(match[1]) || 1;
  return 1;
}

function isSpellEligibleForBuild(item, f) {
  const info = getSpellTierInfo(f);
  if (!info.isSpellcaster) return false;
  const spellLvl = getSpellItemLevel(item);
  if (spellLvl === 0) {
    return info.maxSpellLevel >= 1;
  }
  return info.maxSpellLevel >= 1 && spellLvl <= info.maxSpellLevel;
}

function getAffordableGearItems(f) {
  const all = getSpellsAndGearList();
  const budget = estimateStartingBudgetGp(f);
  const selectedNames = Array.isArray(f?.selectedGearAndSpells) ? f.selectedGearAndSpells : [];
  const spent = all
    .filter((it) => selectedNames.includes(it.display_name))
    .reduce((sum, it) => sum + getItemCostGp(it), 0);
  const remaining = budget - spent;
  const overBudget = remaining < 0;
  const overBudgetAmount = overBudget ? Math.abs(remaining) : 0;

  const activeCat = f?.gearCategory || "all";
  const spellLevelFilter = f?.spellLevelFilter || "all";
  const allSpellItems = all.filter((it) => getItemCategoryGroup(it) === "spell");
  const eligibleSpellNames = new Set(
    allSpellItems.filter((sp) => isSpellEligibleForBuild(sp, f)).map((sp) => sp.display_name)
  );
  const ineligibleSelectedSpells = selectedNames.filter(
    (name) => allSpellItems.some((sp) => sp.display_name === name) && !eligibleSpellNames.has(name)
  );

  const searchQuery = String(f?.gearSearch || "").trim().toLowerCase();
  const affordable = all.filter((it) => {
    const matchesCat = activeCat === "all" || getItemCategoryGroup(it) === activeCat;
    if (!matchesCat) return false;
    if (searchQuery) {
      const hay = `${it.display_name || ""} ${it.summary || ""} ${it.tag_label || ""}`.toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    const isSelected = selectedNames.includes(it.display_name);
    if (getItemCategoryGroup(it) === "spell") {
      const spLvl = getSpellItemLevel(it);
      const matchesBubble = spellLevelFilter === "all" || String(spLvl) === String(spellLevelFilter);
      return matchesBubble && (isSelected || eligibleSpellNames.has(it.display_name));
    }
    return true;
  });

  return {
    budget,
    spent,
    remaining,
    overBudget,
    overBudgetAmount,
    ineligibleSelectedSpells,
    items: affordable
  };
}

function renderSetup() {
  if (!state.setupForm && state.detail) initSetupFormFromDetail();
  const f = state.setupForm;
  if (!f) return;

  const c = state.detail?.campaign || {};
  const ch = state.detail?.character || {};
  const isLocked = Boolean(c.is_locked) || Boolean(ch.is_locked);

  const worlds = state.presets.preset_worlds || [];
  const descriptor = getWorldDescriptor(f.worldName);
  const filteredAps = getFilteredAps(f.worldName);
  const hasAp = Boolean(f.adventurePathKey);
  const showHookFlavors = !hasAp || f.hookMode === "random_hook";

  const speciesList = getSpeciesList();
  const classesList = getClassesList();
  const subclassesList = getFilteredSubclasses(f.className);
  const statMethodsList = getStatMethodsForTier(f.adventureTier);
  const backgroundsList = getBackgroundsList();
  const featsList = getOriginFeatsList();
  const spellsAndGearList = getSpellsAndGearList();

  const statTotal = ABILITY_KEYS.reduce((acc, k) => acc + Number(f.stats[k] ?? 10), 0);
  const pbBudget = f.statMethod.startsWith("point_buy") ? getPointBuyBudget(f.statMethod) : null;
  const pbSpent = pbBudget
    ? ABILITY_KEYS.reduce((acc, k) => acc + getPointBuyStepCost(f.stats[k], f.statMethod), 0)
    : 0;

  const gearBudgetInfo = getAffordableGearItems(f);
  const apFilter = f.apFilter || "all";
  const visibleAps = filteredAps.filter((ap) => {
    if (apFilter === "upscaled") return Boolean(ap.is_legacy_upscaled);
    if (apFilter === "native") return !ap.is_legacy_upscaled;
    return true;
  });

  const setupTab = state.setupTab || "world";

  const worldStepHtml = `
    <div class="card">
      <h3>Step 1 — Campaign Title, World &amp; Adventure Path</h3>
      <label>Campaign Title Mode</label>
      <div class="pill-group">
        <button type="button" class="pill-option ${!f.isCustomName ? "selected" : ""}" onclick="state.setupForm.isCustomName=false; render();">
          <span class="pill-dot"></span>Auto Title (Level — Name — Subclass Class)
        </button>
        <button type="button" class="pill-option ${f.isCustomName ? "selected" : ""}" onclick="state.setupForm.isCustomName=true; render();">
          <span class="pill-dot"></span>Custom Title
        </button>
      </div>
      ${f.isCustomName ? `
        <div class="field">
          <label>Custom Campaign Name</label>
          <input id="f-camp-name" value="${esc(f.campaignName)}" oninput="state.setupForm.campaignName=this.value" placeholder="Enter campaign title..." />
        </div>
      ` : ""}

      <div class="stage-band">
        <div class="row" style="justify-content:space-between; align-items:center; margin-bottom:6px;">
          <label style="margin:0; color:var(--accent);">Part A — World / Campaign Setting</label>
          <span class="badge warn">Setting Layer</span>
        </div>
        <div class="visual-card-grid">
          ${worlds.map((w) => {
            const picked = f.worldName === w.world_name;
            const tags = Array.isArray(w.tone_tags_json) ? w.tone_tags_json : [];
            return `
              <button type="button" class="visual-card ${picked ? "selected" : ""}" onclick="state.setupForm.worldName='${esc(w.world_name)}'; state.setupForm.adventurePathKey=''; state.setupForm.hookMode='random_hook'; render();">
                <div class="visual-card-head">
                  ${renderArtThumb("", w.world_name, "world", "sm")}
                  <div class="visual-card-title">${esc(w.world_name)}</div>
                </div>
                <div class="visual-card-sub">${esc(w.summary || "")}</div>
                <div class="visual-card-meta">${tags.slice(0, 2).map((t) => `<span class="badge info">${esc(t)}</span>`).join("")}</div>
              </button>
            `;
          }).join("")}
        </div>

        <div class="world-banner" style="margin-bottom:0;">
          ${renderArtThumb("", f.worldName, "world", "lg")}
          <div style="flex:1; min-width:0;">
            <div style="font-weight:700; font-size:1rem; margin-bottom:2px;">${esc(f.worldName)}</div>
            <div class="tile-sub" style="color:var(--text);">${esc(descriptor.summary)}</div>
            <div class="row" style="gap:6px; margin-top:8px;">
              ${descriptor.tags.map((t) => `<span class="badge info">${esc(t)}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="section-divider"><span>Leads Into Adventure Paths for ${esc(f.worldName)}</span></div>

      <div class="stage-band ap-band">
        <div class="row" style="justify-content:space-between; align-items:center; margin-bottom:8px;">
          <label style="margin:0; color:#9bc4ff;">Part B — Adventure Paths in ${esc(f.worldName)} (${visibleAps.length})</label>
          <div class="filter-bar" style="margin:0;">
            <button type="button" class="filter-chip ${apFilter === "all" ? "active" : ""}" onclick="state.setupForm.apFilter='all'; render();">All</button>
            <button type="button" class="filter-chip ${apFilter === "upscaled" ? "active" : ""}" onclick="state.setupForm.apFilter='upscaled'; render();">5.5e Upscaled</button>
            <button type="button" class="filter-chip ${apFilter === "native" ? "active" : ""}" onclick="state.setupForm.apFilter='native'; render();">5.5e Ready</button>
          </div>
        </div>

        <div class="visual-card-grid" style="margin-bottom:12px;">
          <button type="button" class="visual-card ${!f.adventurePathKey ? "selected" : ""}" onclick="state.setupForm.adventurePathKey=''; state.setupForm.hookMode='random_hook'; render();">
            <div class="visual-card-head">
              ${renderArtThumb("", "Sandbox", "world", "sm")}
              <div class="visual-card-title">None (Sandbox)</div>
            </div>
            <div class="visual-card-sub">Open-world hooks with no fixed Adventure Path rail.</div>
            <div class="visual-card-meta"><span class="badge ok">Sandbox</span></div>
          </button>
          ${visibleAps.map((ap) => {
            const isPicked = f.adventurePathKey === ap.ap_key;
            const tags = Array.isArray(ap.theme_tags_json) ? ap.theme_tags_json : [];
            const lvlText = ap.level_range || (ap.min_level && ap.max_level ? `Lv ${ap.min_level}–${ap.max_level}` : "");
            return `
              <button type="button" class="visual-card ${isPicked ? "selected" : ""}" onclick="state.setupForm.adventurePathKey='${esc(ap.ap_key)}'; state.setupForm.hookMode='ap_hook'; render();">
                <div class="visual-card-head">
                  ${renderArtThumb("", ap.ap_title, "ap", "sm")}
                  <div class="visual-card-title">${esc(ap.ap_title)}</div>
                </div>
                <div class="visual-card-sub">${esc(ap.summary || "")}</div>
                <div class="visual-card-meta">
                  ${lvlText ? `<span class="badge info">${esc(lvlText)}</span>` : ""}
                  ${ap.is_legacy_upscaled ? `<span class="badge warn">5.5e Upscaled</span>` : `<span class="badge ok">5.5e Ready</span>`}
                  ${tags.slice(0, 2).map((tg) => `<span class="badge">${esc(tg)}</span>`).join("")}
                </div>
              </button>
            `;
          }).join("")}
        </div>

        <label>Hook Mode (No Freeform Custom Hook Box)</label>
        <div class="pill-group" style="margin-bottom:0;">
          ${hasAp ? `
            <button type="button" class="pill-option ${f.hookMode === "ap_hook" ? "selected" : ""}" onclick="state.setupForm.hookMode='ap_hook'; render();">
              <span class="pill-dot"></span>AP Hook
            </button>
          ` : ""}
          <button type="button" class="pill-option ${(!hasAp || f.hookMode === "random_hook") ? "selected" : ""}" onclick="state.setupForm.hookMode='random_hook'; render();">
            <span class="pill-dot"></span>Random Hook
          </button>
        </div>
        ${showHookFlavors ? `
          <div class="checkbox-grid" style="margin-top:10px;">
            ${FLAVOR_OPTIONS.map((flavor) => {
              const checked = f.hookFlavors.includes(flavor);
              return `<label class="check-chip"><input type="checkbox" ${checked ? "checked" : ""} onchange="toggleArrayItem(state.setupForm.hookFlavors, '${esc(flavor)}')" /> ${esc(flavor)}</label>`;
            }).join("")}
          </div>
        ` : ""}
      </div>
    </div>
    <div class="row" style="justify-content:flex-end;">
      <button class="primary" onclick="state.setupTab='identity'; render();">Next: Identity &amp; Art →</button>
    </div>
  `;

  const identityStepHtml = `
    <div class="card">
      <h3>Step 2 — Identity, Portrait &amp; Backstory</h3>
      <div class="row">
        <div class="field">
          <label>Character Name *</label>
          <input id="f-char-name" value="${esc(f.characterName)}" oninput="state.setupForm.characterName=this.value" placeholder="Character name" />
        </div>
        <div class="field">
          <label>Age (Optional)</label>
          <input id="f-age" value="${esc(f.ageText)}" oninput="state.setupForm.ageText=this.value" placeholder="e.g. 28" />
        </div>
      </div>

      <div class="row">
        <div class="field">
          <label>Gender (Optional)</label>
          <div class="pill-group">
            ${["Male", "Female", "Non-Binary"].map((g) => `
              <button type="button" class="pill-option ${f.genderIdentity === g ? "selected" : ""}" onclick="state.setupForm.genderIdentity=state.setupForm.genderIdentity==='${g}' ? '' : '${g}'; render();">
                <span class="pill-dot"></span>${g}
              </button>
            `).join("")}
          </div>
        </div>
        <div class="field">
          <label>Pronouns (Optional)</label>
          <div class="pill-group">
            ${["He / Him", "She / Her", "They / Them"].map((p) => `
              <button type="button" class="pill-option ${f.pronouns === p ? "selected" : ""}" onclick="state.setupForm.pronouns=state.setupForm.pronouns==='${p}' ? '' : '${p}'; render();">
                <span class="pill-dot"></span>${p}
              </button>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="field">
        <label>Character Artwork (Optional — Paste URL or Browse Device / Phone)</label>
        <div class="pill-group">
          <button type="button" class="pill-option ${f.imageSourceMode !== "browse" ? "selected" : ""}" onclick="state.setupForm.imageSourceMode='url'; render();">
            <span class="pill-dot"></span>Use Image URL
          </button>
          <button type="button" class="pill-option ${f.imageSourceMode === "browse" ? "selected" : ""}" onclick="state.setupForm.imageSourceMode='browse'; render();">
            <span class="pill-dot"></span>Browse Device / Phone
          </button>
        </div>
        ${f.imageSourceMode === "browse" ? `
          <div class="row" style="align-items:center;">
            <input id="f-img-file" type="file" accept="image/*" onchange="handleImageBrowseChange(this)" />
            ${renderArtThumb(f.characterImageUrl, f.characterName || "PC", "pc", "", f.characterImageKey || "")}
          </div>
        ` : `
          <div class="row" style="align-items:center;">
            <input id="f-img-url" value="${esc(f.characterImageUrl)}" oninput="state.setupForm.characterImageUrl=this.value; state.setupForm.characterImageKey='';" placeholder="https://example.com/portrait.png" />
            ${renderArtThumb(f.characterImageUrl, f.characterName || "PC", "pc", "", f.characterImageKey || "")}
          </div>
        `}
      </div>

      <div class="field">
        <label>Backstory Notes (Optional)</label>
        <textarea id="f-backstory" rows="3" oninput="state.setupForm.backstory=this.value" placeholder="Optional background story...">${esc(f.backstory)}</textarea>
      </div>
    </div>
    <div class="row" style="justify-content:space-between;">
      <button onclick="state.setupTab='world'; render();">← Back to World &amp; AP</button>
      <button class="primary" onclick="state.setupTab='species'; render();">Next: Species →</button>
    </div>
  `;

  const speciesStepHtml = `
    <div class="card">
      <h3>Step 3 — Species / Lineage *</h3>
      <div class="visual-card-grid">
        ${speciesList.map((sp) => {
          const matchedSub = findSpeciesSubspeciesMatch(sp.species_key, f.speciesName, f.speciesSubspeciesKey);
          const selected = f.speciesName === sp.display_name || Boolean(matchedSub);
          const cardTitle = matchedSub ? matchedSub.label : sp.display_name;
          const cardArtUrl = matchedSub ? matchedSub.art : "";
          const cardArtLabel = matchedSub ? matchedSub.name : sp.display_name;
          const cardBlurb = matchedSub ? (matchedSub.blurb || sp.blurb || sp.summary || "") : (sp.blurb || sp.summary || "");
          const traits = Array.isArray(sp.traits_json) ? sp.traits_json : [];
          return `
            <button type="button" class="visual-card ${selected ? "selected" : ""} ${isLocked ? "disabled-card" : ""}" ${isLocked ? "disabled" : ""} onclick="state.setupForm.speciesName='${esc(matchedSub ? matchedSub.label : sp.display_name)}'; openSpeciesReader('${esc(sp.species_key || sp.display_name)}', '${esc(sp.display_name)}');">
              <div class="visual-card-head">
                ${renderArtThumb(cardArtUrl, cardArtLabel, "species", "sm")}
                <div class="visual-card-title">${esc(cardTitle)}</div>
              </div>
              <div class="visual-card-sub">${esc(cardBlurb)}</div>
              <div class="visual-card-meta">
                <span class="badge">${esc(sp.size_category || "Medium")}</span>
                <span class="badge">${esc(sp.speed_ft || 30)} ft</span>
                ${matchedSub ? `<span class="badge ok">Selected Lineage</span>` : ""}
                ${traits.slice(0, 2).map((t) => `<span class="badge">${esc(t)}</span>`).join("")}
              </div>
            </button>
          `;
        }).join("")}
      </div>
    </div>
    <div class="row" style="justify-content:space-between;">
      <button onclick="state.setupTab='identity'; render();">← Back to Identity &amp; Art</button>
      <button class="primary" onclick="state.setupTab='class'; render();">Next: Class &amp; Subclass →</button>
    </div>
  `;

  const classStepHtml = `
    <div class="card">
      <h3>Step 4 — Class &amp; Subclass</h3>
      <label>Class *</label>
      <div class="visual-card-grid">
        ${classesList.map((cls) => {
          const selected = f.className === cls.display_name;
          const prim = Array.isArray(cls.primary_abilities_json) ? cls.primary_abilities_json : [];
          return `
            <button type="button" class="visual-card ${selected ? "selected" : ""} ${isLocked ? "disabled-card" : ""}" ${isLocked ? "disabled" : ""} onclick="state.setupForm.className='${esc(cls.display_name)}'; state.setupForm.subclassName=''; render();">
              <div class="visual-card-head">
                ${renderArtThumb("", cls.display_name, "class", "sm")}
                <div class="visual-card-title">${esc(cls.display_name)}</div>
              </div>
              <div class="visual-card-sub">${esc(cls.summary || "")}</div>
              <div class="visual-card-meta">
                <span class="badge info">d${esc(cls.hit_die || 8)}</span>
                ${prim.map((p) => `<span class="badge">${esc(p)}</span>`).join("")}
              </div>
            </button>
          `;
        }).join("")}
      </div>

      <label>Subclass (Required at Level 3, Optional at Level 1)</label>
      <div class="visual-card-grid">
        ${subclassesList.map((sub) => {
          const selected = f.subclassName === sub.display_name;
          return `
            <button type="button" class="visual-card ${selected ? "selected" : ""} ${isLocked ? "disabled-card" : ""}" ${isLocked ? "disabled" : ""} onclick="state.setupForm.subclassName=state.setupForm.subclassName==='${esc(sub.display_name)}' ? '' : '${esc(sub.display_name)}'; render();">
              <div class="visual-card-head">
                ${renderArtThumb("", sub.display_name, "subclass", "sm")}
                <div class="visual-card-title">${esc(sub.display_name)}</div>
              </div>
              <div class="visual-card-sub">${esc(sub.summary || "")}</div>
            </button>
          `;
        }).join("")}
      </div>
    </div>
    <div class="row" style="justify-content:space-between;">
      <button onclick="state.setupTab='species'; render();">← Back to Species</button>
      <button class="primary" onclick="state.setupTab='background'; render();">Next: Background &amp; Feat →</button>
    </div>
  `;

  const backgroundStepHtml = `
    <div class="card">
      <h3>Step 5 — Background &amp; Origin Feat</h3>
      ${backgroundsList.length ? `
        <label>Background (Setting &amp; AP Subsystems Included)</label>
        <div class="visual-card-grid">
          ${backgroundsList.map((bg) => {
            const selected = f.backgroundName === bg.display_name;
            const sysList = Array.isArray(bg.systems_json) ? bg.systems_json : [];
            return `
              <button type="button" class="visual-card ${selected ? "selected" : ""} ${isLocked ? "disabled-card" : ""}" ${isLocked ? "disabled" : ""} onclick="state.setupForm.backgroundName=state.setupForm.backgroundName==='${esc(bg.display_name)}' ? '' : '${esc(bg.display_name)}'; render();">
                <div class="visual-card-head">
                  ${renderArtThumb("", bg.display_name, "background", "sm")}
                  <div class="visual-card-title">${esc(bg.display_name)}</div>
                </div>
                <div class="visual-card-sub">${esc(bg.summary || "")}</div>
                <div class="visual-card-meta">
                  ${bg.perk_label ? `<span class="badge ok">${esc(bg.perk_label)}</span>` : ""}
                  ${sysList.slice(0, 2).map((s) => `<span class="badge info">${esc(s)}</span>`).join("")}
                </div>
              </button>
            `;
          }).join("")}
        </div>
      ` : ""}

      ${featsList.length ? `
        <label>Origin Feat</label>
        <div class="visual-card-grid">
          ${featsList.map((ft) => {
            const selected = f.originFeatName === ft.display_name;
            return `
              <button type="button" class="visual-card ${selected ? "selected" : ""} ${isLocked ? "disabled-card" : ""}" ${isLocked ? "disabled" : ""} onclick="state.setupForm.originFeatName=state.setupForm.originFeatName==='${esc(ft.display_name)}' ? '' : '${esc(ft.display_name)}'; render();">
                <div class="visual-card-title">${esc(ft.display_name)}</div>
                <div class="visual-card-sub">${esc(ft.summary || ft.perk_label || "")}</div>
              </button>
            `;
          }).join("")}
        </div>
      ` : ""}
    </div>
    <div class="row" style="justify-content:space-between;">
      <button onclick="state.setupTab='class'; render();">← Back to Class &amp; Subclass</button>
      <button class="primary" onclick="state.setupTab='stats'; render();">Next: Stats &amp; Level →</button>
    </div>
  `;

  const statsTabHtml = `
    <div class="card">
      <h3>Step 6 — Starting Level, Gear Path &amp; Ability Scores</h3>
      <label>Starting Level *</label>
      <div class="visual-card-grid">
        <button type="button" class="visual-card ${Number(f.startingLevel) === 1 ? "selected" : ""} ${isLocked ? "disabled-card" : ""}" ${isLocked ? "disabled" : ""} onclick="state.setupForm.startingLevel=1; state.setupForm.maxHp=12; render();">
          <div class="visual-card-title">Level 1</div>
          <div class="visual-card-sub">Grounded 5.5e opener with core origin features.</div>
        </button>
        <button type="button" class="visual-card ${Number(f.startingLevel) === 3 ? "selected" : ""} ${isLocked ? "disabled-card" : ""}" ${isLocked ? "disabled" : ""} onclick="state.setupForm.startingLevel=3; state.setupForm.maxHp=22; render();">
          <div class="visual-card-title">Level 3</div>
          <div class="visual-card-sub">Subclass unlocked from Scene 1 with higher HP &amp; gold.</div>
        </button>
      </div>

      <label>Starting Gear Path *</label>
      <div class="visual-card-grid">
        <button type="button" class="visual-card ${f.startingGearMode === "pack_plus_gold" ? "selected" : ""} ${isLocked ? "disabled-card" : ""}" ${isLocked ? "disabled" : ""} onclick="state.setupForm.startingGearMode='pack_plus_gold'; render();">
          <div class="visual-card-title">Gear Pack + Starting Gold</div>
          <div class="visual-card-sub">Standard starting allowance with pack &amp; gold deductions/refunds.</div>
        </button>
        <button type="button" class="visual-card ${f.startingGearMode === "gold_only" ? "selected" : ""} ${isLocked ? "disabled-card" : ""}" ${isLocked ? "disabled" : ""} onclick="state.setupForm.startingGearMode='gold_only'; render();">
          <div class="visual-card-title">Gold-Only Self-Outfitting</div>
          <div class="visual-card-sub">Extra starting gold allowance to hand-pick every item.</div>
        </button>
      </div>

      <label>Adventure Style / Power Tone</label>
      <div class="visual-card-grid">
        ${[
          ["standard_fantasy", "Standard Fantasy", "27-pt buy & core 5.5e progression."],
          ["high_fantasy", "High Fantasy", "35-pt buy & elevated baseline stats."],
          ["epic_fantasy", "Epic Fantasy", "44-pt buy & heroic epic arrays."]
        ].map(([tierKey, title, sub]) => `
          <button type="button" class="visual-card ${f.adventureTier === tierKey ? "selected" : ""}" onclick="onAdventureTierChange('${tierKey}', ${isLocked})">
            <div class="visual-card-title">${title}</div>
            <div class="visual-card-sub">${sub}</div>
          </button>
        `).join("")}
      </div>

      <label>Stat Generation Method</label>
      <div class="visual-card-grid">
        ${statMethodsList.map((m) => {
          const selected = f.statMethod === m.method_key;
          return `
            <button type="button" class="visual-card ${selected ? "selected" : ""} ${isLocked ? "disabled-card" : ""}" ${isLocked ? "disabled" : ""} onclick="applyStatMethodPreset('${esc(m.method_key)}', ${isLocked})">
              <div class="visual-card-title">${esc(m.display_name)}</div>
              <div class="visual-card-sub">${esc(m.summary || "")}</div>
            </button>
          `;
        }).join("")}
      </div>

      <div class="row" style="justify-content:space-between; align-items:center; margin-bottom:8px;">
        <label>Ability Scores (Total: ${statTotal}${pbBudget ? ` · Points: ${pbSpent}/${pbBudget.pool}` : ""})</label>
        <span class="badge">${pbBudget ? "Step +/- within pool" : (getActiveStatPool(f) ? "Pick from dropdown or bubbles (auto-swaps)" : "Click - / + to swap assigned scores")}</span>
      </div>
      ${isRolledStatMethod(f.statMethod) ? (() => {
        const sets = Array.isArray(f.rolledSets) && f.rolledSets.length ? f.rolledSets : [];
        const activeIdx = Number(f.rolledSetIndex) || 0;
        return `
          <div class="row" style="gap:8px; flex-wrap:wrap; margin-bottom:10px; align-items:center;">
            ${sets.map((set, idx) => `
              <button type="button" class="filter-chip ${idx === activeIdx ? "active" : ""}" ${isLocked ? "disabled" : ""} onclick="selectRolledStatSet(${idx}, ${isLocked})">
                Set ${idx + 1}: [${set.join(", ")}]
              </button>
            `).join("")}
            <button type="button" class="btn" style="padding:4px 10px; font-size:0.8rem;" ${isLocked ? "disabled" : ""} onclick="applyStatMethodPreset('${esc(f.statMethod)}', ${isLocked})">Re-Roll 5 Sets</button>
          </div>
        `;
      })() : ""}
      ${(() => {
        const activePool = getActiveStatPool(f);
        if (activePool) {
          const remainingCounts = {};
          activePool.forEach((n) => { remainingCounts[n] = (remainingCounts[n] || 0) + 1; });
          ABILITY_KEYS.forEach((k) => {
            const v = Number(f.stats[k]);
            if (remainingCounts[v] > 0) remainingCounts[v] -= 1;
          });
          const uniquePool = Array.from(new Set(activePool)).sort((a, b) => b - a);
          return `
            <div class="stat-slot-grid">
              ${ABILITY_KEYS.map((k) => {
                const val = Number(f.stats[k] ?? 10);
                return `
                  <div class="stat-slot-card">
                    <div class="stat-slot-header">
                      <span>${k.toUpperCase()}</span>
                      <span class="badge">${calcMod(val)}</span>
                    </div>
                    <select ${isLocked ? "disabled" : ""} onchange="assignArrayStatValue('${k}', this.value, ${isLocked})" style="width:100%; margin:6px 0 8px; padding:6px 8px; border-radius:8px; background:#0d1118; color:var(--text); border:1px solid var(--border);">
                      ${activePool.map((opt) => `<option value="${opt}" ${opt === val ? "selected" : ""}>${opt} (${calcMod(opt)})</option>`).join("")}
                    </select>
                    <div class="row" style="gap:4px; flex-wrap:wrap;">
                      ${uniquePool.map((opt) => {
                        const isCurrent = opt === val;
                        const isUnused = (remainingCounts[opt] || 0) > 0;
                        return `<button type="button" class="filter-chip ${isCurrent ? "active" : ""}" style="padding:2px 8px; font-size:0.78rem; ${!isCurrent && !isUnused ? "opacity:0.65;" : ""}" ${isLocked ? "disabled" : ""} onclick="assignArrayStatValue('${k}', ${opt}, ${isLocked})">${opt}</button>`;
                      }).join("")}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          `;
        }
        return `
          <div class="stat-slot-grid">
            ${ABILITY_KEYS.map((k) => {
              const val = Number(f.stats[k] ?? 10);
              return `
                <div class="stat-slot-card">
                  <div class="stat-slot-header">
                    <span>${k.toUpperCase()}</span>
                    <span class="badge">${calcMod(val)}</span>
                  </div>
                  <div class="stat-stepper">
                    <button type="button" ${isLocked ? "disabled" : ""} onclick="adjustStat('${k}', -1, ${isLocked})">-</button>
                    <span class="stat-val">${val}</span>
                    <button type="button" ${isLocked ? "disabled" : ""} onclick="adjustStat('${k}', 1, ${isLocked})">+</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `;
      })()}
    </div>
    <div class="row" style="justify-content:space-between;">
      <button onclick="state.setupTab='background'; render();">← Back to Background &amp; Feat</button>
      <button class="primary" onclick="state.setupTab='gear'; render();">Next: Gear &amp; Spells →</button>
    </div>
  `;

  const gearTabHtml = `
    <div class="card">
      <h3>Step 7 — Starter Gear, Armor, Weapons &amp; Spells</h3>
      ${spellsAndGearList.length ? (() => {
        const gearInfo = getAffordableGearItems(f);
        const activeCat = f.gearCategory || "all";
        return `
          <div class="row" style="justify-content:space-between; align-items:center; margin-bottom:8px;">
            <label>Remaining Starting Gold: ${gearInfo.remaining} gp / ${gearInfo.budget} gp</label>
            <div class="filter-bar" style="margin:0; flex-wrap:wrap;">
              ${[["all", "All"], ["armor", "Armor"], ["weapon", "Weapons"], ["kit", "Kits & Packs"], ["tool", "Tools"], ["gear", "Gear"], ["component", "Components"], ["spell", "Spells"]].map(([catKey, lbl]) => `
                <button type="button" class="filter-chip ${activeCat === catKey ? "active" : ""}" onclick="state.setupForm.gearCategory='${catKey}'; render();">${lbl}</button>
              `).join("")}
            </div>
          </div>
          <div class="row" style="gap:8px; margin-bottom:10px; align-items:center;">
            <input type="text" value="${esc(f.gearSearch || "")}" placeholder="Search kits, tools, armor, weapons, potions, spells..." oninput="state.setupForm.gearSearch=this.value; render();" style="flex:1; min-width:220px;" />
            ${f.selectedGearAndSpells.length ? `<span class="badge info">${f.selectedGearAndSpells.length} equipped</span>` : ""}
          </div>
          ${gearInfo.overBudget ? `
            <div class="error-box">
              <strong>Over Starting Gold Budget by ${gearInfo.overBudgetAmount} gp!</strong> Spent ${gearInfo.spent} gp of ${gearInfo.budget} gp.
            </div>
          ` : ""}
          ${activeCat === "weapon" ? `
            <div class="descriptor-box" style="margin-bottom:10px;">
              <div style="font-weight:700; margin-bottom:4px;">Weapon Mastery Quick Guide</div>
              <div class="tile-sub" style="color:var(--text);"><strong>Sap:</strong> Disadvantage on target's next attack. <strong>Nick:</strong> Light extra attack inside Attack action. <strong>Vex:</strong> Advantage on next attack. <strong>Cleave:</strong> Follow-up strike vs. nearby foe.</div>
            </div>
          ` : ""}
          ${activeCat === "spell" ? (() => {
            const spellInfo = getSpellTierInfo(f);
            const activeLvlBubble = f.spellLevelFilter || "all";
            return `
              <div class="filter-bar">
                ${[["all", "All Levels"], ["0", "Cantrips"], ["1", "Level 1"], ["2", "Level 2"], ["3", "Level 3"]].map(([lvlKey, lbl]) => `
                  <button type="button" class="filter-chip ${activeLvlBubble === lvlKey ? "active" : ""}" onclick="state.setupForm.spellLevelFilter='${lvlKey}'; render();">${lbl}</button>
                `).join("")}
              </div>
              <div class="descriptor-box" style="margin-bottom:10px;">
                <div style="font-weight:700; margin-bottom:4px;">Eligible Spells (${esc(spellInfo.slotSummary)})</div>
              </div>
            `;
          })() : ""}
          <div class="gear-table-wrap">
            <table class="gear-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Type</th>
                  <th>Details</th>
                  <th>Cost</th>
                  <th>Equip</th>
                </tr>
              </thead>
              <tbody>
                ${gearInfo.items.length ? gearInfo.items.map((item) => {
                  const checked = f.selectedGearAndSpells.includes(item.display_name);
                  const cost = getItemCostGp(item);
                  const catGroup = getItemCategoryGroup(item);
                  return `
                    <tr class="${checked ? "selected-row" : ""}">
                      <td>
                        <div class="gear-item-cell">
                          ${renderArtThumb("", item.display_name, catGroup, "sm")}
                          <strong>${esc(item.display_name)}</strong>
                        </div>
                      </td>
                      <td><span class="badge">${esc(catGroup)}</span></td>
                      <td class="tile-sub" style="color:var(--text);">${esc(item.summary || item.tag_label || "")}</td>
                      <td>${cost ? `<span class="badge warn">${cost} gp</span>` : `<span class="badge">Free / Spell</span>`}</td>
                      <td>
                        <div class="row" style="gap:6px; flex-wrap:nowrap;">
                          <button type="button" class="${checked ? "primary" : ""}" ${isLocked ? "disabled" : ""} onclick="toggleArrayItem(state.setupForm.selectedGearAndSpells, '${esc(item.display_name)}')">
                            ${checked ? "Equipped" : "Equip"}
                          </button>
                          ${checked ? `<button type="button" class="btn" ${isLocked ? "disabled" : ""} onclick="sellGearItem('${esc(item.display_name)}', ${isLocked})">Sell</button>` : ""}
                        </div>
                      </td>
                    </tr>
                  `;
                }).join("") : `<tr><td colspan="5" class="empty">No items in this category fit within your ${gearInfo.budget} gp starting gold budget.</td></tr>`}
              </tbody>
            </table>
          </div>
        `;
      })() : `<div class="empty">No gear or spell presets loaded.</div>`}
    </div>
    <div class="row" style="justify-content:space-between;">
      <button onclick="state.setupTab='stats'; render();">← Back to Stats &amp; Level</button>
      <button class="primary" onclick="state.setupTab='rules'; render();">Next: Rules &amp; Launch →</button>
    </div>
  `;

  const rulesTabHtml = `
    <div class="card">
      <h3>Step 8 — Combat, Progression, DM Roll Mode &amp; House Toggles</h3>
      <div class="tile-sub" style="margin-bottom:10px;">Always-On: <strong>No Coin Weight</strong> · <strong>CP / SP / GP Only</strong> (never EP or PP).</div>

      <label>Combat Mode</label>
      <div class="visual-card-grid">
        <button type="button" class="visual-card ${f.combatMode !== "turn_by_turn" ? "selected" : ""}" onclick="state.setupForm.combatMode='narrative'; render();">
          <div class="visual-card-title">Narrative Combat</div>
          <div class="visual-card-sub">Fast-paced theatrical encounters with 5.5e mechanics.</div>
        </button>
        <button type="button" class="visual-card ${f.combatMode === "turn_by_turn" ? "selected" : ""}" onclick="state.setupForm.combatMode='turn_by_turn'; render();">
          <div class="visual-card-title">Turn-by-Turn Combat</div>
          <div class="visual-card-sub">Strict initiative order, action economy, and positioning.</div>
        </button>
      </div>

      <label>Progression Mode</label>
      <div class="visual-card-grid">
        <button type="button" class="visual-card ${f.progressionMode !== "xp" ? "selected" : ""}" onclick="state.setupForm.progressionMode='milestone'; render();">
          <div class="visual-card-title">Milestone (Default)</div>
          <div class="visual-card-sub">Level up on major story beats and arc completions.</div>
        </button>
        <button type="button" class="visual-card ${f.progressionMode === "xp" ? "selected" : ""}" onclick="state.setupForm.progressionMode='xp'; render();">
          <div class="visual-card-title">XP Progression</div>
          <div class="visual-card-sub">Track encounter and quest XP directly on your sheet.</div>
        </button>
      </div>

      <label>DM Prompt &amp; Roll Mode</label>
      <div class="visual-card-grid">
        <button type="button" class="visual-card ${f.diceRollMode !== "player_rolls" ? "selected" : ""}" onclick="state.setupForm.diceRollMode='dm_rolls'; render();">
          <div class="visual-card-title">DM Prompt &amp; Roll Assist</div>
          <div class="visual-card-sub">DM handles routine prompts and roll cadence.</div>
        </button>
        <button type="button" class="visual-card ${f.diceRollMode === "player_rolls" ? "selected" : ""}" onclick="state.setupForm.diceRollMode='player_rolls'; render();">
          <div class="visual-card-title">Player Rolls &amp; Reports</div>
          <div class="visual-card-sub">Roll dice yourself and report totals in chat.</div>
        </button>
      </div>

      <label>Bookkeeping &amp; House Rule Toggles</label>
      <div class="checkbox-grid">
        <label class="check-chip"><input type="checkbox" ${f.trackEncumbrance ? "checked" : ""} onchange="state.setupForm.trackEncumbrance=this.checked; render();" /> Track Encumbrance (non-coin gear)</label>
        <label class="check-chip"><input type="checkbox" ${f.abstractAmmoAndMinorComponents ? "checked" : ""} onchange="state.setupForm.abstractAmmoAndMinorComponents=this.checked; render();" /> Abstract Ammo &amp; Minor Components (&lt; 10 gp)</label>
        <label class="check-chip"><input type="checkbox" ${f.trackEverydayJunk ? "checked" : ""} onchange="state.setupForm.trackEverydayJunk=this.checked; render();" /> Track Everyday Junk</label>
      </div>
    </div>

    <div class="row" style="justify-content:space-between; align-items:center;">
      <button onclick="state.setupTab='gear'; render();">← Back to Gear &amp; Spells</button>
      <div class="row" style="gap:8px;">
        <button onclick="saveSetup(false)">Save Draft</button>
        <button class="primary" onclick="saveSetup(true)">Save &amp; Launch Scene 1</button>
      </div>
    </div>
  `;

  const stepMap = {
    world: worldStepHtml,
    identity: identityStepHtml,
    species: speciesStepHtml,
    class: classStepHtml,
    background: backgroundStepHtml,
    stats: statsTabHtml,
    gear: gearTabHtml,
    rules: rulesTabHtml
  };

  document.getElementById("app").innerHTML = `
    <div class="sticky-hud">
      <div>
        <strong>${esc(c.campaign_name || f.campaignName || "New Campaign")}</strong>
        <span class="badge ${isLocked ? "info" : "warn"}" style="margin-left:8px;">${isLocked ? "Scene 1 Locked" : "Draft Setup"}</span>
      </div>
      <div class="hud-metrics">
        <span class="hud-metric">Lv <strong>${esc(f.startingLevel)}</strong></span>
        <span class="hud-metric">HP <strong>${esc(f.maxHp)}</strong></span>
        <span class="hud-metric">Gold Left <strong>${esc(gearBudgetInfo.remaining)} gp</strong></span>
        <span class="hud-metric">Save <strong>${esc(c.active_save_id || "unsaved")}</strong></span>
      </div>
    </div>

    ${state.validationError ? `<div class="error-box">${esc(state.validationError)}</div>` : ""}
    ${state.notice ? `<div class="ok-box">${esc(state.notice)}</div>` : ""}

    <div class="subtabs">
      <button type="button" class="subtab-btn ${setupTab === "world" ? "active" : ""}" onclick="state.setupTab='world'; render();">1. World &amp; AP</button>
      <button type="button" class="subtab-btn ${setupTab === "identity" ? "active" : ""}" onclick="state.setupTab='identity'; render();">2. Identity &amp; Art</button>
      <button type="button" class="subtab-btn ${setupTab === "species" ? "active" : ""}" onclick="state.setupTab='species'; render();">3. Species</button>
      <button type="button" class="subtab-btn ${setupTab === "class" ? "active" : ""}" onclick="state.setupTab='class'; render();">4. Class</button>
      <button type="button" class="subtab-btn ${setupTab === "background" ? "active" : ""}" onclick="state.setupTab='background'; render();">5. Background</button>
      <button type="button" class="subtab-btn ${setupTab === "stats" ? "active" : ""}" onclick="state.setupTab='stats'; render();">6. Stats</button>
      <button type="button" class="subtab-btn ${setupTab === "gear" ? "active" : ""}" onclick="state.setupTab='gear'; render();">7. Gear (${(f.selectedGearAndSpells || []).length})</button>
      <button type="button" class="subtab-btn ${setupTab === "rules" ? "active" : ""}" onclick="state.setupTab='rules'; render();">8. Rules</button>
    </div>

    ${stepMap[setupTab] || worldStepHtml}
  `;
}

async function saveSetup(launchScene1) {
  if (!state.setupForm && state.detail) initSetupFormFromDetail();
  const f = state.setupForm;
  if (!f) return;

  const charName = (f.characterName || "").trim();
  const species = (f.speciesName || "").trim();
  const className = (f.className || "").trim();
  const startLevel = Number(f.startingLevel) === 3 ? 3 : 1;

  const missing = [];
  if (!charName) missing.push("Character Name");
  if (!species) missing.push("Species / Lineage");
  if (!className) missing.push("Class");
  if (startLevel === 3 && !(f.subclassName || "").trim()) missing.push("Subclass (Level 3)");

  if (missing.length) {
    state.validationError = `Missing required fields: ${missing.join(", ")}`;
    render();
    return;
  }

  if (launchScene1 && !confirm("Save and lock in your character build for Scene 1? Build choices cannot be retconned once Scene 1 starts.")) {
    return;
  }

  state.validationError = "";
  const id = state.campaignId;
  const conMod = Math.floor((Number(f.stats.con ?? 10) - 10) / 2);
  const classObj = getClassesList().find((c) => c.display_name === className);
  const hitDie = Number(classObj?.hit_die || 8);
  const computedMaxHp = Math.max(
    1,
    startLevel === 3
      ? (hitDie + conMod) + (2 * (Math.floor(hitDie / 2) + 1 + conMod))
      : (hitDie + conMod)
  );

  const statsPayload = {};
  for (const k of ABILITY_KEYS) {
    statsPayload[`${k}_score`] = Number(f.stats[k] ?? 10);
    statsPayload[`base_${k}`] = Number(f.stats[k] ?? 10);
  }

  const chosenAp = (state.presets.preset_adventure_paths || []).find((a) => a.ap_key === f.adventurePathKey) || null;
  const chosenBg = (state.presets.preset_backgrounds_and_feats || []).find(
    (b) => b.entry_type === "background" && b.display_name === f.backgroundName
  ) || null;
  const bgSystems = Array.isArray(chosenBg?.systems_json) ? chosenBg.systems_json : [];
  const effectiveHookMode = chosenAp && f.hookMode === "ap_hook" ? "ap_hook" : "random_hook";
  const nextHookText = effectiveHookMode === "ap_hook" && chosenAp
    ? (chosenAp.default_hook || `${chosenAp.ap_title} opening hook.`)
    : `Random 5.5e hook in ${f.worldName}${f.hookFlavors.length ? ` with ${f.hookFlavors.join(" + ")} themes` : ""}.`;

  const existingResources = (state.detail?.character?.class_resources_json && typeof state.detail.character.class_resources_json === "object")
    ? state.detail.character.class_resources_json
    : {};

  await fetch(`${API}/campaigns/${encodeURIComponent(id)}/character`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      character_name: charName,
      gender_identity: (f.genderIdentity || "").trim() || null,
      pronouns: (f.pronouns || "").trim() || null,
      species_or_lineage: species,
      class_name: className,
      subclass_name: (f.subclassName || "").trim(),
      starting_level: startLevel,
      level: startLevel,
      max_hp: computedMaxHp,
      current_hp: computedMaxHp,
      character_image_url: (f.characterImageUrl || "").trim() || null,
      character_image_key: (f.characterImageKey || "").trim() || null,
      image_status: (f.characterImageUrl || f.characterImageKey) ? "attached" : "pending",
      backstory: f.backstory || "",
      stat_method: f.statMethod || "point_buy_27",
      starting_gear_mode: f.startingGearMode || "pack_plus_gold",
      class_resources_json: {
        ...existingResources,
        background_name: f.backgroundName || "",
        background_systems: bgSystems,
        origin_feat_name: f.originFeatName || "",
        age_text: f.ageText || "",
        gender_text: f.genderText || "",
        selected_presets: f.selectedGearAndSpells || []
      },
      ...statsPayload
    })
  });

  const existingHouseRules = (state.detail?.world_state?.house_rules_json && typeof state.detail.world_state.house_rules_json === "object")
    ? state.detail.world_state.house_rules_json
    : {};
  const nextHouseRules = {
    ...existingHouseRules,
    setting_name: f.worldName,
    adventure_path_key: chosenAp ? chosenAp.ap_key : null,
    adventure_path_title: chosenAp ? chosenAp.ap_title : null,
    active_setting_and_ap_systems: Array.from(new Set([
      ...(Array.isArray(existingHouseRules.active_setting_and_ap_systems) ? existingHouseRules.active_setting_and_ap_systems : []),
      ...bgSystems
    ]))
  };

  await fetch(`${API}/campaigns/${encodeURIComponent(id)}/world`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      combat_mode: f.combatMode || "narrative",
      progression_mode: f.progressionMode || "milestone",
      dice_roll_mode: f.diceRollMode || "dm_rolls",
      track_encumbrance: Boolean(f.trackEncumbrance),
      abstract_ammo_and_minor_components: Boolean(f.abstractAmmoAndMinorComponents),
      track_everyday_junk: Boolean(f.trackEverydayJunk),
      house_rules_json: nextHouseRules
    })
  });

  await fetch(`${API}/campaigns/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      campaign_name: f.isCustomName ? (f.campaignName || "").trim() : "",
      is_custom_name: Boolean(f.isCustomName),
      setting_name: f.worldName,
      adventure_path_key: chosenAp ? chosenAp.ap_key : null,
      adventure_path_title: chosenAp ? chosenAp.ap_title : null,
      hook_mode: effectiveHookMode,
      hook_flavors_json: f.hookFlavors || [],
      adventure_hook: nextHookText,
      is_locked: launchScene1,
      scene_1_launched: launchScene1
    })
  });

  await loadCampaign(id, launchScene1 ? "dashboard" : "setup");
  state.notice = launchScene1
    ? `Saved and locked for Scene 1! Return to your ChatGPT DM to launch Scene 1 for Campaign ID: ${id}.`
    : "Draft saved.";
  render();
}

function merchantStockQuantity(item) {
  if (!item || typeof item !== "object" || item.quantity === null || item.quantity === undefined || item.quantity === "") return null;
  const n=Number(item.quantity); return Number.isFinite(n) && n>=0 ? n : null;
}
function merchantStockPrice(item) {
  if (!item || typeof item !== "object") return "Unpriced";
  let copper=0,found=false;
  for(const [unit,rate] of [["gp",100],["sp",10],["cp",1]]) {
    const raw=item["price_"+unit] ?? item["cost_"+unit]; if(raw===undefined || raw===null || raw==="") continue;
    const n=Number(raw);if(!Number.isFinite(n)||n<0)return "Unpriced";
    found=true;copper+=Math.round(n*rate);
  }
  if(!found)return "Unpriced";if(!copper)return "0 cp";
  const parts=[],gp=Math.floor(copper/100);copper%=100;
  const sp=Math.floor(copper/10);copper%=10;
  if(gp)parts.push(gp+" gp");if(sp)parts.push(sp+" sp");if(copper)parts.push(copper+" cp");
  return parts.join(" ");
}
function merchantStockCategory(item) {return String(item?.category || item?.item_category || "Other goods").trim() || "Other goods";}
function merchantStockCount(items) {return items.filter(item=>merchantStockQuantity(item)>0).length;}

function coinPurse(items) {
  return (items || []).filter(it => String(it.item_category || "").trim().toLowerCase() === "currency")
    .reduce((sum, it) => {
      const quantity = Math.max(0, Number(it.quantity ?? 1) || 0);
      for (const denomination of ["gp", "sp", "cp"]) {
        sum[denomination] += (Number(it["value_" + denomination]) || 0) * quantity;
      }
      return sum;
    }, { gp: 0, sp: 0, cp: 0 });
}
function spellcastingScore(character, resources = {}) {
  const raw = String(resources.spellcasting_ability || "").trim().toLowerCase();
  const aliases = {intelligence:"int",wisdom:"wis",charisma:"cha",int:"int",wis:"wis",cha:"cha"};
  const cls = String(character.class_name || "").toLowerCase();
  const ability = aliases[raw] || (/(ranger|cleric|druid)/.test(cls) ? "wis" : /(bard|paladin|sorcerer|warlock)/.test(cls) ? "cha" : "int");
  return Number(character[ability + "_score"] ?? character["base_" + ability] ?? 10);
}
function knownFactionContacts(faction, npcs) {
  if (!faction || typeof faction !== "object" || !Array.isArray(faction.known_contacts)) return [];
  const byId = new Map((npcs || []).map(n => [String(n.id), n]));
  const seen = new Set();
  return faction.known_contacts.flatMap(link => {
    if (!link || link.known !== true || !link.relationship || !link.evidence) return [];
    const id = String(link.npc_id || "");
    const npc = byId.get(id);
    if (!npc || seen.has(id)) return [];
    seen.add(id);
    return [{ npc, relationship: String(link.relationship), evidence: String(link.evidence) }];
  });
}
function knownFactionQuestTag(item, factions) {
  const f = (factions || []).find(f => typeof f === "object" && f && Array.isArray(f.known_quest_ids) && f.known_quest_ids.some(id => String(id) === String(item?.id)));
  return f ? String(f.name || f.faction || "Faction") : (item?.scope === "world" ? "World / Multi-Faction" : "Faction");
}
function factionDescription(faction) {
  if (!faction || typeof faction !== "object") return "";
  return String(faction.description || faction.notes || "").trim();
}
// A status descriptor reflects recorded DM knowledge, not a trust-bar inference.
// A defeated NPC is not automatically dead; missing status stays unknown.
function npcStatusDescriptor(npc) {
  const clean = value => String(value ?? "").trim().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  const relationship = clean(npc?.relationship_status);
  const activity = clean(npc?.companion_status);
  const known = v => Boolean(v) && !/^(none|unknown|n\/a|not recorded)$/i.test(v);
  const parts = [];
  if (known(relationship)) parts.push(relationship);
  if (known(activity) && !parts.some(value => value.toLowerCase() === activity.toLowerCase())) {
    parts.push(activity.toLowerCase() === "traveling" && npc?.is_companion ? "traveling companion" : activity);
  } else if (npc?.is_companion && !known(activity)) {
    parts.push("companion");
  }
  if (!parts.length) return "Unknown";
  return parts.map(v => v.charAt(0).toUpperCase() + v.slice(1)).join(" · ");
}

function renderNpcStatus(npc) {
  return '<div class="tile-sub npc-status-descriptor" style="margin-top:4px; overflow-wrap:anywhere;"><strong style="color:var(--text);">Status:</strong> ' + esc(npcStatusDescriptor(npc)) + '</div>';
}

function npcDirectoryCategories() {
  return [
    ["all", "All NPCs"], ["companions", "Companions"], ["allies", "Allies"],
    ["merchants", "Merchants & Services"], ["notable", "Notable NPCs"],
    ["neutral", "Neutral & Unintroduced"], ["adversaries", "Adversaries"],
    ["creatures", "Creatures & Animals"], ["archived", "Archived"]
  ];
}

function npcDirectoryDefaults() {
  return { category: "all", search: "", location: "all", faction: "all" };
}

function npcDirectoryText(value) {
  return String(value ?? "").trim().replace(/[_-]+/g, " ").replace(/\s+/g, " ").toLowerCase();
}

function npcDirectoryCategoryKeys(npc, ownsShop, hasKnownFaction) {
  const role = npcDirectoryText(npc.role_or_title);
  const relationship = npcDirectoryText(npc.relationship_status);
  const activity = npcDirectoryText(npc.companion_status);
  const status = npcDirectoryText(npc.current_status || npc.npc_status || "");
  const states = [relationship, activity, status].flatMap(v => v.split(/[·;|]/).map(w => w.trim())).filter(Boolean);
  const archived = states.some(v => /^(defeated|deceased|dead|slain|destroyed|disabled|archived|inactive|permanently departed|banished|retired from the campaign)\b/.test(v));
  const unintroduced = states.some(v => /\b(unintroduced|not personally introduced|not yet introduced|not met|unknown relationship|public contact)\b/.test(v));
  const hostile = states.some(v => /^(hostile|enemy|nemesis|antagonistic|adversary|opposed)\b/.test(v)) ||
    /\b(antagonist|roadside attacker|attacker|gang enforcer|hostile raider|adversary|enemy combatant)\b/.test(role) ||
    (archived && states.some(v => /^defeated\b/.test(v)) && /\b(guard|raider|scout|enforcer|opponent)\b/.test(role));
  const trust = Number(npc.trust_score);
  const companion = npc.is_companion === true && !archived &&
    !/^(former|dismissed|departed|inactive|none|deceased|dead)\b/.test(activity);
  const ally = !unintroduced && !hostile && !archived && (companion || (Number.isFinite(trust) && trust >= 2) ||
    states.some(v => /\b(steadfast ally|ally|allied|friendly|trusted|grateful patron|supportive|devoted)\b/.test(v) && !/\b(not|formerly|former|no longer)\b/.test(v)));
  const merchant = ownsShop || /\b(merchant|shopkeeper|trader|trading post proprietor|proprietor|innkeeper|tavernkeeper|barkeep|blacksmith|armorer|weaponsmith|apothecary|healer|librarian|service provider|ferryman|stablemaster|craftsperson|quartermaster|guide for hire)\b/.test(role);
  const notable = hasKnownFaction || /\b(patron|townmaster|mayor|magistrate|official|leader|governor|representative|adventurer|shrine caretaker|priest|priestess|surveyor|quest giver|captain of the guard|diplomat|scholar|noble|chief|elder|ruler|royal|councilor|councillor)\b/.test(role);
  const creature = /\b(animal|creature|beast|monster|construct|animated stone guardian|animated guardian|familiar|wildlife|wild animal|undead|elemental)\b/.test(role);
  const keys = [];
  if (companion) keys.push("companions");
  if (ally) keys.push("allies");
  if (merchant) keys.push("merchants");
  if (notable) keys.push("notable");
  if (!archived && !hostile && !ally && !companion) keys.push("neutral");
  if (hostile) keys.push("adversaries");
  if (creature) keys.push("creatures");
  if (archived) keys.push("archived");
  return keys.length ? keys : ["neutral"];
}

function getNpcDirectoryModel(detail) {
  const d = detail || {};
  const cid = String(d.campaign?.campaign_id || "");
  const byId = new Map();
  for (const npc of (Array.isArray(d.npcs) ? d.npcs : [])) {
    if (!npc?.id || (cid && npc.campaign_id && String(npc.campaign_id) !== cid)) continue;
    const id = String(npc.id);
    if (!byId.has(id)) byId.set(id, npc);
  }
  const npcs = [...byId.values()];
  const shopOwners = new Set((Array.isArray(d.shops) ? d.shops : [])
    .filter(sh => !cid || !sh.campaign_id || String(sh.campaign_id) === cid).map(sh => String(sh.owner_npc_id || "")).filter(Boolean));
  const locations = new Map((Array.isArray(d.locations) ? d.locations : [])
    .filter(loc => !cid || !loc.campaign_id || String(loc.campaign_id) === cid).map(loc => [String(loc.id), loc]));
  const factionChoices = new Map();
  const npcFactions = new Map();
  for (const faction of (Array.isArray(d.world_state?.faction_state_json) ? d.world_state.faction_state_json : [])) {
    if (!faction || typeof faction !== "object" || !String(faction.name || faction.faction || "").trim()) continue;
    const name = String(faction.name || faction.faction).trim();
    const key = "faction:" + npcDirectoryText(name);
    if (!factionChoices.has(key)) factionChoices.set(key, name);
    // Only explicit, evidenced, player-known contacts; never infer faction membership from names/roles.
    for (const contact of knownFactionContacts(faction, npcs)) {
      const npcId = String(contact.npc.id);
      if (!npcFactions.has(npcId)) npcFactions.set(npcId, new Map());
      npcFactions.get(npcId).set(key, name);
    }
  }
  const locationChoices = new Map();
  const rows = npcs.map(npc => {
    const id = String(npc.id);
    const recorded = locations.get(String(npc.location_id || ""));
    const rawPlace = String(npc.current_location_name || recorded?.name || "").trim();
    const locationName = !rawPlace || /^(unknown|whereabouts unknown|unconfirmed|not recorded|none)$/i.test(rawPlace) ? "Unknown / unconfirmed" : rawPlace;
    const locationKey = locationName === "Unknown / unconfirmed" ? "unknown" :
      (recorded ? "id:" + String(recorded.id) : "name:" + npcDirectoryText(locationName));
    if (!locationChoices.has(locationKey)) locationChoices.set(locationKey, locationName);
    const knownFactions = [...(npcFactions.get(id) || new Map()).entries()].map(([key, label]) => ({ key, label }));
    const categories = npcDirectoryCategoryKeys(npc, shopOwners.has(id), knownFactions.length > 0);
    const search = npcDirectoryText([npc.name, npc.role_or_title, npc.relationship_status, npc.current_status, npc.companion_status].filter(Boolean).join(" "));
    return { id, npc, categories, locationKey, locationName, knownFactions, search };
  }).sort((a,b) => Number(a.categories.includes("archived")) - Number(b.categories.includes("archived")) ||
    String(a.npc.name || "").localeCompare(String(b.npc.name || ""), undefined, { sensitivity:"base" }));
  const sortChoices = map => [...map.entries()].sort((a,b) => a[1].localeCompare(b[1], undefined, { sensitivity:"base" }));
  return { rows, locations:sortChoices(locationChoices), factions:sortChoices(factionChoices) };
}

function npcDirectoryFilters(model) {
  const f = { ...npcDirectoryDefaults(), ...(state.npcDirectoryFilters || {}) };
  if (!npcDirectoryCategories().some(([key]) => key === f.category)) f.category = "all";
  if (f.location !== "all" && !model.locations.some(([key]) => key === f.location)) f.location = "all";
  if (f.faction !== "all" && f.faction !== "unconfirmed" && !model.factions.some(([key]) => key === f.faction)) f.faction = "all";
  state.npcDirectoryFilters = f;
  return f;
}

function npcDirectoryMatches(model, filters) {
  const terms = npcDirectoryText(filters.search).split(" ").filter(Boolean);
  const base = model.rows.filter(row =>
    terms.every(term => row.search.includes(term)) &&
    (filters.location === "all" || row.locationKey === filters.location) &&
    (filters.faction === "all" || (filters.faction === "unconfirmed" ? !row.knownFactions.length : row.knownFactions.some(f => f.key === filters.faction)))
  );
  const counts = Object.fromEntries(npcDirectoryCategories().map(([k]) => [k, k === "all" ? base.length : base.filter(r => r.categories.includes(k)).length]));
  const visible = new Set(base.filter(row => filters.category === "all" || row.categories.includes(filters.category)).map(r => r.id));
  return { counts, visible };
}

function renderNpcDirectoryBadges(row) {
  const names = new Map(npcDirectoryCategories());
  return `<div class="npc-category-tags" aria-label="Directory categories">${row.categories.map(key => `<span class="npc-directory-tag npc-tag-${esc(key)}">${esc(names.get(key) || key)}</span>`).join("")}</div>`;
}

function renderNpcKnownFactions(row) {
  if (!row?.knownFactions?.length) return "";
  return `<div class="npc-known-factions"><strong>Known faction:</strong> ${row.knownFactions.map(f=>esc(f.label)).join(" · ")}</div>`;
}

function renderNpcDirectoryControls(model, filters, match) {
  const options = (items, selected) => items.map(([key,label]) => `<option value="${esc(key)}"${key===selected?" selected":""}>${esc(label)}</option>`).join("");
  const categories = npcDirectoryCategories().map(([key,label]) =>
    `<button type="button" class="filter-chip npc-directory-chip${filters.category===key?" active":""}" data-npc-category="${esc(key)}" aria-pressed="${filters.category===key}" onclick="setNpcDirectoryFilter('category','${esc(key)}')">${esc(label)} <span class="npc-count" data-npc-count="${esc(key)}">${match.counts[key]}</span></button>`
  ).join("");
  const isDefault = filters.category==="all" && !filters.search && filters.location==="all" && filters.faction==="all";
  return `<section class="card npc-directory-controls" id="npc-directory-controls" aria-label="NPC directory filters">
    <div class="npc-directory-heading"><h3>NPC Directory</h3><span class="tile-sub" id="npc-directory-count" role="status" aria-live="polite">${match.visible.size} of ${model.rows.length} NPCs</span></div>
    <div class="npc-directory-fields">
      <div><label for="npc-directory-search">Search</label><input type="search" id="npc-directory-search" placeholder="Name, role, or status" value="${esc(filters.search)}" autocomplete="off" oninput="setNpcDirectoryFilter('search',this.value)"/></div>
      <div><label for="npc-directory-location">Recorded location</label><select id="npc-directory-location" onchange="setNpcDirectoryFilter('location',this.value)">${options([["all","All locations"],...model.locations],filters.location)}</select></div>
      <div><label for="npc-directory-faction">Known faction</label><select id="npc-directory-faction" onchange="setNpcDirectoryFilter('faction',this.value)">${options([["all","All factions"],["unconfirmed","No confirmed faction"],...model.factions],filters.faction)}</select></div>
    </div>
    <div class="npc-directory-categories" aria-label="NPC categories">${categories}</div>
    <div class="npc-directory-footer"><span class="tile-sub">NPCs can belong to multiple categories.</span><button type="button" class="link-btn" id="npc-directory-reset" ${isDefault?"disabled":""} onclick="clearNpcDirectoryFilters()">Clear filters</button></div>
  </section>`;
}

function applyNpcDirectoryFilters() {
  const container = document.getElementById("npc-directory-controls");
  if (!container || state.activeTab !== "npcs") return;
  const model = getNpcDirectoryModel(state.detail);
  const filters = npcDirectoryFilters(model);
  const match = npcDirectoryMatches(model, filters);
  document.querySelectorAll("#npc-directory-results [data-npc-card]").forEach(card => {
    card.hidden = !match.visible.has(card.dataset.npcCard);
  });
  container.querySelectorAll("[data-npc-category]").forEach(button => {
    const active = button.dataset.npcCategory === filters.category;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  container.querySelectorAll("[data-npc-count]").forEach(el => { el.textContent = String(match.counts[el.dataset.npcCount] || 0); });
  const count = document.getElementById("npc-directory-count");
  if (count) count.textContent = `${match.visible.size} of ${model.rows.length} NPCs`;
  const empty = document.getElementById("npc-directory-empty");
  if (empty) { empty.hidden = match.visible.size > 0; empty.textContent = model.rows.length ? "No NPCs match these filters." : "No NPCs discovered yet."; }
  const reset = document.getElementById("npc-directory-reset");
  if (reset) reset.disabled = filters.category==="all" && !filters.search && filters.location==="all" && filters.faction==="all";
}

function setNpcDirectoryFilter(key, value) {
  if (!["category","search","location","faction"].includes(key)) return;
  state.npcDirectoryFilters = { ...npcDirectoryDefaults(), ...(state.npcDirectoryFilters || {}), [key]:String(value ?? "") };
  applyNpcDirectoryFilters();
}

function clearNpcDirectoryFilters() {
  state.npcDirectoryFilters = npcDirectoryDefaults();
  for (const [id,value] of [["npc-directory-search",""],["npc-directory-location","all"],["npc-directory-faction","all"]]) {
    const el = document.getElementById(id);
    if (el) el.value = value;
  }
  applyNpcDirectoryFilters();
}


function getQaApReference(detail) {
  const rules = detail?.world_state?.house_rules_json || {};
  const ref = rules.qa_ap_reference_index;
  const status = detail?.campaign?.status;
  if (rules.qa_test !== true || !["completed", "archived"].includes(status) || ref?.visible_in_completed_qa !== true || !Array.isArray(ref.entries)) return null;
  return ref;
}

function filterQaApReferences() {
  const search = (document.getElementById("qa-ap-search")?.value || "").trim().toLowerCase();
  const category = document.getElementById("qa-ap-category")?.value || "all";
  const chapter = document.getElementById("qa-ap-chapter")?.value || "all";
  let shown = 0;
  document.querySelectorAll("[data-ap-ref-row]").forEach(row => {
    const categoryMatches = category === "all" || (category === "opponent" ? row.dataset.apRefRole === "potential_opponent" : row.dataset.apRefCategory === category);
    const chapterMatches = chapter === "all" || (row.dataset.apRefChapters || "").split(" ").includes(chapter);
    const visible = categoryMatches && chapterMatches && (!search || row.dataset.apRefSearch.includes(search));
    row.hidden = !visible;
    if (visible) shown++;
  });
  document.querySelectorAll("[data-ap-ref-group]").forEach(group => {
    const any = !!group.querySelector("[data-ap-ref-row]:not([hidden])");
    group.hidden = !any;
    if (any && (search || category !== 'all' || chapter !== 'all')) group.open = true;
  });
  const count = document.getElementById("qa-ap-count");
  if (count) count.textContent = shown + " reference entries shown";
}

function qaApChapterTokens(chapter) {
  const value = String(chapter || "").trim();
  const parts = value.split(/\s*[,;]\s*/);
  const tokens = new Set();
  for (const part of parts) {
    if (/^Appendix [AB]$/i.test(part)) { tokens.add(part.toLowerCase().replace(" ", "-")); continue; }
    const range = part.match(/^(\d+)\s*[–—-]\s*(\d+)$/);
    if (range) {
      for (let i = Math.max(1, Number(range[1])); i <= Math.min(8, Number(range[2])); i++) tokens.add(String(i));
    } else if (/^[1-8]$/.test(part)) tokens.add(part);
  }
  return Array.from(tokens).join(" ");
}

function renderQaApReference(ref) {
  const categories = [["npc", "Named NPCs & notable opposition"], ["location", "Locations"], ["faction", "Factions & groups"], ["creature", "Creature references"], ["artifact", "Artifacts & phenomena"], ["quest", "Optional quests & leads"]];
  const opponentCount = ref.entries.filter(e => e.role_group === "potential_opponent").length;
  const fileCheckedCount = ref.entries.filter(e => e.source_type === "uploaded_reference").length;
  const chapterOptions = Array.from({length:8}, (_, i) => `<option value="${i+1}">Chapter ${i+1}</option>`).join("") + '<option value="appendix-a">Appendix A</option><option value="appendix-b">Appendix B</option>';
  const groups = categories.map(([key, label]) => {
    const entries = ref.entries.filter(e => e.category === key);
    if (!entries.length) return "";
    return `<details open data-ap-ref-group class="card" style="margin-top:12px">
      <summary style="cursor:pointer;font-weight:600">${esc(label)} (${entries.length})</summary>
      <div style="margin-top:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">
        ${entries.map(e => `<article data-ap-ref-row data-ap-ref-category="${esc(key)}" data-ap-ref-role="${esc(e.role_group || "")}" data-ap-ref-chapters="${esc(qaApChapterTokens(e.chapter))}" data-ap-ref-search="${esc([e.name, ...(Array.isArray(e.aliases) ? e.aliases : []), e.context, e.chapter, e.role_group === "potential_opponent" ? "enemy opponent" : ""].join(" ").toLowerCase())}" style="border:1px solid var(--border, #555);border-radius:8px;padding:12px">
          <strong>${esc(e.name)}</strong>
          <p class="tile-sub" style="margin:4px 0">${esc(String(e.chapter).startsWith("Appendix") ? e.chapter : "Chapter " + e.chapter)} · ${e.role_group === "potential_opponent" ? "Potential opposition" : "Reference only"}${e.source_type === "uploaded_reference" ? (e.source_match === "contextual_name" ? " · Context checked" : " · Name checked") : e.source_type === "secondary" ? " · Secondary source" : ""}</p>
          <p style="margin:6px 0 0">${esc(e.context)}</p>
        </article>`).join("")}
      </div>
    </details>`;
  }).join("");
  const sources = (ref.sources || []).filter(s => typeof s.url === "string" && /^(https:\/\/)(www\.dndbeyond\.com|media\.dndbeyond\.com|merricb\.com|www\.youtube\.com)\//.test(s.url));
  return `<section class="card">
    <h2 style="margin-top:0">AP References — ${esc(ref.title)}</h2>
    <p>Published-adventure reference index for this completed QA campaign. Spoilers ahead. These entries have not been verified as encounters, discoveries or loot in the saved playthrough.</p>
    <p class="tile-sub">${fileCheckedCount ? `${fileCheckedCount} references cross-checked against the supplied adventure file. ` : "Public reference cross-check. "}${opponentCount ? `${opponentCount} NPCs tagged as potential opposition. ` : ""}Reference-only names and labels, not a complete module transcription. They do not require artwork or change character history.</p>
    <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:end">
      <label style="flex:1;min-width:180px">Search names or roles<input id="qa-ap-search" type="search" placeholder="Mind flayer, Qunbraxel, Illithinoch…" oninput="filterQaApReferences()" style="width:100%"></label>
      <label style="min-width:180px">Category<select id="qa-ap-category" onchange="filterQaApReferences()" style="width:100%"><option value="all">All categories</option>${opponentCount ? `<option value="opponent">Potential enemy NPCs (${opponentCount})</option>` : ""}${categories.map(([key,label]) => `<option value="${key}">${esc(label)}</option>`).join("")}</select></label>
      <label style="min-width:155px">Chapter<select id="qa-ap-chapter" onchange="filterQaApReferences()" style="width:100%"><option value="all">All chapters</option>${chapterOptions}</select></label>
    </div>
    <p id="qa-ap-count" aria-live="polite" class="tile-sub">${ref.entries.length} reference entries shown</p>
    ${groups}
    ${sources.length ? `<p class="tile-sub">Sources: ${sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>`).join(" · ")}</p>` : ""}
  </section>`;
}

function renderQaApReferenceLink(detail, tab) {
  const ref = getQaApReference(detail);
  const kinds = {npcs:["npc","creature"], locations:["location"], factions:["faction"], quests:["quest"], main:["npc","location","faction","creature","artifact","quest"]}[tab];
  if (!ref || !kinds) return "";
  const entries = ref.entries.filter(e => kinds.includes(e.category));
  if (!entries.length) return "";
  return `<section class="card" style="margin:0 0 12px">
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">
      <div><strong>AP-only references (${entries.length})</strong><p class="tile-sub" style="margin:4px 0 0">Published reference labels, separate from recorded discoveries. Contains spoilers.</p></div>
      <div style="display:flex;flex-wrap:wrap;gap:6px"><button onclick="state.activeTab='ap_reference'; render();">View AP References</button>${tab === "npcs" && entries.some(e => e.role_group === "potential_opponent") ? `<button onclick="state.activeTab='ap_reference'; render(); document.getElementById('qa-ap-category').value='opponent'; filterQaApReferences();">View potential enemy NPCs</button>` : ""}</div>
    </div>
    ${tab !== "main" ? `<details style="margin-top:8px"><summary style="cursor:pointer">Show reference entries</summary><ul>${entries.map(e => `<li><strong>${esc(e.name)}</strong> — ${esc(e.context)}</li>`).join("")}</ul></details>` : ""}
  </section>`;
}

function renderDashboard() {
  const d = state.detail || {};
  const c = d.campaign || {};
  const ch = d.character || {};
  const ws = d.world_state || {};

  const tabList = [
    ["main", "Main Campaign"],
    ["character", "Character"],
    ["factions", "Factions & Standings"],
    ["locations", "Locations"],
    ["npcs", "NPCs"],
    ["shops", "Shops"],
    ["quests", "Quests"],
    ["highlights", "Story Diary"],
    ["logs", "Session Logs"]
  ];

  const apReference = getQaApReference(d);
  if (apReference) tabList.push(["ap_reference", "AP References"]);

  let bodyHtml = "";
  if (state.activeTab === "ap_reference" && apReference) {
    bodyHtml = renderQaApReference(apReference);
  } else if (state.activeTab === "main") {
    const quests = (d.quests_or_clocks || []).filter((q) => q.scope !== "world");
    const logs = d.session_logs || [];
    const saves = d.save_logs || [];
    const latestSave = saves[0] || null;
    const unresolvedSaves = saves.filter((s) => s.resolved === false);
    const invItems = d.inventory_items || [];
    const { gp: totalGp, sp: totalSp, cp: totalCp } = coinPurse(invItems);
    const companions = (d.npcs || []).filter((n) => n.is_companion);
    const npcById = new Map((d.npcs || []).map((n) => [n.id, n]));
    const locList = d.locations || [];
    const curLocObj = locList.find((l) => l.id === ws.current_location_id || (ws.current_location_name && l.name && l.name.toLowerCase() === ws.current_location_name.toLowerCase()));
    const npcList = d.npcs || [];
    const shopList = d.shops || [];
    const conditions = Array.isArray(ch.conditions_json) ? ch.conditions_json : [];
    const slotsObj = (ch.spell_slots_json && typeof ch.spell_slots_json === "object") ? ch.spell_slots_json : {};
    const slotEntries = Object.entries(slotsObj)
      .map(([k, v]) => {
        const lvlMatch = String(k).match(/(\d+)/);
        const shortLabel = lvlMatch ? `L${lvlMatch[1]}` : String(k).replace(/_/g, " ");
        let cur = 0;
        let max = 0;
        if (v && typeof v === "object") {
          max = Math.max(0, Number(v.max ?? v.total ?? v.current ?? v.remaining ?? 0));
          cur = Math.max(0, Math.min(max, Number(v.current ?? v.remaining ?? v.left ?? max)));
        } else {
          max = Math.max(0, Number(v) || 0);
          cur = max;
        }
        if (max <= 0) return "";
        const pips = Array.from({ length: max }, (_, idx) => {
          const filled = idx < cur;
          return `<span style="width:7px; height:7px; border-radius:999px; display:inline-block; border:1px solid ${filled ? "#7dd3fc" : "rgba(148,163,184,0.35)"}; background:${filled ? "#38bdf8" : "transparent"}; box-shadow:${filled ? "0 0 5px rgba(56,189,248,0.55)" : "none"};"></span>`;
        }).join("");
        return `<span style="display:inline-flex; align-items:center; gap:5px; padding:2px 7px; border-radius:999px; border:1px solid rgba(125,211,252,0.28); background:rgba(15,23,42,0.65); font-size:0.78rem; line-height:1.2; vertical-align:middle;"><strong style="color:#e2e8f0;">${esc(shortLabel)}</strong><span style="display:inline-flex; align-items:center; gap:3px;">${pips}</span></span>`;
      })
      .filter(Boolean);
    const slotSummaryHtml = slotEntries.length ? slotEntries.join(" ") : "<strong>None</strong>";
    const condSummary = conditions.length
      ? conditions.map((cd) => typeof cd === "string" ? cd : cd?.name || "Condition").join(", ")
      : "None";

    const activeSlotEntries = Object.entries(slotsObj || {})
      .map(([k, v]) => {
        const lvlMatch = String(k).match(/(\d+)/);
        const shortLabel = lvlMatch ? `L${lvlMatch[1]}` : String(k).replace(/_/g, " ");
        let cur = 0;
        let max = 0;
        if (v && typeof v === "object") {
          max = Math.max(0, Number(v.max ?? v.total ?? v.current ?? v.remaining ?? 0));
          cur = Math.max(0, Math.min(max, Number(v.current ?? v.remaining ?? v.left ?? max)));
        } else {
          max = Math.max(0, Number(v) || 0);
          cur = max;
        }
        if (max <= 0) return "";
        const pips = Array.from({ length: max }, (_, idx) => {
          const filled = idx < cur;
          return `<span style="width:7px; height:7px; border-radius:999px; display:inline-block; border:1px solid ${filled ? "#7dd3fc" : "rgba(148,163,184,0.35)"}; background:${filled ? "#38bdf8" : "transparent"}; box-shadow:${filled ? "0 0 5px rgba(56,189,248,0.55)" : "none"};"></span>`;
        }).join("");
        return `<span style="display:inline-flex; align-items:center; gap:5px; padding:2px 7px; border-radius:999px; border:1px solid rgba(125,211,252,0.28); background:rgba(15,23,42,0.65); font-size:0.78rem; line-height:1.2; vertical-align:middle;"><strong style="color:#e2e8f0;">${esc(shortLabel)}</strong><span style="display:inline-flex; align-items:center; gap:3px;">${pips}</span></span>`;
      })
      .filter(Boolean);
    const activeSlotSummaryHtml = activeSlotEntries.length ? activeSlotEntries.join(" ") : slotSummaryHtml;

    const isLevelUpPending = Boolean(
      ch.class_resources_json &&
      typeof ch.class_resources_json === "object" &&
      ch.class_resources_json.level_up_pending
    );
    const nextLvlNum = (Number(ch.level) || 1) + 1;
    const levelUpBannerHtml = isLevelUpPending
      ? `
      <div class="card" style="border:1px solid rgba(245,158,11,0.65); background:rgba(245,158,11,0.12);">
        <div class="row" style="align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
          <div>
            <div style="font-weight:700; color:#fcd34d;">Level Up Available — Lv.${esc(ch.level || 1)} → Lv.${esc(nextLvlNum)}</div>
            <div class="tile-sub" style="margin-top:2px;">Milestone advancement is ready for ${esc(ch.character_name || "your PC")}. Open Character to review and apply it.</div>
          </div>
          <button type="button" class="btn primary" style="cursor:pointer;" onclick="state.levelUpModalOpen=false; state.levelUpStep=1; state.levelUpError=''; state.view='level_up'; render();">Level Up → Lv.${esc(nextLvlNum)}</button>
        </div>
      </div>`
      : "";

    bodyHtml = `
      <div class="card">
        <div class="row" style="align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
          <div style="font-weight:700;">
            Day ${esc(ws.in_game_day || 1)} - ${
              (curLocObj?.id || ws.current_location_id)
                ? `<button type="button" class="link-btn" onclick="state.focusLocationId='${esc(curLocObj?.id || ws.current_location_id || "")}'; state.activeTab='locations'; render();">${esc(ws.current_location_name || curLocObj?.name || "Unknown")}</button>`
                : `<button type="button" class="link-btn" onclick="state.activeTab='locations'; render();">${esc(ws.current_location_name || "Unknown")}</button>`
            } - ${esc(ws.weather || "Clear")}
          </div>
        </div>
      </div>
      ${levelUpBannerHtml}
      <button type="button" class="card" style="display:block; width:100%; text-align:left; cursor:pointer;" onclick="state.activeTab='character'; render();">
        <div class="row" style="align-items:flex-start; gap:14px;">
          ${renderArtThumb(ch.character_image_url, ch.character_name || "PC", "pc", "lg", ch.character_image_key || "")}
          <div style="min-width:0; flex:1;">
            <h3 style="margin:0;">${esc(ch.character_name || "Unnamed Adventurer")} - ${esc([ch.subclass_name, ch.class_name].filter(Boolean).join(" ") || "Adventurer")} - Lv.${esc(ch.level || 1)} <span class="badge">${esc(c.status || "active")}</span> ${c.is_locked ? '<span class="badge ok">Locked</span>' : '<span class="badge warn">Draft</span>'}</h3>
            <div style="margin-top:8px;">
              HP <strong>${esc(ch.current_hp ?? 0)}/${esc(ch.max_hp ?? 0)}</strong> (Temp ${esc(ch.temp_hp ?? 0)}) · Spell Slots: ${activeSlotSummaryHtml}${conditions.length ? ` · Conditions: <span class="badge warn">${esc(condSummary)}</span>` : ""}
            </div>
            ${(() => {
              const resMain = (ch.class_resources_json && typeof ch.class_resources_json === "object") ? ch.class_resources_json : {};
              const equippedMain = invItems.filter((it) => Boolean(it.is_equipped));
              const bonusFromNameMain = (nm) => {
                const m = String(nm || "").match(/\+\s*(\d+)/);
                return m ? Number(m[1]) : 0;
              };
              const dexModMain = Math.floor((Number(ch.dex_score ?? ch.base_dex ?? 10) - 10) / 2);
              const wisModMain = Math.floor((Number(ch.wis_score ?? ch.base_wis ?? 10) - 10) / 2);
              const intModMain = Math.floor((Number(ch.int_score ?? ch.base_int ?? 10) - 10) / 2);
              const profMain = Number(ch.proficiency_bonus || 2);
              const armorMain = equippedMain.find((it) => /\b(plate|mail|breastplate|hauberk|leather|hide|scale|chain)\b/i.test(String(it.item_name || "")) && !/shield/i.test(String(it.item_name || "")));
              const shieldMain = equippedMain.find((it) => /\b(shield|aegis|buckler)\b/i.test(String(it.item_name || "")));
              let baseAcMain = 10 + dexModMain;
              let acSourceMain = "Unarmored";
              if (armorMain) {
                const aName = String(armorMain.item_name || "").toLowerCase();
                const aBonus = bonusFromNameMain(armorMain.item_name);
                if (aName.includes("plate")) { baseAcMain = 18 + aBonus; acSourceMain = "Plate"; }
                else if (aName.includes("half plate") || aName.includes("breastplate") || aName.includes("scale")) { baseAcMain = 15 + Math.min(2, dexModMain) + aBonus; acSourceMain = "Medium"; }
                else { baseAcMain = 12 + dexModMain + aBonus; acSourceMain = "Light"; }
              }
              const shieldBonusMain = shieldMain ? (2 + bonusFromNameMain(shieldMain.item_name)) : 0;
              const overrideAcMain = Number(resMain.ac_override || 0);
              const computedAcMain = overrideAcMain > 0 ? overrideAcMain : (baseAcMain + shieldBonusMain);
              const initModMain = dexModMain + Number(resMain.initiative_bonus || 0);
              const speedFtMain = Number(resMain.speed_ft || 30);
              const hdMaxMain = Number(ch.hit_dice_json?.d10_max ?? ch.hit_dice_json?.max ?? ch.level ?? 1);
              const hdRemMain = Number(ch.hit_dice_json?.d10_remaining ?? ch.hit_dice_json?.remaining ?? hdMaxMain);
              const attunedMain = invItems.filter((it) => Boolean(it.is_attuned)).length;
              const skillProfMain = skill => (Array.isArray(resMain.expertise) && resMain.expertise.some(s => String(s).trim().toLowerCase() === skill)) ? 2 * profMain : (Array.isArray(resMain.skill_proficiencies) && resMain.skill_proficiencies.some(s => String(s).trim().toLowerCase() === skill)) ? profMain : 0;
              const passivePercMain = 10 + wisModMain + skillProfMain("perception");
              const passiveInvMain = 10 + intModMain + skillProfMain("investigation");
              const spellDcMain = 8 + profMain + Math.floor((spellcastingScore(ch, resMain) - 10) / 2);
              return `
                <div class="row" style="gap:6px; flex-wrap:wrap; margin-top:8px;">
                  <span class="badge info" title="${esc(acSourceMain)}">AC <strong>${computedAcMain}</strong></span>
                  <span class="badge">Init <strong>${initModMain >= 0 ? `+${initModMain}` : initModMain}</strong></span>
                  <span class="badge">Speed <strong>${speedFtMain} ft</strong></span>
                  <span class="badge">Hit Dice <strong>${hdRemMain}/${hdMaxMain}</strong></span>
                  <span class="badge">Attuned <strong>${attunedMain}/3</strong></span>
                  <span class="badge">Passive Perc <strong>${passivePercMain}</strong></span>
                  <span class="badge">Passive Inv <strong>${passiveInvMain}</strong></span>
                  <span class="badge">Spell DC <strong>${spellDcMain}</strong></span>
                </div>
              `;
            })()}
            <div class="tile-sub" style="margin-top:6px;">
              <strong style="color:#d4a017;">${esc(totalGp.toFixed(0))} GP</strong> · <strong style="color:#94a3b8;">${esc(totalSp)} SP</strong> · <strong style="color:#b45309;">${esc(totalCp)} CP</strong>
            </div>
          </div>
        </div>
      </button>
      <div class="card">
        <h3>Current Quests</h3>
        ${(() => {
          const visibleQuests = quests.filter((q) => {
            if (!q?.isFactionQuest) return true;
            return Boolean(q?.quest_id || q?.linked_quest_id || q?.parent_quest_id);
          });
          const activeQuests = visibleQuests.filter(q => questArchiveBucket(q) === "active");
          const archivedCount = (d.quests_or_clocks || []).filter(q => questArchiveBucket(q) !== "active").length;
          const consequenceOf = q => String(q.consequence || q.outcome || q.aftermath || q.consequences || q.notes || "").trim();
          const sessionTagOf = () => "";
          const renderMiniQuest = (q, bucket) => {
            const titleHtml = `<button type="button" class="link-btn" style="color:#e2e8f0; font-size:0.86rem;" onclick="state.questReturnTab='main'; state.focusQuestId='${esc(q.id)}'; state.activeTab='quests'; render();"><strong>${esc(q.title)}</strong></button>`;
            if (bucket === "active") {
              const hasClock = q.entry_type === "clock" || Boolean(q.has_clock) || Number(q.progress_max ?? 0) > 1;
              return `<div style="margin-bottom:5px; font-size:0.84rem;">${titleHtml} ${hasClock ? `<span class="badge">(${esc(q.progress_current)}/${esc(q.progress_max)})</span>` : `<span class="badge">${esc(q.status || "active")}</span>`}${renderDescriptionPreview(q.notes)}</div>`;
            }
            const isFailed = bucket === "failed";
            const accent = isFailed ? "#f87171" : "#6ee7b7";
            const cons = consequenceOf(q);
            const sess = sessionTagOf(q);
            return `<div style="margin-bottom:5px; padding:4px 8px; border-radius:6px; background:${isFailed ? "rgba(239,68,68,0.08)" : "rgba(16,185,129,0.08)"}; font-size:0.82rem;">${titleHtml}${sess ? ` <span class="badge" style="color:${accent}; border-color:${isFailed ? "rgba(248,113,113,0.45)" : "rgba(52,211,153,0.45)"};">${esc(sess)}</span>` : ""}${cons ? `<div class="entity-preview" style="color:${accent}; font-size:0.76rem; margin-top:2px;">Consequence: ${esc(descriptionPreview(cons))}</div>` : ""}</div>`;
          };
          const activeCard = `
            <div style="width:100%; padding:8px 10px; border-radius:8px; border:1px solid rgba(148,163,184,0.18); border-left:3px solid #38bdf8; background:rgba(56,189,248,0.07); margin-bottom:8px;">
              <div style="font-weight:700; font-size:0.82rem; color:#38bdf8; margin-bottom:4px;">Active (${activeQuests.length})</div>
              ${activeQuests.length ? activeQuests.map((q) => renderMiniQuest(q, "active")).join("") : '<div class="tile-sub" style="font-size:0.78rem;">No active quests</div>'}
            </div>
          `;
          return `${activeCard}${archivedCount ? `<button type="button" class="link-btn" onclick="openQuestList('archive');">View archived quests &amp; clocks (${archivedCount}) →</button>` : ""}`;
        })()}
      </div>
      <button type="button" class="card" style="display:block; width:100%; text-align:left; cursor:pointer; border-left:4px solid ${unresolvedSaves.length ? "var(--warn, #d97706)" : "var(--ok, #16a34a)"};" onclick="state.activeTab='logs'; render();">
        <div class="row" style="align-items:center; justify-content:space-between; gap:12px;">
          <div>
            <h3 style="margin:0;">Save Continuity <span class="badge ${unresolvedSaves.length ? "warn" : "ok"}">${unresolvedSaves.length ? `${unresolvedSaves.length} Unresolved` : "Healthy"}</span></h3>
            <div class="tile-sub" style="margin-top:4px;">
              Latest Save: <strong>${esc(latestSave?.save_id || c.active_save_id || "none")}</strong> (${esc(latestSave?.save_status || "unknown")})
              ${latestSave?.resolved_by_save_id ? `· Resolved by <strong>${esc(latestSave.resolved_by_save_id)}</strong>` : ""}
              ${latestSave?.error_summary ? `· Last error: ${esc(latestSave.error_summary)}` : ""}
            </div>
          </div>
          <span class="tile-sub">Open Logs →</span>
        </div>
      </button>
    `;
  } else if (state.activeTab === "character") {
    const res = (ch.class_resources_json && typeof ch.class_resources_json === "object") ? ch.class_resources_json : {};
    const rawInvItems = Array.isArray(d.inventory_items) ? d.inventory_items : [];
    const isInInventory = (it) => {
      const qty = Number(it?.quantity ?? 1);
      if (!Number.isFinite(qty) || qty <= 0) return false;
      const status = String(it?.status || it?.item_status || "").toLowerCase().trim();
      if (["sold", "consumed", "spent", "depleted", "removed", "deleted", "archived"].includes(status)) return false;
      return true;
    };
    const invItems = rawInvItems.filter(isInInventory);
    const conditions = Array.isArray(ch.conditions_json) ? ch.conditions_json : [];
    const abilities = [
      ["STR", ch.str_score ?? ch.base_str ?? 10],
      ["DEX", ch.dex_score ?? ch.base_dex ?? 10],
      ["CON", ch.con_score ?? ch.base_con ?? 10],
      ["INT", ch.int_score ?? ch.base_int ?? 10],
      ["WIS", ch.wis_score ?? ch.base_wis ?? 10],
      ["CHA", ch.cha_score ?? ch.base_cha ?? 10]
    ];
    const fmtMod = (score) => {
      const mod = Math.floor((Number(score || 10) - 10) / 2);
      return mod >= 0 ? `+${mod}` : `${mod}`;
    };
    const { gp: totalGp, sp: totalSp, cp: totalCp } = coinPurse(invItems);
    const activeInvTab = state.invCategoryTab || "all";
    const invCategoryTabs = [
      ["all", "All"],
      ["gear", "Gear"],
      ["arcane", "Arcane"],
      ["weapon", "Weapons"],
      ["armor", "Armor"],
      ["consumable", "Consumables"],
      ["quest_item", "Quest Items"],
      ["special", "Special"]
    ];
    const normalizeInvCat = (catRaw) => {
      const cat = String(catRaw || "adventuring gear").toLowerCase().trim();
      if (cat === "arcane" || cat === "spell_focus" || cat === "arcane focus" || cat === "spell_component" || cat === "spell components" || cat === "component" || cat === "wand" || cat === "staff" || cat === "rod" || cat === "scroll") return "arcane";
      if (cat === "gear" || cat === "adventuring gear" || cat === "arcane_tome" || cat === "spellbook" || cat === "adventuring_pack" || cat === "equipment pack") return "gear";
      if (cat === "weapon" || cat === "weapons") return "weapon";
      if (cat === "armor") return "armor";
      if (cat === "consumable" || cat === "potion" || cat === "wondrous item") return "consumable";
      if (cat === "quest_item" || cat === "quest items") return "quest_item";
      if (cat === "special" || cat === "other gear" || cat === "document" || cat === "charter" || cat === "contract" || cat === "permit" || cat === "key_item") return "special";
      if (cat === "currency") return "currency";
      return cat;
    };
    const resolvePrimaryInvCat = (it) => {
      const rawCat = String(it?.item_category || "").toLowerCase().trim();
      const name = String(it?.item_name || "").toLowerCase().trim();
      const hay = `${rawCat} ${name}`;
      if (/\b(shield|aegis|buckler|plate|mail|breastplate|hauberk|helm|helmet|gauntlets|bracers)\b/.test(hay) && !/\b(potion|scroll|ring)\b/.test(name)) {
        return "armor";
      }
      if (/\b(sunblade|sword|blade|longsword|greatsword|dagger|halberd|axe|greataxe|mace|hammer|warhammer|spear|bow|crossbow|rapier|glaive|lance|flail)\b/.test(hay)) {
        return "weapon";
      }
      if (/\b(potion|draught|elixir|antitoxin|salve|ration|food|drink|tea)\b/.test(hay)) {
        return "consumable";
      }
      if (/\b(cloak|mantle|ring|amulet|talisman|wand|staff|rod|scroll|orb|focus|grimoire|spellbook|astrolabe)\b/.test(hay)) {
        return "arcane";
      }
      if (rawCat === "currency" || /\b(gp|sp|cp|gold|silver|copper|coin|ledger|charter)\b/.test(rawCat)) {
        return "currency";
      }
      const base = normalizeInvCat(rawCat);
      if (base === "gear" && /\b(ingot|shard|pearl|ore|gem|trade)\b/.test(name)) return "special";
      return base;
    };
    const filteredInvItems = activeInvTab === "all"
      ? invItems
      : invItems.filter((it) => resolvePrimaryInvCat(it) === activeInvTab);

    const isMilestone = String(ws.progression_mode || "milestone").toLowerCase() === "milestone";
    const slotsObj = (ch.spell_slots_json && typeof ch.spell_slots_json === "object") ? ch.spell_slots_json : {};
    const slotRows = Object.entries(slotsObj)
      .map(([k, v]) => {
        const lvlLabel = String(k).replace(/^level_?/i, "Level ").replace(/^l(\d+)$/i, "Level $1");
        if (v && typeof v === "object") {
          const max = Math.max(0, Number(v.max ?? v.total ?? v.current ?? v.remaining ?? 0));
          const cur = Math.max(0, Math.min(max, Number(v.current ?? v.remaining ?? v.left ?? max)));
          return { label: lvlLabel, cur, max };
        }
        const max = Math.max(0, Number(v) || 0);
        return max > 0 ? { label: lvlLabel, cur: max, max } : null;
      })
      .filter(Boolean);

    const charOpen = state.charSectionOpen || { abilities: true, slots: true, spells: true, gear: true };
    const setCharOpen = (key, val) => `state.charSectionOpen={...(state.charSectionOpen||{abilities:true,slots:true,spells:true,gear:true}),${key}:${val}};render();`;

    const charSubTab = state.charSubTab || "overview";
    const renderCharSubTabs = () => `
      <div class="row" style="gap:6px; flex-wrap:wrap; margin-bottom:10px;">
        <button type="button" class="subtab-btn ${charSubTab === "overview" ? "active" : ""}" style="cursor:pointer;" onclick="state.charSubTab='overview'; render();">Sheet &amp; Slots</button>
        <button type="button" class="subtab-btn ${charSubTab === "spells" ? "active" : ""}" style="cursor:pointer;" onclick="state.charSubTab='spells'; render();">Spells</button>
        <button type="button" class="subtab-btn ${charSubTab === "gear" ? "active" : ""}" style="cursor:pointer;" onclick="state.charSubTab='gear'; render();">Inventory <span class="badge" style="margin-left:4px;">${invItems.length}</span></button>
      </div>
    `;

    bodyHtml = `
      <div class="card">
        <div class="row character-dossier-heading" style="align-items:center; gap:18px; flex-wrap:wrap;">
          ${renderDossierArt(ch.character_image_url, ch.character_name || "PC", "portrait", ch.character_image_key || "") || renderArtThumb("", ch.character_name || "PC", "pc", "lg")}
          <div style="min-width:0; flex:1;">
            <h2 style="margin:0; font-size:1.38rem; line-height:1.25;">${esc(ch.character_name || "Unnamed Adventurer")} — ${esc([ch.subclass_name, ch.class_name].filter(Boolean).join(" ") || "Adventurer")} — Lv.${esc(ch.level || 1)} ${ch.is_locked ? '<span class="badge ok">Locked</span>' : '<span class="badge warn">Draft</span>'}</h2>
            <div style="margin-top:6px; font-size:0.98rem; color:var(--muted);">${esc(ch.species_or_lineage || "Unknown")} · ${esc(ch.class_name || "Adventurer")}${ch.subclass_name ? ` (${esc(ch.subclass_name)})` : ""}${res.background_name ? ` · ${esc(res.background_name)}` : ""}</div>
            <div style="margin-top:10px; font-size:0.98rem;">
              HP <strong>${esc(ch.current_hp ?? 0)}/${esc(ch.max_hp ?? 0)}</strong> (Temp ${esc(ch.temp_hp ?? 0)})
              · Prof <strong>+${esc(ch.proficiency_bonus || 2)}</strong>
              ${isMilestone ? "" : `· XP <strong>${esc(ch.xp ?? 0)}</strong>`}
              · <strong style="color:#d4a017;">${esc(totalGp.toFixed(0))} GP</strong> · <strong style="color:#94a3b8;">${esc(totalSp)} SP</strong> · <strong style="color:#b45309;">${esc(totalCp)} CP</strong>
            </div>
            ${(() => {
              const equipped = invItems.filter((it) => Boolean(it.is_equipped));
              const bonusFromName = (nm) => {
                const m = String(nm || "").match(/\+\s*(\d+)/);
                return m ? Number(m[1]) : 0;
              };
              const dexMod = Math.floor((Number(ch.dex_score ?? ch.base_dex ?? 10) - 10) / 2);
              const wisMod = Math.floor((Number(ch.wis_score ?? ch.base_wis ?? 10) - 10) / 2);
              const intMod = Math.floor((Number(ch.int_score ?? ch.base_int ?? 10) - 10) / 2);
              const prof = Number(ch.proficiency_bonus || 2);
              const armorItem = equipped.find((it) => /\b(plate|mail|breastplate|hauberk|leather|hide|scale|chain)\b/i.test(String(it.item_name || "")) && !/shield/i.test(String(it.item_name || "")));
              const shieldItem = equipped.find((it) => /\b(shield|aegis|buckler)\b/i.test(String(it.item_name || "")));
              let baseAc = 10 + dexMod;
              let acSource = "Unarmored";
              if (armorItem) {
                const aName = String(armorItem.item_name || "").toLowerCase();
                const aBonus = bonusFromName(armorItem.item_name);
                if (aName.includes("plate")) { baseAc = 18 + aBonus; acSource = "Plate"; }
                else if (aName.includes("half plate") || aName.includes("breastplate") || aName.includes("scale")) { baseAc = 15 + Math.min(2, dexMod) + aBonus; acSource = "Medium"; }
                else { baseAc = 12 + dexMod + aBonus; acSource = "Light"; }
              }
              const shieldBonus = shieldItem ? (2 + bonusFromName(shieldItem.item_name)) : 0;
              const overrideAc = Number(res.ac_override || 0);
              const computedAc = overrideAc > 0 ? overrideAc : (baseAc + shieldBonus);
              const initMod = dexMod + Number(res.initiative_bonus || 0);
              const speedFt = Number(res.speed_ft || 30);
              const hdMax = Number(ch.hit_dice_json?.d10_max ?? ch.hit_dice_json?.max ?? ch.level ?? 1);
              const hdRem = Number(ch.hit_dice_json?.d10_remaining ?? ch.hit_dice_json?.remaining ?? hdMax);
              const attunedCount = invItems.filter((it) => Boolean(it.is_attuned)).length;
              const skillProf = skill => (Array.isArray(res.expertise) && res.expertise.some(s => String(s).trim().toLowerCase() === skill)) ? 2 * prof : (Array.isArray(res.skill_proficiencies) && res.skill_proficiencies.some(s => String(s).trim().toLowerCase() === skill)) ? prof : 0;
              const passivePerc = 10 + wisMod + skillProf("perception");
              const passiveInv = 10 + intMod + skillProf("investigation");
              const spellDc = 8 + prof + Math.floor((spellcastingScore(ch, res) - 10) / 2);
              return `
                <div class="row" style="gap:8px; flex-wrap:wrap; margin-top:8px;">
                  <span class="badge info" title="${esc(acSource)}">AC <strong>${computedAc}</strong></span>
                  <span class="badge">Init <strong>${initMod >= 0 ? `+${initMod}` : initMod}</strong></span>
                  <span class="badge">Speed <strong>${speedFt} ft</strong></span>
                  <span class="badge">Hit Dice <strong>${hdRem}/${hdMax}</strong></span>
                  <span class="badge">Attuned <strong>${attunedCount}/3</strong></span>
                  <span class="badge">Passive Perc <strong>${passivePerc}</strong></span>
                  <span class="badge">Passive Inv <strong>${passiveInv}</strong></span>
                  <span class="badge">Spell DC <strong>${spellDc}</strong></span>
                </div>
              `;
            })()}
            ${ch.backstory ? `<div class="tile-sub" style="margin-top:8px; line-height:1.5;">${esc(ch.backstory)}</div>` : ""}
          </div>
        </div>
      </div>

      ${renderCharSubTabs()}

      ${charSubTab !== "overview" ? "" : `
      <div class="card" style="padding:12px 14px;">
        <div class="row" style="align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
          <h3 style="margin:0; font-size:0.95rem;">Abilities</h3>
          <div class="tile-sub" style="font-size:0.8rem;">
            Conditions: ${conditions.length ? conditions.map((cd) => `<span class="badge warn">${esc(typeof cd === "string" ? cd : cd.name || "Condition")}</span>`).join(" ") : "None"}
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(6, minmax(0, 1fr)); gap:6px;">
          ${abilities.map(([abbr, val]) => `
            <div style="padding:6px 4px; text-align:center; border:1px solid rgba(148,163,184,0.2); border-radius:8px; background:rgba(15,23,42,0.45); cursor:default; user-select:none;">
              <div class="tile-sub" style="font-size:0.7rem; letter-spacing:0.06em;">${abbr}</div>
              <div style="font-weight:700; font-size:0.88rem; margin-top:1px;">${esc(val)} <span style="font-weight:500; color:var(--muted);">(${fmtMod(val)})</span></div>
            </div>
          `).join("")}
        </div>
      </div>

      ${(() => {
        // Display authoritative saved resource counters; never mutate them from this card.
        const labels = { favored_enemy: "Hunter’s Mark — free casts", tireless: "Tireless", natures_veil: "Nature’s Veil", forest_gnome_speak_with_animals: "Speak with Animals — Forest Gnome", magic_initiate_goodberry: "Goodberry — Magic Initiate" };
        const counters = Object.entries(res || {}).filter(([key,v]) => v && typeof v === "object" && !Array.isArray(v) && Number.isFinite(Number(v.max)) && Number(v.max) > 0 && Number.isFinite(Number(v.remaining))).map(([key,v]) => ({ label: labels[key] || key.replace(/_/g, " ").replace(/\b\w/g,c=>c.toUpperCase()), max:Number(v.max), remaining:Number(v.remaining) }));
        const features = [
          [res.foe_slayer === true,"Foe Slayer","Hunter’s Mark uses a d10 instead of a d6 for its extra damage."],
          [res.blink_steps === true,res.epic_boon || "Boon of Dimensional Travel","After taking the Attack or Magic action, teleport up to 30 ft to a visible unoccupied space."],
          [res.feral_senses === true,"Feral Senses",`Blindsight ${Number(res.blindsight_ft) || 30} ft.`],
          [res.precise_hunter === true,"Precise Hunter","Advantage on attack rolls against the creature marked by Hunter’s Mark."],
          [res.relentless_hunter === true,"Relentless Hunter","Damage cannot break concentration on Hunter’s Mark."],
          [res.superior_hunters_prey === true,"Superior Hunter’s Prey","Once per turn, apply the mark’s extra damage to a second visible creature within 30 ft of the marked target."],
          [res.superior_hunters_defense === true,"Superior Hunter’s Defense","Reaction: resist the triggering damage and that damage type until the current turn ends."],
          [res.roving === true,"Roving","Climb and swim speeds equal walking speed while not wearing heavy armor."],
          [typeof res.hunter_feature === "string",res.hunter_feature,"Hunter’s Prey choice"],
          [typeof res.defensive_tactics === "string",res.defensive_tactics,"Defensive Tactics choice"]
        ].filter(row=>row[0]);
        const expertise = Array.isArray(res.expertise) ? res.expertise.filter(Boolean) : [];
        if (!counters.length && !features.length && !expertise.length) return "";
        return `
          <div class="card" style="padding:12px 14px;">
            <h3 style="margin:0 0 10px; font-size:0.95rem;">Class Resources &amp; Features</h3>
            ${counters.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px;">
              ${counters.map(v=>`<div style="padding:8px 10px;border:1px solid rgba(125,211,252,.22);border-radius:8px;background:rgba(15,23,42,.55);">
                <div class="row" style="justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><strong style="font-size:.82rem;">${esc(v.label)}</strong><span class="badge">${esc(v.remaining)}/${esc(v.max)}</span></div>
                <div style="height:5px;border-radius:5px;margin-top:8px;background:rgba(148,163,184,.2);overflow:hidden;"><div style="height:100%;width:${Math.max(0,Math.min(100,100*v.remaining/v.max))}%;background:#38bdf8;"></div></div>
              </div>`).join("")}</div>` : ""}
            ${expertise.length ? `<div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap;"><strong style="font-size:.82rem;">Expertise</strong>${expertise.map(n=>`<span class="badge">${esc(n)}</span>`).join("")}</div>` : ""}
            ${features.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:8px;margin-top:10px;">${features.map(row=>`<div style="padding:8px 10px;border:1px solid rgba(148,163,184,.2);border-radius:8px;"><strong style="font-size:.82rem;">${esc(row[1])}</strong><div class="tile-sub" style="margin-top:4px;line-height:1.4;">${esc(row[2])}</div></div>`).join("")}</div>` : ""}
          </div>`;
      })()}

      ${(() => {
        const equippedItems = invItems.filter((it) => Boolean(it.is_equipped));
        const attunedCount = equippedItems.filter((it) => Boolean(it.is_attuned)).length;
        const equippedCardHtml = `
          <div class="card" style="padding:12px 14px; margin:0; min-width:0;">
            <div class="row" style="align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
              <div class="row" style="align-items:center; gap:8px; flex-wrap:wrap;">
                <h3 style="margin:0; font-size:0.95rem;">Equipped Gear <span class="badge" style="background:rgba(52,211,153,0.16); color:#6ee7b7; border:1px solid rgba(52,211,153,0.45);">${equippedItems.length}</span></h3>
                ${attunedCount ? `<span class="badge" style="background:rgba(168,85,247,0.16); color:#d8b4fe; border:1px solid rgba(168,85,247,0.45);">${attunedCount} Attuned</span>` : ""}
              </div>
              <button type="button" class="link-btn" style="font-size:0.8rem; padding:0;" onclick="state.charSubTab='gear'; render();">Open Inventory →</button>
            </div>
            ${equippedItems.length
              ? `<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:8px;">
                  ${equippedItems.map((it) => {
                    const catLabel = String(it.item_category || "gear").replace(/_/g, " ");
                    return `
                      <div style="padding:8px 10px; border-radius:8px; border:1px solid rgba(52,211,153,0.28); border-left:3px solid #10b981; background:rgba(15,23,42,0.5);">
                        <div class="row" style="align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
                          <strong style="font-size:0.88rem; color:#e2e8f0;">${esc(it.item_name)}</strong>
                          <span class="tile-sub" style="font-size:0.75rem;">×${esc(it.quantity || 1)}</span>
                        </div>
                        <div class="row" style="gap:5px; flex-wrap:wrap; margin-top:5px;">
                          <span class="badge" style="font-size:0.7rem;">${esc(catLabel)}</span>
                          ${it.is_attuned ? `<span class="badge" style="font-size:0.7rem; background:rgba(168,85,247,0.16); color:#d8b4fe; border:1px solid rgba(168,85,247,0.45);">Attuned</span>` : ""}
                        </div>
                      </div>
                    `;
                  }).join("")}
                </div>`
              : `<div class="empty">No items currently marked equipped</div>`}
          </div>
        `;
        if (!slotRows.length) return equippedCardHtml;
        const slotsCardHtml = `
          <div class="card" style="padding:12px 14px; margin:0; min-width:0;">
            <div class="row" style="align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
              <h3 style="margin:0; font-size:0.95rem;">Spell Slots <span class="badge" style="margin-left:4px;">${slotRows.length}</span></h3>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:8px;">
              ${slotRows.map((sl) => {
                const pips = Array.from({ length: sl.max }, (_, idx) => {
                  const filled = idx < sl.cur;
                  return `<span style="width:12px; height:12px; border-radius:999px; display:inline-block; border:1.5px solid ${filled ? "#7dd3fc" : "rgba(148,163,184,0.35)"}; background:${filled ? "radial-gradient(circle at 35% 35%, #e0f2fe, #38bdf8 65%, #0284c7)" : "transparent"}; box-shadow:${filled ? "0 0 8px rgba(56,189,248,0.45)" : "none"};"></span>`;
                }).join("");
                return `
                  <div style="padding:8px 10px; border-radius:8px; border:1px solid rgba(125,211,252,0.22); background:rgba(15,23,42,0.55);">
                    <div class="row" style="justify-content:space-between; align-items:center; margin-bottom:6px;">
                      <span style="font-weight:700; font-size:0.82rem; color:#e2e8f0;">${esc(sl.label)}</span>
                      <span class="tile-sub" style="font-size:0.76rem;">${sl.cur}/${sl.max}</span>
                    </div>
                    <div class="row" style="gap:6px; align-items:center; flex-wrap:wrap;">${pips}</div>
                  </div>
                `;
              }).join("")}
            </div>
            ${(() => {
              const clsLower = String(ch.class_name || "").toLowerCase();
              const subLower = String(ch.subclass_name || "").toLowerCase();
              const isCaster = ["bard", "cleric", "druid", "sorcerer", "wizard", "paladin", "ranger", "artificer", "warlock"].some((k) => clsLower.includes(k)) || subLower.includes("eldritch knight");
              if (!isCaster) return "";
              const charLevel = Math.max(1, Number(ch.level || 1));
              const intModNum = Math.floor((Number(ch.int_score ?? ch.base_int ?? 10) - 10) / 2);
              const defaultPrepLimit = clsLower.includes("wizard")
                ? Math.max(1, charLevel + intModNum)
                : Math.max(2, charLevel + Math.max(0, intModNum));
              const rawPrepLimit = Number.isFinite(Number(res.prepared_spells_max)) && Number(res.prepared_spells_max) > 0
                ? Number(res.prepared_spells_max)
                : defaultPrepLimit;
              const knownMax = Number.isFinite(Number(res.known_spells_max)) && Number(res.known_spells_max) > 0
                ? Number(res.known_spells_max)
                : (subLower.includes("eldritch knight") ? (charLevel >= 19 ? 13 : (charLevel >= 16 ? 11 : (charLevel >= 13 ? 10 : (charLevel >= 10 ? 7 : (charLevel >= 7 ? 5 : (charLevel >= 3 ? 3 : 0)))))) : 0);
              const preparedList = Array.isArray(res.prepared_spells) ? res.prepared_spells.filter(Boolean) : [];
              const cantripsList = Array.isArray(res.cantrips) ? res.cantrips.filter(Boolean) : [];
              const spellbookList = Array.isArray(res.spellbook_spells) ? res.spellbook_spells.filter(Boolean) : [];
              const selectedPresets = Array.isArray(res.selected_presets) ? res.selected_presets.filter(Boolean) : [];
              const knownList = Array.isArray(res.known_spells) ? res.known_spells.filter(Boolean) : [];
              const alwaysList = [
                ...(Array.isArray(res.always_prepared_spells) ? res.always_prepared_spells : []),
                ...(Array.isArray(res.permanently_prepared_spells) ? res.permanently_prepared_spells : [])
              ].filter(Boolean);
              const hasSpellSlots = Boolean(
                (slotsObj && Object.keys(slotsObj).some((k) => Number(slotsObj[k] || 0) > 0))
              );
              const isSpellcaster = hasSpellSlots || preparedList.length > 0 || cantripsList.length > 0 || spellbookList.length > 0 || knownList.length > 0;
              const cantripMax = Number.isFinite(Number(res.cantrips_max)) && Number(res.cantrips_max) >= 0
                ? Number(res.cantrips_max)
                : (subLower.includes("eldritch knight") ? (charLevel >= 10 ? 3 : (charLevel >= 3 ? 2 : 0)) : 0);
              const isKnownCaster = subLower.includes("eldritch knight") || subLower.includes("arcane trickster") || clsLower.includes("sorcerer") || clsLower.includes("bard") || clsLower.includes("warlock") || clsLower.includes("ranger");
              const prepLimit = (isKnownCaster && knownMax > 0) ? Math.min(rawPrepLimit, knownMax) : rawPrepLimit;
              const recordedUnion = new Set([...cantripsList, ...preparedList, ...spellbookList, ...knownList, ...alwaysList].map((s) => String(s || "").trim().toLowerCase()).filter(Boolean));
              const cantripSet = new Set(cantripsList.map((s) => String(s || "").trim().toLowerCase()));
              const leveledKnownList = knownList.length
                ? knownList.filter((s) => !cantripSet.has(String(s || "").trim().toLowerCase()))
                : Array.from(recordedUnion).filter((s) => !cantripSet.has(s) && !/\b(ray of frost|prestidigitation|mage hand|minor illusion|fire bolt|shocking grasp|booming blade|green-flame blade|sacred flame|guidance|resistance|mending|druidcraft|vicious mockery|eldritch blast)\b/i.test(s));
              const leveledKnownCount = leveledKnownList.length;
              // A partial spell-name list cannot prove ineligibility. Only flag explicit class metadata.
              const classKey = subLower.includes("eldritch knight") || subLower.includes("arcane trickster") ? "wizard" : clsLower;
              const alwaysSet = new Set(alwaysList.map(s => String(s || "").trim().toLowerCase()));
              const featSpells = res.feature_spells && typeof res.feature_spells === "object" ? res.feature_spells : {};
              const normalizeSpell = value => String(value || "").toLowerCase().trim().replace(/\s*\([^)]*\)\s*$/, "");
              const catalog = getSpellsAndGearList();
              const ineligibleList = Array.from(recordedUnion).filter(nm => {
                const key = normalizeSpell(nm);
                if (alwaysSet.has(key) || featSpells[key] || cantripSet.has(key)) return false;
                const row = catalog.find(item => normalizeSpell(item.display_name) === key && item.entry_type === "spell");
                const allowed = row?.allowed_class_keys || row?.classes_json || row?.class_keys;
                return Array.isArray(allowed) && allowed.length > 0 && !allowed.some(v => classKey.includes(String(v).toLowerCase()));
              });
              const notes = [];
              if (isSpellcaster) {
                if (!cantripsList.length) {
                  notes.push("Missing cantrips");
                } else if (cantripMax > 0 && cantripsList.length < cantripMax) {
                  notes.push(`Cantrips known: ${cantripsList.length}/${cantripMax} (missing ${cantripMax - cantripMax ? 0 : cantripMax - cantripsList.length})`);
                }
                if (knownMax > 0 && leveledKnownCount < knownMax) {
                  notes.push(`Spells known: ${leveledKnownCount}/${knownMax} (missing ${knownMax - leveledKnownCount})`);
                }
                if (preparedList.length < prepLimit) {
                  notes.push(`Prepared spells: ${preparedList.length}/${prepLimit} (missing ${prepLimit - preparedList.length})`);
                }
                if ((clsLower.includes("wizard") || subLower.includes("eldritch knight")) && !spellbookList.length && !preparedList.length && !knownList.length) {
                  notes.push("Missing spellbook / recorded spell entries");
                }
                if (!knownList.length && !preparedList.length && !spellbookList.length && !alwaysList.length) {
                  notes.push("Missing known/recorded spells");
                }
                if (!alwaysList.length && (clsLower.includes("paladin") || clsLower.includes("cleric") || clsLower.includes("ranger") || clsLower.includes("artificer"))) {
                  notes.push("No always-prepared / oath spells recorded");
                }
                if (ineligibleList.length) {
                  notes.push(`Ineligible for ${ch.subclass_name || ch.class_name}: ${ineligibleList.join(", ")}`);
                }
              }
              if (!selectedPresets.length && !spellbookList.length && !preparedList.length) {
                notes.push("Starter spell/gear choices not recorded");
              }
              if (res.level_up_pending) {
                notes.push("Pending level-up choices to commit");
              }
              const canRestSwap = ["cleric", "druid", "wizard", "paladin", "ranger", "artificer"].some((k) => clsLower.includes(k));
              const restSwapBtn = canRestSwap
                ? `<button type="button" class="btn" style="cursor:pointer; font-size:0.76rem; padding:4px 9px; background:rgba(16,185,129,0.16); color:#6ee7b7; border:1px solid rgba(52,211,153,0.45);" onclick="state.charSubTab='spells'; state.spellPickerOpen=true; render();">Edit Prep</button>`
                : "";
              if (!notes.length) {
                return `<div class="row" style="align-items:center; justify-content:space-between; gap:8px; margin-top:10px; flex-wrap:wrap;"><div class="tile-sub" style="font-size:0.78rem; color:#86efac;">Prep &amp; choices complete (${preparedList.length}/${prepLimit} prepped).</div>${restSwapBtn}</div>`;
              }
              return `
                <div style="margin-top:10px; padding:8px 10px; border-radius:8px; border:1px solid rgba(245,158,11,0.35); background:rgba(245,158,11,0.08);">
                  <div class="row" style="align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                    <div class="tile-sub" style="font-size:0.8rem; color:#fcd34d;">
                      <strong>Check Choices:</strong> ${esc(notes.join(" · "))}
                    </div>
                    <div class="row" style="gap:8px; align-items:center; flex-wrap:wrap;">
                      ${restSwapBtn}
                      <button type="button" class="btn" style="cursor:pointer; font-size:0.76rem; padding:4px 9px; background:rgba(56,189,248,0.16); color:#7dd3fc; border:1px solid rgba(56,189,248,0.45);" onclick="state.spellPickerOpen=true; render();">Add Spells</button>
                      <button type="button" class="link-btn" style="font-size:0.78rem; padding:0;" onclick="state.charSubTab='spells'; render();">Open Spells →</button>
                    </div>
                  </div>
                </div>
              `;
            })()}
          </div>
        `;
        return `<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:12px; align-items:start;">${slotsCardHtml}${equippedCardHtml}</div>`;
      })()}`}

      ${charSubTab !== "spells" ? "" : (() => {
        const cantrips = Array.isArray(res.cantrips) ? res.cantrips : [];
        const prepared = Array.isArray(res.prepared_spells) ? res.prepared_spells : [];
        const spellbook = Array.isArray(res.spellbook_spells) ? res.spellbook_spells : [];
        const knownSpells = Array.isArray(res.known_spells) ? res.known_spells : [];
        const spellMeta = {
          "spike growth": { level: "Level 2", school: "Transmutation", summary: "Concentration; damaging difficult terrain, 2d4 piercing damage per 5 feet traversed." },
          "pass without trace": { level: "Level 2", school: "Abjuration", summary: "Concentration; affected creatures receive +10 to Stealth checks and leave no ordinary tracks." },
          "ray of frost": { level: "Cantrip", school: "Evocation", summary: "Ranged spell attack (60 ft) for 1d8 cold damage and -10 ft speed until your next turn." },
          "prestidigitation": { level: "Cantrip", school: "Transmutation", summary: "Minor utility tricks: clean/soil objects, chill/warm/flavor, spark or snuff small flames, or brief illusions." },
          "mage hand": { level: "Cantrip", school: "Conjuration", summary: "Spectral hand (30 ft) to manipulate objects, open unlocked doors, or stow gear as an action." },
          "minor illusion": { level: "Cantrip", school: "Illusion", summary: "Create a sound or static image (30 ft) for 1 minute; Investigation check vs. spell save DC reveals it." },
          "fire bolt": { level: "Cantrip", school: "Evocation", summary: "Ranged spell attack (120 ft) for 1d10 fire damage; ignites unattended flammable objects." },
          "shocking grasp": { level: "Cantrip", school: "Evocation", summary: "Melee spell attack (advantage on metal armor) for 1d8 lightning damage and denies opportunity attacks." },
          "booming blade": { level: "Cantrip", school: "Evocation", summary: "Melee weapon attack sheathing the blade in thunder; target takes 1d8 thunder if it willingly moves 5+ ft." },
          "green-flame blade": { level: "Cantrip", school: "Evocation", summary: "Melee weapon attack that leaps arc-fire to a second creature within 5 ft for spellcasting-mod fire damage." },
          "sacred flame": { level: "Cantrip", school: "Evocation", summary: "DEX save (60 ft) for 1d8 radiant damage; ignores cover and benefits from no bonus on AC." },
          "guidance": { level: "Cantrip", school: "Divination", summary: "Touch a willing creature to add 1d4 to one ability check before the spell ends (Concentration)." },
          "resistance": { level: "Cantrip", school: "Abjuration", summary: "Touch a willing creature to add 1d4 to one saving throw before the spell ends (Concentration)." },
          "mending": { level: "Cantrip", school: "Transmutation", summary: "Repairs a single break or tear in an object up to 1 ft across (1-minute casting time)." },
          "druidcraft": { level: "Cantrip", school: "Transmutation", summary: "Minor nature effects: predict weather, sprout a blossom, snuff a flame, or create a sensory puff." },
          "vicious mockery": { level: "Cantrip", school: "Enchantment", summary: "WIS save (60 ft) for 1d4 psychic damage and disadvantage on the target's next attack roll." },
          "eldritch blast": { level: "Cantrip", school: "Evocation", summary: "Ranged spell attack (120 ft) for 1d10 force damage; fires extra beams at levels 5, 11, and 17." },
          "shield": { level: "Level 1", school: "Abjuration", summary: "Reaction (+5 AC until start of next turn, including against the triggering hit; negates Magic Missile)." },
          "absorb elements": { level: "Level 1", school: "Abjuration", summary: "Reaction for resistance to triggering elemental damage plus +1d6 matching damage on next melee hit." },
          "magic missile": { level: "Level 1", school: "Evocation", summary: "Three darts (1d4 + 1 force each) that automatically hit chosen targets within 120 ft." },
          "find familiar": { level: "Level 1", school: "Conjuration", summary: "Summon a spirit familiar (ritual) to scout, deliver touch spells, or grant Help on checks." },
          "detect magic": { level: "Level 1", school: "Divination", summary: "Sense active magic within 30 ft; ritual-castable to avoid burning a slot." },
          "comprehend languages": { level: "Level 1", school: "Divination", summary: "Understand literal spoken and written languages for 1 hour; ritual-castable." },
          "feather fall": { level: "Level 1", school: "Transmutation", summary: "Reaction to slow up to 5 falling creatures (60 ft) so they take no fall damage." },
          "bless": { level: "Level 1", school: "Enchantment", summary: "Up to 3 creatures add 1d4 to attack rolls and saving throws for 1 minute (Concentration)." },
          "cure wounds": { level: "Level 1", school: "Abjuration", summary: "Touch restoration healing 2d8 + spellcasting modifier HP (5.5e base)." },
          "healing word": { level: "Level 1", school: "Abjuration", summary: "Bonus action (60 ft) healing 2d4 + spellcasting modifier HP (5.5e base)." },
          "shield of faith": { level: "Level 1", school: "Abjuration", summary: "Bonus action (60 ft) granting +2 AC for 10 minutes (Concentration)." },
          "hunter's mark": { level: "Level 1", school: "Divination", summary: "Bonus action mark (90 ft) dealing +1d6 force damage on weapon hits (Concentration)." },
          "ensnaring strike": { level: "Level 1", school: "Conjuration", summary: "After a weapon hit, magical vines may restrain the target and deal piercing damage. Concentration." },
          "fog cloud": { level: "Level 1", school: "Conjuration", summary: "Creates an obscuring cloud of fog. Concentration." },
          "longstrider": { level: "Level 1", school: "Transmutation", summary: "Increases the speed of a touched creature for the duration." },
          "jump": { level: "Level 1", school: "Transmutation", summary: "Enhances a creature's jumping ability." },
          "goodberry": { level: "Level 1", school: "Conjuration", summary: "Creates magical berries that restore a small amount of health and nourish the eater." },
          "speak with animals": { level: "Level 1", school: "Divination", summary: "Enables communication with beasts for a limited time. Ritual." },
          "alarm": { level: "Level 1", school: "Abjuration", summary: "Wards an area and alerts the caster to intrusions. Ritual." },
          "animal friendship": { level: "Level 1", school: "Enchantment", summary: "Attempts to charm a beast." },
          "detect magic": { level: "Level 1", school: "Divination", summary: "Senses the presence of nearby magic. Concentration; ritual." },
          "detect poison and disease": { level: "Level 1", school: "Divination", summary: "Senses poisons, poisonous creatures, and diseases. Concentration; ritual." },
          "entangle": { level: "Level 1", school: "Conjuration", summary: "Creates grasping vegetation that can restrain creatures. Concentration." },
          "hail of thorns": { level: "Level 1", school: "Conjuration", summary: "Creates a burst of thorns after a ranged weapon hit." },
          "hex": { level: "Level 1", school: "Enchantment", summary: "Bonus action curse (90 ft) adding +1d6 necrotic damage on attacks and disadvantage on one check." },
          "misty step": { level: "Level 2", school: "Conjuration", summary: "Bonus action teleport up to 30 ft to an unoccupied space you can see." },
          "mirror image": { level: "Level 2", school: "Illusion", summary: "Three illusory duplicates distract attacks (d20 roll 6+/8+/11+ redirects hit to a duplicate)." },
          "scorching ray": { level: "Level 2", school: "Evocation", summary: "Three ranged spell attacks (2d6 fire damage each) against one or multiple targets within 120 ft." },
          "spiritual weapon": { level: "Level 2", school: "Evocation", summary: "Bonus action spectral force weapon (60 ft) attacking for 1d8 + spellcasting modifier damage." },
          "counterspell": { level: "Level 3", school: "Abjuration", summary: "Reaction (60 ft) to disrupt a spell cast with a slot; CON save vs. DC or counter check." },
          "dispel magic": { level: "Level 3", school: "Abjuration", summary: "End spells of 3rd level or lower on a target (120 ft); ability check for higher-level spells." },
          "fireball": { level: "Level 3", school: "Evocation", summary: "20-ft radius sphere (150 ft); DEX save or 8d6 fire damage (half on save)." },
          "haste": { level: "Level 3", school: "Transmutation", summary: "Willing ally gains +2 AC, advantage on DEX saves, doubled speed, and one extra weapon/Dash/Hide action." },
          "fly": { level: "Level 3", school: "Transmutation", summary: "Touch grants 60-ft fly speed for 10 minutes (Concentration)." },
          "revivify": { level: "Level 3", school: "Necromancy", summary: "Return a creature that died within 1 minute to life with 1 HP (300 gp diamond consumed)." },
          "dimension door": { level: "Level 4", school: "Conjuration", summary: "Teleport yourself and one willing ally up to 500 ft; no sightline required." },
          "banishment": { level: "Level 4", school: "Abjuration", summary: "CHA save (30 ft) to banish a creature to a harmless demiplane for 1 minute (Concentration)." },
          "fire shield": { level: "Level 4", school: "Evocation", summary: "Warm/chill shield granting resistance to cold/fire and 2d8 retaliatory damage to melee attackers." },
          "polymorph": { level: "Level 4", school: "Transmutation", summary: "Transform a creature into a Beast of CR <= level/target for up to 1 hour (Concentration)." },
          "steel wind strike": { level: "Level 5", school: "Conjuration", summary: "Melee spell attacks against up to 5 creatures (500 ft) for 6d10 force damage each, then teleport." },
          "greater restoration": { level: "Level 5", school: "Abjuration", summary: "End charm, petrification, curse, max-HP reduction, or 1 level of exhaustion (100 gp diamond dust)." }
        };
        const spellKey = name => String(name ?? "").trim().toLowerCase().replace(/[’‘]/g, "'")
          .replace(/\s*\((?:cantrip|level\s*[0-9]|[0-9](?:st|nd|rd|th)?\s*level)\)\s*$/i, "").replace(/\s+/g, " ");
        const parseLevel = value => {
          const raw = String(value ?? "").trim();
          if (!raw) return null;
          if (/\bcantrip\b/i.test(raw)) return 0;
          const m = raw.match(/\blevel[\s_-]*(\d+)\b/i) || raw.match(/\b(\d+)(?:st|nd|rd|th)?\s*level\b/i) || raw.match(/^(\d+)$/);
          if (!m) return null;
          const level = Number(m[1]);
          return Number.isInteger(level) && level >= 0 && level <= 9 ? level : null;
        };
        const catalogSpells = getSpellsAndGearList().filter(p => String(p?.entry_type || "").toLowerCase() === "spell");
        const catalogByKey = new Map();
        for (const p of catalogSpells) {
          const key = spellKey(p.display_name);
          if (key && !catalogByKey.has(key)) catalogByKey.set(key,p);
        }
        const alwaysNames = [
          ...(Array.isArray(res.always_prepared_spells) ? res.always_prepared_spells : []),
          ...(Array.isArray(res.permanently_prepared_spells) ? res.permanently_prepared_spells : []),
          ...(Array.isArray(res.innate_spells) ? res.innate_spells : [])
        ];
        const alwaysPrepared = new Set(alwaysNames.map(spellKey).filter(Boolean));
        const preparedKeys = new Set(prepared.map(spellKey).filter(Boolean));
        const cantripKeys = new Set(cantrips.map(spellKey).filter(Boolean));
        const spellbookKeys = new Set(spellbook.map(spellKey).filter(Boolean));
        const byName = new Map();
        for (const name of [...cantrips, ...prepared, ...spellbook, ...knownSpells, ...alwaysNames]) {
          const key = spellKey(name);
          if (key && !byName.has(key)) byName.set(key,String(name).trim());
        }
        const allNames = [...byName.values()];
        const slotsByLevel = new Map();
        for (const sl of slotRows) {
          const m = String(sl.label || "").match(/(\d+)/);
          if (m) slotsByLevel.set(Number(m[1]), sl);
        }
        const spellLevelsByName = {
          "mirror image": 2,
          "web": 2,
          "fireball": 3,
          "counterspell": 3,
          "hypnotic pattern": 3,
          "fly": 3,
          "dimension door": 4,
          "polymorph": 4,
          "banishment": 4,
          "wall of fire": 4,
          "wall of force": 5,
          "synaptic static": 5,
          "telekinesis": 5,
          "scrying": 5,
          "chain lightning": 6,
          "disintegrate": 6,
          "contingency": 6,
          "globe of invulnerability": 6,
          "forcecage": 7,
          "teleport": 7,
          "simulacrum": 7,
          "reverse gravity": 7,
          "maze": 8,
          "mind blank": 8,
          "clone": 8,
          "demiplane": 8,
          "wish": 9,
          "meteor swarm": 9,
          "true polymorph": 9,
          "foresight": 9,
          "astral projection": 9,
          "imprisonment": 9,
          "gate": 9,
          "shapechange": 9
        };
        const getSpellRecord = (name) => {
          const key = spellKey(name);
          const meta = spellMeta[key];
          const presetHit = catalogByKey.get(key);
          const candidates = [meta?.level, presetHit?.spell_level, presetHit?.level, presetHit?.display_name, presetHit?.tag_label, spellLevelsByName[key], name];
          const resolvedLevel = candidates.map(parseLevel).find(level => level !== null);
          const levelNum = cantripKeys.has(key) ? 0 : (resolvedLevel ?? null);
          const isCantrip = levelNum === 0;
          const isAlwaysPrepared = alwaysPrepared.has(key);
          const isPrepared = isAlwaysPrepared || preparedKeys.has(key);
          const inBook = spellbookKeys.has(key);
          const levelLabel = levelNum === null ? "Level unverified" : (isCantrip ? "Cantrip" : `Level ${levelNum}`);
          const schoolLabel = meta?.school || (presetHit?.tag_label ? String(presetHit.tag_label).split("·")[0].trim() : "School unverified");
          const summary = key === "hunter\'s mark" && res.foe_slayer === true ? "Bonus action; concentrate on a marked creature and deal an additional 1d10 Force damage when you hit it with an attack roll (Foe Slayer)." : (meta?.summary || presetHit?.summary || "No verified spell description in the current catalog; consult the DM or rules reference.");
          let hasSlotsRemaining = true;
          if (Number.isInteger(levelNum) && levelNum >= 1 && slotsByLevel.size) {
            hasSlotsRemaining = Array.from(slotsByLevel.entries()).some(([l,s]) => l >= levelNum && s.cur > 0);
          }
          const isOutOfSlots = isPrepared && !isCantrip && !hasSlotsRemaining;
          return { name, isCantrip, isAlwaysPrepared, isPrepared, inBook, levelLabel, levelNum, schoolLabel, summary, isOutOfSlots };
        };
        const sortLevel = level => Number.isInteger(level) && level >= 0 && level <= 9 ? level : Infinity;
        const spellRecords = allNames.map(getSpellRecord).sort((a,b) => sortLevel(a.levelNum) - sortLevel(b.levelNum) || a.name.localeCompare(b.name));
        const clsLower = String(ch.class_name || "").toLowerCase();
        const subLower = String(ch.subclass_name || "").toLowerCase();
        const charLevel = Math.max(1, Number(ch.level || 1));
        // This is the saved character's repertoire, not a spell-selection catalog.
        // A partial class list must not hide recorded class, ancestry, feat, or subclass spells.
        const eligibleSpellRecords = spellRecords;
        const preparedCount = eligibleSpellRecords.filter(s => s.isPrepared && !s.isCantrip).length;
        const distinctEligibleLevels = [...new Set(eligibleSpellRecords.map(s => s.levelNum))].sort((a,b) => sortLevel(a) - sortLevel(b));
        const filterKeyForLevel = lvl => lvl === null ? "unverified" : (lvl === 0 ? "cantrips" : `level_${lvl}`);
        const spellTabs = [
          ["all","All",eligibleSpellRecords.length],
          ["prepared","Prepared",preparedCount],
          ...distinctEligibleLevels.map(lvl => [
            filterKeyForLevel(lvl),
            lvl === null ? "Level unverified" : (lvl === 0 ? "Cantrips" : `Level ${lvl}`),
            eligibleSpellRecords.filter(s => s.levelNum === lvl).length
          ])
        ];
        const activeSpellFilter = spellTabs.some(([k]) => k === state.spellFilterTab) ? state.spellFilterTab : "all";
        const filteredSpells = eligibleSpellRecords.filter(sp => {
          if (activeSpellFilter === "all") return true;
          if (activeSpellFilter === "prepared") return sp.isPrepared && !sp.isCantrip;
          return filterKeyForLevel(sp.levelNum) === activeSpellFilter;
        });
        const intModNum = Math.floor((Number(ch.int_score ?? ch.base_int ?? 10) - 10) / 2);
        const castingScore = spellcastingScore(ch, res);
        const castingMod = Math.floor((castingScore - 10) / 2);
        const spellMod = fmtMod(castingScore);
        const spellSaveDc = 8 + Number(ch.proficiency_bonus || 2) + castingMod;
        const spellAttack = Number(ch.proficiency_bonus || 2) + castingMod;
        const defaultPrepLimit = clsLower.includes("wizard")
          ? Math.max(1, charLevel + intModNum)
          : Math.max(2, charLevel + Math.max(0, intModNum));
        const rawPrepLimit = Number.isFinite(Number(res.prepared_spells_max)) && Number(res.prepared_spells_max) > 0
          ? Number(res.prepared_spells_max)
          : defaultPrepLimit;
        const ekKnownMax = subLower.includes("eldritch knight")
          ? (charLevel >= 19 ? 13 : (charLevel >= 16 ? 11 : (charLevel >= 13 ? 10 : (charLevel >= 10 ? 7 : (charLevel >= 7 ? 5 : (charLevel >= 3 ? 3 : 0))))))
          : 0;
        const knownCapTab = Number.isFinite(Number(res.known_spells_max)) && Number(res.known_spells_max) > 0
          ? Number(res.known_spells_max)
          : ekKnownMax;
        const isKnownCasterTab = subLower.includes("eldritch knight") || subLower.includes("arcane trickster") || clsLower.includes("sorcerer") || clsLower.includes("bard") || clsLower.includes("warlock") || clsLower.includes("ranger");
        const prepLimit = (isKnownCasterTab && knownCapTab > 0) ? Math.min(rawPrepLimit, knownCapTab) : rawPrepLimit;
        const allowPrepSwaps = res.allow_prep_swaps !== false;
        const preparedSpellsList = eligibleSpellRecords.filter((sp) => sp.isPrepared && !sp.isCantrip);
        const countedPreparedSpells = preparedSpellsList.filter(sp => !sp.isAlwaysPrepared);
        const alwaysPreparedCount = preparedSpellsList.filter(sp => sp.isAlwaysPrepared).length;
        const overPrepLimit = countedPreparedSpells.length > prepLimit;
        const groupedSpells = Array.from(
          filteredSpells.reduce((acc, sp) => {
            const key = sp.levelNum;
            if (!acc.has(key)) acc.set(key, { levelNum: key, label: sp.levelLabel, items: [] });
            acc.get(key).items.push(sp);
            return acc;
          }, new Map()).values()
        );
        if (typeof window !== "undefined") {
          window.__togglePreparedSpell = async (spellName, nextChecked) => {
            const campId = state.selectedCampaignId || c.campaign_id;
            if (!campId) return;
            const curRes = (state.detail?.character?.class_resources_json && typeof state.detail.character.class_resources_json === "object")
              ? state.detail.character.class_resources_json
              : {};
            const curPrep = Array.isArray(curRes.prepared_spells) ? [...curRes.prepared_spells] : [];
            const lowerTarget = spellKey(spellName);
            const isCurrentlyPrep = curPrep.some((s) => spellKey(s) === lowerTarget);
            const currentCount = new Set(curPrep.map(spellKey).filter(key => key && !alwaysPrepared.has(key) && !cantripKeys.has(key))).size;
            if (alwaysPrepared.has(lowerTarget) || cantripKeys.has(lowerTarget)) return;
            if (nextChecked && !isCurrentlyPrep) {
              if (currentCount >= prepLimit) {
                state.spellPrepNotice = `Prepared spells limit reached (${currentCount}/${prepLimit}). Uncheck a spell first to swap it out.`;
                render();
                return;
              }
              curPrep.push(spellName);
            } else if (!nextChecked && isCurrentlyPrep) {
              const idx = curPrep.findIndex((s) => spellKey(s) === lowerTarget);
              if (idx >= 0) curPrep.splice(idx, 1);
            }
            const nextRes = { ...curRes, prepared_spells: curPrep };
            state.detail.character.class_resources_json = nextRes;
            state.spellPrepNotice = "";
            render();
            try {
              const resp = await fetch(`${API}/campaigns/${encodeURIComponent(campId)}/character`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ class_resources_json: nextRes })
              });
              if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            } catch (err) {
              state.spellPrepNotice = `Could not save prepared spells: ${err.message || err}`;
              render();
            }
          };
          window.__togglePrepSwapMode = async (enabled) => {
            const campId = state.selectedCampaignId || c.campaign_id;
            if (!campId) return;
            const curRes = (state.detail?.character?.class_resources_json && typeof state.detail.character.class_resources_json === "object")
              ? state.detail.character.class_resources_json
              : {};
            const nextRes = { ...curRes, allow_prep_swaps: Boolean(enabled) };
            state.detail.character.class_resources_json = nextRes;
            render();
            try {
              await fetch(`${API}/campaigns/${encodeURIComponent(campId)}/character`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ class_resources_json: nextRes })
              });
            } catch (_) {}
          };
        }
        const renderSpellCheckbox = (sp) => {
          if (sp.isCantrip) return '<span class="badge">At-Will</span>';
          if (sp.isAlwaysPrepared) return '<span class="badge info">Always Prepped</span>';
          const checked = sp.isPrepared;
          const disabled = !allowPrepSwaps && checked;
          const safeName = JSON.stringify(sp.name).replace(/"/g, "&quot;");
          return `<label style="display:inline-flex; align-items:center; gap:5px; cursor:${disabled ? "not-allowed" : "pointer"}; font-size:0.78rem; color:${checked ? "#86efac" : "var(--muted)"};" title="${disabled ? "Prep swapping locked (Long Rest required)" : "Toggle prepared spell"}"><input type="checkbox" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""} onchange="window.__togglePreparedSpell(${safeName}, this.checked);" /> ${checked ? "Prepped" : "Prep"}</label>`;
        };
        return `
          <div class="card" style="padding:12px 14px;">
            <div class="row" style="align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
              <h3 style="margin:0; font-size:0.95rem;">Spells</h3>
              <div class="row" style="gap:6px; flex-wrap:wrap; align-items:center;">
                <span class="badge ${overPrepLimit ? "warn" : "ok"}">Prepped ${countedPreparedSpells.length}/${prepLimit}</span>${alwaysPreparedCount ? `<span class="badge info">Always prepared +${alwaysPreparedCount}</span>` : ""}
                <span class="badge info">Spell DC ${esc(spellSaveDc)}</span>
                <span class="badge info">Spell Atk +${esc(spellAttack)}</span>
                <span class="badge">Casting Mod ${esc(spellMod)}</span>
              </div>
            </div>
            <div class="row" style="justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
              <div class="row" style="gap:6px; flex-wrap:wrap;">
                ${spellTabs.map(([k, lbl, cnt]) => {
                  const active = activeSpellFilter === k;
                  return `<button type="button" class="subtab-btn ${active ? "active" : ""}" style="cursor:pointer;" onclick="state.spellFilterTab='${k}'; render();">${esc(lbl)} <span class="badge" style="margin-left:4px;">${cnt}</span></button>`;
                }).join("")}
              </div>
              <div class="row" style="gap:8px; align-items:center; flex-wrap:wrap;">
                <button type="button" class="btn" style="cursor:pointer; font-size:0.76rem; padding:4px 9px; background:rgba(56,189,248,0.16); color:#7dd3fc; border:1px solid rgba(56,189,248,0.45);" onclick="state.spellPickerOpen=true; render();">Add / Edit Spells</button>
                <label class="tile-sub" style="display:inline-flex; align-items:center; gap:5px; font-size:0.76rem; cursor:pointer;">
                  <input type="checkbox" ${allowPrepSwaps ? "checked" : ""} onchange="window.__togglePrepSwapMode(this.checked);" />
                  Allow Prep Swaps (Rest/Table)
                </label>
              </div>
            </div>
            ${state.spellPrepNotice ? `<div class="badge warn" style="display:block; margin-bottom:10px; padding:7px 10px;">${esc(state.spellPrepNotice)}</div>` : ""}
            ${(() => {
              const displayGroups = activeSpellFilter === "prepared"
                ? (preparedSpellsList.length
                  ? [{
                      levelNum: null,
                      label: `Prepared Spells (${countedPreparedSpells.length}/${prepLimit}${alwaysPreparedCount ? ` + ${alwaysPreparedCount} always prepared` : ""})`,
                      items: preparedSpellsList
                    }]
                  : [])
                : groupedSpells;
              if (!displayGroups.length) {
                return '<div class="empty">No spells in this filter yet</div>';
              }
              return displayGroups.map((grp) => `
                <div style="margin-bottom:10px;">
                  <div class="tile-sub" style="font-weight:700; font-size:0.76rem; text-transform:uppercase; letter-spacing:0.07em; color:${grp.levelNum === 0 ? "#86efac" : "#c4b5fd"}; margin-bottom:5px; padding-bottom:3px; border-bottom:1px solid ${grp.levelNum === 0 ? "rgba(134,239,172,0.3)" : "rgba(168,85,247,0.28)"};">${esc(grp.label)} <span class="badge" style="margin-left:4px;">${grp.items.length}</span></div>
                  ${grp.items.map((sp) => {
                    const isPrepped = Boolean(sp.isPrepared);
                    const rowStyle = isPrepped
                      ? "padding:6px 8px; border-radius:8px; border:1px solid rgba(52,211,153,0.45); background:rgba(16,185,129,0.14);"
                      : "padding:6px 8px; border-radius:8px; border-bottom:1px solid rgba(148,163,184,0.12);";
                    const slotStyle = sp.isOutOfSlots ? "opacity:0.48; filter:grayscale(0.65);" : "";
                    return `
                      <div style="margin-bottom:7px; ${rowStyle} ${slotStyle}">
                        <div class="row" style="align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
                          <div class="row" style="align-items:center; gap:6px; flex-wrap:wrap;">
                            <strong style="${isPrepped ? "color:#a7f3d0;" : ""}">${esc(sp.name)}</strong>
                            <span class="badge" style="background:rgba(168,85,247,0.16); color:#d8b4fe; border:1px solid rgba(168,85,247,0.4);">${esc(sp.levelLabel)}</span>
                            <span class="badge">${esc(sp.schoolLabel)}</span>
                            ${isPrepped ? '<span class="badge ok">Prepared</span>' : ""}
                            ${sp.inBook ? '<span class="badge info">Spellbook</span>' : ""}
                            ${sp.isOutOfSlots ? '<span class="badge warn">No Slots Left</span>' : ""}
                          </div>
                          ${renderSpellCheckbox(sp)}
                        </div>
                        <div class="tile-sub" style="margin-top:2px;">${esc(sp.summary)}</div>
                      </div>
                    `;
                  }).join("")}
                </div>
              `).join("");
            })()}
          </div>
        `;
      })()}

      ${charSubTab !== "gear" ? "" : `
      <div class="card">
        <h3>Inventory</h3>
        ${(() => {
          const notice = state.inventoryEquipNotices.get(String(c.campaign_id || ""));
          return notice ? `<div role="${notice.kind === "ok" ? "status" : "alert"}" class="badge ${notice.kind}" style="display:block; margin-bottom:10px; padding:8px 10px; white-space:normal; overflow-wrap:anywhere;">${esc(notice.message)}</div>` : "";
        })()}
        <div class="tile-sub" style="margin-bottom:12px;">
          <strong style="color:#d4a017;">${esc(totalGp.toFixed(0))} GP</strong> · <strong style="color:#94a3b8;">${esc(totalSp)} SP</strong> · <strong style="color:#b45309;">${esc(totalCp)} CP</strong>
        </div>
        ${invItems.length
          ? (() => {
              const presetCatalog = Array.isArray(state.presets?.preset_spells_and_gear) ? state.presets.preset_spells_and_gear : [];
              const resolveItemDescription = (it) => {
                const rawNotes = String(it?.notes || "").trim();
                const cat = normalizeInvCat(it?.item_category);
                const rawCat = String(it?.item_category || "").toLowerCase();
                const nameKey = String(it?.item_name || "").trim().toLowerCase();
                const isSourceNote = /^(?:from|source|looted from|bought at|purchased at|acquired from|found at|received from|starter build selection|stocked for|sold \d+|upgraded at)\b/i.test(rawNotes) || /\b(?:during session|session \d+|for the .* finale|for high-tier rituals)\b/i.test(rawNotes);
                const isPlaceholder = /^(?:no description recorded in catalog yet\.?|placeholder|tbd|n\/a|none)$/i.test(rawNotes);

                const mechanicsCatalog = [
                  { match: /\b(potion|draught).*supreme healing\b/, text: "Restores 10d4 + 20 HP as a bonus action (or action); removes poisoned, blinded, deafened, or paralyzed conditions." },
                  { match: /\b(potion|draught).*superior healing\b/, text: "Restores 8d4 + 8 HP as a bonus action (or action)." },
                  { match: /\b(potion|draught).*greater healing\b/, text: "Restores 4d4 + 4 HP as a bonus action (or action)." },
                  { match: /\b(potion|draught).*healing\b/, text: "Restores 2d4 + 2 HP as a bonus action (or action)." },
                  { match: /\bantitoxin\b/, text: "Grants advantage on saving throws against poison for 1 hour (no dice roll on the vial itself)." },
                  { match: /\bscroll of revivify\b/, text: "Returns a creature that died within the last minute to life with 1 HP (no dice roll)." },
                  { match: /\bscroll of greater restoration\b/, text: "Ends one charm, petrification, curse, max-HP reduction, or 1 level of exhaustion (no dice roll)." },
                  { match: /\bdiamond\b/, text: "Material component for Revivify (300 gp, consumed), Greater Restoration (100 gp, consumed), or Chromatic Orb (50 gp, non-consumed); no dice roll." },
                  { match: /\bpearl\b/, text: "Material component for Identify (100 gp, non-consumed) or arcane ward calibration; no dice roll." },
                  { match: /\b(incense|censer)\b/, text: "Material component for Divination or planar ward rituals; no dice roll." },
                  { match: /\b(chalk|salt-oil|lantern oil)\b/, text: "Fuels lanterns/braziers or marks wards; no dice roll on its own (lamp/spell effects vary)." }
                ];
                const mechHit = mechanicsCatalog.find((m) => m.match.test(nameKey));
                if (mechHit) return mechHit.text;

                const isConsumableOrComponent =
                  cat === "consumable" ||
                  /\b(component|material|reagent|scroll|potion|elixir|draught|diamond|pearl|incense)\b/.test(rawCat);
                if (!isConsumableOrComponent && rawNotes && !isSourceNote && !isPlaceholder) return rawNotes;

                const direct = String(it?.description || it?.summary || "").trim();
                if (direct && !/^(?:no description recorded in catalog yet\.?|placeholder|tbd|n\/a|none)$/i.test(direct)) return direct;

                const presetHit = presetCatalog.find((p) => {
                  const pName = String(p?.display_name || "").trim().toLowerCase();
                  return pName === nameKey || (nameKey.length >= 5 && (pName.includes(nameKey) || nameKey.includes(pName)));
                });
                if (presetHit?.summary) return String(presetHit.summary).trim();

                const label = String(it?.item_name || "Relic").trim();
                if (cat === "consumable") return `${label} — single-use effect; check GM/spell ruling for exact dice roll or saving throw DC.`;
                if (/\b(component|material|reagent)\b/.test(rawCat)) return `${label} — spellcasting component/focus material; no dice roll unless specified by the casting spell.`;
                if (cat === "weapon") return `${label} carries the faint oil-scent of old campfires and a balanced edge etched for decisive strikes.`;
                if (cat === "armor") return `${label} bears hammered ward-lines and scuffed plates that turn aside blades while holding a steady guard.`;
                if (cat === "arcane") return `${label} hums softly when near ley-lines, its runes catching stray starlight like water in a dark basin.`;
                if (cat === "quest_item") return `${label} holds the weight of a resolved oath, its surface marked by the exact tide and seal that claimed it.`;
                if (cat === "currency") return `${label} gleams with stamped mint-marks from distant charters, ready to settle debts across any port.`;
                return `${label} sits battle-tested in the pack, its straps worn smooth from long marches between lanterns and ruins.`;
              };
              const formatCategoryLabel = (catRaw) => {
                const raw = String(catRaw || "Adventuring Gear").trim();
                const lower = raw.toLowerCase();
                if (lower === "gear") return "Adventuring Gear";
                if (lower === "quest_item") return "Other Gear";
                if (lower === "spell_component") return "Spellcasting Focus";
                return raw.replace(/_/g, " ");
              };
              const isEquippableItem = (it) => {
                const cat = resolvePrimaryInvCat(it);
                if (["weapon", "armor"].includes(cat)) return true;
                const raw = String(it?.item_category || "").toLowerCase();
                return /\b(shield|cloak|ring|amulet|boots|gauntlets|gloves|helm|circlet|wondrous|focus|belt|bracers|robe|staff|wand)\b/.test(raw);
              };
              const resolveWeaponMeta = (it) => {
                const name = String(it?.item_name || "").toLowerCase();
                const raw = `${String(it?.item_category || "")} ${String(it?.notes || "")} ${name}`.toLowerCase();
                if (/\b(sunblade|longsword)\b/.test(raw)) return { weaponType: "Longsword (Martial Melee)", mastery: "Sap" };
                if (/\bgreatsword\b/.test(raw)) return { weaponType: "Greatsword (Martial Melee)", mastery: "Graze" };
                if (/\bgreataxe\b/.test(raw)) return { weaponType: "Greataxe (Martial Melee)", mastery: "Cleave" };
                if (/\b(warhammer|maul)\b/.test(raw)) return { weaponType: "Warhammer (Martial Melee)", mastery: "Topple" };
                if (/\brapier\b/.test(raw)) return { weaponType: "Rapier (Martial Finesse)", mastery: "Vex" };
                if (/\b(scimitar|shortsword)\b/.test(raw)) return { weaponType: "Shortsword (Martial Finesse)", mastery: "Vex" };
                if (/\bdagger\b/.test(raw)) return { weaponType: "Dagger (Simple Finesse)", mastery: "Nick" };
                if (/\b(halberd|glaive)\b/.test(raw)) return { weaponType: "Halberd (Martial Reach)", mastery: "Cleave" };
                if (/\blongbow\b/.test(raw)) return { weaponType: "Longbow (Martial Ranged)", mastery: "Slow" };
                return { weaponType: "Custom Melee Weapon", mastery: "Vex" };
              };
              const dedupedItems = [];
              const seenMap = new Map();
              for (const it of invItems) {
                const normName = String(it?.item_name || "").trim().toLowerCase();
                // Equipment controls must address the exact database record, even for identical names.
                const key = isEquippableItem(it) ? `item:${it.id}` : `name:${normName}`;
                const qty = Math.max(0, Number(it?.quantity ?? 1));
                if (!seenMap.has(key)) {
                  const copy = { ...it, quantity: qty };
                  seenMap.set(key, copy);
                  dedupedItems.push(copy);
                } else {
                  const prev = seenMap.get(key);
                  const prevVal = (Number(prev.value_gp) || 0) + (Number(prev.value_sp) || 0) * 0.1 + (Number(prev.value_cp) || 0) * 0.01;
                  const curVal = (Number(it.value_gp) || 0) + (Number(it.value_sp) || 0) * 0.1 + (Number(it.value_cp) || 0) * 0.01;
                  const isStarterDup = /starter build selection/i.test(String(it?.notes || ""));
                  if (!isStarterDup) {
                    prev.quantity = Math.max(prev.quantity, qty);
                  }
                  if (curVal > prevVal || (it?.is_equipped && !prev.is_equipped)) {
                    prev.value_gp = it.value_gp;
                    prev.value_sp = it.value_sp;
                    prev.value_cp = it.value_cp;
                    prev.item_category = it.item_category;
                    if (it?.notes && !/starter build selection/i.test(String(it.notes))) prev.notes = it.notes;
                  }
                  prev.is_equipped = Boolean(prev.is_equipped || it?.is_equipped);
                  prev.is_attuned = Boolean(prev.is_attuned || it?.is_attuned);
                }
              }
              const renderInvRow = (it) => {
                const parts = [];
                if (Number(it.value_gp) > 0) parts.push(`${esc(it.value_gp)} gp`);
                if (Number(it.value_sp) > 0) parts.push(`${esc(it.value_sp)} sp`);
                if (Number(it.value_cp) > 0) parts.push(`${esc(it.value_cp)} cp`);
                const desc = resolveItemDescription(it);
                const cat = resolvePrimaryInvCat(it);
                const isEquipped = Boolean(it.is_equipped);
                const isAttuned = Boolean(it.is_attuned);
                const equippable = isEquippableItem(it);
                const statusBadge = isEquipped
                  ? `<span class="badge" style="background:rgba(52,211,153,0.16); color:#6ee7b7; border:1px solid rgba(52,211,153,0.45);">Equipped</span>`
                  : `<span class="badge" style="background:rgba(148,163,184,0.12); color:#94a3b8; border:1px solid rgba(148,163,184,0.3);">Carried</span>`;
                const attuneBadge = isAttuned
                  ? `<span class="badge" style="background:rgba(168,85,247,0.16); color:#d8b4fe; border:1px solid rgba(168,85,247,0.45);">Attuned</span>`
                  : "";
                const weaponMetaBadges = cat === "weapon"
                  ? (() => {
                      const wm = resolveWeaponMeta(it);
                      return ` <span class="badge" style="background:rgba(248,113,113,0.14); color:#fca5a5; border:1px solid rgba(248,113,113,0.4);">${esc(wm.weaponType)}</span> <span class="badge" style="background:rgba(251,191,36,0.14); color:#fcd34d; border:1px solid rgba(251,191,36,0.42);">Mastery: ${esc(wm.mastery)}</span>`;
                    })()
                  : "";
                const equipBtnStyle = isEquipped
                  ? "background:rgba(239,68,68,0.16); color:#fca5a5; border:1px solid rgba(248,113,113,0.55);"
                  : "background:rgba(16,185,129,0.18); color:#6ee7b7; border:1px solid rgba(52,211,153,0.55);";
                const pendingId = state.inventoryEquipPending.get(String(c.campaign_id || ""));
                const isSaving = pendingId === String(it.id);
                const blocked = Boolean(pendingId) || (!isEquipped && Number(it.quantity) <= 0);
                const equipControl = equippable
                  ? `<button type="button" class="btn inventory-equip-btn" data-equip-id="${esc(it.id)}" style="cursor:${blocked ? "wait" : "pointer"}; font-size:0.78rem; padding:5px 11px; font-weight:600; border-radius:6px; flex-shrink:0; ${equipBtnStyle}" aria-pressed="${isEquipped ? "true" : "false"}" aria-busy="${isSaving}" ${blocked ? "disabled" : ""} onclick="toggleInventoryEquipped('${esc(it.id)}', ${!isEquipped});">${isSaving ? "Saving…" : (isEquipped ? "Unequip" : "Equip")}</button>`
                  : "";
                return `<div style="margin-bottom:8px; padding-bottom:8px; border-bottom:1px solid rgba(148,163,184,0.12);"><div class="row" style="align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;"><div><strong>${esc(it.item_name)}</strong> ×${esc(it.quantity ?? 1)}${weaponMetaBadges} ${statusBadge}${attuneBadge ? ` ${attuneBadge}` : ""}${parts.length ? ` · ${parts.join(", ")}` : ""}</div>${equipControl}</div><div class="tile-sub" style="margin-top:3px;">${esc(desc)}</div></div>`;
              };
              const groupOrder = [
                ["weapon", "Weapons"],
                ["armor", "Armor & Shields"],
                ["consumable", "Consumables"],
                ["arcane", "Arcane & Wondrous"],
                ["quest_item", "Quest & Relics"],
                ["special", "Trade Goods & Components"],
                ["currency", "Currency"],
                ["gear", "Adventuring Gear"]
              ];
              const groups = new Map(groupOrder.map(([k]) => [k, []]));
              for (const it of dedupedItems) {
                const k = resolvePrimaryInvCat(it);
                if (!groups.has(k)) groups.set(k, []);
                groups.get(k).push(it);
              }
              return Array.from(groups.entries())
                .filter(([, items]) => items.length > 0)
                .map(([k, items]) => {
                  const title = groupOrder.find(([key]) => key === k)?.[1] || formatCategoryLabel(k);
                  return `<div style="margin-bottom:12px; padding:10px 12px; border-radius:8px; border:1px solid rgba(148,163,184,0.18); background:rgba(15,23,42,0.35);"><div style="font-weight:700; font-size:0.86rem; color:#e2e8f0; margin-bottom:8px;">${esc(title)} <span class="badge" style="margin-left:4px;">${items.length}</span></div>${items.map(renderInvRow).join("")}</div>`;
                }).join("");
            })()
          : '<div class="empty">No inventory items recorded yet</div>'}
      </div>
      `}
    `;
  } else if (state.activeTab === "world") {
    const worldClocks = (d.quests_or_clocks || []).filter(q => q.scope === "world" && questArchiveBucket(q) === "active");
    const factions = Array.isArray(ws.faction_state_json) ? ws.faction_state_json : [];
    const worldArt = (ws.image_status === "attached" && ws.image_url)
      ? renderArtThumb(ws.image_url, c.setting_name || "World", "pc", "lg", ws.image_key || "")
      : renderArtThumb("", c.setting_name || "World", "world", "lg", "");
    const curLocObj = (d.locations || []).find((l) => l.id === ws.current_location_id || (ws.current_location_name && l.name && l.name.toLowerCase() === ws.current_location_name.toLowerCase()));
    const rules = (ws.house_rules_json && typeof ws.house_rules_json === "object") ? ws.house_rules_json : {};
    const activeSystems = Array.isArray(rules.active_setting_and_ap_systems) ? rules.active_setting_and_ap_systems : [];

    bodyHtml = `
      <div class="card">
        <div class="row" style="align-items:flex-start; gap:14px;">
          ${worldArt}
          <div style="min-width:0; flex:1;">
            <h3 style="margin:0;">World State <span class="badge">${esc(ws.image_status || "pending")}</span></h3>
            <div class="tile-sub" style="margin-top:4px;">Campaign: <strong>${esc(c.campaign_name || "Unset")}</strong> · Setting: <strong>${esc(c.setting_name || "Unset")}</strong> · AP: ${esc(c.adventure_path_title || "None")} · Save: <strong>${esc(c.active_save_id || "none")}</strong></div>
            ${c.adventure_hook ? `<div class="tile-sub" style="margin-top:4px;">Hook: ${esc(c.adventure_hook)}</div>` : ""}
            <div style="margin-top:6px;">
              Location:
              ${curLocObj
                ? `<button type="button" class="link-btn" onclick="state.focusLocationId='${esc(curLocObj.id)}'; state.activeTab='locations'; render();"><strong>${esc(ws.current_location_name || curLocObj.name)}</strong> → Location Card</button>`
                : `<strong>${esc(ws.current_location_name || "Unknown")}</strong>`}
              · Day ${esc(ws.in_game_day || 1)} (${esc(ws.in_game_time || "Morning")}) · Weather: ${esc(ws.weather || "Clear")}
            </div>
            <div style="margin-top:8px;">Always-On: <strong>No Coin Weight</strong> · <strong>CP/SP/GP Only</strong> · Minor Component Cap: <strong>${esc(ws.minor_component_threshold_gp ?? 10)} gp</strong> · Combat: <strong>${esc(ws.combat_mode)}</strong> · Leveling: <strong>${esc(ws.progression_mode)}</strong> · Dice: <strong>${esc(ws.dice_roll_mode || "player_rolls")}</strong></div>
            ${activeSystems.length ? `<div class="tile-sub" style="margin-top:6px;">Active Systems: ${activeSystems.map((s) => `<span class="badge">${esc(s)}</span>`).join(" ")}</div>` : ""}
            <div class="tile-sub" style="margin-top:8px;">Artwork is generated and attached by your ChatGPT DM.</div>
          </div>
        </div>
      </div>
      <div class="card">
        <h3>Factions &amp; Standings</h3>
        ${factions.length
          ? factions.map((f) => typeof f === "string"
              ? `<div class="tile-sub">${esc(f)}</div>`
              : `<div style="margin-bottom:4px;"><strong>${esc(f.name || f.faction || "Faction")}</strong>${f.standing || f.status ? ` <span class="badge">${esc(f.standing || f.status)}</span>` : ""}${f.notes ? `<div class="tile-sub">${esc(f.notes)}</div>` : ""}</div>`
            ).join("")
          : '<div class="empty">No faction shifts recorded yet</div>'}
      </div>
      <div class="card">
        <h3>World &amp; Faction Clocks</h3>
        ${worldClocks.map((q) => `<div style="margin-bottom:4px;">${esc(q.title)} (${esc(q.progress_current)}/${esc(q.progress_max)}) — <span class="badge">${esc(q.status)}</span>${q.notes ? `<div class="tile-sub">${esc(q.notes)}</div>` : ""}</div>`).join("") || '<div class="empty">No world clocks yet</div>'}
      </div>
    `;
  } else if (state.activeTab === "factions") {
    const resolveFactionTag = knownFactionQuestTag;
    const allQuestsForTags = d.quests_or_clocks || [];
    const factions = Array.isArray(ws.faction_state_json) ? ws.faction_state_json : [];
    const isFactionClock = (q) => q?.entry_type === "clock" && (q?.scope === "faction" || q?.scope === "world");
    const factionClocks = allQuestsForTags.filter(q => isFactionClock(q) && questArchiveBucket(q) === "active");
    const archivedFactionClocks = allQuestsForTags.filter(q => isFactionClock(q) && questArchiveBucket(q) !== "active");
    const renderClockDialSvg = (curRaw, maxRaw, accentColor = "#c99b4e") => {
      const max = Math.max(1, Number(maxRaw ?? 1));
      const cur = Math.max(0, Math.min(max, Number(curRaw ?? 0)));
      const size = 20;
      const cx = size / 2;
      const cy = size / 2;
      const r = 8;
      const segments = [];
      for (let i = 0; i < max; i += 1) {
        const a0 = (i / max) * Math.PI * 2 - Math.PI / 2;
        const a1 = ((i + 1) / max) * Math.PI * 2 - Math.PI / 2;
        const x0 = cx + r * Math.cos(a0);
        const y0 = cy + r * Math.sin(a0);
        const x1 = cx + r * Math.cos(a1);
        const y1 = cy + r * Math.sin(a1);
        const largeArc = (a1 - a0) > Math.PI ? 1 : 0;
        const fill = i < cur ? accentColor : "rgba(15,23,42,0.55)";
        const d = max === 1
          ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
          : `M ${cx} ${cy} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
        segments.push(`<path d="${d}" fill="${fill}" stroke="rgba(226,232,240,0.45)" stroke-width="0.9"></path>`);
      }
      return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true" style="flex-shrink:0; display:inline-block;">${segments.join("")}</svg>`;
    };
    const factionClockColor = {
      border: "rgba(56,189,248,0.55)",
      bg: "rgba(56,189,248,0.14)",
      text: "#7dd3fc",
      dial: "#38bdf8",
      dot: "#38bdf8"
    };
    const factionDistinctPalette = [
      { border: "rgba(56,189,248,0.55)", bg: "rgba(56,189,248,0.14)", text: "#7dd3fc", dot: "#38bdf8" },
      { border: "rgba(245,158,11,0.55)", bg: "rgba(245,158,11,0.14)", text: "#fcd34d", dot: "#f59e0b" },
      { border: "rgba(34,197,94,0.55)", bg: "rgba(34,197,94,0.14)", text: "#86efac", dot: "#22c55e" },
      { border: "rgba(168,85,247,0.55)", bg: "rgba(168,85,247,0.14)", text: "#d8b4fe", dot: "#a855f7" },
      { border: "rgba(239,68,68,0.55)", bg: "rgba(239,68,68,0.14)", text: "#fca5a5", dot: "#ef4444" },
      { border: "rgba(20,184,166,0.55)", bg: "rgba(20,184,166,0.14)", text: "#5eead4", dot: "#14b8a6" },
      { border: "rgba(236,72,153,0.55)", bg: "rgba(236,72,153,0.14)", text: "#f9a8d4", dot: "#ec4899" }
    ];
    const getFactionColor = (name) => {
      const key = String(name || "").trim().toLowerCase();
      if (!key || key === "world / multi-faction" || key === "faction") return factionDistinctPalette[0];
      let hash = 0;
      for (let i = 0; i < key.length; i += 1) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
      return factionDistinctPalette[hash % factionDistinctPalette.length];
    };
    const renderFactionClockRows = (items, emptyText) => items.length
      ? items.map((q) => {
          const factionTag = resolveFactionTag(q, factions);
          const safeFactionTag = esc(factionTag).replace(/'/g, "\\'");
          const fBadgeColor = getFactionColor(factionTag);
          const cur = Number(q.progress_current ?? 0);
          const max = Math.max(1, Number(q.progress_max ?? 1));
          const remaining = Math.max(0, max - cur);
          const clockBubble = `<span style="display:inline-flex; align-items:center; gap:5px; padding:2px 7px; border-radius:999px; border:1px solid ${factionClockColor.border}; background:${factionClockColor.bg}; color:${factionClockColor.text}; font-size:0.74rem; vertical-align:middle;" title="${cur} / ${max} ticks"><strong>${cur}/${max}</strong></span>`;
          return `
          <div class="row" style="align-items:flex-start; gap:12px; padding:10px 0; border-bottom:1px solid rgba(148,163,184,0.18); border-left:3px solid ${factionClockColor.dot}; padding-left:10px;">
            <div class="row" style="align-items:center; gap:6px; flex-shrink:0;">
              ${renderClockDialSvg(cur, max, factionClockColor.dial)}
              ${clockBubble}
            </div>
            <div style="min-width:0; flex:1;">
              <div class="row" style="align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <div class="row" style="align-items:center; gap:6px; flex-wrap:wrap;">
                  <button type="button" class="link-btn" style="color:${factionClockColor.text}; font-weight:600;" onclick="state.questReturnTab='factions'; state.questReturnFaction=''; state.focusQuestId='${esc(q.id)}'; state.activeTab='quests'; render();">${esc(q.title)}</button>
                  <span class="badge">${esc(q.status || "active")}</span>
                </div>
                <span class="badge" style="border:1px solid ${fBadgeColor.border}; background:${fBadgeColor.bg}; color:${fBadgeColor.text};">${esc(factionTag)}</span>
              </div>
              ${renderDescriptionPreview(q.notes)}
            </div>
          </div>
        `;
        }).join("")
      : `<div class="empty">${emptyText}</div>`;
    const getStandingColor = (standingRaw) => {
      const s = String(standingRaw || "neutral").toLowerCase();
      if (s.includes("hostil") || s.includes("enemy") || s.includes("war")) {
        return { border: "rgba(239,68,68,0.55)", bg: "rgba(239,68,68,0.16)", text: "#fca5a5", bar: "#ef4444" };
      }
      if (s.includes("friend") || s.includes("allied") || s.includes("honored")) {
        return { border: "rgba(34,197,94,0.55)", bg: "rgba(34,197,94,0.16)", text: "#86efac", bar: "#22c55e" };
      }
      if (s.includes("cautio") || s.includes("wary") || s.includes("unfriendly")) {
        return { border: "rgba(249,115,22,0.55)", bg: "rgba(249,115,22,0.16)", text: "#fdba74", bar: "#f97316" };
      }
      return { border: "rgba(234,179,8,0.55)", bg: "rgba(234,179,8,0.16)", text: "#fde047", bar: "#eab308" };
    };
    const renderStandingBar = (standingRaw) => {
      const s = String(standingRaw || "neutral").toLowerCase();
      let pos = 50;
      const stColor = getStandingColor(standingRaw);
      if (s.includes("hostil") || s.includes("enemy") || s.includes("war")) {
        pos = 14;
      } else if (s.includes("friend") || s.includes("allied") || s.includes("honored")) {
        pos = 86;
      } else if (s.includes("cautio") || s.includes("wary") || s.includes("unfriendly")) {
        pos = 32;
      }
      const barGradient = "linear-gradient(90deg, #dc2626 0%, #f97316 25%, #eab308 50%, #4ade80 78%, #059669 100%)";
      const clampedPos = Math.max(6, pos);
      return `
        <div style="display:flex; flex-direction:column; gap:3px; width:min(240px, 100%); flex:0 1 240px;">
          <div style="position:relative; height:9px; border-radius:999px; background:rgba(148,163,184,0.22); overflow:hidden;">
            <div style="position:absolute; left:0; top:0; bottom:0; width:${clampedPos}%; background:${barGradient}; background-size:${10000 / clampedPos}% 100%; border-radius:999px; box-shadow:0 0 8px ${stColor.bar}44;"></div>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:10px; line-height:1.1; color:var(--muted);">
            <span style="${pos <= 20 ? "color:#fca5a5; font-weight:700;" : ""}">Hostile</span>
            <span style="${pos > 20 && pos < 70 ? "color:#fde047; font-weight:700;" : ""}">Neutral</span>
            <span style="${pos >= 70 ? "color:#86efac; font-weight:700;" : ""}">Friendly</span>
          </div>
        </div>
      `;
    };
    bodyHtml = `
      <div class="card">
        <h3>Active Faction Clocks (${factionClocks.length})</h3>
        ${renderFactionClockRows(factionClocks, "No faction clocks active")}
        ${archivedFactionClocks.length ? `<button type="button" class="link-btn" style="margin-top:8px;" onclick="openQuestList('archive','clocks');">View archived clocks (${archivedFactionClocks.length}) →</button>` : ""}
      </div>
      <div class="card">
        <h3>Factions &amp; Standings (${factions.length})</h3>
        ${factions.length
          ? factions.map((f) => {
              const fName = typeof f === "string" ? f : (f.name || f.faction || "Faction");
              const fStanding = typeof f === "string" ? "Neutral" : (f.standing || f.status || "Neutral");
              const fNotes = factionDescription(f);
              const preview = fNotes;
              const knownCount = knownFactionContacts(f, d.npcs).length;
              const safeName = esc(fName).replace(/'/g, "\\'");
              const fColor = getFactionColor(fName);
              const sColor = getStandingColor(fStanding);
              return `<div class="card" style="cursor:pointer; margin-bottom:10px; padding:10px 12px; border-left:4px solid ${fColor.dot};" onclick="state.popupEntity={type:'faction',name:'${safeName}',returnTo:null}; render();">
                <div class="row" style="align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                  <div class="row" style="align-items:center; gap:8px; min-width:0; flex:1; flex-wrap:wrap;">
                    <span style="width:9px; height:9px; border-radius:999px; background:${fColor.dot}; display:inline-block; flex-shrink:0;"></span>
                    <strong style="color:${fColor.text};">${esc(fName)}</strong>
                    ${fStanding ? `<span class="badge" style="border:1px solid ${sColor.border}; background:${sColor.bg}; color:${sColor.text};">${esc(fStanding)}</span>` : ""}
                  </div>
                  ${renderStandingBar(fStanding)}
                </div>
                ${renderDescriptionPreview(preview)}
                <div class="row" style="margin-top:8px; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                  <span class="tile-sub">${knownCount ? `${knownCount} known contact${knownCount === 1 ? "" : "s"}` : "No confirmed contacts"}</span>
                  <span class="tile-sub" style="color:var(--accent);">View faction details →</span>
                </div>
              </div>`;
            }).join("")
          : '<div class="empty">No faction standings recorded yet</div>'}
      </div>
    `;
  } else if (state.activeTab === "locations") {
    const locList = d.locations || [];
    bodyHtml = locList.map((loc) => {
      const locShops = (d.shops || []).filter((s) => s.location_id === loc.id || (s.location_name && loc.name && s.location_name.toLowerCase() === loc.name.toLowerCase()));
      const locNpcs = (d.npcs || []).filter((n) => n.location_id === loc.id || (n.current_location_name && loc.name && n.current_location_name.toLowerCase() === loc.name.toLowerCase()));
      const blurb = loc.summary || loc.notes || "";
      return `
      <div class="card" style="cursor:pointer;" onclick="state.popupEntity={type:'location',id:'${esc(loc.id)}',returnTo:null}; render();">
        <div class="row" style="align-items:center; justify-content:space-between; gap:14px;">
          <div class="row" style="align-items:center; gap:12px; min-width:0; flex:1;">
            ${renderArtThumb(loc.image_url, loc.name, "pc", "", loc.image_key || "")}
            <div style="min-width:0; flex:1;">
              <div style="font-weight:700;">${esc(loc.name)} <span class="badge">${esc(loc.location_type || "location")}</span></div>
              <div class="tile-sub" style="margin-top:3px;">${locNpcs.length} NPC${locNpcs.length === 1 ? "" : "s"} · ${locShops.length} Shop${locShops.length === 1 ? "" : "s"}</div>
              ${renderDescriptionPreview(blurb)}
            </div>
          </div>
          <span class="tile-sub" style="font-size:0.82rem; color:var(--accent);">View Details →</span>
        </div>
      </div>
    `;
    }).join("") || '<div class="empty">No locations discovered yet</div>';
  } else if (state.activeTab === "npcs") {
    const directory = getNpcDirectoryModel(d);
    const directoryFilters = npcDirectoryFilters(directory);
    const directoryMatch = npcDirectoryMatches(directory, directoryFilters);
    const trustTickMeta = {
      [-5]: { label: "Nemesis",      color: "#dc2626", bg: "rgba(220,38,38,0.18)",  border: "rgba(220,38,38,0.48)",  text: "#fca5a5" },
      [-4]: { label: "Hostile",      color: "#ef4444", bg: "rgba(239,68,68,0.17)",  border: "rgba(239,68,68,0.46)",  text: "#fca5a5" },
      [-3]: { label: "Antagonistic", color: "#f97316", bg: "rgba(249,115,22,0.17)", border: "rgba(249,115,22,0.46)", text: "#fdba74" },
      [-2]: { label: "Suspicious",   color: "#fb923c", bg: "rgba(251,146,60,0.16)", border: "rgba(251,146,60,0.44)", text: "#fdba74" },
      [-1]: { label: "Wary",         color: "#f59e0b", bg: "rgba(245,158,11,0.16)", border: "rgba(245,158,11,0.44)", text: "#fcd34d" },
      0:    { label: "Neutral",      color: "#eab308", bg: "rgba(234,179,8,0.16)",  border: "rgba(234,179,8,0.45)",  text: "#fde047" },
      1:    { label: "Cordial",      color: "#a3e635", bg: "rgba(163,230,53,0.16)", border: "rgba(163,230,53,0.44)", text: "#d9f99d" },
      2:    { label: "Friendly",     color: "#4ade80", bg: "rgba(74,222,128,0.16)", border: "rgba(74,222,128,0.45)", text: "#86efac" },
      3:    { label: "Supportive",   color: "#22c55e", bg: "rgba(34,197,94,0.17)",  border: "rgba(34,197,94,0.46)",  text: "#86efac" },
      4:    { label: "Trusted",      color: "#10b981", bg: "rgba(16,185,129,0.18)", border: "rgba(16,185,129,0.48)", text: "#6ee7b7" },
      5:    { label: "Devoted",      color: "#059669", bg: "rgba(5,150,105,0.20)",  border: "rgba(5,150,105,0.52)",  text: "#6ee7b7" }
    };
    const getTrustStyle = (scoreRaw, statusRaw) => {
      const hasScore = scoreRaw !== null && scoreRaw !== undefined && scoreRaw !== "" && Number.isFinite(Number(scoreRaw));
      let tickScore = 0;
      if (hasScore) {
        const raw = Number(scoreRaw);
        tickScore = Math.max(-5, Math.min(5, Math.round(raw)));
      } else {
        const st = String(statusRaw || "").toLowerCase();
        if (st.includes("nemesis")) tickScore = -5;
        else if (st.includes("hostil") || st.includes("enemy")) tickScore = -4;
        else if (st.includes("antagon")) tickScore = -3;
        else if (st.includes("suspic")) tickScore = -2;
        else if (st.includes("wary") || st.includes("cautio")) tickScore = -1;
        else if (st.includes("cordial")) tickScore = 1;
        else if (st.includes("friend")) tickScore = 2;
        else if (st.includes("support")) tickScore = 3;
        else if (st.includes("trust") || st.includes("allied")) tickScore = 4;
        else if (st.includes("devot")) tickScore = 5;
      }
      const meta = trustTickMeta[tickScore] || trustTickMeta[0];
      const pos = Math.round(((tickScore + 5) / 10) * 100);
      return { ...meta, score: tickScore, pos };
    };
    const renderTrustBar = (scoreRaw, statusRaw) => {
      const tStyle = getTrustStyle(scoreRaw, statusRaw);
      const { score, pos, color, label } = tStyle;
      const ticks = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
      const barGradient = "linear-gradient(90deg, #dc2626 0%, #f97316 25%, #eab308 50%, #4ade80 78%, #059669 100%)";
      return `
        <div style="display:flex; flex-direction:column; gap:4px; width:min(360px, 100%); flex:0 1 360px;">
          <div style="position:relative; height:9px; border-radius:999px; background:rgba(148,163,184,0.22); overflow:hidden;">
            <div style="position:absolute; left:0; top:0; bottom:0; width:${Math.max(6, pos)}%; background:${barGradient}; background-size:${pos > 0 ? (10000 / Math.max(6, pos)) : 100}% 100%; border-radius:999px; box-shadow:0 0 8px ${color}44;"></div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(11, minmax(0, 1fr)); gap:2px; align-items:center;">
            ${ticks.map((t) => {
              const tMeta = trustTickMeta[t] || trustTickMeta[0];
              const active = t === score;
              const passed = t !== 0 && ((score > 0 && t > 0 && t <= score) || (score < 0 && t < 0 && t >= score));
              const tickColor = active ? tMeta.color : (t === 0 ? `${tMeta.color}b3` : (passed ? `${tMeta.color}99` : "rgba(148,163,184,0.26)"));
              return `<span title="${tMeta.label} (${t >= 0 ? `+${t}` : t})" style="height:${active || t === 0 ? "6px" : "4px"}; border-radius:999px; background:${tickColor}; display:block;"></span>`;
            }).join("")}
          </div>
          <div style="display:flex; justify-content:space-between; font-size:10px; line-height:1.1; color:var(--muted);">
            <span style="${score <= -3 ? "color:#fca5a5; font-weight:700;" : ""}">Nemesis</span>
            <span style="color:${tStyle.text}; font-weight:700;">${esc(label)} (${esc(Number.isFinite(Number(scoreRaw)) && scoreRaw !== null && scoreRaw !== "" ? (Number(scoreRaw) >= 0 ? `+${Number(scoreRaw)}` : Number(scoreRaw)) : (score >= 0 ? `+${score}` : score))})</span>
            <span style="${score >= 3 ? "color:#6ee7b7; font-weight:700;" : ""}">Devoted</span>
          </div>
        </div>
      `;
    };
    const cardsHtml = directory.rows.map((directoryRow) => {
      const npc = directoryRow.npc;
      const isFocused = state.focusNpcId && state.focusNpcId === npc.id;
      const details = Array.isArray(npc.learned_details_json) ? npc.learned_details_json : [];
      const blurb = npc.notes || details[0] || "";
      const tStyle = getTrustStyle(npc.trust_score, npc.relationship_status);
      return `
      <div class="card npc-directory-card" data-npc-card="${esc(directoryRow.id)}" ${directoryMatch.visible.has(directoryRow.id) ? "" : "hidden"} role="button" tabindex="0" aria-label="View details for ${esc(npc.name)}" style="cursor:pointer; border-left:4px solid ${tStyle.color}; ${isFocused ? `border:1px solid ${tStyle.color};` : ""}" onclick="state.popupEntity={type:'npc',id:'${esc(npc.id)}',returnTo:null}; render();" onkeydown="if(event.target===this &amp;&amp; (event.key==='Enter' || event.key===' ')){event.preventDefault();this.click();}">
        <div class="row" style="align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap;">
          <div class="row" style="align-items:center; gap:12px; min-width:0; flex:1;">
            ${renderArtThumb(npc.image_url, npc.name, "pc", "", npc.image_key || "").replace("<img ", "<img loading=\"lazy\" decoding=\"async\" ")}
            <div style="min-width:0; flex:1;">
              <div class="row" style="align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <div style="font-weight:700;">${esc(npc.name)} ${npc.role_or_title ? `<span class="badge">${esc(npc.role_or_title)}</span>` : ""} <span class="badge" style="border:1px solid ${tStyle.border}; background:${tStyle.bg}; color:${tStyle.text};">Trust: ${esc(tStyle.label)}</span></div>
                ${renderTrustBar(npc.trust_score, npc.relationship_status)}
              </div>
              <div class="tile-sub" style="margin-top:3px;">${esc(npc.current_location_name || "Unknown")}</div>
              ${renderNpcStatus(npc)}
              ${renderNpcDirectoryBadges(directoryRow)}
              ${renderNpcKnownFactions(directoryRow)}
              ${renderDescriptionPreview(blurb)}
            </div>
          </div>
          <span class="tile-sub" style="font-size:0.82rem; color:var(--accent);">View Details →</span>
        </div>
      </div>
    `;
    }).join("");
    bodyHtml = renderNpcDirectoryControls(directory, directoryFilters, directoryMatch) + `<div id="npc-directory-results">${cardsHtml}<div class="empty" id="npc-directory-empty" ${directoryMatch.visible.size ? "hidden" : ""}>${directory.rows.length ? "No NPCs match these filters." : "No NPCs discovered yet."}</div></div>`;
  } else if (state.activeTab === "shops") {
    const shopList = d.shops || [];
    const npcById = new Map((d.npcs || []).map((n) => [n.id, n]));
    bodyHtml = shopList.map((sh) => {
      const stock = Array.isArray(sh.stock_json) ? sh.stock_json : [];
      const isFocused = state.focusShopId && state.focusShopId === sh.id;
      const owner = sh.owner_npc_id ? npcById.get(sh.owner_npc_id) : null;
      const ownerLabel = owner?.name || (sh.owner_npc_id ? "" : (sh.owner_name || ""));
      const blurb = sh.notes || sh.hours_or_notes || (stock.length ? `${stock.length} cataloged goods` : "");
      return `
      <div class="card" style="cursor:pointer; ${isFocused ? "border:1px solid var(--accent, #c99b4e);" : ""}" onclick="state.popupEntity={type:'shop',id:'${esc(sh.id)}',returnTo:null}; render();">
        <div class="row" style="align-items:center; justify-content:space-between; gap:14px;">
          <div class="row" style="align-items:center; gap:12px; min-width:0; flex:1;">
            ${renderArtThumb(sh.image_url, sh.shop_name, "pc", "", sh.image_key || "")}
            <div style="min-width:0; flex:1;">
              <div style="font-weight:700;">${esc(sh.shop_name)} <span class="badge">${stock.length} goods · ${merchantStockCount(stock)} in stock</span></div>
              <div class="tile-sub" style="margin-top:3px;">${esc(sh.location_name || "Unknown")}${ownerLabel ? ` · Owner: ${esc(ownerLabel)}` : ""}</div>
              ${renderDescriptionPreview(blurb)}
            </div>
          </div>
          <span class="tile-sub" style="font-size:0.82rem; color:var(--accent);">View Details →</span>
        </div>
      </div>
    `;
    }).join("") || '<div class="empty">No shops discovered yet</div>';
  } else if (state.activeTab === "quests") {
    const ws = d.world_state || {};
    const factions = Array.isArray(ws.faction_state_json) ? ws.faction_state_json : [];
    const resolveFactionTag = knownFactionQuestTag;
    const allQuests = d.quests_or_clocks || [];
    const questListItems = allQuests.map(q => ({ ...q, isFactionQuest: q.scope === "faction" || q.scope === "world" }));
    const renderClockDialSvg = (curRaw, maxRaw, accentColor = "#c99b4e") => {
      const max = Math.max(1, Number(maxRaw) || 4);
      const cur = Math.max(0, Math.min(max, Number(curRaw) || 0));
      const r = 17;
      const cx = 21;
      const cy = 21;
      const segments = [];
      for (let i = 0; i < max; i++) {
        const a0 = (i / max) * Math.PI * 2 - Math.PI / 2;
        const a1 = ((i + 1) / max) * Math.PI * 2 - Math.PI / 2;
        const x0 = cx + r * Math.cos(a0);
        const y0 = cy + r * Math.sin(a0);
        const x1 = cx + r * Math.cos(a1);
        const y1 = cy + r * Math.sin(a1);
        const largeArc = (a1 - a0) > Math.PI ? 1 : 0;
        const filled = i < cur;
        const d = `M ${cx} ${cy} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
        segments.push(`<path d="${d}" fill="${filled ? accentColor : "rgba(148,163,184,0.14)"}" stroke="rgba(15,23,42,0.85)" stroke-width="1.25" />`);
      }
      return `
        <svg width="42" height="42" viewBox="0 0 42 42" aria-label="${cur} of ${max} clock segments" style="flex-shrink:0;">
          ${segments.join("")}
          <circle cx="${cx}" cy="${cy}" r="17" fill="none" stroke="rgba(226,232,240,0.45)" stroke-width="1.2" />
          <circle cx="${cx}" cy="${cy}" r="2.2" fill="#f8fafc" />
        </svg>
      `;
    };

    const focusedQuest = state.focusQuestId ? allQuests.find((q) => q.id === state.focusQuestId) : null;

    if (focusedQuest) {
      const isFactionFocused = focusedQuest.scope === "faction" || focusedQuest.scope === "world";
      const isClock = focusedQuest.entry_type === "clock";
      const returnTab = state.questReturnTab || "quests";
      const returnFaction = state.questReturnFaction || "";
      const backLabel = returnFaction
        ? `← Back to ${returnFaction}`
        : (returnTab === "factions"
          ? "← Back to Factions & Standings"
          : (returnTab === "main" ? "← Back to Main Campaign" : (state.questArchiveView === "archive" ? "← Back to Archived Quests" : "← Back to Active Quests")));
      const safeReturnFaction = esc(returnFaction).replace(/'/g, "\\'");
      const backOnClick = returnFaction
        ? `state.focusQuestId=''; state.questReturnFaction=''; state.questReturnTab='quests'; state.activeTab='${esc(returnTab)}'; state.popupEntity={type:'faction',name:'${safeReturnFaction}',returnTo:null,returnTab:'${esc(returnTab)}'}; render();`
        : (returnTab === "factions"
          ? "state.focusQuestId=''; state.questReturnFaction=''; state.questReturnTab='quests'; state.activeTab='factions'; render();"
          : (returnTab === "main"
            ? "state.focusQuestId=''; state.questReturnFaction=''; state.questReturnTab='quests'; state.activeTab='main'; render();"
            : "state.focusQuestId=''; state.questReturnFaction=''; state.questReturnTab='quests'; render();"));
      const cur = Number(focusedQuest.progress_current ?? 0);
      const max = Math.max(1, Number(focusedQuest.progress_max ?? 1));
      const remaining = Math.max(0, max - cur);
      const isArchived = questArchiveBucket(focusedQuest) !== "active";
      const pct = Math.round((cur / max) * 100);
      const factionTag = isFactionFocused ? resolveFactionTag(focusedQuest, factions) : "";
      const c = d.campaign || {};
      const ws = d.world_state || {};
      const notesText = String(focusedQuest.notes || "");
      const cadenceMatch = focusedQuest.advance_on
        ? String(focusedQuest.advance_on).trim()
        : (focusedQuest.cadence_days
          ? `Every ${Number(focusedQuest.cadence_days)} day(s)`
          : (notesText.match(/(?:advance(?:s|d)?\s+(?:by\s+\d+\s+)?(?:on|every|each)\s+[^.;]+|every\s+\d+\s+days?|each\s+(?:storm\s+night|day|dusk|dawn|session|rest))/i)?.[0]?.trim() || ""));
      const linkedLocs = (d.locations || []).filter((loc) => {
        const hay = `${focusedQuest.title || ""} ${notesText}`.toLowerCase();
        const tokens = String(loc.name || "").toLowerCase().split(/\s+/).filter((t) => t.length >= 5);
        return tokens.some((tok) => hay.includes(tok));
      });
      const linkedNpcs = (d.npcs || []).filter((npc) => {
        const hay = `${focusedQuest.title || ""} ${notesText}`.toLowerCase();
        const tokens = String(npc.name || "").toLowerCase().split(/\s+/).filter((t) => t.length >= 4);
        return tokens.some((tok) => hay.includes(tok));
      });
      // Link only explicitly associated narrative events, never guess from common words.
      const questId = String(focusedQuest.id);
      const storyLogs = (d.session_logs || []).filter((sl) => {
        const det = sl.details_json && typeof sl.details_json === "object" ? sl.details_json : {};
        const related = [det.quest_id, det.entry_id, ...(Array.isArray(det.quest_ids) ? det.quest_ids : [])];
        return related.some((id) => String(id || "") === questId) &&
          ["scene", "story_beat", "quest_update", "quest_complete", "quest_completed", "quest_failed", "quest_resolution"].includes(String(sl.event_type || "").toLowerCase());
      });
      const normalizeQuestText = (value) => String(value || "").trim().replace(/\s+/g, " ").toLowerCase();
      const parsedNotes = (() => {
        const raw = String(focusedQuest.notes || "").trim();
        const hookMatch = raw.match(/\[Hook Scene\]\s*([\s\S]*?)(?=\s*\[Story Beat\]|$)/i);
        const beatMatch = raw.match(/\[Story Beat\]\s*([\s\S]*?)$/i);
        const brief = raw.replace(/\[Hook Scene\][\s\S]*$/i, "").trim();
        return {
          brief,
          hookScene: hookMatch ? hookMatch[1].trim() : "",
          storyBeat: beatMatch ? beatMatch[1].trim() : ""
        };
      })();
      const briefText = parsedNotes.brief || (!parsedNotes.hookScene && !parsedNotes.storyBeat ? notesText : "");
      const seenQuestText = new Set([normalizeQuestText(briefText)]);
      const distinctQuestText = (value) => {
        const content = String(value || "").trim();
        const key = normalizeQuestText(content);
        if (!key || seenQuestText.has(key)) return "";
        seenQuestText.add(key);
        return content;
      };
      const hookSceneText = distinctQuestText(focusedQuest.hook_scene || parsedNotes.hookScene);
      const storyNarrative = distinctQuestText(focusedQuest.story || focusedQuest.consequence || focusedQuest.outcome || parsedNotes.storyBeat);
      const fallbackScenes = storyLogs.map(sl => distinctQuestText(sl.summary)).filter(Boolean).slice(0, 3);
      const accent = isFactionFocused ? "#7dd3fc" : "var(--accent, #c99b4e)";
      bodyHtml = `
        <div class="row" style="align-items:center; justify-content:space-between; margin-bottom:12px;">
          <button type="button" class="link-btn" onclick="${backOnClick}">${backLabel}</button>
          <span class="tile-sub">${isArchived ? "Archived · " : ""}${isFactionFocused ? (isClock ? "Faction Clock Dossier" : "Faction Quest Dossier") : (isClock ? "Quest Clock Dossier" : "Quest Dossier")}</span>
        </div>
        <div class="card" style="border:1px solid ${accent};">
          <div class="row" style="align-items:flex-start; justify-content:space-between; gap:14px; flex-wrap:wrap;">
            <div style="min-width:0; flex:1;">
              <h3 style="margin:0; color:${isFactionFocused ? "#7dd3fc" : "var(--text)"};">${esc(focusedQuest.title)}</h3>
              <div class="choice-tags" style="margin-top:6px;">
                <span class="badge">${esc(focusedQuest.entry_type || "quest")}</span>
                <span class="badge">${esc(focusedQuest.scope || "campaign")}</span>
                ${factionTag ? `<span class="badge info">${esc(factionTag)}</span>` : ""}
                <span class="badge">${esc(focusedQuest.status || "active")}</span>
              </div>
            </div>
            ${isClock ? renderClockDialSvg(cur, max, accent) : ""}
          </div>

          <div class="row" style="gap:10px; flex-wrap:wrap; margin-top:14px; padding:10px 12px; border-radius:8px; background:rgba(15,23,42,0.55); border:1px solid rgba(148,163,184,0.16); font-size:0.84rem;">
            <span><strong>${isArchived ? "Final recorded progress" : "Progress"}:</strong> ${cur} / ${max} (${pct}%)</span>
            ${isArchived ? "" : `<span>·</span><span><strong>${isClock ? "Remaining" : "Steps Left"}:</strong> ${remaining}</span>`}
            <span>·</span>
            <span><strong>Campaign:</strong> ${esc(c.campaign_name || "Active")}</span>
            <span>·</span>
            <span><strong>Day ${esc(ws.in_game_day || 1)}</strong> (${esc(ws.in_game_time || "Morning")})</span>
          </div>

          <div style="margin-top:12px;">
            <div style="height:8px; border-radius:999px; background:rgba(148,163,184,0.2); overflow:hidden;">
              <div style="height:100%; width:${pct}%; background:${accent}; border-radius:999px;"></div>
            </div>
          </div>

          <div style="margin-top:14px;">
            <div class="tile-sub" style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--accent); font-weight:700;">Briefing &amp; Objectives</div>
            <div style="margin-top:4px; line-height:1.65; color:var(--text); white-space:pre-wrap; overflow-wrap:anywhere;">${esc(briefText || "No additional briefing recorded.")}</div>
          </div>

          ${(hookSceneText || storyNarrative || fallbackScenes.length) ? `<div style="margin-top:14px; padding-top:12px; border-top:1px solid rgba(148,163,184,0.18);">
            <div class="tile-sub" style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:#7dd3fc; font-weight:700;">Attached Story Context</div>
            ${hookSceneText ? `
              <div style="margin-top:8px; padding:10px 12px; border-radius:8px; background:rgba(56,189,248,0.08); border-left:3px solid #38bdf8; line-height:1.65; color:var(--text);">
                <div style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.07em; color:#7dd3fc; font-weight:700; margin-bottom:4px;">Hook Scene</div>
                <div style="white-space:pre-wrap; overflow-wrap:anywhere;">${esc(hookSceneText)}</div>
              </div>
            ` : ""}
            ${storyNarrative ? `<div style="margin-top:8px; line-height:1.65; color:var(--text); white-space:pre-wrap; overflow-wrap:anywhere;">${esc(storyNarrative)}</div>` : ""}
            ${fallbackScenes.length ? `
              <div style="margin-top:10px; display:flex; flex-direction:column; gap:6px;">
                ${fallbackScenes.map((summary) => `<div style="padding:7px 10px; border-radius:6px; background:rgba(15,23,42,0.5); border:1px solid rgba(148,163,184,0.16); font-size:0.84rem; white-space:pre-wrap; overflow-wrap:anywhere;">${esc(summary)}</div>`).join("")}
              </div>
            ` : ""}
          </div>` : ""}

          ${cadenceMatch ? `
            <div style="margin-top:12px; padding-top:10px; border-top:1px solid rgba(148,163,184,0.14);">
              <div class="tile-sub" style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:#7dd3fc; font-weight:700;">Advancement Trigger</div>
              <div class="tile-sub" style="margin-top:4px;">${esc(cadenceMatch)}</div>
            </div>
          ` : ""}

          ${linkedLocs.length ? `
            <div style="margin-top:14px; padding-top:12px; border-top:1px solid rgba(148,163,184,0.18);">
              <div class="tile-sub" style="font-weight:700; margin-bottom:6px; color:var(--accent);">Related Locations (${linkedLocs.length})</div>
              <div class="row" style="gap:8px; flex-wrap:wrap;">
                ${linkedLocs.map((loc) => `
                  <div class="card" style="padding:8px 12px; cursor:pointer; margin:0; flex:1; min-width:200px;" onclick="state.popupEntity={type:'location',id:'${esc(loc.id)}',returnTo:null}; render();">
                    <div style="font-weight:700; font-size:0.9rem;">${esc(loc.name)}</div>
                    <div class="tile-sub" style="font-size:0.78rem;">${esc(loc.location_type || "location")}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}

          ${linkedNpcs.length ? `
            <div style="margin-top:14px; padding-top:12px; border-top:1px solid rgba(148,163,184,0.18);">
              <div class="tile-sub" style="font-weight:700; margin-bottom:6px; color:var(--accent);">Related NPCs (${linkedNpcs.length})</div>
              <div class="row" style="gap:8px; flex-wrap:wrap;">
                ${linkedNpcs.map((npc) => `
                  <div class="card" style="padding:8px 12px; cursor:pointer; margin:0; flex:1; min-width:200px;" onclick="state.popupEntity={type:'npc',id:'${esc(npc.id)}',returnTo:null}; render();">
                    <div style="font-weight:700; font-size:0.9rem;">${esc(npc.name)}</div>
                    <div class="tile-sub" style="font-size:0.78rem;">${esc(npc.role_or_title || npc.relationship_status || "NPC")} · Trust ${esc(npc.trust_score ?? 0)}</div>
                    ${renderNpcStatus(npc)}
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}

          <div class="tile-sub" style="margin-top:14px; padding-top:10px; border-top:1px solid rgba(148,163,184,0.14); font-size:0.78rem;">
            ${focusedQuest.created_at ? `Logged: ${esc(focusedQuest.created_at)}` : ""}${focusedQuest.updated_at ? ` · Updated: ${esc(focusedQuest.updated_at)}` : ""}
          </div>
        </div>
      `;
    } else {
      const deriveClockCadence = (q) => {
        if (q?.advance_on) return String(q.advance_on).trim();
        if (q?.cadence_days) return `Every ${Number(q.cadence_days)} day(s)`;
        const notes = String(q?.notes || "");
        const match = notes.match(/(?:advance(?:s|d)?\s+(?:by\s+\d+\s+)?(?:on|every|each)\s+[^.;]+|every\s+\d+\s+days?|each\s+(?:storm\s+night|day|dusk|dawn|session|rest))/i);
        if (match) {
          const clean = match[0].trim().replace(/\.$/, "");
          return clean.charAt(0).toUpperCase() + clean.slice(1);
        }
        return "";
      };

      const renderClockRows = (items, emptyText, clickable = false) => items.length
        ? items.map((q) => {
            const accent = clickable ? "#7dd3fc" : "var(--accent, #c99b4e)";
            const cur = Number(q.progress_current ?? 0);
            const max = Math.max(1, Number(q.progress_max ?? 1));
            const remaining = Math.max(0, max - cur);
            const cadence = deriveClockCadence(q);
            const factionTag = clickable ? resolveFactionTag(q, factions) : "";
            const safeFaction = esc(factionTag).replace(/'/g, "\\'");
            return `
            <div class="row" style="align-items:flex-start; gap:12px; padding:10px 0; border-bottom:1px solid rgba(148,163,184,0.18);">
              ${renderClockDialSvg(cur, max, accent)}
              <div style="min-width:0; flex:1;">
                <div><button type="button" class="link-btn" style="color:${accent}; font-weight:600;" onclick="state.questReturnTab='quests'; state.questReturnFaction=''; state.focusQuestId='${esc(q.id)}'; render();">${esc(q.title)}</button> <span class="badge">${esc(q.status || "active")}</span></div>
                <div class="tile-sub" style="margin-top:3px;"><strong>${cur} / ${max} ticks</strong> (${remaining} left)${cadence ? ` · <span>Changes: ${esc(cadence)}</span>` : ""}</div>
                ${renderDescriptionPreview(q.notes)}
              </div>
            </div>
          `;
          }).join("")
        : `<div class="empty">${emptyText}</div>`;

      const activeQuestFilter = state.questFilterTab || "all";
      const questKindOf = (q) => {
        const explicit = String(q.quest_type || q.kind || q.category || q.tier || ws.house_rules_json?.quest_classification?.[q.id] || "").toLowerCase();
        if (explicit.includes("main") || explicit.includes("primary") || explicit.includes("story")) return "main";
        if (explicit.includes("side") || explicit.includes("secondary") || explicit.includes("optional")) return "side";
        return "";
      };
      const questKindColors = {
        main: { border: "rgba(245,158,11,0.55)", bg: "rgba(245,158,11,0.14)", text: "#fcd34d", dot: "#f59e0b" },
        side: { border: "rgba(45,212,191,0.55)", bg: "rgba(45,212,191,0.14)", text: "#5eead4", dot: "#14b8a6" },
        faction: { border: "rgba(56,189,248,0.55)", bg: "rgba(56,189,248,0.14)", text: "#7dd3fc", dot: "#38bdf8" },
        other: { border: "rgba(148,163,184,0.38)", bg: "rgba(148,163,184,0.12)", text: "#cbd5e1", dot: "#94a3b8" }
      };
      const hasQuestClock = (q) =>
        q?.entry_type === "clock" ||
        Boolean(q?.has_clock) ||
        Boolean(q?.clock_type || q?.clock_kind || q?.clock_style);
      const enrichedQuests = questListItems.map((q) => {
        const kind = questKindOf(q);
        const paletteKey = q.isFactionQuest ? "faction" : (kind || "other");
        return { ...q, questKind: kind, palette: questKindColors[paletteKey], hasClock: hasQuestClock(q) };
      });
      const archiveView = state.questArchiveView === "archive";
      const archivedQuests = enrichedQuests.filter(q => questArchiveBucket(q) !== "active");
      const liveQuests = enrichedQuests.filter(q => questArchiveBucket(q) === "active");
      const listQuests = archiveView ? archivedQuests : liveQuests;
      const filteredQuests = listQuests.filter((q) => {
        if (activeQuestFilter === "main") return q.questKind === "main";
        if (activeQuestFilter === "side") return q.questKind === "side";
        if (activeQuestFilter === "faction") return Boolean(q.isFactionQuest);
        if (activeQuestFilter === "clocks") return q.hasClock;
        return true;
      });
      const questTabs = [
        ["all", "All", listQuests.length],
        ["main", "Main", listQuests.filter((q) => q.questKind === "main").length],
        ["side", "Side", listQuests.filter((q) => q.questKind === "side").length],
        ["faction", "Faction", listQuests.filter((q) => q.isFactionQuest).length],
        ["clocks", "Clocks", listQuests.filter((q) => q.hasClock).length]
      ];
      const renderQuestRow = (q, sectionMode = "active") => {
        const cur = Number(q.progress_current ?? 0);
        const max = Math.max(1, Number(q.progress_max ?? 1));
        const isFactionQuest = Boolean(q.isFactionQuest);
        const statusLower = String(q.status || "").toLowerCase();
        const bucket = questArchiveBucket(q);
        const isCompleted = bucket === "completed";
        const isFailed = bucket === "failed";
        const isTerminal = bucket !== "active";
        const completedPalette = {
          border: "rgba(52,211,153,0.45)",
          bg: "rgba(16,185,129,0.12)",
          text: "#6ee7b7",
          dot: "#10b981"
        };
        const failedPalette = {
          border: "rgba(248,113,113,0.5)",
          bg: "rgba(239,68,68,0.14)",
          text: "#fca5a5",
          dot: "#ef4444"
        };
        const pal = isCompleted ? completedPalette : (isFailed ? failedPalette : q.palette);
        const dialColor = isFactionQuest ? "#7dd3fc" : pal.dot;
        const hasClock = !isTerminal && q.hasClock;
        const clockKind = (() => {
          if (!hasClock) return "";
          const explicit = String(q.clock_type || q.clock_kind || q.clock_style || "").toLowerCase();
          if (explicit.includes("danger") || explicit.includes("threat") || explicit.includes("doom")) return "danger";
          if (explicit.includes("count") || explicit.includes("deadline") || explicit.includes("timer")) return "countdown";
          if (explicit.includes("faction") || isFactionQuest) return "faction";
          const hay = `${q.title || ""} ${q.notes || ""}`.toLowerCase();
          if (/\b(lockdown|fracture|war|hostil|escalation|danger|threat|drift)\b/.test(hay)) return "danger";
          if (/\b(countdown|before dawn|before dusk|storm-window|deadline|expires)\b/.test(hay)) return "countdown";
          return "progress";
        })();
        const clockLabel = {
          danger: "Danger Clock",
          countdown: "Countdown Clock",
          faction: "Faction Clock",
          progress: "Progress Clock"
        }[clockKind] || "Clock";
        const clockBubble = hasClock
          ? `<span style="display:inline-flex; align-items:center; gap:5px; padding:2px 7px; border-radius:999px; border:1px solid ${pal.border}; background:${pal.bg}; color:${pal.text}; font-size:0.74rem; vertical-align:middle;" title="${clockLabel} · ${cur} / ${max} ticks"><strong>${cur}/${max}</strong></span>`
          : "";
        const clockKindBadge = hasClock && clockKind !== "countdown"
          ? `<span class="badge" style="border:1px solid ${pal.border}; background:${pal.bg}; color:${pal.text};">${esc(clockLabel)}</span>`
          : "";
        const questKindBadge = q.questKind === "main"
          ? `<span class="badge" style="border:1px solid ${questKindColors.main.border}; background:${questKindColors.main.bg}; color:${questKindColors.main.text};">Main Quest</span>`
          : (q.questKind === "side"
            ? `<span class="badge" style="border:1px solid ${questKindColors.side.border}; background:${questKindColors.side.bg}; color:${questKindColors.side.text};">Side Quest</span>`
            : "");
        const sessionTag = (() => {
          const direct = q.session_completed ?? q.completed_session ?? q.session_failed ?? q.failed_session ?? q.session;
          if (direct !== undefined && direct !== null && String(direct).trim() !== "") {
            return `Session ${String(direct).replace(/^session\s*/i, "").trim()}`;
          }
          const m = String(q.notes || "").match(/\bSession\s+(\d+)\b/i);
          return m ? `Session ${m[1]}` : "";
        })();
        const rawConsequence = q.consequence || q.outcome || q.aftermath || q.consequences || "";
        const notesText = q.notes || "";
        if (isTerminal) {
          const consLabel = isFailed ? "Failure Consequence" : isCompleted ? "Completion Consequence" : "Recorded Outcome";
          const cleanedNotes = String(q.notes || "").replace(/^Session\s+\d+\s*[—-]\s*/i, "").trim();
          const fallbackCons = isFailed ? "Failed and recorded in the archive ledger." : "Resolved and archived in the campaign ledger.";
          return `
            <div style="padding:7px 10px; margin-bottom:6px; border-radius:6px; border:1px solid ${pal.border}; border-left:3px solid ${pal.dot}; background:${isFailed ? "rgba(239,68,68,0.05)" : "rgba(16,185,129,0.05)"};">
              <div class="row" style="align-items:center; gap:8px; flex-wrap:wrap;">
                <button type="button" class="link-btn" style="color:${pal.text}; font-weight:600; font-size:0.9rem;" onclick="state.questReturnTab='quests'; state.focusQuestId='${esc(q.id)}'; render();">${esc(q.title)}</button>
                ${sessionTag ? `<span class="badge" style="border:1px solid ${pal.border}; background:${pal.bg}; color:${pal.text};">${esc(sessionTag)}</span>` : ""}
                <span class="badge" style="border-color:${pal.border}; color:${pal.text};">${esc(q.status || bucket)}</span>
                ${q.entry_type === "clock" ? `<span class="badge">${q.isFactionQuest ? "Faction / World Clock" : "Campaign Clock"}</span>` : ""}
                ${q.isFactionQuest ? `<span class="badge">${esc(resolveFactionTag(q,factions))}</span>` : ""}
                ${questKindBadge}
              </div>
              <div class="entity-preview" style="margin-top:4px; font-size:0.82rem; color:${pal.text};"><strong>${consLabel}:</strong> ${esc(descriptionPreview(rawConsequence || cleanedNotes || fallbackCons))}</div>
            </div>
          `;
        }
        return `
          <div class="row" style="align-items:flex-start; gap:12px; padding:10px 0; border-bottom:1px solid rgba(148,163,184,0.18); border-left:3px solid ${pal.dot}; padding-left:10px;">
            ${hasClock ? `<div class="row" style="align-items:center; gap:6px; flex-shrink:0;">${renderClockDialSvg(cur, max, dialColor)}${clockBubble}</div>` : ""}
            <div style="min-width:0; flex:1;">
              <div class="row" style="align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
                <div class="row" style="align-items:center; gap:8px; flex-wrap:wrap;">
                  ${`<button type="button" class="link-btn" style="color:${pal.text}; font-weight:600;" onclick="state.questReturnTab='quests'; state.focusQuestId='${esc(q.id)}'; render();">${esc(q.title)}</button>`}
                  ${questKindBadge}
                  ${clockKindBadge}
                  ${typeof statusBadge !== "undefined" ? statusBadge : `<span class="badge">${esc(String(q.status || "active"))}</span>`}
                  ${isFactionQuest ? `<span class="badge" style="border:1px solid ${questKindColors.faction.border}; background:${questKindColors.faction.bg}; color:${questKindColors.faction.text};">Faction Quest · ${esc(resolveFactionTag(q, factions))}</span>` : ""}
                </div>
              </div>
              ${renderDescriptionPreview(notesText)}
            </div>
          </div>
        `;
      };
      const term = String(state.questArchiveSearch || "").trim().toLowerCase();
      const matchingQuests = archiveView
        ? filteredQuests.filter(q => !term || [q.title,q.notes,q.status,q.questKind,q.isFactionQuest ? resolveFactionTag(q,factions) : "",q.entry_type].some(v => String(v || "").toLowerCase().includes(term)))
            .sort((a,b) => String(b.updated_at || b.created_at || "").localeCompare(String(a.updated_at || a.created_at || "")))
        : filteredQuests;
      const pageSize = 15;
      const totalPages = Math.max(1, Math.ceil(matchingQuests.length / pageSize));
      const page = Math.min(totalPages, Math.max(1, Number(state.questArchivePage) || 1));
      const visibleRows = archiveView ? matchingQuests.slice((page - 1) * pageSize, page * pageSize) : matchingQuests;
      bodyHtml = ` 
        <div class="card">
          <div class="row" style="align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
            <h3 style="margin:0;">${archiveView ? "Archived Quests &amp; Clocks" : "Active Quests &amp; Clocks"}</h3>
            <div class="row" style="gap:6px; flex-wrap:wrap;" aria-label="Quest list">
              <button type="button" class="subtab-btn ${!archiveView ? "active" : ""}" aria-pressed="${!archiveView}" onclick="openQuestList('active');">Active <span class="badge">${liveQuests.length}</span></button>
              <button type="button" class="subtab-btn ${archiveView ? "active" : ""}" aria-pressed="${archiveView}" onclick="openQuestList('archive');">Archive <span class="badge">${archivedQuests.length}</span></button>
            </div>
          </div>
          <div class="row" style="gap:6px; flex-wrap:wrap; margin-bottom:10px;">
            ${questTabs.map(([k,lbl,cnt]) => `<button type="button" class="subtab-btn ${activeQuestFilter === k ? "active" : ""}" aria-pressed="${activeQuestFilter === k}" onclick="state.questFilterTab='${k}'; state.questArchivePage=1; render();">${esc(lbl)} <span class="badge">${cnt}</span></button>`).join("")}
          </div>
          ${archiveView ? `<form style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:12px;" onsubmit="event.preventDefault(); state.questArchiveSearch=this.elements.query.value; state.questArchivePage=1; render();">
            <input name="query" aria-label="Search archived quests and clocks" placeholder="Search archive…" value="${esc(state.questArchiveSearch || "")}" style="flex:1; min-width:160px;">
            <button type="submit">Search</button>
            ${term ? '<button type="button" onclick="state.questArchiveSearch=\'\'; state.questArchivePage=1; render();">Clear</button>' : ""}
          </form><div class="tile-sub" style="margin-bottom:8px;">${matchingQuests.length} archived ${matchingQuests.length === 1 ? "entry" : "entries"}</div>` : ""}
          ${visibleRows.length ? visibleRows.map(q => renderQuestRow(q, questArchiveBucket(q))).join("") : `<div class="empty">${archiveView ? "No archived entries match this filter" : "No active quests or clocks in this filter"}</div>`}
          ${archiveView && totalPages > 1 ? `<div class="row" style="justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-top:12px;">
            <button type="button" ${page <= 1 ? "disabled" : ""} onclick="state.questArchivePage=${page - 1}; render();">Previous</button>
            <span class="tile-sub">Page ${page} of ${totalPages}</span>
            <button type="button" ${page >= totalPages ? "disabled" : ""} onclick="state.questArchivePage=${page + 1}; render();">Next</button>
          </div>` : ""}
        </div>
      `;

    }
  } else if (state.activeTab === "logs" || state.activeTab === "highlights") {
    const logs = d.session_logs || [];
    const saves = d.save_logs || [];
    const unresolvedSaves = saves.filter((s) => s.resolved === false);
    const isHighlightsTab = state.activeTab === "highlights";
    const activeLogFilter = isHighlightsTab ? "highlights" : (state.logFilterTab || "all");
    const isLevelUpEntry = (l) => {
      const t = String(l?.event_type || "").toLowerCase().trim();
      if (t === "level_up" || t.includes("level_up") || t.includes("milestone") || t.includes("advanc")) return true;
      const det = (l?.details_json && typeof l.details_json === "object") ? l.details_json : {};
      return Boolean(det.level_up || det.to_level || det.hp_gain || det.asi_summary);
    };
    const logTypeMeta = (lOrType) => {
      const rawType = typeof lOrType === "string" ? lOrType : (lOrType?.event_type || "event");
      if (typeof lOrType === "object" && lOrType !== null && isLevelUpEntry(lOrType)) {
        return { key: "progression", label: "Milestone", border: "rgba(245,158,11,0.55)", bg: "rgba(245,158,11,0.14)", text: "#fcd34d", dot: "#f59e0b" };
      }
      const t = String(rawType || "event").toLowerCase();
      if (t.includes("combat") || t.includes("battle") || t.includes("fight")) {
        return { key: "combat", label: "Combat", border: "rgba(239,68,68,0.55)", bg: "rgba(239,68,68,0.14)", text: "#fca5a5", dot: "#ef4444" };
      }
      if (t.includes("level") || t.includes("milestone") || t.includes("advanc")) {
        return { key: "progression", label: "Milestone", border: "rgba(245,158,11,0.55)", bg: "rgba(245,158,11,0.14)", text: "#fcd34d", dot: "#f59e0b" };
      }
      if (t.includes("rest") || t.includes("camp") || t.includes("heal")) {
        return { key: "rest", label: "Rest", border: "rgba(34,197,94,0.55)", bg: "rgba(34,197,94,0.14)", text: "#86efac", dot: "#22c55e" };
      }
      if (t.includes("scene_lock") || t.includes("lock")) {
        return { key: "scene", label: "Scene Lock", border: "rgba(168,85,247,0.55)", bg: "rgba(168,85,247,0.14)", text: "#d8b4fe", dot: "#a855f7" };
      }
      if (t.includes("scene") || t.includes("story") || t.includes("travel") || t.includes("explore")) {
        return { key: "scene", label: "Scene", border: "rgba(56,189,248,0.55)", bg: "rgba(56,189,248,0.14)", text: "#7dd3fc", dot: "#38bdf8" };
      }
      return { key: "other", label: rawType || "Event", border: "rgba(148,163,184,0.42)", bg: "rgba(148,163,184,0.12)", text: "#cbd5e1", dot: "#94a3b8" };
    };
    const compareChronologicalLogs = (a, b) => {
      const da = (a.details_json && typeof a.details_json === "object") ? a.details_json : {};
      const db = (b.details_json && typeof b.details_json === "object") ? b.details_json : {};
      const sa = Number(da.session);
      const sb = Number(db.session);
      const hasSa = Number.isFinite(sa) && sa > 0;
      const hasSb = Number.isFinite(sb) && sb > 0;
      if (hasSa && hasSb && sa !== sb) return sb - sa;
      if (hasSa !== hasSb) return hasSa ? -1 : 1;
      const dayA = Number(da.in_game_day);
      const dayB = Number(db.in_game_day);
      if (Number.isFinite(dayA) && Number.isFinite(dayB) && dayA !== dayB) return dayB - dayA;
      return String(b.created_at || "").localeCompare(String(a.created_at || ""));
    };
    const diaryLogs = logs
      .filter((l) => String(l.event_type || "").toLowerCase() === "diary")
      .sort(compareChronologicalLogs);
    const sessionMinorLogs = logs
      .filter((l) => String(l.event_type || "").toLowerCase() !== "diary")
      .sort(compareChronologicalLogs);
    const enrichedLogs = (isHighlightsTab ? diaryLogs : sessionMinorLogs).map((l) => ({
      ...l,
      meta: logTypeMeta(l)
    }));
    const filteredLogs = isHighlightsTab
      ? enrichedLogs
      : enrichedLogs.filter((l) => activeLogFilter === "all" || l.meta.key === activeLogFilter);
    const logTabs = [
      ["all", "All", enrichedLogs.length],
      ["scene", "Scenes", enrichedLogs.filter((l) => l.meta.key === "scene").length],
      ["combat", "Combat", enrichedLogs.filter((l) => l.meta.key === "combat").length],
      ["progression", "Milestones", enrichedLogs.filter((l) => l.meta.key === "progression").length],
      ["rest", "Rests", enrichedLogs.filter((l) => l.meta.key === "rest").length]
    ];
    const formatCombatMode = (v) => ["turn_by_turn", "tactical"].includes(v) ? "Turn-by-Turn" : "Narrative";
    const formatProgressionMode = (v) => v === "xp" ? "XP" : "Milestone";
    const formatDiceRollMode = (v) => v === "dm_rolls" ? "DM Rolls" : "Player Rolls";
    const rulesChips = [
      `Combat: ${formatCombatMode(ws.combat_mode || "narrative")}`,
      `Advancement: ${formatProgressionMode(ws.progression_mode || "milestone")}`,
      `Dice: ${formatDiceRollMode(ws.dice_roll_mode || "player_rolls")}`,
      `Start Lv.${ch.starting_level ?? ch.level ?? 1}`,
      `Ammo/Comp: ${ws.abstract_ammo_and_minor_components === false ? "Tracked" : "Abstract"}`,
      `Encumbrance: ${ws.track_encumbrance ? "On" : "Off"}`,
      `Junk: ${ws.track_everyday_junk ? "On" : "Off"}`
    ];
    const latestSave = saves[0] || null;
    const errorSaves = saves.filter((s) => s.save_status === "failed" && !s.resolved);
    const saveEntries = [
      ...errorSaves.map((s) => ({ ...s, _isError: true })),
      ...(latestSave && !(latestSave.save_status === "failed" && !latestSave.resolved)
        ? [{ ...latestSave, _isError: false }]
        : [])
    ];
    const saveCardHtml = isHighlightsTab
      ? ""
      : `
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:12px; margin-bottom:12px;">
        <div class="card" style="margin:0;">
          <div class="row" style="align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
            <h3 style="margin:0;">Save Continuity Log <span class="badge ${errorSaves.length ? "warn" : "ok"}">${errorSaves.length ? `${errorSaves.length} Error${errorSaves.length === 1 ? "" : "s"}` : "Healthy"}</span></h3>
            <button type="button" class="btn" style="cursor:pointer; font-size:0.76rem; padding:4px 10px; background:rgba(56,189,248,0.16); color:#7dd3fc; border:1px solid rgba(56,189,248,0.45);" onclick="window.__manualSaveCampaign(this);">Manual Save</button>
          </div>
          ${state.saveActionNotice ? `<div class="badge ${state.saveActionNotice.ok ? "ok" : "warn"}" style="display:block; margin-bottom:8px; padding:6px 9px;">${esc(state.saveActionNotice.text)}</div>` : ""}
          ${saveEntries.map((s) => `<div style="margin-bottom:8px; padding-left:10px; border-left:3px solid ${s._isError ? "#ef4444" : "#22c55e"};"><strong>Save ${esc(s.save_id)}</strong> — <span class="badge ${s._isError ? "warn" : "ok"}">${esc(s.save_status)}</span>${s._isError ? ' <span class="badge warn">unresolved error</span>' : ""}${s.resolved_by_save_id && !s._isError ? ` <span class="tile-sub">(resolved by ${esc(s.resolved_by_save_id)})</span>` : ""}${s.error_summary ? `<div class="tile-sub" style="color:#fca5a5;">Error: ${esc(s.error_summary)}</div>` : ""}<div class="tile-sub">${esc(s.created_at || "")}</div></div>`).join("") || '<div class="empty">No save logs recorded yet</div>'}
        </div>
        <div class="card" style="margin:0;">
          <h3>Rules &amp; Setup</h3>
          <div class="tile-sub" style="margin-bottom:8px;"><strong>${esc(c.campaign_name || "Campaign")}</strong> · ${esc(c.setting_name || "Unset")}</div>
          <div class="row" style="gap:6px; flex-wrap:wrap;">
            ${rulesChips.map((chip) => `<span class="badge" style="font-size:0.74rem;">${esc(chip)}</span>`).join("")}
          </div>
          ${c.adventure_path_title ? `<div class="tile-sub" style="margin-top:8px;">Path: ${esc(c.adventure_path_title)}</div>` : ""}
        </div>
      </div>`;
    const logHeaderControls = isHighlightsTab
      ? `<span class="tile-sub">Full story rewind &amp; campaign diary</span>`
      : `<div class="row" style="gap:6px; flex-wrap:wrap;">
            ${logTabs.map(([k, lbl, cnt]) => {
              const active = activeLogFilter === k;
              return `<button type="button" class="subtab-btn ${active ? "active" : ""}" style="cursor:pointer;" onclick="state.logFilterTab='${k}'; render();">${esc(lbl)} <span class="badge" style="margin-left:4px;">${cnt}</span></button>`;
            }).join("")}
          </div>`;
    bodyHtml = `
      ${saveCardHtml}
      <div class="card">
        <div class="row" style="align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
          <h3 style="margin:0;">${isHighlightsTab ? "Story Diary" : "Session Logs"} (${filteredLogs.length})</h3>
          ${logHeaderControls}
        </div>
        ${filteredLogs.map((l) => {
          const m = l.meta;
          const det = (l.details_json && typeof l.details_json === "object") ? l.details_json : {};
          const isLevelUp = l.event_type === "level_up";
          const metaBits = isLevelUp
            ? [
                det.in_game_day ? `Day ${det.in_game_day}` : "",
                det.location_name || "",
                det.hp_gain ? `+${det.hp_gain} HP` : "",
                det.asi_summary || ""
              ].filter(Boolean)
            : [
                det.session ? `Session ${det.session}` : "",
                det.in_game_day ? `Day ${det.in_game_day}` : "",
                det.location_name || ""
              ].filter(Boolean);
          const diaryLevel = det.level ?? det.to_level ?? "";
          const badgeText = isLevelUp
            ? `Milestone · Lv.${det.to_level || det.level || ""}`
            : (isHighlightsTab
              ? `${det.title || "Diary Entry"}${diaryLevel ? ` · Lv.${diaryLevel}` : ""}`
              : (det.title || l.event_type || m.label));
          const paragraphs = String(l.summary || "")
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean);
          const excerptText = (() => {
            const first = paragraphs[0] || String(l.summary || "").trim();
            if (first.length <= 165) return first;
            const cut = first.slice(0, 162);
            const sp = cut.lastIndexOf(" ");
            return `${(sp > 80 ? cut.slice(0, sp) : cut)}…`;
          })();
          const safeLogId = JSON.stringify(String(l.id || "")).replace(/"/g, "&quot;");
          const bodyTextHtml = isHighlightsTab
            ? `<div style="margin-top:6px; color:#cbd5e1; font-size:0.9rem; line-height:1.5;">${esc(excerptText)}</div><div class="tile-sub" style="margin-top:6px; font-size:0.78rem; color:#fbbf24;">Click to open full diary entry →</div>`
            : `<div style="margin-top:6px; color:${m.text}; font-weight:500; line-height:1.55; white-space:pre-wrap; overflow-wrap:anywhere;">${esc(l.summary)}</div>`;
          const cardStyle = isHighlightsTab
            ? "margin-bottom:12px; padding:12px 15px; border-radius:10px; background:rgba(15,23,42,0.72); border:1px solid rgba(245,158,11,0.28); border-left:4px solid #f59e0b; cursor:pointer;"
            : `margin-bottom:10px; padding:10px 12px; border-radius:8px; background:rgba(15,23,42,0.45); border-bottom:1px solid rgba(148,163,184,0.16); border-left:3px solid ${m.dot};`;
          const clickAttr = isHighlightsTab ? ` role="button" tabindex="0" onclick="state.diaryModalLogId=${safeLogId}; render();"` : "";
          return `<div style="${cardStyle}"${clickAttr}><div class="row" style="align-items:center; gap:8px; flex-wrap:wrap;"><span class="badge" style="border:1px solid ${m.border}; background:${m.bg}; color:${m.text};">${esc(badgeText)}</span>${metaBits.length ? `<span class="tile-sub" style="font-size:0.78rem;">${esc(metaBits.join(" · "))}</span>` : ""}<span class="tile-sub" style="font-size:0.75rem; margin-left:auto;">${esc(l.created_at || "")}</span></div>${bodyTextHtml}</div>`;
        }).join("") || `<div class="empty">${isHighlightsTab ? "No story diary entries recorded yet" : "No session logs in this filter yet"}</div>`}
      </div>
    `;
  } else if (state.activeTab === "rules") {
    const formatCombatMode = (v) => ["turn_by_turn", "tactical"].includes(v) ? "Turn-by-Turn Combat" : "Narrative Combat";
    const formatProgressionMode = (v) => v === "xp" ? "XP Tracking" : "Milestone";
    const formatDiceRollMode = (v) => v === "dm_rolls" ? "DM Rolls" : "Player Rolls";
    const worldOriginByKey = {
      dark_sun: "Dark Sun",
      dragonlance: "Dragonlance",
      drakkenheim: "Dungeons of Drakkenheim",
      eberron: "Eberron",
      exandria: "Exandria",
      forgotten_realms: "Forgotten Realms",
      greyhawk: "Greyhawk",
      ghostfire_grim_hollow: "Grim Hollow",
      humblewood: "Humblewood",
      planescape: "Planescape",
      ravenloft: "Ravenloft",
      spelljammer: "Spelljammer",
      tal_dorei: "Tal'Dorei (Exandria)",
      wildemount: "Wildemount (Exandria)",
      aetheris_spires: "Homebrew World"
    };
    const worldOriginByName = {
      "aetheris spires": "Homebrew World",
      "dark sun": "Dark Sun",
      "dragonlance": "Dragonlance",
      "drakkenheim": "Dungeons of Drakkenheim",
      "eberron": "Eberron",
      "exandria": "Exandria",
      "forgotten realms": "Forgotten Realms",
      "greyhawk": "Greyhawk",
      "grim hollow": "Grim Hollow",
      "humblewood": "Humblewood",
      "planescape": "Planescape",
      "ravenloft": "Ravenloft",
      "spelljammer": "Spelljammer",
      "tal'dorei": "Tal'Dorei (Exandria)",
      "wildemount": "Wildemount (Exandria)"
    };
    const formatSettingValue = (settingName, rulesJson, campaignObj = {}) => {
      const raw = (settingName || "").trim();
      if (!raw) return "Unset";
      const key = String(rulesJson?.world_key || rulesJson?.setting_key || "").trim().toLowerCase();
      const presetWorlds = Array.isArray(state.presets?.preset_worlds) ? state.presets.preset_worlds : [];
      const matchedWorld = presetWorlds.find(
        (w) => (key && String(w.world_key || "").toLowerCase() === key)
          || (w.world_name && w.world_name.toLowerCase() === raw.toLowerCase())
      );
      const origin = worldOriginByKey[key] || worldOriginByName[raw.toLowerCase()] || (matchedWorld?.is_custom_homebrew ? "Homebrew" : "");
      const flavors = Array.isArray(campaignObj?.world_flavors_json) && campaignObj.world_flavors_json.length
        ? campaignObj.world_flavors_json
        : (Array.isArray(rulesJson?.world_flavors_json) && rulesJson.world_flavors_json.length
            ? rulesJson.world_flavors_json
            : (Array.isArray(matchedWorld?.tone_tags_json) ? matchedWorld.tone_tags_json : []));
      const cleanFlavors = flavors.map((t) => String(t || "").trim()).filter(Boolean);
      const isHomebrew = origin === "Homebrew" || origin === "Homebrew World" || Boolean(matchedWorld?.is_custom_homebrew);

      let baseHtml = esc(raw);
      if (isHomebrew) {
        baseHtml = `${esc(raw)} <span class="tile-sub">(Homebrew)</span>`;
      } else if (origin && origin.toLowerCase() !== raw.toLowerCase()) {
        baseHtml = `${esc(raw)} <span class="tile-sub">(${esc(origin)})</span>`;
      }
      if (cleanFlavors.length) {
        const badges = cleanFlavors.map((tag) => `<span class="badge">${esc(tag)}</span>`).join(" ");
        return `${baseHtml} <span style="margin-left:6px; display:inline-flex; flex-wrap:wrap; gap:4px; vertical-align:middle;">${badges}</span>`;
      }
      return baseHtml;
    };

    const renderRuleRow = (label, valueHtml, blurb = "") => `
      <div class="row" style="align-items:center; justify-content:space-between; gap:12px; padding:10px 0; border-bottom:1px solid rgba(148,163,184,0.18);">
        <div style="min-width:0; flex:1;">
          <div class="tile-sub">${esc(label)}</div>
          <div style="font-weight:600; margin-top:2px;">${valueHtml}</div>
          ${blurb ? `<div class="tile-sub" style="margin-top:3px;">${esc(blurb)}</div>` : ""}
        </div>
      </div>
    `;

    bodyHtml = `
      <div class="card">
        <h3>Campaign Setup Selections</h3>
        ${renderRuleRow("Campaign Name", esc(c.campaign_name || "Unset"))}
        ${renderRuleRow("Setting", formatSettingValue(c.setting_name, ws.house_rules_json, c))}
        ${renderRuleRow("Adventure Path", esc(c.adventure_path_title || "None"))}
        ${renderRuleRow("Adventure Hook", esc(c.adventure_hook || "None"))}
        ${renderRuleRow("Starting Level", `Level ${esc(ch.starting_level ?? ch.level ?? 1)}`)}
      </div>
      <div class="card">
        <h3>Rules &amp; Bookkeeping</h3>
        ${renderRuleRow(
          "Combat Mode",
          esc(formatCombatMode(ws.combat_mode || "narrative")),
          ["turn_by_turn", "tactical"].includes(ws.combat_mode)
            ? "Fights run in strict initiative order with positioning and action tracking."
            : "Fights play out as story-paced scenes without grid-bound initiative bookkeeping."
        )}
        ${renderRuleRow(
          "Progression Mode",
          esc(formatProgressionMode(ws.progression_mode || "milestone")),
          ws.progression_mode === "xp"
            ? "Characters advance levels by accumulating experience points."
            : "Characters advance levels at major story arcs and milestones."
        )}
        ${renderRuleRow(
          "Dice Roll Mode",
          esc(formatDiceRollMode(ws.dice_roll_mode || "player_rolls")),
          ws.dice_roll_mode === "dm_rolls"
            ? "The DM resolves checks and rolls directly in chat."
            : "You roll your own dice for checks, attacks, and saves."
        )}
        ${renderRuleRow(
          "Abstract Ammo & Minor Components",
          ws.abstract_ammo_and_minor_components === false ? "Disabled" : "Enabled",
          ws.abstract_ammo_and_minor_components === false
            ? "Arrows and cheap spell components under 10 gold are tracked individually."
            : "Arrows and cheap spell components under 10 gold are covered automatically."
        )}
        ${renderRuleRow(
          "Track Encumbrance",
          ws.track_encumbrance ? "Enabled" : "Disabled",
          ws.track_encumbrance
            ? "Carried gear weight is counted against carrying capacity."
            : "Gear weight is not counted against carrying capacity."
        )}
        ${renderRuleRow(
          "Track Everyday Junk",
          ws.track_everyday_junk ? "Enabled" : "Disabled",
          ws.track_everyday_junk
            ? "Minor trinkets and odds-and-ends stay listed in inventory."
            : "Minor trinkets and odds-and-ends are left out of inventory."
        )}
      </div>
    `;
  }

  document.getElementById("app").innerHTML = `
    ${state.notice ? `<div class="ok-box">${esc(state.notice)}</div>` : ""}
    <div class="tabs">
      ${tabList.map(([k, label]) =>
        `<button class="${state.activeTab === k ? "active" : ""}" onclick="${k === "quests" ? "openQuestList('active');" : `state.activeTab='${k}'; state.focusQuestId=''; render();`}">${esc(label)}</button>`
      ).join("")}
    </div>
    ${state.activeTab === "main" ? renderPendingArtQueue(d, c, ws) : ""}
    ${renderQaApReferenceLink(d, state.activeTab)}
    ${bodyHtml}
  `;
}

function openApReader(apKey) {
  state.apDetailKey = apKey || null;
  try {
    if (apKey) {
      window.history.replaceState(null, "", `#ap=${encodeURIComponent(apKey)}`);
    }
  } catch (_err) {}
  render();
}

function openApReader(apKey, returnWorldKey = null, returnWorldTitle = "") {
  state.apDetailKey = apKey || null;
  if (returnWorldKey || returnWorldTitle) {
    state.apReturnWorldKey = returnWorldKey || state.worldDetailKey || null;
    state.apReturnWorldTitle = returnWorldTitle || state.worldDetailTitle || "";
  }
  try {
    if (apKey) {
      window.history.replaceState(null, "", `#ap=${encodeURIComponent(apKey)}`);
    }
  } catch (_err) {}
  render();
}

async function verifyPendingArtAttachment(campaignId, scope, entityId, data) {
  if (data?.attached !== true || !data.key) throw new Error("Image did not attach to the requested record.");
  const res = await fetch(`${API}/campaigns/${encodeURIComponent(campaignId)}`);
  if (!res.ok) throw new Error("Upload returned, but campaign readback could not be verified.");
  const detail = await res.json();
  const entity = scope === "character" ? detail.character : scope === "world" ? detail.world_state :
    (detail[({ npc: "npcs", location: "locations", shop: "shops" })[scope]] || []).find(e => String(e.id) === String(entityId));
  const key = scope === "character" ? entity?.character_image_key : entity?.image_key;
  if (!entity || entity.campaign_id !== campaignId || entity.image_status !== "attached" || key !== data.key) throw new Error("Upload returned, but the requested entity's attachment could not be verified.");
  if (state.campaignId === campaignId) state.detail = detail;
}
window.uploadPendingArtFile = async function (campaignId, scope, entityId, inputEl) {
  const file = inputEl?.files?.[0];
  if (!file) return;
  try {
    const fd = new FormData();
    fd.append("campaign_id", campaignId);
    fd.append("scope", scope);
    if (entityId) fd.append("entity_id", entityId);
    fd.append("file", file);
    const res = await fetch("/api/uploads/image", { method: "POST", body: fd });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Upload failed (${res.status})`);
    await verifyPendingArtAttachment(campaignId, scope, entityId, data);
    state.notice = `Attached image for ${scope} (${file.name}).`;
    render();
  } catch (err) {
    state.notice = `Upload error: ${err?.message || err}`;
    render();
  }
};

window.uploadPendingArtUrl = async function (campaignId, scope, entityId) {
  const url = window.prompt("Paste a public image URL to attach to this record:");
  if (!url || !url.trim()) return;
  try {
    const res = await fetch("/api/uploads/image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ campaign_id: campaignId, scope, entity_id: entityId, image_url: url.trim() }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Upload failed (${res.status})`);
    await verifyPendingArtAttachment(campaignId, scope, entityId, data);
    state.notice = `Attached image URL for ${scope}.`;
    render();
  } catch (err) {
    state.notice = `Upload error: ${err?.message || err}`;
    render();
  }
};

function renderPendingArtQueue(d, c, ws) {
  const campaignId = c?.campaign_id || state.activeCampaignId || "";
  if (!campaignId || !d) return "";
  const items = [];
  const ch = d.character;
  if (ch && String(ch.image_status || "pending").toLowerCase() !== "attached") {
    items.push({ scope: "character", entity_id: ch.id || campaignId, name: ch.character_name || "Player Character", subtitle: [ch.species_or_lineage, ch.class_name].filter(Boolean).join(" "), ratio: "1:1" });
  }
  if (ws && String(ws.image_status || "pending").toLowerCase() !== "attached") {
    items.push({ scope: "world", entity_id: ws.id || campaignId, name: ws.current_location_name || c.setting_name || "World Scene", subtitle: ws.weather || c.setting_name || "Forgotten Realms", ratio: "16:9" });
  }
  for (const n of (d.npcs || [])) {
    if (String(n.image_status || "pending").toLowerCase() !== "attached") items.push({ scope: "npc", entity_id: n.id, name: n.name, subtitle: n.role_or_title || "", ratio: "1:1" });
  }
  for (const l of (d.locations || [])) {
    if (String(l.image_status || "pending").toLowerCase() !== "attached") items.push({ scope: "location", entity_id: l.id, name: l.name, subtitle: l.location_type || "", ratio: "16:9" });
  }
  for (const s of (d.shops || [])) {
    if (String(s.image_status || "pending").toLowerCase() !== "attached") items.push({ scope: "shop", entity_id: s.id, name: s.shop_name, subtitle: s.owner_role || "", ratio: "1:1" });
  }
  if (!items.length) return "";
  const isOpen = Boolean(state.showPendingArtQueue);
  const setting = c?.setting_name || "Forgotten Realms";
  const rowsHtml = items.map((it, idx) => {
    const keyHint = `campaigns/${campaignId}/${it.scope}/<generated-key>.webp`;
    const prompt = it.scope === "location" || it.scope === "world"
      ? `Fantasy RPG location concept art of ${it.name}${it.subtitle ? `, ${it.subtitle}` : ""}, ${setting}, wide painted D&D 5.5e scene, no text or watermarks.`
      : `Fantasy RPG portrait/scene for ${it.name}${it.subtitle ? `, ${it.subtitle}` : ""}, ${setting}, painted D&D 5.5e art, no text or watermarks.`;
    const payload = JSON.stringify({ campaign_id: campaignId, scope: it.scope, entity_id: it.entity_id, image_url: "https://..." });
    const inputId = `art-file-${idx}`;
    return `<div class="card" style="padding:10px 12px; margin:0 0 8px 0; background:rgba(15,23,42,0.55);"><div class="row" style="justify-content:space-between; gap:8px; flex-wrap:wrap;"><div><strong>${esc(it.name)}</strong> <span class="badge">${esc(it.scope)}</span> <span class="badge">${esc(it.ratio)}</span><div class="tile-sub" style="font-size:0.75rem;">ID: <code>${esc(it.entity_id)}</code> · Key: <code>${esc(keyHint)}</code></div></div><div class="row" style="gap:6px; flex-wrap:wrap;"><button type="button" class="btn secondary" onclick="navigator.clipboard?.writeText(${JSON.stringify(esc(prompt))}); state.notice='Copied art prompt'; render();">Copy Prompt</button><label class="btn secondary" style="cursor:pointer; margin:0;">Upload File<input id="${inputId}" type="file" accept="image/png,image/jpeg,image/webp,image/gif" style="display:none;" onchange="window.uploadPendingArtFile('${esc(campaignId)}','${esc(it.scope)}','${esc(it.entity_id)}',this)"></label><button type="button" class="btn secondary" onclick="window.uploadPendingArtUrl('${esc(campaignId)}','${esc(it.scope)}','${esc(it.entity_id)}')">Attach URL</button></div></div><div class="tile-sub" style="margin-top:6px; font-size:0.8rem;">${esc(prompt)}</div><div class="tile-sub" style="margin-top:4px; font-size:0.74rem;">POST /api/uploads/image: <code>${esc(payload)}</code></div></div>`;
  }).join("");
  return `<div class="card" style="margin-bottom:12px; border:1px solid rgba(201,155,78,0.45); background:rgba(17,22,34,0.85);"><div class="row" style="justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;"><div><strong>Artwork pending</strong> <span class="badge">${items.length} pending</span> <span class="tile-sub" style="font-size:0.8rem;">Your ChatGPT DM will retry automatically. Manual upload is optional.</span></div><button type="button" class="btn secondary" onclick="state.showPendingArtQueue=!state.showPendingArtQueue; render();">${isOpen ? "Hide manual options" : "Manual upload (optional)"}</button></div>${isOpen ? `<div style="margin-top:10px;">${rowsHtml}</div>` : ""}</div>`;
}

function closeApReader() {
  const returnKey = state.apReturnWorldKey;
  const returnTitle = state.apReturnWorldTitle;
  state.apDetailKey = null;
  state.apReturnWorldKey = null;
  state.apReturnWorldTitle = "";
  try {
    if (window.location.hash && window.location.hash.startsWith("#ap=")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  } catch (_err) {}
  if (returnKey || returnTitle) {
    openWorldReader(returnKey, returnTitle);
    return;
  }
  render();
}

const SPECIES_SUBSPECIES_CATALOG = {
  elf: [
    {
      key: "high_elf",
      name: "High Elf",
      label: "Elf — High Elf",
      art: "/species/high_elf.webp",
      blurb: "Arcane-touched scholar-nobles with silver-lit eyes, sigil-trimmed robes, and a quiet, commanding poise."
    },
    {
      key: "wood_elf",
      name: "Wood Elf",
      label: "Elf — Wood Elf",
      art: "/species/wood_elf.webp",
      blurb: "Canopy-born scouts with moss-toned garb, weathered bows, and alert, unhurried eyes."
    },
    {
      key: "drow",
      name: "Drow",
      label: "Elf — Drow",
      art: "/species/drow.webp",
      blurb: "Underdark-born tacticians with pale skin, stark hair, obsidian or spider-silk trim, and razor-sharp poise."
    }
  ],
  gnome: [
    {
      key: "forest_gnome",
      name: "Forest Gnome",
      label: "Gnome — Forest Gnome",
      art: "/species/forest_gnome.webp",
      blurb: "Woodland illusionists with leaf-cloaked gear, small glowing trinkets, and a mischievous grin."
    },
    {
      key: "rock_gnome",
      name: "Rock Gnome",
      label: "Gnome — Rock Gnome",
      art: "/species/rock_gnome.webp",
      blurb: "Brass-stained tinkerers with goggles, clockwork tools, and soot-smudged hands."
    }
  ],
  tiefling: [
    {
      key: "abyssal_tiefling",
      name: "Abyssal Tiefling",
      label: "Tiefling — Abyssal",
      art: "/species/abyssal_tiefling.webp",
      blurb: "Chaotic fiend-blooded casters with jagged horns, spark-flecked skin, and volatile energy."
    },
    {
      key: "chthonic_tiefling",
      name: "Chthonic Tiefling",
      label: "Tiefling — Chthonic",
      art: "/species/chthonic_tiefling.webp",
      blurb: "Underworld-marked travelers with pale or ash-toned skin, grave-iron accents, and calm intensity."
    },
    {
      key: "infernal_tiefling",
      name: "Infernal Tiefling",
      label: "Tiefling — Infernal",
      art: "/species/infernal_tiefling.webp",
      blurb: "Hellfire-lined operatives with swept horns, crimson-gold trim, and composed authority."
    }
  ],
  genasi: [
    {
      key: "air_genasi",
      name: "Air Genasi",
      label: "Genasi — Air",
      art: "/species/air_genasi.webp",
      blurb: "Wind-swept nomads with flowing, draft-like hair, pale sky-blue skin, and a weightless stance."
    },
    {
      key: "earth_genasi",
      name: "Earth Genasi",
      label: "Genasi — Earth",
      art: "/species/earth_genasi.webp",
      blurb: "Stone-grained guardians with fractured slate accents, mossy seams, and an immovable presence."
    },
    {
      key: "fire_genasi",
      name: "Fire Genasi",
      label: "Genasi — Fire",
      art: "/species/fire_genasi.webp",
      blurb: "Ember-veined strikers with flickering crown-sparks, bronze armor, and intense heat."
    },
    {
      key: "water_genasi",
      name: "Water Genasi",
      label: "Genasi — Water",
      art: "/species/water_genasi.webp",
      blurb: "Tide-marked wayfarers with sea-glass skin, drifting fins or hair, and fluid posture."
    }
  ],
  dhampir_reborn: [
    {
      key: "dhampir",
      name: "Dhampir",
      label: "Dhampir",
      art: "/species/dhampir.webp",
      blurb: "Fanged, dusk-haunted hunters with porcelain pallor, crimson accents, and predatory stillness."
    },
    {
      key: "reborn",
      name: "Reborn",
      label: "Reborn",
      art: "/species/reborn.webp",
      blurb: "Stitched or bone-ash returnees with hollow-lit eyes, relic bindings, and eerie calm."
    }
  ],
  mapach_corvum: [
    {
      key: "mapach",
      name: "Mapach",
      label: "Mapach",
      art: "/species/mapach.webp",
      blurb: "Mask-faced raccoon scavengers with nimble paws, patchwork satchels, and sharp street smarts."
    },
    {
      key: "corvum",
      name: "Corvum",
      label: "Corvum",
      art: "/species/corvum.webp",
      blurb: "Feather-cloaked corvid folk with dark plumage, trinket-braided talismans, and watchful eyes."
    }
  ]
};

function openSpeciesReader(speciesKey, displayName = "") {
  state.speciesDetailKey = speciesKey || displayName || null;
  if (displayName) state.speciesDetailTitle = displayName;
  render();
}

function closeSpeciesReader() {
  state.speciesDetailKey = null;
  state.speciesDetailTitle = "";
  render();
}

function openDeleteCampaignModal(campaignId, campaignName = "") {
  state.deleteCampaignTarget = {
    campaign_id: String(campaignId || ""),
    campaign_name: String(campaignName || "Untitled Campaign"),
    busy: false,
    error: ""
  };
  render();
}

function closeDeleteCampaignModal() {
  state.deleteCampaignTarget = null;
  render();
}

async function executeDeleteCampaign() {
  const target = state.deleteCampaignTarget;
  if (!target || !target.campaign_id || target.busy) return;
  target.busy = true;
  target.error = "";
  render();
  try {
    const res = await fetch(`${API}/campaigns/${encodeURIComponent(target.campaign_id)}`, {
      method: "DELETE"
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      target.busy = false;
      target.error = data.error || "Failed to delete campaign.";
      render();
      return;
    }
    if (state.campaignId === target.campaign_id) {
      state.campaignId = null;
      state.detail = null;
      state.view = "overview";
    }
    state.deleteCampaignTarget = null;
    await loadCampaigns();
  } catch (_err) {
    if (state.deleteCampaignTarget) {
      state.deleteCampaignTarget.busy = false;
      state.deleteCampaignTarget.error = "Network error while deleting campaign.";
      render();
    }
  }
}

function renderDeleteCampaignModal() {
  const target = state.deleteCampaignTarget;
  if (!target || !target.campaign_id) return "";
  return `
    <div style="position:fixed; inset:0; z-index:1001; background:rgba(7,9,14,0.84); backdrop-filter:blur(6px); display:flex; align-items:center; justify-content:center; padding:20px;" onclick="closeDeleteCampaignModal();">
      <div class="card" style="max-width:460px; width:100%; padding:20px; border:1px solid rgba(239,68,68,0.45); background:#141822;" onclick="event.stopPropagation();">
        <div class="badge warn" style="margin-bottom:8px;">Confirm Deletion</div>
        <h3 style="margin:0 0 8px;">Delete Campaign?</h3>
        <p style="margin:0 0 12px; line-height:1.55; color:var(--text);">
          This permanently deletes <strong>${esc(target.campaign_name)}</strong> along with its character sheet, world state, NPCs, inventory, saves, and session logs. This cannot be undone.
        </p>
        ${target.error ? `<div class="tile-sub" style="color:#fca5a5; margin-bottom:12px;">${esc(target.error)}</div>` : ""}
        <div class="row" style="justify-content:flex-end; gap:8px;">
          <button type="button" class="btn" style="cursor:pointer;" ${target.busy ? "disabled" : ""} onclick="closeDeleteCampaignModal();">Cancel</button>
          <button type="button" class="btn" style="cursor:pointer; color:#fff; border-color:rgba(239,68,68,0.75); background:rgba(185,28,28,0.85);" ${target.busy ? "disabled" : ""} onclick="executeDeleteCampaign();">${target.busy ? "Deleting..." : "Delete Campaign"}</button>
        </div>
      </div>
    </div>
  `;
}

function findSpeciesSubspeciesKeyForSelection(selectedLabel, explicitKey = "") {
  const key = String(explicitKey || "").trim().toLowerCase();
  if (key) {
    for (const [parentKey, list] of Object.entries(SPECIES_SUBSPECIES_CATALOG)) {
      if (list.some((sub) => String(sub.key || "").toLowerCase() === key)) {
        return { parentKey, sub: list.find((sub) => String(sub.key || "").toLowerCase() === key) };
      }
    }
  }
  const target = String(selectedLabel || "").trim().toLowerCase();
  if (!target) return null;
  for (const [parentKey, list] of Object.entries(SPECIES_SUBSPECIES_CATALOG)) {
    const match = list.find(
      (sub) => String(sub.label || "").toLowerCase() === target
        || String(sub.name || "").toLowerCase() === target
    );
    if (match) return { parentKey, sub: match };
  }
  return null;
}

function findSpeciesSubspeciesMatch(speciesKey, selectedLabel, explicitKey = "") {
  const normParent = String(speciesKey || "").trim().toLowerCase();
  if (!normParent || !SPECIES_SUBSPECIES_CATALOG[normParent]) return null;
  const resolved = findSpeciesSubspeciesKeyForSelection(selectedLabel, explicitKey);
  if (!resolved || resolved.parentKey !== normParent) return null;
  return resolved.sub;
}

function selectSpeciesFromReader(speciesLabel, subspeciesKey = "") {
  if (state.setupForm) {
    state.setupForm.speciesName = speciesLabel;
    state.setupForm.speciesSubspeciesKey = subspeciesKey || "";
  }
  closeSpeciesReader();
}

function renderSpeciesReaderOverlay() {
  if (!state.speciesDetailKey) return "";
  const speciesList = state.presets?.preset_species || [];
  const keyLower = String(state.speciesDetailKey).toLowerCase();
  const meta = speciesList.find(
    (sp) => (sp.species_key && String(sp.species_key).toLowerCase() === keyLower)
      || (sp.display_name && sp.display_name.toLowerCase() === keyLower)
  );
  const title = state.speciesDetailTitle || meta?.display_name || state.speciesDetailKey;
  const resolvedKey = (meta?.species_key || keyLower).replace(/[^a-z0-9]+/g, "_");
  const subList = SPECIES_SUBSPECIES_CATALOG[resolvedKey] || [];
  const traits = Array.isArray(meta?.traits_json) ? meta.traits_json : [];
  const heroArt = resolveSpeciesArtPath(resolvedKey || title) || "/worlds/homebrew-default.webp";
  const blurb = meta?.blurb || meta?.summary || "5.5e character species ready for table play.";
  const isLocked = Boolean(state.campaign?.id && state.setupLocked);

  const subCardsHtml = subList.length
    ? `<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px; margin-top:10px;">
        ${subList.map((sub) => `
          <div style="padding:12px; border-radius:12px; background:rgba(255,255,255,0.03); border:1px solid rgba(212,175,55,0.22); display:flex; flex-direction:column; gap:8px;">
            <div style="width:100%; border-radius:8px; overflow:hidden; background:#0b0e14; padding:4px;">
              <img src="${esc(sub.art)}" alt="${esc(sub.name)}" style="width:100%; height:auto; max-height:360px; object-fit:contain; display:block; margin:0 auto; border-radius:6px;" />
            </div>
            <div style="font-weight:700; font-size:0.98rem;">${esc(sub.name)}</div>
            <div class="tile-sub" style="color:var(--text); line-height:1.45;">${esc(sub.blurb)}</div>
            ${!isLocked ? `<button type="button" class="btn" style="margin-top:auto; cursor:pointer;" onclick="selectSpeciesFromReader('${esc(sub.label)}', '${esc(sub.key)}');">Select ${esc(sub.name)}</button>` : ""}
          </div>
        `).join("")}
      </div>`
    : `<div class="tile-sub" style="color:var(--text); margin-top:6px;">Single-lineage species in 5.5e — no separate subspecies variants to split out.</div>`;

  return `
    <div style="position:fixed; inset:0; z-index:999; background:rgba(7,9,14,0.84); backdrop-filter:blur(6px); overflow-y:auto; padding:24px 16px;" onclick="closeSpeciesReader();">
      <div class="card" style="max-width:860px; margin:0 auto; padding:20px; border:1px solid rgba(212,175,55,0.35); background:#121620;" onclick="event.stopPropagation();">
        <div class="row" style="justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:14px;">
          <div>
            <div class="badge info" style="margin-bottom:6px;">5.5e Species Dossier</div>
            <h3 style="margin:0;">${esc(title)}</h3>
          </div>
          <button type="button" class="btn" style="cursor:pointer;" onclick="closeSpeciesReader();">Close</button>
        </div>
        <div style="width:100%; border-radius:12px; overflow:hidden; margin-bottom:14px; background:#0b0e14; padding:8px;">
          <img src="${esc(heroArt)}" alt="${esc(title)}" style="width:100%; height:auto; max-height:520px; object-fit:contain; display:block; margin:0 auto; border-radius:8px;" />
        </div>
        <p style="margin:0 0 12px; line-height:1.55;">${esc(blurb)}</p>
        <div class="row" style="gap:6px; flex-wrap:wrap; margin-bottom:16px;">
          <span class="badge">${esc(meta?.size_category || "Medium")}</span>
          <span class="badge">${esc(meta?.speed_ft || 30)} ft</span>
          ${traits.map((t) => `<span class="badge">${esc(t)}</span>`).join("")}
        </div>
        <div style="border-top:1px solid rgba(255,255,255,0.08); padding-top:14px;">
          <div class="row" style="justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <strong>Subspecies &amp; Lineages (${subList.length || 1})</strong>
            ${!isLocked ? `<button type="button" class="primary" style="cursor:pointer;" onclick="selectSpeciesFromReader('${esc(title)}');">Use ${esc(title)}</button>` : ""}
          </div>
          ${subCardsHtml}
        </div>
      </div>
    </div>
  `;
}

function openWorldReader(worldKey, title = "") {
  state.worldDetailKey = worldKey || title || null;
  if (title) state.worldDetailTitle = title;
  try {
    if (state.worldDetailKey) {
      window.history.replaceState(null, "", `#world=${encodeURIComponent(state.worldDetailKey)}`);
    }
  } catch (_err) {}
  render();
}

function closeWorldReader() {
  state.worldDetailKey = null;
  state.worldDetailTitle = "";
  try {
    if (window.location.hash && window.location.hash.startsWith("#world=")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  } catch (_err) {}
  render();
}

function renderWorldReaderOverlay() {
  if (!state.worldDetailKey) return "";
  const worlds = state.presets?.preset_worlds || [];
  const keyLower = String(state.worldDetailKey).toLowerCase();
  const isHomebrew = keyLower === "homebrew";
  const worldMeta = worlds.find(
    (w) => (w.world_key && String(w.world_key).toLowerCase() === keyLower)
      || (w.world_name && w.world_name.toLowerCase() === keyLower)
  );
  const title = state.worldDetailTitle || worldMeta?.world_name || (isHomebrew ? "Homebrew World" : state.worldDetailKey);
  const tags = isHomebrew
    ? (state.draftNew?.worldFlavors?.length ? state.draftNew.worldFlavors : ["homebrew", "dm-generated"])
    : (Array.isArray(worldMeta?.tone_tags_json) ? worldMeta.tone_tags_json : []);
  const summary = isHomebrew
    ? (state.draftNew?.homebrewSummary || "A bespoke setting shaped by your table's alliances, ruins, and factions.")
    : (worldMeta?.summary || "Established 5.5e campaign world rich with regional factions, ancient ruins, and competing agendas.");
  const isCustomHomebrew = Boolean(isHomebrew || worldMeta?.is_custom_homebrew);
  const isTalDorei = keyLower.includes("tal_dorei") || title.toLowerCase().includes("tal'dorei");
  const isExandria = keyLower.includes("exandria") || title.toLowerCase().includes("exandria");
  const isWildemount = keyLower.includes("wildemount") || title.toLowerCase().includes("wildemount");
  const editionLabel = isCustomHomebrew ? "Homebrew Edition · Dust Jacket" : "5.5e World Atlas · Dust Jacket";

  const aps = state.presets?.preset_adventure_paths || [];
  const drawerAps = isCustomHomebrew
    ? []
    : ((isTalDorei || isExandria || isWildemount)
        ? aps.filter((ap) => {
            const wk = String(ap.world_key || "").toLowerCase();
            const slug = String(ap.ap_key || "").toLowerCase();
            return wk === "exandria" || wk === "tal_dorei" || wk === "wildemount" || slug.includes("netherdeep") || slug.includes("wildemount") || slug.includes("tal_dorei");
          })
        : aps.filter((ap) => {
            const wk = String(ap.world_key || "").toLowerCase();
            const wn = String(ap.world_name || "").toLowerCase();
            const guess = title.toLowerCase().replace(/[^a-z0-9]+/g, "_");
            return (wk && (wk === keyLower || wk === guess)) || (wn && wn === title.toLowerCase());
          }));

  const apLinksHtml = isCustomHomebrew
    ? `<div class="tile-sub" style="color:var(--text);">Homebrew worlds do not attach preset Adventure Paths—adventures are DM-generated around your selected world themes.</div>`
    : (drawerAps.length
        ? `<div style="display:flex; flex-direction:column; gap:8px;">
            ${drawerAps.map((ap) => {
              const lvlText = ap.level_range || (ap.min_level && ap.max_level ? `Lv ${ap.min_level}–${ap.max_level}` : "");
              const apBlurb = ap.summary || ap.default_hook || "Campaign arc ready for 5.5e play.";
              return `
                <div style="padding:10px 12px; border-radius:10px; background:rgba(255,255,255,0.03); border:1px solid rgba(212,175,55,0.18);">
                  <div class="row" style="justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                    <button type="button" class="link-btn" style="font-weight:700; text-align:left;" onclick="event.stopPropagation(); closeWorldReader(); openApReader('${esc(ap.ap_key)}', '${esc(state.worldDetailKey)}', '${esc(title)}');">
                      ${esc(ap.ap_title)} →
                    </button>
                    <div class="row" style="gap:6px;">
                      ${lvlText ? `<span class="badge info">${esc(lvlText)}</span>` : ""}
                      <span class="badge ${ap.is_legacy_upscaled ? "warn" : "ok"}">${ap.is_legacy_upscaled ? "5.5e Upscaled" : "5.5e Ready"}</span>
                    </div>
                  </div>
                  <div class="tile-sub" style="color:var(--text); margin-top:6px; line-height:1.45;">${esc(apBlurb)}</div>
                </div>
              `;
            }).join("")}
          </div>`
        : `<div class="tile-sub" style="color:var(--text);">No preset Adventure Paths are tied to this world yet—use Open World / Sandbox for DM-generated hooks.</div>`);

  const expandWorldReaderBlurb = (rawText, worldKeyVal, titleVal, isHb) => {
    const base = String(rawText || "").trim();
    const key = `${worldKeyVal || ""} ${titleVal || ""}`.toLowerCase();
    if (isHb || key.includes("homebrew")) {
      const prefix = base || "A bespoke setting shaped by your table's alliances, ruins, and factions.";
      return `${prefix} Rival powers, shifting borders, and whispered relics give every frontier immediate stakes from session one. Whether you chase vault secrets or broker alliances, every choice echoes across the map.`;
    }
    if (key.includes("tal_dorei") || key.includes("tal'dorei")) {
      return "Verdant valleys, republic politics, and lingering draconic scars stretch across Emon, Whitestone, and the Ashkeeper Peaks. Years after the Chroma Conclave's fall, fragile treaties, old noble debts, and resurgent cults turn every road into a political or monster-hunting gamble. Arcane academies and Vestige rumors keep ambitions high from quiet border towns to the highest councils.";
    }
    if (key.includes("exandria")) {
      return "Character-driven high fantasy shaped by ancient calamities, shifting borders, arcane academies, and living pantheons. Across continents like Tal'Dorei, Wildemount, Issylra, and Marquet, mortal ambitions collide with lingering titan scars, residuum sites, and contested relics. Prime Deities and Betrayer whispers still tug at both kings and outcasts.";
    }
    if (key.includes("wildemount")) {
      return "Cold-war tension between the Dwendalian Empire and the Kryn Dynasty hangs over frozen crags, border fortresses, and bustling ports. Spies, Luxon beacons, and dunamancy experiments blur the line between peacekeepers and saboteurs. Out on the Menagerie Coast and Greying Wildlands, privateers and ruin-seekers carve out fortunes between empires.";
    }
    if (key.includes("dark_sun") || key.includes("athas")) {
      return "Brutal desert survival on a sun-scorched world where metal is rarer than blood and every drop of water is contested. Sorcerer-kings rule city-states from obsidian ziggurats while defilers ash the soil and psionics fill the silence left by dead gods. Survival here demands grit, rationing, and uneasy alliances.";
    }
    if (key.includes("ravenloft") || key.includes("barovia")) {
      return "Gothic horror domains ruled by tragic, monstrous darklords where mist seals the borders and escapes rarely stay permanent. Every lantern-lit village hides old bloodlines, paranoia, and bargains that cost more than gold. Hope survives as flickering candles pushed back by encroaching dread.";
    }
    if (key.includes("eberron")) {
      return "Magitech noir and post-war intrigue where lightning rails, airships, and dragonmarked houses power everyday civilization. Beneath the brass-and-lantern sheen of Sharn and Breland, treaty-breakers, warforged veterans, and espionage syndicates fight a quieter Second War. Cleverness and leverage often beat brute force.";
    }
    if (key.includes("greyhawk")) {
      return "Classic sword-and-sorcery fantasy across the Flanaess, where rival duchies, mercenaries, and independent city-states guard uneasy borders. Ancient tombs, archmage towers, and forgotten temples sit just beyond the trade lanes. Politics and dungeon-delving stay tightly braided from the Free City outward.";
    }
    if (key.includes("grim_hollow") || key.includes("etharis")) {
      return "Grim-dark survival across haunted moorlands and fractured principalities where transformations, curses, and moral compromises define the road. Institutions are brittle or corrupt, leaving ordinary folk to rely on hard-won steel and desperate oaths. Every victory leaves a mark on the people who survive it.";
    }
    if (key.includes("drakkenheim")) {
      return "A ruined gothic cathedral city haunted by haze, delerium mutations, and rival factions scrambling for control of the crater. Five major powers—from monastic orders to royal claimants—turn every street into a three-way standoff. Fortune and madness share the exact same fallout zone.";
    }
    const fallbackSentence = base || "An established 5.5e campaign world rich with regional factions, ancient ruins, and competing agendas.";
    return `${fallbackSentence} Rival powers, shifting borders, and whispered prophecies give your table immediate stakes from session one. Whether you chase vault secrets or broker alliances, every choice echoes across the map.`;
  };

  const jacketBlurb = expandWorldReaderBlurb(summary, state.worldDetailKey, title, isCustomHomebrew);

  const getLoreNotesHtml = () => {
    const blocks = [];
    const addBlock = (rows) => {
      blocks.push(`
        <div class="world-banner-lore" style="margin-top:14px; padding-top:14px; border-top:1px solid rgba(212,175,55,0.22); display:flex; flex-direction:column; gap:6px;">
          ${rows.map(([label, text]) => `<div><strong style="color:var(--text);">${label}:</strong> ${text}</div>`).join("")}
        </div>
      `);
    };

    if (isTalDorei) {
      addBlock([
        ["Landmarks &amp; Capitals", "Emon (Tal'Dorei Council), Whitestone (Sun Tree &amp; de Rolo keep), Westruun, Kraghammer, and the Ashkeeper Peaks."],
        ["Post-Conclave Era", "Rebuilding after the Chroma Conclave's devastation—political intrigue, faction treaties, and lingering draconic scars shape every border."],
        ["Magic &amp; Faith", "High fantasy with active arcane orders, residuum/vestige lore, and the Prime Deities alongside Betrayer whispers."]
      ]);
    } else if (isExandria) {
      addBlock([
        ["Continents &amp; Realms", "Tal'Dorei, Wildemount, Issylra, and Marquet—spanning republic councils, Dwendalian/Kryn borders, and ancient ruins."],
        ["Calamity Legacy", "Ages of titan warfare and arcane fallout left Vestiges of Divergence, residuum sites, and contested histories."],
        ["Pantheon &amp; Tone", "Character-driven high fantasy where Prime Deities, Betrayer Gods, and mortal factions collide."]
      ]);
    } else if (isWildemount) {
      addBlock([
        ["Regions &amp; Powers", "The Dwendalian Empire, Kryn Dynasty of Xhorhas, Menagerie Coast, and the Greying Wildlands."],
        ["Cold War &amp; Dunamis", "Fragile truces, espionage, and Luxon beacon magic fuel cross-border intrigue."],
        ["Frontier &amp; Relics", "Aeorian ruins, smugglers' coves, and border garrisons keep high-stakes arcs moving."]
      ]);
    } else if (keyLower.includes("dark_sun") || keyLower.includes("athas")) {
      addBlock([
        ["City-States &amp; Wastes", "Tyr, Balic, Urik, Nibenay, and the Silt Sea under a crimson blood-sun."],
        ["Defilers, Preservers &amp; Psionics", "Arcane magic drains life from the land if reckless, while psionics and elemental patrons anchor survival."],
        ["Scarcity Stakes", "Water, shade, and metal dictate alliances far more than noble titles."]
      ]);
    } else if (keyLower.includes("dragonlance") || keyLower.includes("krynn")) {
      addBlock([
        ["Realms &amp; Moons", "Solamnia, Ansalon, Ergoth, and the Tower of High Sorcery beneath Solinari, Lunitari, and Nuitari."],
        ["Mythic War Legacy", "Dragonarmies, knightly orders, and cataclysmic shifts turn ancient oaths into living tests."],
        ["Magic &amp; Faith", "High-stakes epic fantasy where faith, dragonlance lore, and mortal courage decide the era."]
      ]);
    } else if (keyLower.includes("drakkenheim")) {
      addBlock([
        ["Ruined Capital &amp; Crater", "Westemär's former jewel—clocktowers, cathedral districts, and the delerium-scarred crater at its heart."],
        ["Five-Faction Standoff", "The Hooded Lanterns, Silver Order, Followers of the Falling Fire, Academy, and royal claimants vie for control."],
        ["Haze &amp; Fallout", "Contamination, mutation, and urban scavenging reward caution and sharp faction leverage."]
      ]);
    } else if (keyLower.includes("dark_sun") || keyLower.includes("athas") || keyLower.includes("tyr")) {
      addBlock([
        ["Silt Sea &amp; City-States", "Tyr, Urik, Nibenay, and sun-scorched wastes where water and steel are rarer than blood."],
        ["Defiling &amp; Psionics", "Defiler magic drains life from the land while preservers and psionicists operate under scrutiny."],
        ["Arena &amp; Survival", "Rationing, heat strain, and gladiator standing shape every expedition."]
      ]);
    } else if (keyLower.includes("exandria") || keyLower.includes("tal_dorei") || keyLower.includes("wildemount")) {
      addBlock([
        ["Continents &amp; Borders", "Emon, Whitestone, Rexxentrum, Rosohna, and the Menagerie Coast under cold-war tension."],
        ["Factions &amp; Rivals", "Cobalt Soul, Cerberus Assembly, Kryn Dynasty, and competing adventuring parties."],
        ["Relics &amp; Anomalies", "Vestiges of Divergence, Luxon beacons, and ruidium threats anchor long arcs."]
      ]);
    } else if (keyLower.includes("radiant_citadel")) {
      addBlock([
        ["Concord Jewels", "Sanctuary spires and portal jewels linking the Citadel to diverse civilizations."],
        ["Civilization Standing", "Diplomatic trust, festival patronage, and anthology hooks drive safe passage."]
      ]);
    } else if (keyLower.includes("eberron")) {
      addBlock([
        ["Metropolis &amp; Nations", "Sharn, Breland, Aundair, Thrane, Karrnath, and the Mournland's haunted border."],
        ["Dragonmarks &amp; Noir", "Guild syndicates, lightning rails, airships, and espionage turn every treaty into a chess match."],
        ["Post-War Identity", "Warforged autonomy, arcane industry, and quiet Second War plots define the mood."]
      ]);
    } else if (keyLower.includes("forgotten_realms") || keyLower.includes("faerun")) {
      addBlock([
        ["Heartlands &amp; Coast", "Waterdeep, Baldur's Gate, Neverwinter, Icewind Dale, and the Dalelands."],
        ["Factions &amp; Guilds", "Harpers, Zhentarim, Lords' Alliance, Emerald Enclave, and ancient Netherese/draconic vaults."],
        ["Classic 5.5e Scope", "Accessible high fantasy that moves seamlessly from tavern bounties to planar crises."]
      ]);
    } else if (keyLower.includes("greyhawk")) {
      addBlock([
        ["Flanaess &amp; Free City", "Independent city-states, Furyondy, Veluna, Iuz's borders, and ancient ruin-haunted riverlands."],
        ["Archmages &amp; Vaults", "Classic sword-and-sorcery dungeon crawls intertwined with cold-war court politics."],
        ["Old-School Edge", "Rougher borders, mercenary charters, and forgotten temples reward clever scouting."]
      ]);
    } else if (keyLower.includes("grim_hollow") || keyLower.includes("etharis")) {
      addBlock([
        ["Principalities &amp; Moors", "Bürach, Ostoya, Altenberg, and weathered borderlands under heavy ash skies."],
        ["Transformations &amp; Curses", "Seraphic, fiendish, undead, and aberrant paths carry real narrative and moral weight."],
        ["Grim-Dark Tone", "Fragile institutions and hard bargains make every safe hearth feel earned."]
      ]);
    } else if (keyLower.includes("humblewood")) {
      addBlock([
        ["Canopy &amp; Burrows", "Alderheart, the Mokena Wilds, and sunlit boughs shared by birdfolk and humblefolk."],
        ["Scorched Grove &amp; Factions", "Wildfire unrest, Council politics, and Amaranthine currents shape local expeditions."],
        ["Woodland Tone", "Warm, fable-rich adventure with sharp stakes beneath a cozy canopy."]
      ]);
    } else if (keyLower.includes("planescape") || keyLower.includes("sigil")) {
      addBlock([
        ["City of Doors &amp; Spire", "Sigil atop the Infinite Spire, the Outlands gate-towns, and the Great Wheel beyond."],
        ["Factions &amp; Philosophy", "Belief shapes reality—ideological sects clash in alleys, portals, and astral markets."],
        ["Planar Stakes", "Keys, rifts, and multiversal bargains turn a single doorway into a new world."]
      ]);
    } else if (keyLower.includes("ravenloft") || keyLower.includes("barovia")) {
      addBlock([
        ["Domains &amp; Mists", "Barovia, Darkon, Falkovnia, Lamordia, and fog-locked borders that shift without warning."],
        ["Darklords &amp; Bloodlines", "Tragic tyrants, cursed relics, and claustrophobic mysteries test trust at every turn."],
        ["Gothic Tone", "Candlelight survival, folklore dread, and consequences that linger past dawn."]
      ]);
    } else if (keyLower.includes("spelljammer") || keyLower.includes("wildspace")) {
      addBlock([
        ["Wildspace &amp; Astral Sea", "Helm-driven ships, rock-of-bral hubs, living asteroids, and glowing nebulae."],
        ["Air &amp; Gravity Rules", "Pocket atmospheres, ship-to-ship boarding, and star-chart navigation drive exploration."],
        ["Swashbuckling Scope", "High-altitude corsairs, ancient ruins, and cosmic trade routes."]
      ]);
    } else if (keyLower.includes("aetheris")) {
      addBlock([
        ["Spires &amp; Sky-Rails", "High-altitude terminals, brass-ribbed viaducts, and clockwork observatories anchored above cloud seas."],
        ["Patent-Houses &amp; Couriers", "Gilded consortia, vault-brokers, and phantom messengers trade leverage in every terminal."],
        ["Wards &amp; Intrigue", "Resonant conduits, ciphered contracts, and misfired wards turn every heist into a sky-wide crisis."]
      ]);
    } else if (isCustomHomebrew) {
      const worldTags = Array.isArray(worldMeta?.tone_tags_json) && worldMeta.tone_tags_json.length
        ? worldMeta.tone_tags_json.join(", ")
        : "arcana, frontier intrigue, and shifting alliances";
      addBlock([
        ["Landmarks &amp; Frontiers", `Border settlements, ruined sanctuaries, and contested trade routes shaped by ${esc(worldTags)}.`],
        ["Factions &amp; Power", "Rival guilds, local councils, and secret orders compete for leverage across shifting borders."],
        ["Magic &amp; Tone", `Living relics, regional rumors, and high-stakes alliances steeped in ${esc(worldTags)}.`]
      ]);
    } else {
      addBlock([
        ["Regional Stakes", "Competing factions, border disputes, and frontier ruins anchor early hooks."],
        ["Arcane &amp; Mythic Tone", "Built for 5.5e play with adaptable pacing from local mysteries to world-shaping arcs."]
      ]);
    }

    return blocks.join("");
  };
  const loreNotesHtml = getLoreNotesHtml();

  const isSelected = isHomebrew
    ? Boolean(state.draftNew?.isHomebrew)
    : (!state.draftNew?.isHomebrew && state.draftNew?.worldSelection === title);

  return `
    <div style="position:fixed; inset:0; z-index:998; background:rgba(7,9,14,0.82); backdrop-filter:blur(6px); overflow-y:auto; padding:24px 16px;" onclick="closeWorldReader();">
      <div class="card" style="max-width:780px; margin:24px auto; padding:0; overflow:hidden; border-left:4px solid var(--accent); background:linear-gradient(180deg, rgba(26,30,41,0.99), rgba(13,16,23,1)); box-shadow:0 24px 60px rgba(0,0,0,0.65);" onclick="event.stopPropagation();">
        ${renderWorldHeroArt(state.worldDetailKey, title)}
        <div style="padding:22px 24px;">
          <div class="row" style="justify-content:space-between; align-items:flex-start; gap:12px;">
            <div>
              <div class="tile-sub" style="letter-spacing:0.14em; text-transform:uppercase; font-size:0.72rem; color:var(--accent);">${esc(editionLabel)}</div>
              <h2 style="font-family:'Cinzel',Georgia,serif; margin:4px 0 0; font-size:1.45rem;">${esc(title)}</h2>
            </div>
            <button type="button" class="filter-chip active" onclick="closeWorldReader();">← Back to Worlds</button>
          </div>
          <div class="row" style="gap:6px; margin-top:12px; flex-wrap:wrap;">
            ${tags.map((t) => `<span class="badge info">${esc(t)}</span>`).join("")}
          </div>
          <div style="margin-top:14px; font-style:italic; line-height:1.65; color:var(--text);">“${esc(jacketBlurb)}”</div>
          ${loreNotesHtml}
          <div style="margin-top:16px; padding-top:14px; border-top:1px solid rgba(212,175,55,0.22);">
            <div style="font-family:'Cinzel',Georgia,serif; font-size:0.86rem; letter-spacing:0.06em; text-transform:uppercase; color:var(--accent); margin-bottom:8px;">Inside This World</div>
            ${apLinksHtml}
          </div>
          <div class="row" style="justify-content:space-between; align-items:center; gap:10px; margin-top:22px; padding-top:14px; border-top:1px solid rgba(148,163,184,0.18); flex-wrap:wrap;">
            <button type="button" onclick="closeWorldReader();">Keep Browsing Worlds</button>
            <button type="button" class="primary" onclick="onNewWorldChange('${isHomebrew ? "__homebrew__" : esc(title)}'); closeWorldReader();">${isSelected ? "Selected for Campaign ✓" : "Select This World"}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderApReaderOverlay() {
  if (!state.apDetailKey) return "";
  const aps = state.presets?.preset_adventure_paths || [];
  const ap = aps.find((a) => a.ap_key === state.apDetailKey);
  if (!ap) return "";
  const tags = Array.isArray(ap.theme_tags_json) ? ap.theme_tags_json : [];
  const lvlText = ap.level_range || (ap.min_level && ap.max_level ? `Lv ${ap.min_level}–${ap.max_level}` : "5.5e Campaign");
  const worldLabel = ap.world_name || (ap.world_key ? ap.world_key.replace(/_/g, " ") : "Multi-World");
  const isSelected = state.draftNew?.adventurePathKey === ap.ap_key;
  const backLabel = state.apReturnWorldTitle
    ? `← Back to ${state.apReturnWorldTitle}`
    : (worldLabel ? `← Back to ${worldLabel}` : "← Back to World");

  return `
    <div style="position:fixed; inset:0; z-index:999; background:rgba(7,9,14,0.82); backdrop-filter:blur(6px); overflow-y:auto; padding:24px 16px;" onclick="closeApReader();">
      <div class="card" style="max-width:760px; margin:24px auto; padding:0; overflow:hidden; border-left:4px solid var(--accent); background:linear-gradient(180deg, rgba(26,30,41,0.99), rgba(13,16,23,1)); box-shadow:0 24px 60px rgba(0,0,0,0.65);" onclick="event.stopPropagation();">
        ${renderWorldHeroArt(ap.world_key || ap.ap_title, ap.ap_title)}
        <div style="padding:22px 24px;">
          <div class="row" style="justify-content:space-between; align-items:flex-start; gap:12px;">
            <div>
              <div class="tile-sub" style="letter-spacing:0.14em; text-transform:uppercase; font-size:0.72rem; color:var(--accent);">Adventure Path Dossier · ${esc(worldLabel)}</div>
              <h2 style="font-family:'Cinzel',Georgia,serif; margin:4px 0 0; font-size:1.45rem;">${esc(ap.ap_title)}</h2>
            </div>
            <button type="button" class="filter-chip active" onclick="closeApReader();">${esc(backLabel)}</button>
          </div>
          <div class="row" style="gap:6px; margin-top:12px; flex-wrap:wrap;">
            <span class="badge info">${esc(lvlText)}</span>
            <span class="badge ${ap.is_legacy_upscaled ? "warn" : "ok"}">${ap.is_legacy_upscaled ? "5.5e Upscaled" : "5.5e Ready"}</span>
            ${tags.map((t) => `<span class="badge">${esc(t)}</span>`).join("")}
          </div>
          ${ap.summary ? `<div style="margin-top:14px; font-style:italic; line-height:1.65; color:var(--text);">“${esc(ap.summary)}”</div>` : ""}
          ${ap.default_hook ? `
            <div style="margin-top:16px; padding-top:14px; border-top:1px solid rgba(212,175,55,0.22);">
              <div class="tile-sub" style="letter-spacing:0.1em; text-transform:uppercase; font-size:0.72rem; color:var(--accent);">Opening Hook</div>
              <div style="margin-top:6px; line-height:1.6;">${esc(ap.default_hook)}</div>
            </div>
          ` : ""}
          <div class="row" style="justify-content:space-between; align-items:center; gap:10px; margin-top:22px; padding-top:14px; border-top:1px solid rgba(148,163,184,0.18); flex-wrap:wrap;">
            <button type="button" onclick="closeApReader();">${esc(backLabel)}</button>
            <button type="button" class="primary" onclick="onNewApChange('${esc(ap.ap_key)}'); closeApReader();">${isSelected ? "Selected for Campaign ✓" : "Select This Adventure Path"}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderEntityPopup() {
  const pop = state.popupEntity;
  const d = state.detail;
  if (!pop || !d) return "";
  const c = d.campaign || {};
  const ws = d.world_state || {};
  const closeFn = "state.popupEntity=null; render();";

  const backBtn = (returnTo) => {
    if (!returnTo) return "";
    const retLabel = returnTo.label || "Back";
    const retObj = esc(JSON.stringify({ type: returnTo.type, id: returnTo.id, name: returnTo.name, returnTab: returnTo.returnTab, returnTo: null }));
    return `<button type="button" class="filter-chip active" onclick="state.popupEntity=${retObj}; render();">← Back to ${esc(retLabel)}</button>`;
  };

  if (pop.type === "location") {
    const loc = (d.locations || []).find((l) => l.id === pop.id);
    if (!loc) return "";
    const locShops = (d.shops || []).filter((s) => s.location_id === loc.id || (s.location_name && loc.name && s.location_name.toLowerCase() === loc.name.toLowerCase()));
    const locNpcs = (d.npcs || []).filter((n) => n.location_id === loc.id || (n.current_location_name && loc.name && n.current_location_name.toLowerCase() === loc.name.toLowerCase()));
    const locClocks = (d.quests_or_clocks || []).filter((q) => {
      const hay = `${q.title || ""} ${q.notes || ""}`.toLowerCase();
      const locTokens = String(loc.name || "").toLowerCase().split(/\s+/).filter((t) => t.length >= 5);
      return locTokens.some((tok) => hay.includes(tok));
    });
    const isCurrentLoc = (ws.current_location_id && ws.current_location_id === loc.id)
      || (ws.current_location_name && loc.name && ws.current_location_name.toLowerCase() === loc.name.toLowerCase());
    const locReturn = JSON.stringify({ type: "location", id: loc.id, label: loc.name }).replace(/"/g, "&quot;");
    return `
      <div style="position:fixed; inset:0; z-index:997; background:rgba(7,9,14,0.82); backdrop-filter:blur(6px); overflow-y:auto; padding:24px 16px;" onclick="${closeFn}">
        <div class="card" style="max-width:720px; margin:24px auto; border:1px solid var(--accent, #c99b4e); background:#111622;" onclick="event.stopPropagation();">
          <div class="row" style="align-items:flex-start; justify-content:space-between; gap:14px;">
            <div class="row" style="align-items:center; gap:12px;">
              
              <div>
                <h3 style="margin:0;">${esc(loc.name)}</h3>
                <div class="choice-tags" style="margin-top:6px;">
                  <span class="badge">${esc(loc.location_type || "location")}</span>
                  ${isCurrentLoc ? '<span class="badge ok">Current Location</span>' : ""}
                  <span class="badge">${esc(loc.image_status)}</span>
                </div>
              </div>
            </div>
            <div class="row" style="gap:8px; align-items:center;">
              ${backBtn(pop.returnTo)}
              ${!pop.returnTo && pop.returnTab ? `<button type="button" class="filter-chip active" onclick="state.popupEntity=null; state.activeTab='${esc(pop.returnTab)}'; render();">← Back to ${pop.returnTab === "quests" ? "Quests & Clocks" : "Factions"}</button>` : ""}
              <button type="button" class="link-btn" onclick="${closeFn}">✕ Close</button>
            </div>
          </div>

          ${renderDossierArt(loc.image_url, loc.name, "landscape", loc.image_key || "")}
          <div class="row" style="gap:10px; flex-wrap:wrap; margin-top:14px; padding:10px 12px; border-radius:8px; background:rgba(15,23,42,0.55); border:1px solid rgba(148,163,184,0.16); font-size:0.84rem;">
            <span><strong>Setting:</strong> ${esc(c.setting_name || "Homebrew")}</span>
            <span>·</span>
            <span><strong>Day ${esc(ws.in_game_day || 1)}</strong> (${esc(ws.in_game_time || "Morning")})</span>
            <span>·</span>
            <span><strong>Weather:</strong> ${esc(ws.weather || "Clear")}</span>
            <span>·</span>
            <span><strong>Presence:</strong> ${locNpcs.length} NPC${locNpcs.length === 1 ? "" : "s"}, ${locShops.length} Shop${locShops.length === 1 ? "" : "s"}</span>
          </div>

          <div style="margin-top:14px;">
            <div class="tile-sub" style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--accent); font-weight:700;">Location Overview</div>
            <div class="dossier-prose" style="margin-top:4px; line-height:1.65; color:var(--text);">${esc(loc.summary || loc.notes || "No summary recorded yet.")}</div>
          </div>

          ${loc.notes && String(loc.notes).trim() !== String(loc.summary || loc.notes).trim() ? `
            <div style="margin-top:12px; padding-top:10px; border-top:1px solid rgba(148,163,184,0.14);">
              <div class="tile-sub" style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--accent); font-weight:700;">Field Notes &amp; Hazards</div>
              <div class="tile-sub dossier-prose" style="margin-top:4px; line-height:1.55;">${esc(loc.notes)}</div>
            </div>
          ` : ""}

          ${locClocks.length ? `
            <div style="margin-top:12px; padding-top:10px; border-top:1px solid rgba(148,163,184,0.14);">
              <div class="tile-sub" style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:#7dd3fc; font-weight:700;">Active Threads &amp; Clocks (${locClocks.length})</div>
              <div style="margin-top:6px;">
                ${locClocks.map((q) => `
                  <div class="row" style="justify-content:space-between; align-items:center; gap:8px; padding:4px 0;">
                    <button type="button" class="link-btn" style="color:#7dd3fc;" onclick="state.popupEntity=null; state.questReturnTab='locations'; state.focusQuestId='${esc(q.id)}'; state.activeTab='quests'; render();">${esc(q.title)}</button>
                    <span class="badge">${esc(q.progress_current ?? 0)}/${esc(q.progress_max ?? 1)} · ${esc(q.status || "active")}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}

          ${locNpcs.length ? `
            <div style="margin-top:14px; padding-top:12px; border-top:1px solid rgba(148,163,184,0.18);">
              <div class="tile-sub" style="font-weight:700; margin-bottom:6px; color:var(--accent);">NPCs Here (${locNpcs.length})</div>
              <div class="row" style="gap:8px; flex-wrap:wrap;">
                ${locNpcs.map((n) => `
                  <div class="card" style="padding:8px 12px; cursor:pointer; margin:0; flex:1; min-width:200px;" onclick="state.popupEntity={type:'npc',id:'${esc(n.id)}',returnTo:${locReturn}}; render();">
                    <div style="font-weight:700; font-size:0.9rem;">${esc(n.name)}</div>
                    <div class="tile-sub" style="font-size:0.78rem;">${esc(n.role_or_title || n.relationship_status || "NPC")} · Trust ${esc(n.trust_score ?? 0)}</div>
                    ${renderNpcStatus(n)}
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}
          ${locShops.length ? `
            <div style="margin-top:14px; padding-top:12px; border-top:1px solid rgba(148,163,184,0.18);">
              <div class="tile-sub" style="font-weight:700; margin-bottom:6px; color:var(--accent);">Shops Here (${locShops.length})</div>
              <div class="row" style="gap:8px; flex-wrap:wrap;">
                ${locShops.map((s) => `
                  <div class="card" style="padding:8px 12px; cursor:pointer; margin:0; flex:1; min-width:200px;" onclick="state.popupEntity={type:'shop',id:'${esc(s.id)}',returnTo:${locReturn}}; render();">
                    <div style="font-weight:700; font-size:0.9rem;">${esc(s.shop_name)}</div>
                    <div class="tile-sub" style="font-size:0.78rem;">${Array.isArray(s.stock_json) ? s.stock_json.length : 0} items${s.hours_or_notes ? ` · ${esc(s.hours_or_notes)}` : ""}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  if (pop.type === "npc") {
    const npc = (d.npcs || []).find((n) => n.id === pop.id);
    if (!npc) return "";
    const details = Array.isArray(npc.learned_details_json) ? npc.learned_details_json : [];
    const directoryRow = getNpcDirectoryModel(d).rows.find(row => row.id === String(npc.id));
    const ownedShops = (d.shops || []).filter((s) => s.owner_npc_id === npc.id);
    const homeLoc = (d.locations || []).find((l) => l.id === npc.location_id || (l.name && npc.current_location_name && l.name.toLowerCase() === npc.current_location_name.toLowerCase()));
    const npcReturn = JSON.stringify({ type: "npc", id: npc.id, label: npc.name }).replace(/"/g, "&quot;");
    const trustScore = Number(npc.trust_score ?? 0);
    const clampedTrust = Math.max(-5, Math.min(5, trustScore));
    const trustPct = ((clampedTrust + 5) / 10) * 100;
    const trustColor = clampedTrust <= -3 ? "#ef4444" : (clampedTrust < 0 ? "#f97316" : (clampedTrust >= 3 ? "#22c55e" : (clampedTrust > 0 ? "#4ade80" : "#eab308")));
    const controlLabel = npc.control_type === "organic_npc" || !npc.control_type ? "Organic NPC" : String(npc.control_type).replace(/_/g, " ");
    return `
      <div style="position:fixed; inset:0; z-index:997; background:rgba(7,9,14,0.82); backdrop-filter:blur(6px); overflow-y:auto; padding:24px 16px;" onclick="${closeFn}">
        <div class="card" style="max-width:720px; margin:24px auto; border:1px solid var(--accent, #c99b4e); background:#111622;" onclick="event.stopPropagation();">
          <div class="row" style="align-items:flex-start; justify-content:space-between; gap:14px;">
            <div class="row" style="align-items:center; gap:12px;">
              
              <div>
                <h3 style="margin:0;">${esc(npc.name)}</h3>
                <div class="choice-tags" style="margin-top:6px;">
                  ${npc.role_or_title ? `<span class="badge">${esc(npc.role_or_title)}</span>` : ""}
                  <span class="badge">${esc(npc.relationship_status)}</span>
                  <span class="badge">${esc(controlLabel)}</span>
                </div>
                ${renderNpcStatus(npc)}
                ${directoryRow ? renderNpcDirectoryBadges(directoryRow) + renderNpcKnownFactions(directoryRow) : ""}
              </div>
            </div>
            <div class="row" style="gap:8px; align-items:center;">
              ${backBtn(pop.returnTo)}
              <button type="button" class="link-btn" onclick="${closeFn}">✕ Close</button>
            </div>
          </div>

          ${renderDossierArt(npc.image_url, npc.name, "portrait", npc.image_key || "")}
          <div class="row" style="gap:10px; flex-wrap:wrap; margin-top:14px; padding:10px 12px; border-radius:8px; background:rgba(15,23,42,0.55); border:1px solid rgba(148,163,184,0.16); font-size:0.84rem;">
            <span><strong>Location:</strong> ${homeLoc ? `<button type="button" class="link-btn" onclick="state.popupEntity={type:'location',id:'${esc(homeLoc.id)}',returnTo:${npcReturn}}; render();">${esc(homeLoc.name)} →</button>` : esc(npc.current_location_name || "Unknown")}</span>
            <span>·</span>
            <span><strong>Companion:</strong> ${npc.is_companion ? `Yes (${esc(npc.companion_status || "traveling")})` : "No"}</span>
            <span>·</span>
            <span><strong>Shops Owned:</strong> ${ownedShops.length}</span>
          </div>

          <div style="margin-top:14px;">
            <div class="row" style="justify-content:space-between; align-items:center; font-size:0.82rem;">
              <span style="font-weight:700; color:var(--accent); text-transform:uppercase; letter-spacing:0.08em; font-size:0.74rem;">Rapport &amp; Trust Meter</span>
              <span><strong>${esc(trustScore >= 0 ? `+${trustScore}` : trustScore)}</strong> · ${esc(npc.relationship_status || "neutral")}</span>
            </div>
            <div style="position:relative; height:9px; border-radius:999px; background:rgba(148,163,184,0.22); overflow:hidden; margin-top:6px;">
              <div style="position:absolute; left:0; top:0; bottom:0; width:${trustPct}%; background:${trustColor}; border-radius:999px;"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--muted); margin-top:3px;">
              <span>Wary</span>
              <span>Neutral</span>
              <span>Trusted</span>
            </div>
          </div>

          ${npc.notes ? `
            <div style="margin-top:14px; padding-top:10px; border-top:1px solid rgba(148,163,184,0.14);">
              <div class="tile-sub" style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--accent); font-weight:700;">Character Notes</div>
              <div class="dossier-prose" style="margin-top:4px; line-height:1.6; color:var(--text);">${esc(npc.notes)}</div>
            </div>
          ` : ""}

          ${details.length ? `
            <div style="margin-top:12px; padding-top:10px; border-top:1px solid rgba(148,163,184,0.14);">
              <div class="tile-sub" style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--accent); font-weight:700;">Learned Details</div>
              <ul style="margin:6px 0 0 18px; padding:0;">${details.map((item) => `<li class="tile-sub" style="margin-bottom:3px;">${esc(item)}</li>`).join("")}</ul>
            </div>
          ` : ""}

          ${ownedShops.length ? `
            <div style="margin-top:14px; padding-top:12px; border-top:1px solid rgba(148,163,184,0.18);">
              <div class="tile-sub" style="font-weight:700; margin-bottom:6px; color:var(--accent);">Shops Owned (${ownedShops.length})</div>
              <div class="row" style="gap:8px; flex-wrap:wrap;">
                ${ownedShops.map((s) => `
                  <div class="card" style="padding:8px 12px; cursor:pointer; margin:0; flex:1; min-width:200px;" onclick="state.popupEntity={type:'shop',id:'${esc(s.id)}',returnTo:${npcReturn}}; render();">
                    <div style="font-weight:700; font-size:0.9rem;">${esc(s.shop_name)}</div>
                    <div class="tile-sub" style="font-size:0.78rem;">${Array.isArray(s.stock_json) ? s.stock_json.length : 0} items</div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  if (pop.type === "shop") {
    const sh = (d.shops || []).find((s) => s.id === pop.id);
    if (!sh) return "";
    const npcById = new Map((d.npcs || []).map((n) => [n.id, n]));
    const owner = sh.owner_npc_id ? npcById.get(sh.owner_npc_id) : null;
    const ownerLabel = owner?.name || (sh.owner_npc_id ? "Not yet introduced" : (sh.owner_name || "Unassigned"));
    const ownerRole = owner?.role_or_title || (sh.owner_npc_id ? "" : (sh.owner_role || ""));
    const stock = Array.isArray(sh.stock_json) ? sh.stock_json : [];
    const categories = ["All", ...Array.from(new Set(stock.map(merchantStockCategory))).sort()];
    const categoryFilter = categories.includes(pop.stockCategory) ? pop.stockCategory : "All";
    const searchTerm = String(pop.stockSearch || "").trim().toLowerCase();
    const matchingStock = stock.filter(item => (categoryFilter === "All" || merchantStockCategory(item) === categoryFilter) && (!searchTerm || [typeof item === "string" ? item : item?.name || item?.item_name, item?.notes, merchantStockCategory(item), merchantStockPrice(item)].some(v => String(v || "").toLowerCase().includes(searchTerm))));
    const groupedStock = Array.from(new Set(matchingStock.map(merchantStockCategory))).sort().map(category=>[category,matchingStock.filter(item=>merchantStockCategory(item)===category)]);
    const shopLoc = (d.locations || []).find((l) => l.id === sh.location_id || (l.name && sh.location_name && l.name.toLowerCase() === sh.location_name.toLowerCase()));
    const shopReturn = JSON.stringify({ type: "shop", id: sh.id, label: sh.shop_name }).replace(/"/g, "&quot;");
    return `
      <div style="position:fixed; inset:0; z-index:997; background:rgba(7,9,14,0.82); backdrop-filter:blur(6px); overflow-y:auto; padding:24px 16px;" onclick="${closeFn}">
        <div class="card" style="max-width:680px; margin:24px auto; border:1px solid var(--accent, #c99b4e); background:#111622;" onclick="event.stopPropagation();">
          <div class="row" style="align-items:flex-start; justify-content:space-between; gap:14px;">
            <div class="row" style="align-items:center; gap:12px;">
              
              <div>
                <h3 style="margin:0;">${esc(sh.shop_name)}</h3>
                <div class="choice-tags" style="margin-top:6px;">
                  <span class="badge">${stock.length} cataloged · ${merchantStockCount(stock)} in stock</span>
                </div>
              </div>
            </div>
            <div class="row" style="gap:8px; align-items:center;">
              ${backBtn(pop.returnTo)}
              <button type="button" class="link-btn" onclick="${closeFn}">✕ Close</button>
            </div>
          </div>
          ${renderDossierArt(sh.image_url, sh.shop_name, "portrait", sh.image_key || "")}
          <div class="row" style="gap:10px; flex-wrap:wrap; margin-top:14px; padding:10px 12px; border-radius:8px; background:rgba(15,23,42,0.55); border:1px solid rgba(148,163,184,0.16); font-size:0.84rem;">
            <span><strong>Location:</strong> ${shopLoc ? `<button type="button" class="link-btn" onclick="state.popupEntity={type:'location',id:'${esc(shopLoc.id)}',returnTo:${shopReturn}}; render();">${esc(shopLoc.name)} →</button>` : esc(sh.location_name || "Unknown")}</span>
            <span>·</span>
            <span><strong>Owner:</strong> ${owner
              ? `<button type="button" class="link-btn" onclick="state.popupEntity={type:'npc',id:'${esc(owner.id)}',returnTo:${shopReturn}}; render();"><strong>${esc(ownerLabel)}</strong>${ownerRole ? ` (${esc(ownerRole)})` : ""} →</button>`
              : `<strong>${esc(ownerLabel)}</strong>${ownerRole ? ` (${esc(ownerRole)})` : ""}`}</span>
            ${sh.hours_or_notes ? `<span>·</span><span><strong>Hours:</strong> ${esc(sh.hours_or_notes)}</span>` : ""}
          </div>

          <div style="margin-top:14px;">
            <div class="tile-sub" style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--accent); font-weight:700;">Merchant Ledger (CP / SP / GP Only)</div>
            ${stock.length ? `
              <form style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin:10px 0;" onsubmit="event.preventDefault(); state.popupEntity.stockSearch=this.elements.query.value; render();">
                <input name="query" aria-label="Search merchant goods" placeholder="Search goods…" style="flex:1; min-width:150px;" value="${esc(pop.stockSearch || "")}">
                <button type="submit">Search</button>
                ${searchTerm ? `<button type="button" onclick="state.popupEntity.stockSearch=''; render();">Clear</button>` : ""}
              </form>
              <div class="row" style="gap:6px; flex-wrap:wrap; margin:8px 0;">
                <label for="shop-stock-category">Category</label>
                <select id="shop-stock-category" onchange="state.popupEntity.stockCategory=this.value; render();" style="flex:1; min-width:140px;">
                  ${categories.map(c => `<option value="${esc(c)}" ${c===categoryFilter?"selected":""}>${esc(c)}${c==="All"?"": " ("+stock.filter(i=>merchantStockCategory(i)===c).length+")"}</option>`).join("")}
                </select>
              </div>
              <div class="tile-sub" style="margin-bottom:6px;">${matchingStock.length} of ${stock.length} goods</div>
              ${groupedStock.length ? groupedStock.map(([category,items]) => `
                <div style="margin-top:12px;">
                  <h4 style="margin:0 0 6px; color:var(--accent); font-size:.82rem;">${esc(category)}</h4>
                  <div style="display:flex; flex-direction:column; gap:5px;">
                    ${items.map(item => {
                      const name=typeof item==="string" ? item : (item.name||item.item_name||"Item");
                      const qty=merchantStockQuantity(item);
                      const soldOut=qty===0;
                      return `<div class="row" data-shop-stock-row="true" style="justify-content:space-between; align-items:center; gap:10px; padding:8px 10px; border-radius:6px; background:rgba(15,23,42,0.4); border:1px solid rgba(148,163,184,0.12);">
                        <div style="min-width:0; flex:1;">
                          <div style="font-weight:600; font-size:0.9rem; overflow-wrap:anywhere;">${esc(name)}</div>
                          ${item?.notes ? `<div class="tile-sub" style="font-size:0.78rem; margin-top:2px;">${esc(item.notes)}</div>` : ""}
                          <div class="tile-sub" style="margin-top:3px; color:${soldOut?"#fca5a5":"var(--muted,#94a3b8)"};">${soldOut?"Sold out":qty===null?"Quantity unrecorded":esc(qty)+" available"}</div>
                        </div>
                        <span class="badge" style="flex-shrink:0;">${esc(merchantStockPrice(item))}</span>
                      </div>`;
                    }).join("")}
                  </div>
                </div>
              `).join("") : '<div class="empty">No goods match your search.</div>'}
            ` : '<div class="tile-sub" style="margin-top:6px;">No shop stock recorded yet.</div>'}
          </div>

          ${sh.notes ? `
            <div style="margin-top:14px; padding-top:10px; border-top:1px solid rgba(148,163,184,0.14);">
              <div class="tile-sub" style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--accent); font-weight:700;">Shop Notes</div>
              <div class="dossier-prose" style="margin-top:4px; line-height:1.6; color:var(--text);">${esc(sh.notes)}</div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  if (pop.type === "faction") {
    const factions = Array.isArray(ws.faction_state_json) ? ws.faction_state_json : [];
    const targetName = String(pop.name || "").trim();
    const factionObj = factions.find((f) => {
      const fn = typeof f === "string" ? f : (f.name || f.faction || "");
      return fn.toLowerCase() === targetName.toLowerCase();
    });
    const fName = factionObj
      ? (typeof factionObj === "string" ? factionObj : (factionObj.name || factionObj.faction || targetName))
      : (targetName || "Faction");
    const fStanding = (factionObj && typeof factionObj !== "string") ? (factionObj.standing || factionObj.status || "Neutral") : "Neutral";
    const fNotes = factionDescription(factionObj);
    const sLower = String(fStanding).toLowerCase();
    let pos = 50;
    let color = "#eab308";
    if (sLower.includes("hostil") || sLower.includes("enemy") || sLower.includes("war")) {
      pos = 14; color = "#ef4444";
    } else if (sLower.includes("friend") || sLower.includes("allied") || sLower.includes("honored")) {
      pos = 86; color = "#22c55e";
    } else if (sLower.includes("cautio") || sLower.includes("wary") || sLower.includes("unfriendly")) {
      pos = 32; color = "#f97316";
    }
    const questIds = new Set(Array.isArray(factionObj?.known_quest_ids) ? factionObj.known_quest_ids.map(String) : []);
    const relatedClocks = (d.quests_or_clocks || []).filter(q => questIds.has(String(q.id)) && questArchiveBucket(q) === "active");
    const archivedRelated = (d.quests_or_clocks || []).filter(q => questIds.has(String(q.id)) && questArchiveBucket(q) !== "active");
    const relatedNpcs = knownFactionContacts(factionObj, d.npcs);
    const facReturn = esc(JSON.stringify({ type: "faction", name: fName, label: fName, returnTab: pop.returnTab || "factions" }));
    return `
      <div style="position:fixed; inset:0; z-index:997; background:rgba(7,9,14,0.82); backdrop-filter:blur(6px); overflow-y:auto; padding:24px 16px;" onclick="${closeFn}">
        <div class="card" style="max-width:700px; margin:24px auto; border:1px solid #7dd3fc; background:#111622;" onclick="event.stopPropagation();">
          <div class="row" style="align-items:flex-start; justify-content:space-between; gap:14px;">
            <div>
              <h3 style="margin:0; color:#7dd3fc;">${esc(fName)}</h3>
              <div class="choice-tags" style="margin-top:6px;">
                <span class="badge info">Faction Dossier</span>
                <span class="badge">${esc(fStanding)}</span>
              </div>
            </div>
            <div class="row" style="gap:8px; align-items:center;">
              ${backBtn(pop.returnTo)}
              <button type="button" class="link-btn" onclick="${closeFn}">✕ Close</button>
            </div>
          </div>

          <div style="margin-top:14px;">
            <div class="row" style="justify-content:space-between; align-items:center; font-size:0.82rem;">
              <span style="font-weight:700; color:var(--accent); text-transform:uppercase; letter-spacing:0.08em; font-size:0.74rem;">Faction Standing</span>
              <span><strong>${esc(fStanding)}</strong></span>
            </div>
            <div style="position:relative; height:9px; border-radius:999px; background:rgba(148,163,184,0.22); overflow:hidden; margin-top:6px;">
              <div style="position:absolute; left:0; top:0; bottom:0; width:${pos}%; background:${color}; border-radius:999px;"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--muted); margin-top:3px;">
              <span style="${pos <= 20 ? "color:#fca5a5; font-weight:700;" : ""}">Hostile</span>
              <span style="${pos > 20 && pos < 70 ? "color:#fde047; font-weight:700;" : ""}">Neutral</span>
              <span style="${pos >= 70 ? "color:#86efac; font-weight:700;" : ""}">Friendly</span>
            </div>
          </div>

          <div style="margin-top:14px; padding-top:10px; border-top:1px solid rgba(148,163,184,0.14);">
              <div class="tile-sub" style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--accent); font-weight:700;">Known Information</div>
              <div style="margin-top:4px; line-height:1.65; color:var(--text); white-space:pre-wrap; overflow-wrap:anywhere;">${esc(fNotes || "No faction details have been discovered yet.")}</div>
            </div>

          ${relatedClocks.length ? `
            <div style="margin-top:14px; padding-top:12px; border-top:1px solid rgba(148,163,184,0.18);">
              <div class="tile-sub" style="font-weight:700; margin-bottom:6px; color:#7dd3fc;">Active Related Quests &amp; Clocks (${relatedClocks.length})</div>
              ${relatedClocks.map((q) => {
                const retTab = pop.returnTab || "factions";
                const retPayload = JSON.stringify({ type: "faction", name: fName, label: fName, returnTo: null, returnTab: retTab }).replace(/"/g, "&quot;");
                return `
                <div class="row" style="justify-content:space-between; align-items:center; gap:8px; padding:5px 0; border-bottom:1px solid rgba(148,163,184,0.1);">
                  <button type="button" class="link-btn" style="color:#7dd3fc;" onclick="state.popupEntity=null; state.questReturnTab='${esc(retTab)}'; state.questReturnFaction=${JSON.stringify(fName).replace(/"/g, "&quot;")}; state.activeTab='quests'; state.focusQuestId='${esc(q.id)}'; render();">${esc(q.title)}</button>
                  <span class="badge">${esc(q.progress_current ?? 0)}/${esc(q.progress_max ?? 1)} · ${esc(q.status || "active")}</span>
                </div>
              `;
              }).join("")}
            </div>
          ` : ""}

          ${archivedRelated.length ? `<button type="button" class="link-btn" style="margin-top:10px;" onclick="openQuestList('archive');">View archived entries (${archivedRelated.length}) →</button>` : ""}
          <div style="margin-top:14px; padding-top:12px; border-top:1px solid rgba(148,163,184,0.18);">
              <div class="tile-sub" style="font-weight:700; margin-bottom:6px; color:var(--accent);">Known Contacts (${relatedNpcs.length})</div>
              ${relatedNpcs.length ? `<div style="display:flex; flex-direction:column; gap:8px;">
                ${relatedNpcs.map(({npc, relationship, evidence}) => `
                  <div class="card" role="button" style="padding:8px 12px; cursor:pointer; margin:0;" onclick="state.popupEntity={type:'npc',id:'${esc(npc.id)}',returnTo:${facReturn}}; render();">
                    <div style="font-weight:700; font-size:0.9rem;">${esc(npc.name)}</div>
                    <div class="tile-sub" style="font-size:0.78rem;">${esc(relationship)}</div>
                    ${renderNpcStatus(npc)}
                    <div class="tile-sub" style="margin-top:4px; line-height:1.5;">${esc(evidence)}</div>
                  </div>
                `).join("")}
              </div>` : '<div class="tile-sub">No faction contacts have been confirmed yet.</div>'}
            </div>
        </div>
      </div>
    `;
  }

  return "";
}

function getLevelUpSpellLimits(className, nextLevel) {
  const cls = String(className || "").toLowerCase();
  const lvl = Math.max(2, Number(nextLevel) || 2);
  if (cls.includes("wizard")) {
    const maxCantrips = (lvl === 4 || lvl === 10) ? 1 : 0;
    return { maxCantrips, maxSpells: 2 };
  }
  if (cls.includes("bard") || cls.includes("sorcerer") || cls.includes("warlock")) {
    const maxCantrips = (lvl === 4 || lvl === 10 || lvl === 17) ? 1 : 0;
    return { maxCantrips, maxSpells: 2 };
  }
  if (cls.includes("cleric") || cls.includes("druid")) {
    const maxCantrips = (lvl === 4 || lvl === 10) ? 1 : 0;
    return { maxCantrips, maxSpells: 2 };
  }
  if (cls.includes("paladin") || cls.includes("ranger") || cls.includes("artificer")) {
    return { maxCantrips: 0, maxSpells: 2 };
  }
  return { maxCantrips: 0, maxSpells: 0 };
}

function toggleLevelUpCantrip(name) {
  const target = String(name || "").trim();
  if (!target) return;
  const d = state.detail || {};
  const ch = d.character || {};
  const nextLevel = Math.max(2, (Number(ch.level) || 1) + 1);
  const { maxCantrips } = getLevelUpSpellLimits(ch.class_name, nextLevel);
  const cur = Array.isArray(state.levelUpSelectedCantrips) ? [...state.levelUpSelectedCantrips] : [];
  const idx = cur.findIndex((x) => String(x).toLowerCase() === target.toLowerCase());
  if (idx >= 0) {
    cur.splice(idx, 1);
    state.levelUpSpellCapMsg = "";
  } else {
    if (maxCantrips <= 0) {
      state.levelUpSpellCapMsg = `No new cantrips can be chosen at Level ${nextLevel} for ${ch.class_name || "this class"}.`;
      render();
      return;
    }
    if (cur.length >= maxCantrips) {
      state.levelUpSpellCapMsg = `You can choose up to ${maxCantrips} cantrip${maxCantrips === 1 ? "" : "s"} at Level ${nextLevel}. Uncheck one first.`;
      render();
      return;
    }
    cur.push(target);
    state.levelUpSpellCapMsg = "";
  }
  state.levelUpSelectedCantrips = cur;
  render();
}

function toggleLevelUpSpell(name) {
  const target = String(name || "").trim();
  if (!target) return;
  const d = state.detail || {};
  const ch = d.character || {};
  const nextLevel = Math.max(2, (Number(ch.level) || 1) + 1);
  const { maxSpells } = getLevelUpSpellLimits(ch.class_name, nextLevel);
  const cur = Array.isArray(state.levelUpSelectedSpells) ? [...state.levelUpSelectedSpells] : [];
  const idx = cur.findIndex((x) => String(x).toLowerCase() === target.toLowerCase());
  if (idx >= 0) {
    cur.splice(idx, 1);
    state.levelUpSpellCapMsg = "";
  } else {
    if (maxSpells <= 0) {
      state.levelUpSpellCapMsg = `No new spells can be chosen at Level ${nextLevel} for ${ch.class_name || "this class"}.`;
      render();
      return;
    }
    if (cur.length >= maxSpells) {
      state.levelUpSpellCapMsg = `You can choose up to ${maxSpells} spell${maxSpells === 1 ? "" : "s"} at Level ${nextLevel}. Uncheck one first.`;
      render();
      return;
    }
    cur.push(target);
    state.levelUpSpellCapMsg = "";
  }
  state.levelUpSelectedSpells = cur;
  render();
}

async function commitLevelUpWizard(campaignId) {
  const d = state.detail || {};
  const ch = d.character || {};
  const res = (ch.class_resources_json && typeof ch.class_resources_json === "object")
    ? { ...ch.class_resources_json }
    : {};
  const curLevel = Math.max(1, Number(ch.level) || 1);
  const nextLevel = curLevel + 1;
  const clsLower = String(ch.class_name || "").toLowerCase();
  const hitDie = clsLower.includes("barbarian") ? 12
    : (clsLower.includes("fighter") || clsLower.includes("paladin") || clsLower.includes("ranger")) ? 10
    : (clsLower.includes("sorcerer") || clsLower.includes("wizard")) ? 6
    : 8;
  const conMod = Math.floor((Number(ch.con_score ?? 10) - 10) / 2);
  const avgGain = Math.max(1, Math.floor(hitDie / 2) + 1 + conMod);
  const hpMethod = state.levelUpHpMethod || "avg";
  const rolledGain = Number.isFinite(Number(state.levelUpRolledHpGain))
    ? Math.max(1, Number(state.levelUpRolledHpGain))
    : Math.max(1, (Math.floor(Math.random() * hitDie) + 1) + conMod);
  const hpGain = hpMethod === "roll" ? rolledGain : avgGain;

  const baseMaxHp = Math.max(1, Number(ch.max_hp) || 1);
  const baseCurHp = Math.max(0, Number(ch.current_hp ?? baseMaxHp));
  const nextMaxHp = baseMaxHp + hpGain;
  const nextCurHp = Math.min(nextMaxHp, baseCurHp + hpGain);

  const asiMode = state.levelUpAsiMode || "asi";
  const asiPrimary = state.levelUpAsiPrimary || "int";
  const asiSecondary = state.levelUpAsiSecondary || "int";
  const asiChoice = state.levelUpAsiChoice || "asi_int_2";
  const featChoice = state.levelUpFeatChoice || "war_caster";
  const featAbility = state.levelUpFeatAbility || "int";

  const abilities = {
    str_score: Number(ch.str_score ?? ch.base_str ?? 10),
    dex_score: Number(ch.dex_score ?? ch.base_dex ?? 10),
    con_score: Number(ch.con_score ?? ch.base_con ?? 10),
    int_score: Number(ch.int_score ?? ch.base_int ?? 10),
    wis_score: Number(ch.wis_score ?? ch.base_wis ?? 10),
    cha_score: Number(ch.cha_score ?? ch.base_cha ?? 10)
  };
  const feats = Array.isArray(res.feats) ? [...res.feats] : [];
  const abKeyMap = { str: "str_score", dex: "dex_score", con: "con_score", int: "int_score", wis: "wis_score", cha: "cha_score" };
  let asiSummaryLabel = "";
  if (asiMode === "asi") {
    if (asiChoice === "split_1_1") {
      const k1 = abKeyMap[asiPrimary] || "int_score";
      const k2 = abKeyMap[asiSecondary] || "dex_score";
      abilities[k1] += 1;
      abilities[k2] += 1;
      asiSummaryLabel = `ASI: +1 ${asiPrimary.toUpperCase()} / +1 ${asiSecondary.toUpperCase()}`;
    } else {
      const abCode = asiChoice.replace(/^asi_/, "").replace(/_2$/, "");
      const k = abKeyMap[abCode] || "int_score";
      abilities[k] += 2;
      asiSummaryLabel = `ASI: +2 ${abCode.toUpperCase()}`;
    }
  } else {
    const featMap = {
      war_caster: { name: "War Caster (5.5e)", halfStat: null },
      fey_touched: { name: "Fey-Touched (5.5e)", halfStat: true },
      shadow_touched: { name: "Shadow-Touched (5.5e)", halfStat: true },
      telekinetic: { name: "Telekinetic (5.5e)", halfStat: true },
      telepathic: { name: "Telepathic (5.5e)", halfStat: true },
      resilient: { name: "Resilient (5.5e)", halfStat: true },
      elemental_adept: { name: "Elemental Adept (5.5e)", halfStat: false },
      ritual_caster: { name: "Ritual Caster (5.5e)", halfStat: false },
      alert: { name: "Alert (5.5e)", halfStat: false },
      lucky: { name: "Lucky (5.5e)", halfStat: false },
      inspiring_leader: { name: "Inspiring Leader (5.5e)", halfStat: false },
      tough: { name: "Tough (5.5e)", halfStat: false }
    };
    const picked = featMap[featChoice] || featMap.war_caster;
    if (picked.halfStat) {
      const k = abKeyMap[featAbility] || "int_score";
      abilities[k] += 1;
    }
    if (!feats.includes(picked.name)) feats.push(picked.name);
    asiSummaryLabel = picked.halfStat ? `Feat: ${picked.name} (+1 ${featAbility.toUpperCase()})` : `Feat: ${picked.name}`;
  }

  const spellbook = Array.isArray(res.spellbook) ? [...res.spellbook] : [];
  const extraSpells = String(state.levelUpSpellbook || "Mirror Image, Web")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  for (const sp of extraSpells) {
    if (!spellbook.some((existing) => String(existing).toLowerCase() === sp.toLowerCase())) {
      spellbook.push(sp);
    }
  }

  const cantrips = Array.isArray(res.cantrips) ? [...res.cantrips] : [];
  const newCantrip = String(state.levelUpCantrip || "").trim();
  if (newCantrip && !cantrips.some((c) => String(c).toLowerCase() === newCantrip.toLowerCase())) {
    cantrips.push(newCantrip);
  }

  const nextResources = {
    ...res,
    level_up_pending: false,
    feats,
    spellbook,
    cantrips,
    hit_dice_max: nextLevel,
    hit_dice_remaining: nextLevel,
    last_level_up: {
      from: curLevel,
      to: nextLevel,
      hp_method: hpMethod,
      hp_gain: hpGain,
      asi_choice: asiMode === "asi" ? asiChoice : `feat:${featChoice}`,
      asi_summary: asiSummaryLabel,
      cantrip: newCantrip || null,
      spellbook_added: extraSpells,
      applied_at: new Date().toISOString()
    }
  };

  state.levelUpSaving = true;
  state.levelUpError = "";
  render();

  try {
    const resp = await fetch(`${API}/campaigns/${encodeURIComponent(campaignId)}/character`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        level_up: true,
        level: nextLevel,
        max_hp: nextMaxHp,
        current_hp: nextCurHp,
        ...abilities,
        class_resources_json: nextResources
      })
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(data.error || `Failed to save level-up (${resp.status})`);
    }

    await fetch(`${API}/campaigns/${encodeURIComponent(campaignId)}/logs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "dm",
        event_type: "level_up",
        summary: `Milestone — Level ${nextLevel}: ${ch.character_name || "PC"} advanced from Lv.${curLevel} to Lv.${nextLevel} (+${hpGain} HP, ${asiSummaryLabel}).`,
        details_json: {
          title: `Milestone · Lv.${nextLevel}`,
          from_level: curLevel,
          to_level: nextLevel,
          in_game_day: d.world_state?.in_game_day ?? null,
          location_name: d.world_state?.current_location_name || null,
          hp_method: hpMethod,
          hp_gain: hpGain,
          max_hp_before: baseMaxHp,
          max_hp_after: nextMaxHp,
          asi_summary: asiSummaryLabel,
          cantrips_added: selectedCantrips,
          spellbook_added: extraSpells,
          highlight: false
        }
      })
    }).catch(() => {});

    state.levelUpModalOpen = false;
    state.levelUpStep = 1;
    state.levelUpRolledHpGain = null;
    state.notice = `Level up complete! ${ch.character_name || "PC"} is now Level ${nextLevel}.`;
    await loadCampaign(campaignId, "dashboard");
  } catch (err) {
    state.levelUpError = err?.message || String(err);
  } finally {
    state.levelUpSaving = false;
    render();
  }
}

function renderLevelUpPopup() {
  if (state.view !== "level_up") return "";
  const d = state.detail || {};
  const c = d.campaign || {};
  const ch = d.character || {};
  if (!c.campaign_id || !ch.character_name) {
    return `
      <div class="card" style="max-width:760px; margin:24px auto;">
        <h3>Level Up</h3>
        <div class="tile-sub" style="margin-bottom:12px;">No active character is loaded for level-up.</div>
        <button type="button" class="btn" style="cursor:pointer;" onclick="state.view='dashboard'; render();">← Back to Main Campaign</button>
      </div>
    `;
  }
  const res = (ch.class_resources_json && typeof ch.class_resources_json === "object")
    ? ch.class_resources_json
    : {};

  const step = Math.max(1, Math.min(5, Number(state.levelUpStep) || 1));
  const curLevel = Math.max(1, Number(ch.level) || 1);
  const nextLevel = curLevel + 1;
  const clsLower = String(ch.class_name || "").toLowerCase();
  const isWizard = clsLower.includes("wizard");
  const hitDie = clsLower.includes("barbarian") ? 12
    : (clsLower.includes("fighter") || clsLower.includes("paladin") || clsLower.includes("ranger")) ? 10
    : (clsLower.includes("sorcerer") || isWizard) ? 6
    : 8;
  const conMod = Math.floor((Number(ch.con_score ?? 10) - 10) / 2);
  const avgGain = Math.max(1, Math.floor(hitDie / 2) + 1 + conMod);
  const hpMethod = state.levelUpHpMethod || "avg";
  const rolledGain = Number.isFinite(Number(state.levelUpRolledHpGain))
    ? Math.max(1, Number(state.levelUpRolledHpGain))
    : Math.max(1, Math.floor(hitDie / 2) + 1 + conMod);
  const hpGain = hpMethod === "roll" ? rolledGain : avgGain;
  const asiChoice = state.levelUpAsiChoice || "int_plus_2";
  const cantripVal = state.levelUpCantrip ?? (isWizard ? "Minor Illusion" : "");
  const spellbookVal = state.levelUpSpellbook ?? (isWizard ? "Mirror Image, Web" : "");

  const classRecMap = {
    barbarian: { primary: "str", secondary: "con", feat: "tough", featAlt: "alert" },
    bard: { primary: "cha", secondary: "dex", feat: "fey_touched", featAlt: "war_caster" },
    cleric: { primary: "wis", secondary: "con", feat: "war_caster", featAlt: "resilient" },
    druid: { primary: "wis", secondary: "con", feat: "war_caster", featAlt: "resilient" },
    fighter: { primary: "str", secondary: "con", feat: "alert", featAlt: "tough" },
    monk: { primary: "dex", secondary: "wis", feat: "alert", featAlt: "lucky" },
    paladin: { primary: "str", secondary: "cha", feat: "war_caster", featAlt: "inspiring_leader" },
    ranger: { primary: "dex", secondary: "wis", feat: "alert", featAlt: "fey_touched" },
    rogue: { primary: "dex", secondary: "int", feat: "lucky", featAlt: "alert" },
    sorcerer: { primary: "cha", secondary: "con", feat: "war_caster", featAlt: "elemental_adept" },
    warlock: { primary: "cha", secondary: "con", feat: "fey_touched", featAlt: "war_caster" },
    wizard: { primary: "int", secondary: "con", feat: "war_caster", featAlt: "fey_touched" }
  };
  const classKey = Object.keys(classRecMap).find((k) => clsLower.includes(k)) || "wizard";
  const classRec = classRecMap[classKey];
  const recAsiCode = `asi_${classRec.primary}_2`;
  const recFeatId = classRec.feat;
  const recFeatAltId = classRec.featAlt;

  const stepTitles = [
    "1. HP & Hit Dice",
    "2. ASI / Feat",
    "3. Cantrips & Spells",
    "4. Slots & Features",
    "5. Review & Commit"
  ];

  let stepBody = "";
  if (step === 1) {
    stepBody = `
      <div style="font-weight:700; margin-bottom:6px;">Hit Die (d${hitDie}) &amp; Max HP Increase</div>
      <div class="tile-sub" style="margin-bottom:10px;">Current HP: <strong>${esc(ch.current_hp ?? 0)}/${esc(ch.max_hp ?? 0)}</strong> · CON mod: <strong>${conMod >= 0 ? `+${conMod}` : conMod}</strong> · Hit Dice pool increases to <strong>d${hitDie} (${nextLevel}/${nextLevel})</strong>.</div>
      <div class="row" style="gap:10px; flex-wrap:wrap;">
        <button type="button" class="btn ${hpMethod === "avg" ? "primary" : ""}" style="cursor:pointer;" onclick="state.levelUpHpMethod='avg'; render();">Fixed Average (+${avgGain} HP) <span class="badge ok" style="margin-left:4px;">Recommended</span></button>
        <button type="button" class="btn ${hpMethod === "roll" ? "primary" : ""}" style="cursor:pointer;" onclick="state.levelUpHpMethod='roll'; state.levelUpRolledHpGain=Math.max(1, (Math.floor(Math.random()*${hitDie})+1)+${conMod}); render();">Roll d${hitDie} + CON (${hpMethod === "roll" ? `+${hpGain} HP` : "Roll"})</button>
      </div>
    `;
  } else if (step === 2) {
    const asiMode = state.levelUpAsiMode || "asi";
    const asiChoice = state.levelUpAsiChoice || "asi_int_2";
    const asiPrimary = state.levelUpAsiPrimary || "int";
    const asiSecondary = state.levelUpAsiSecondary || "dex";
    const featChoice = state.levelUpFeatChoice || "war_caster";
    const featAbility = state.levelUpFeatAbility || "int";
    const abilityEntries = [
      ["str", "STR", Number(ch.str_score ?? ch.base_str ?? 10)],
      ["dex", "DEX", Number(ch.dex_score ?? ch.base_dex ?? 10)],
      ["con", "CON", Number(ch.con_score ?? ch.base_con ?? 10)],
      ["int", "INT", Number(ch.int_score ?? ch.base_int ?? 10)],
      ["wis", "WIS", Number(ch.wis_score ?? ch.base_wis ?? 10)],
      ["cha", "CHA", Number(ch.cha_score ?? ch.base_cha ?? 10)]
    ];
    const featCatalog = [
      { id: "war_caster", name: "War Caster", tag: "General", halfStat: false, desc: "Advantage on concentration saves, somatic casting with hands full, reactive spell." },
      { id: "fey_touched", name: "Fey-Touched", tag: "+1 Ability", halfStat: true, desc: "Misty Step + 1st-level divination/enchantment spell (1/long rest)." },
      { id: "shadow_touched", name: "Shadow-Touched", tag: "+1 Ability", halfStat: true, desc: "Invisibility + 1st-level illusion/necromancy spell (1/long rest)." },
      { id: "telekinetic", name: "Telekinetic", tag: "+1 Ability", halfStat: true, desc: "Invisible Mage Hand + bonus-action 5 ft shove/pull." },
      { id: "telepathic", name: "Telepathic", tag: "+1 Ability", halfStat: true, desc: "One-way telepathy + Detect Thoughts (1/long rest)." },
      { id: "resilient", name: "Resilient", tag: "+1 Ability", halfStat: true, desc: "Gain proficiency in one chosen saving throw." },
      { id: "elemental_adept", name: "Elemental Adept", tag: "General", halfStat: false, desc: "Spells ignore resistance to one damage type; 1s become 2s." },
      { id: "ritual_caster", name: "Ritual Caster", tag: "General", halfStat: false, desc: "Cast ritual spells from a prepared/known list." },
      { id: "alert", name: "Alert", tag: "Origin / General", halfStat: false, desc: "Add Proficiency Bonus to Initiative; swap initiative with an ally." },
      { id: "lucky", name: "Lucky", tag: "Origin / General", halfStat: false, desc: "Luck Points equal to Proficiency Bonus for Advantage/Disadvantage." },
      { id: "inspiring_leader", name: "Inspiring Leader", tag: "General", halfStat: false, desc: "Grant temporary HP to allies after a short or long rest." },
      { id: "tough", name: "Tough", tag: "Origin / General", halfStat: false, desc: "+2 Max HP per character level." }
    ];
    const pickedFeat = featCatalog.find((f) => f.id === featChoice) || featCatalog[0];

    stepBody = `
      <div style="font-weight:700; margin-bottom:6px;">Ability Score Improvement or 5.5e Feat</div>
      <div class="row" style="gap:8px; margin-bottom:12px;">
        <button type="button" class="btn ${asiMode === "asi" ? "primary" : ""}" style="cursor:pointer;" onclick="state.levelUpAsiMode='asi'; render();">Ability Score Improvement (+2)</button>
        <button type="button" class="btn ${asiMode === "feat" ? "primary" : ""}" style="cursor:pointer;" onclick="state.levelUpAsiMode='feat'; render();">5.5e Feat</button>
      </div>
      ${asiMode === "asi" ? `
        <div class="tile-sub" style="margin-bottom:8px;">All 6 abilities are selectable—no class-only filter. Suggested for ${esc(ch.class_name || "your class")}: <strong>+2 ${classRec.primary.toUpperCase()}</strong> or <strong>+1 ${classRec.primary.toUpperCase()} / +1 ${classRec.secondary.toUpperCase()}</strong>.</div>
        <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:6px; margin-bottom:10px;">
          ${abilityEntries.map(([code, abbr, val]) => {
            const isRec = code === classRec.primary;
            return `
            <label class="row" style="gap:6px; align-items:center; cursor:pointer; padding:6px 8px; border-radius:8px; border:1px solid ${isRec ? "rgba(16,185,129,0.5)" : "rgba(148,163,184,0.2)"}; background:rgba(15,23,42,0.55);">
              <input type="radio" name="luAsi" ${asiChoice === `asi_${code}_2` ? "checked" : ""} onchange="state.levelUpAsiChoice='asi_${code}_2'; render();" />
              <span><strong>+2 ${abbr}</strong> (${val} → ${val + 2})</span>
              ${isRec ? `<span class="badge ok" style="font-size:0.66rem; margin-left:auto;">Recommended</span>` : ""}
            </label>
          `;
          }).join("")}
        </div>
        <div style="padding:8px 10px; border-radius:8px; border:1px solid rgba(148,163,184,0.2); background:rgba(15,23,42,0.45);">
          <label class="row" style="gap:6px; align-items:center; cursor:pointer; margin-bottom:6px;">
            <input type="radio" name="luAsi" ${asiChoice === "split_1_1" ? "checked" : ""} onchange="state.levelUpAsiChoice='split_1_1'; render();" />
            <span><strong>Split +1 / +1</strong> across any two abilities</span>
          </label>
          <div class="row" style="gap:8px; flex-wrap:wrap;">
            <select onchange="state.levelUpAsiPrimary=this.value; state.levelUpAsiChoice='split_1_1'; render();" style="padding:5px 8px; border-radius:6px; background:#0f172a; color:#e2e8f0; border:1px solid rgba(148,163,184,0.35);">
              ${abilityEntries.map(([code, abbr]) => `<option value="${code}" ${asiPrimary === code ? "selected" : ""}>+1 ${abbr}</option>`).join("")}
            </select>
            <select onchange="state.levelUpAsiSecondary=this.value; state.levelUpAsiChoice='split_1_1'; render();" style="padding:5px 8px; border-radius:6px; background:#0f172a; color:#e2e8f0; border:1px solid rgba(148,163,184,0.35);">
              ${abilityEntries.map(([code, abbr]) => `<option value="${code}" ${asiSecondary === code ? "selected" : ""}>+1 ${abbr}</option>`).join("")}
            </select>
          </div>
        </div>
      ` : `
        <div class="tile-sub" style="margin-bottom:8px;">All available 5.5e feats (separate from ASI):</div>
        <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:6px; max-height:220px; overflow:auto; padding-right:2px; margin-bottom:10px;">
          ${featCatalog.map((f) => {
            const isRec = f.id === recFeatId || f.id === recFeatAltId;
            return `
            <label style="display:block; cursor:pointer; padding:7px 9px; border-radius:8px; border:1px solid ${featChoice === f.id ? "rgba(245,158,11,0.75)" : (isRec ? "rgba(16,185,129,0.42)" : "rgba(148,163,184,0.2)")}; background:${featChoice === f.id ? "rgba(245,158,11,0.12)" : "rgba(15,23,42,0.55)"};">
              <div class="row" style="justify-content:space-between; align-items:center; gap:6px;">
                <span class="row" style="gap:6px; align-items:center;">
                  <input type="radio" name="luFeat" ${featChoice === f.id ? "checked" : ""} onchange="state.levelUpFeatChoice='${f.id}'; render();" />
                  <strong style="font-size:0.86rem;">${esc(f.name)}</strong>
                </span>
                <span class="row" style="gap:4px; align-items:center;">
                  ${isRec ? `<span class="badge ok" style="font-size:0.64rem;">Recommended</span>` : ""}
                  <span class="badge" style="font-size:0.68rem;">${esc(f.tag)}</span>
                </span>
              </div>
              <div class="tile-sub" style="font-size:0.74rem; margin-top:3px; line-height:1.35;">${esc(f.desc)}</div>
            </label>
          `;
          }).join("")}
        </div>
        ${pickedFeat.halfStat ? `
          <label class="tile-sub">Choose +1 Ability for ${esc(pickedFeat.name)}:
            <select onchange="state.levelUpFeatAbility=this.value; render();" style="margin-left:6px; padding:5px 8px; border-radius:6px; background:#0f172a; color:#e2e8f0; border:1px solid rgba(148,163,184,0.35);">
              ${abilityEntries.map(([code, abbr, val]) => `<option value="${code}" ${featAbility === code ? "selected" : ""}>${abbr} (${val} → ${val + 1})</option>`).join("")}
            </select>
          </label>
        ` : ""}
      `}
    `;
  } else if (step === 3) {
    const spellTab = state.levelUpSpellTab || "cantrips";
    const { maxCantrips, maxSpells } = getLevelUpSpellLimits(ch.class_name, nextLevel);
    const knownCantrips = new Set((Array.isArray(res.cantrips) ? res.cantrips : []).map((s) => String(s || "").toLowerCase()));
    const knownSpells = new Set((Array.isArray(res.spellbook) ? res.spellbook : []).map((s) => String(s || "").toLowerCase()));
    const rawCantrips = Array.isArray(state.levelUpSelectedCantrips)
      ? state.levelUpSelectedCantrips
      : (state.levelUpCantrip ? [state.levelUpCantrip] : []);
    const selectedCantrips = rawCantrips
      .filter((s) => !knownCantrips.has(String(s || "").toLowerCase()))
      .slice(0, Math.max(0, maxCantrips));
    const rawSpells = Array.isArray(state.levelUpSelectedSpells)
      ? state.levelUpSelectedSpells
      : (String(state.levelUpSpellbook || "").split(",").map((s) => s.trim()).filter(Boolean));
    const selectedSpells = rawSpells
      .filter((s) => !knownSpells.has(String(s || "").toLowerCase()))
      .slice(0, Math.max(0, maxSpells));
    const cantripCatalog = [
      { name: "Minor Illusion", desc: "Sound or image sensory trick." },
      { name: "Prestidigitation", desc: "Minor utility & sensory effects." },
      { name: "Mage Hand", desc: "Spectral hand up to 30 ft." },
      { name: "Fire Bolt", desc: "1d10 fire ranged spell attack." },
      { name: "Ray of Frost", desc: "1d8 cold beam + 10 ft slow." },
      { name: "Shocking Grasp", desc: "1d8 lightning + no reactions." },
      { name: "Light", desc: "Bright light on an object." },
      { name: "Message", desc: "Whispered reply at range." },
      { name: "Mending", desc: "Repair a break or tear." },
      { name: "Chill Touch", desc: "Necrotic touch + block healing." },
      { name: "Acid Splash", desc: "Save-based acid burst." },
      { name: "Blade Ward", desc: "Defensive ward cantrip." }
    ].filter((entry) => !knownCantrips.has(entry.name.toLowerCase()));
    const spellCatalogByLevel = [
      {
        level: "Level 1 Spells",
        spells: [
          { name: "Shield", desc: "+5 AC reaction until next turn." },
          { name: "Magic Missile", desc: "Auto-hit force darts." },
          { name: "Detect Magic", desc: "Sense active auras." },
          { name: "Mage Armor", desc: "13 + DEX unarmored AC." },
          { name: "Find Familiar", desc: "Summon a utility familiar." },
          { name: "Absorb Elements", desc: "Resistance + bonus damage." },
          { name: "Silvery Barbs", desc: "Reaction reroll & advantage." },
          { name: "Thunderwave", desc: "15 ft thunder blast & push." }
        ]
      },
      {
        level: "Level 2 Spells",
        spells: [
          { name: "Misty Step", desc: "30 ft bonus-action teleport." },
          { name: "Mirror Image", desc: "Decoy duplicates for AC." },
          { name: "Web", desc: "Restraining arcane webbing." },
          { name: "Scorching Ray", desc: "Three fire attack rays." },
          { name: "Hold Person", desc: "Paralyze a humanoid." },
          { name: "Invisibility", desc: "Target turns invisible." },
          { name: "Shatter", desc: "Thunder burst in 10 ft radius." },
          { name: "Suggestion", desc: "Compelling course of action." }
        ]
      },
      {
        level: "Level 3 Spells",
        spells: [
          { name: "Fireball", desc: "20 ft fire burst." },
          { name: "Counterspell", desc: "Interrupt enemy casting." },
          { name: "Dispel Magic", desc: "End active spell effects." },
          { name: "Hypnotic Pattern", desc: "Charm & incapacitate group." },
          { name: "Fly", desc: "60 ft flight speed." },
          { name: "Lightning Bolt", desc: "100 ft lightning line." },
          { name: "Leomund's Tiny Hut", desc: "Sheltered dome sanctuary." },
          { name: "Slow", desc: "Throttle up to six foes." }
        ]
      },
      {
        level: "Level 4 Spells",
        spells: [
          { name: "Dimension Door", desc: "500 ft teleport with ally." },
          { name: "Polymorph", desc: "Transform into a beast." },
          { name: "Banishment", desc: "Dismiss target extraplanar." },
          { name: "Greater Invisibility", desc: "Stay invisible while acting." },
          { name: "Wall of Fire", desc: "Damage barrier wall." },
          { name: "Arcane Eye", desc: "Invisible scouting sensor." },
          { name: "Vitriolic Sphere", desc: "Acid blast + follow-up." },
          { name: "Summon Construct", desc: "Conjure a construct ally." }
        ]
      }
    ]
      .map((group) => ({
        ...group,
        spells: group.spells.filter((entry) => !knownSpells.has(entry.name.toLowerCase()))
      }))
      .filter((group) => group.spells.length > 0);
    const selCantripSet = new Set(selectedCantrips.map((s) => String(s).toLowerCase()));
    const selSpellSet = new Set(selectedSpells.map((s) => String(s).toLowerCase()));
    const cantripAtMax = selectedCantrips.length >= maxCantrips;
    const spellAtMax = selectedSpells.length >= maxSpells;
    stepBody = `
      <div style="font-weight:700; margin-bottom:6px;">Cantrips &amp; Spellbook Additions</div>
      <div class="row" style="gap:8px; margin-bottom:10px; flex-wrap:wrap; align-items:center;">
        <button type="button" class="btn ${spellTab === "cantrips" ? "primary" : ""}" style="cursor:pointer;" onclick="state.levelUpSpellTab='cantrips'; state.levelUpSpellCapMsg=''; render();">Cantrips (${selectedCantrips.length}/${maxCantrips})</button>
        <button type="button" class="btn ${spellTab === "spellbook" ? "primary" : ""}" style="cursor:pointer;" onclick="state.levelUpSpellTab='spellbook'; state.levelUpSpellCapMsg=''; render();">Spellbook by Level (${selectedSpells.length}/${maxSpells})</button>
      </div>
      ${state.levelUpSpellCapMsg ? `<div class="tile-sub" style="color:#fcd34d; margin-bottom:8px;">${esc(state.levelUpSpellCapMsg)}</div>` : ""}
      ${spellTab === "cantrips" ? `
        <div class="tile-sub" style="margin-bottom:8px;">Choose up to <strong>${maxCantrips}</strong> new cantrip${maxCantrips === 1 ? "" : "s"} for Lv.${nextLevel} (already-known cantrips hidden):</div>
        ${cantripCatalog.length ? `
          <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:6px; max-height:250px; overflow:auto; padding-right:2px;">
            ${cantripCatalog.map((entry) => {
              const key = entry.name.toLowerCase();
              const isChecked = selCantripSet.has(key);
              const isLocked = !isChecked && cantripAtMax;
              return `
                <label data-spell="${esc(entry.name)}" style="display:block; cursor:${isLocked ? "not-allowed" : "pointer"}; padding:7px 9px; border-radius:8px; border:1px solid ${isChecked ? "rgba(245,158,11,0.75)" : "rgba(148,163,184,0.2)"}; background:${isChecked ? "rgba(245,158,11,0.12)" : "rgba(15,23,42,0.55)"}; ${isLocked ? "opacity:0.45;" : ""}" onclick="event.preventDefault(); toggleLevelUpCantrip(this.dataset.spell);">
                  <div class="row" style="justify-content:space-between; align-items:center; gap:6px;">
                    <span class="row" style="gap:6px; align-items:center;">
                      <input type="checkbox" ${isChecked ? "checked" : ""} ${isLocked ? "disabled" : ""} tabindex="-1" style="pointer-events:none;" />
                      <strong style="font-size:0.85rem;">${esc(entry.name)}</strong>
                    </span>
                  </div>
                  <div class="tile-sub" style="font-size:0.73rem; margin-top:3px; line-height:1.3;">${esc(entry.desc)}</div>
                </label>
              `;
            }).join("")}
          </div>
        ` : `<div class="empty">All available cantrips are already known.</div>`}
      ` : `
        <div class="tile-sub" style="margin-bottom:8px;">Choose up to <strong>${maxSpells}</strong> new spell${maxSpells === 1 ? "" : "s"} across any level below (already-known spells hidden):</div>
        <div style="display:flex; flex-direction:column; gap:10px; max-height:260px; overflow:auto; padding-right:4px;">
          ${spellCatalogByLevel.length ? spellCatalogByLevel.map((group) => `
            <div style="padding:8px 10px; border-radius:8px; border:1px solid rgba(148,163,184,0.2); background:rgba(15,23,42,0.5);">
              <div class="tile-sub" style="font-weight:700; color:#7dd3fc; margin-bottom:6px;">${esc(group.level)}</div>
              <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:6px;">
                ${group.spells.map((entry) => {
                  const key = entry.name.toLowerCase();
                  const isChecked = selSpellSet.has(key);
                  const isLocked = !isChecked && spellAtMax;
                  return `
                    <label data-spell="${esc(entry.name)}" style="display:block; cursor:${isLocked ? "not-allowed" : "pointer"}; padding:6px 8px; border-radius:8px; border:1px solid ${isChecked ? "rgba(245,158,11,0.75)" : "rgba(148,163,184,0.2)"}; background:${isChecked ? "rgba(245,158,11,0.12)" : "rgba(15,23,42,0.65)"}; ${isLocked ? "opacity:0.45;" : ""}" onclick="event.preventDefault(); toggleLevelUpSpell(this.dataset.spell);">
                      <div class="row" style="justify-content:space-between; align-items:center; gap:6px;">
                        <span class="row" style="gap:6px; align-items:center;">
                          <input type="checkbox" ${isChecked ? "checked" : ""} ${isLocked ? "disabled" : ""} tabindex="-1" style="pointer-events:none;" />
                          <strong style="font-size:0.82rem;">${esc(entry.name)}</strong>
                        </span>
                      </div>
                      <div class="tile-sub" style="font-size:0.72rem; margin-top:2px; line-height:1.25;">${esc(entry.desc)}</div>
                    </label>
                  `;
                }).join("")}
              </div>
            </div>
          `).join("") : `<div class="empty">All available spells are already in your spellbook.</div>`}
        </div>
      `}
    `;
  } else if (step === 4) {
    const slotsObj = (ch.spell_slots_json && typeof ch.spell_slots_json === "object") ? ch.spell_slots_json : {};
    const clsLower = String(ch.class_name || "").toLowerCase();
    const isFullCaster = ["bard", "cleric", "druid", "sorcerer", "wizard"].some((k) => clsLower.includes(k));
    const isHalfCaster = ["paladin", "ranger", "artificer"].some((k) => clsLower.includes(k));
    const isWarlock = clsLower.includes("warlock");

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
    const computeNextSlots = (lvl) => compute55eSpellSlots(lvl, ch.class_name, ch.subclass_name);

    const nextSlotsObj = computeNextSlots(nextLevel);
    const slotLevels = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const slotCards = slotLevels
      .map((n) => {
        const key = `level_${n}`;
        const curRaw = slotsObj[key];
        const curVal = typeof curRaw === "object" && curRaw !== null ? Number(curRaw.max ?? curRaw.total ?? 0) : Number(curRaw ?? 0);
        const nextVal = Number(nextSlotsObj[key] ?? 0);
        if (!curVal && !nextVal) return "";
        const changed = nextVal > curVal;
        return `
          <div style="padding:8px 10px; border-radius:8px; border:1px solid ${changed ? "rgba(56,189,248,0.55)" : "rgba(148,163,184,0.22)"}; background:${changed ? "rgba(14,165,233,0.12)" : "rgba(15,23,42,0.65)"}; min-width:118px; flex:1 1 118px;">
            <div class="tile-sub" style="font-size:0.72rem; text-transform:uppercase; letter-spacing:0.05em;">Level ${n}</div>
            <div style="font-weight:700; margin-top:2px; color:${changed ? "#7dd3fc" : "#e2e8f0"};">${curVal} → ${nextVal}${changed ? ` <span class="badge info" style="font-size:0.64rem; margin-left:4px;">+${nextVal - curVal}</span>` : ""}</div>
          </div>
        `;
      })
      .filter(Boolean);

    const pactHtml = isWarlock
      ? `<div style="padding:8px 10px; border-radius:8px; border:1px solid rgba(168,85,247,0.45); background:rgba(168,85,247,0.12); margin-bottom:10px; font-size:0.84rem;">Pact Magic: <strong>${esc(nextSlotsObj.pact_slots || 1)}</strong> slots at <strong>Level ${esc(nextSlotsObj.pact_slot_level || 1)}</strong> (short rest)</div>`
      : "";

    const subclassFeatureNote = nextLevel === 3
      ? "Subclass unlocked at Lv.3."
      : nextLevel === 6
        ? `Subclass feature upgrade (${esc(ch.subclass_name || "Subclass")}).`
        : nextLevel === 5
          ? "Proficiency Bonus increases to +3; 3rd-level spells unlock for full casters."
          : `No new subclass feature at Lv.${nextLevel}; core class progression & hit dice pool update on commit.`;

    const existingFeats = Array.isArray(res.feats) ? res.feats : [];
    const existingSpells = Array.isArray(res.spellbook) ? res.spellbook : [];

    stepBody = `
      <div style="font-weight:700; margin-bottom:8px;">Spell Slots &amp; Class Readiness</div>
      ${pactHtml}
      ${slotCards.length ? `
        <div class="row" style="gap:8px; flex-wrap:wrap; margin-bottom:12px;">
          ${slotCards.join("")}
        </div>
      ` : `<div class="tile-sub" style="margin-bottom:12px;">Martial progression — no spell slots at Lv.${nextLevel}.</div>`}
      <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px;">
        <div style="padding:10px 12px; border-radius:8px; border:1px solid rgba(148,163,184,0.2); background:rgba(15,23,42,0.55);">
          <div class="tile-sub" style="font-size:0.72rem; text-transform:uppercase; color:#fcd34d; font-weight:700;">Class Feature Note</div>
          <div class="tile-sub" style="margin-top:4px; line-height:1.45;">${subclassFeatureNote}</div>
        </div>
        <div style="padding:10px 12px; border-radius:8px; border:1px solid rgba(148,163,184,0.2); background:rgba(15,23,42,0.55);">
          <div class="tile-sub" style="font-size:0.72rem; text-transform:uppercase; color:#7dd3fc; font-weight:700;">Saved Sheet Readiness</div>
          <div class="tile-sub" style="margin-top:4px; line-height:1.45;">Hit Dice: <strong>d${hitDie} (${nextLevel}/${nextLevel})</strong> · Spellbook: <strong>${existingSpells.length}</strong> · Feats: <strong>${existingFeats.length}</strong></div>
        </div>
      </div>
    `;
  } else {
    const nextMaxHp = (Number(ch.max_hp) || 1) + hpGain;
    const asiMode = state.levelUpAsiMode || "asi";
    const asiPrimary = state.levelUpAsiPrimary || "int";
    const asiSecondary = state.levelUpAsiSecondary || "dex";
    const featChoice = state.levelUpFeatChoice || "war_caster";
    const featAbility = state.levelUpFeatAbility || "int";
    const featNameMap = {
      war_caster: "War Caster (5.5e)",
      fey_touched: "Fey-Touched (5.5e)",
      shadow_touched: "Shadow-Touched (5.5e)",
      telekinetic: "Telekinetic (5.5e)",
      telepathic: "Telepathic (5.5e)",
      resilient: "Resilient (5.5e)",
      elemental_adept: "Elemental Adept (5.5e)",
      ritual_caster: "Ritual Caster (5.5e)",
      alert: "Alert (5.5e)",
      lucky: "Lucky (5.5e)",
      inspiring_leader: "Inspiring Leader (5.5e)",
      tough: "Tough (5.5e)"
    };
    const halfFeatIds = new Set(["fey_touched", "shadow_touched", "telekinetic", "telepathic", "resilient"]);
    let asiSummaryLabel = "";
    if (asiMode === "asi") {
      if (asiChoice === "split_1_1") {
        asiSummaryLabel = `ASI: +1 ${asiPrimary.toUpperCase()} / +1 ${asiSecondary.toUpperCase()}`;
      } else if (asiChoice === "int_plus_2") {
        asiSummaryLabel = "ASI: +2 INT";
      } else {
        const abCode = String(asiChoice || "asi_int_2").replace(/^asi_/, "").replace(/_2$/, "");
        asiSummaryLabel = `ASI: +2 ${abCode.toUpperCase()}`;
      }
    } else {
      const fName = featNameMap[featChoice] || "War Caster (5.5e)";
      asiSummaryLabel = halfFeatIds.has(featChoice)
        ? `Feat: ${fName} (+1 ${featAbility.toUpperCase()})`
        : `Feat: ${fName}`;
    }
    const revCantrips = Array.isArray(state.levelUpSelectedCantrips)
      ? state.levelUpSelectedCantrips
      : (state.levelUpCantrip ? [state.levelUpCantrip] : []);
    const revSpells = Array.isArray(state.levelUpSelectedSpells)
      ? state.levelUpSelectedSpells
      : (String(state.levelUpSpellbook || "").split(",").map((s) => s.trim()).filter(Boolean));
    stepBody = `
      <div style="font-weight:700; margin-bottom:8px;">Confirm Level ${curLevel} → Level ${nextLevel}</div>
      <ul class="tile-sub" style="margin:0; padding-left:18px; line-height:1.65;">
        <li><strong>Character:</strong> ${esc(ch.character_name)} (${esc(ch.class_name || "Adventurer")})</li>
        <li><strong>Max HP:</strong> ${esc(ch.max_hp ?? 0)} → <strong>${nextMaxHp}</strong> (+${hpGain} HP, ${hpMethod === "roll" ? "rolled" : "average"})</li>
        <li><strong>ASI / Feat:</strong> ${esc(asiSummaryLabel)}</li>
        <li><strong>Cantrips:</strong> ${esc(revCantrips.length ? revCantrips.join(", ") : "None")}</li>
        <li><strong>Spells Added:</strong> ${esc(revSpells.length ? revSpells.join(", ") : "None")}</li>
      </ul>
    `;
  }

  return `
    <div style="max-width:920px; margin:0 auto; padding:18px 16px 32px;">
      <div class="row" style="align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px; flex-wrap:wrap;">
        <button type="button" class="btn" style="cursor:pointer;" onclick="state.view='dashboard'; render();">← Back to Main Campaign</button>
        <div class="tile-sub">Step ${step} of 5 · ${esc(stepTitles[step - 1])}</div>
      </div>
      <div class="card" style="border:1px solid rgba(245,158,11,0.55); background:#0f172a; box-shadow:0 16px 40px rgba(0,0,0,0.45);">
        <div class="row" style="align-items:center; justify-content:space-between; gap:12px; margin-bottom:12px; flex-wrap:wrap;">
          <div>
            <h2 style="margin:0; color:#fcd34d;">Level Up — ${esc(ch.character_name)} (Lv.${curLevel} → Lv.${nextLevel})</h2>
            <div class="tile-sub" style="margin-top:3px;">${esc([ch.subclass_name, ch.class_name].filter(Boolean).join(" ") || "Adventurer")} · ${esc(stepTitles[step - 1])}</div>
          </div>
          <span class="badge warn" style="border:1px solid rgba(245,158,11,0.65); background:rgba(245,158,11,0.16); color:#fcd34d;">Step ${step} / 5</span>
        </div>
        <div style="display:grid; grid-template-columns:repeat(5, minmax(0, 1fr)); gap:6px; margin-bottom:16px;">
          ${stepTitles.map((t, i) => `<button type="button" style="cursor:pointer; border:none; padding:0; height:7px; border-radius:999px; background:${i + 1 <= step ? "#f59e0b" : "rgba(148,163,184,0.25)"};" title="${esc(t)}" onclick="state.levelUpStep=${i + 1}; render();"></button>`).join("")}
        </div>
        <div style="padding:16px; border-radius:10px; border:1px solid rgba(148,163,184,0.2); background:rgba(2,6,23,0.45); margin-bottom:16px;">
          ${stepBody}
        </div>
        ${state.levelUpError ? `<div class="tile-sub" style="color:#fca5a5; margin-bottom:10px;">${esc(state.levelUpError)}</div>` : ""}
        <div class="row" style="align-items:center; justify-content:space-between; gap:10px;">
          <button type="button" class="btn" style="cursor:pointer;" ${step <= 1 || state.levelUpSaving ? "disabled" : ""} onclick="state.levelUpStep=${step - 1}; render();">← Back</button>
          <div class="row" style="gap:8px;">
            ${step < 5
              ? `<button type="button" class="btn primary" style="cursor:pointer;" ${state.levelUpSaving ? "disabled" : ""} onclick="state.levelUpStep=${step + 1}; render();">Next Step →</button>`
              : `<button type="button" class="btn primary" style="cursor:pointer;" ${state.levelUpSaving ? "disabled" : ""} onclick="commitLevelUpWizard('${esc(c.campaign_id)}');">${state.levelUpSaving ? "Saving…" : `Commit Level ${nextLevel}`}</button>`
            }
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderSpellPickerWindow() {
  if (!state.spellPickerOpen || !state.detail || typeof state.detail !== "object" || !state.detail.character) return "";
  const ch = state.detail.character;
  const cid = state.detail.campaign?.campaign_id || state.selectedCampaignId || state.activeCampaignId;
  if (!cid) return "";
  const res = (ch.class_resources_json && typeof ch.class_resources_json === "object") ? ch.class_resources_json : {};
  const clsL = String(ch.class_name || "").toLowerCase();
  const subL = String(ch.subclass_name || "").toLowerCase();
  const charLevel = Math.max(1, Number(ch.level || 1));
  const intModNum = Math.floor((Number(ch.int_score ?? ch.base_int ?? 10) - 10) / 2);
  const rawPrepLimit = Number.isFinite(Number(res.prepared_spells_max)) && Number(res.prepared_spells_max) > 0
    ? Number(res.prepared_spells_max)
    : (clsL.includes("wizard") ? Math.max(1, charLevel + intModNum) : Math.max(2, charLevel + Math.max(0, intModNum)));
  const knownMax = Number.isFinite(Number(res.known_spells_max)) && Number(res.known_spells_max) > 0
    ? Number(res.known_spells_max)
    : (subL.includes("eldritch knight") ? (charLevel >= 19 ? 13 : (charLevel >= 16 ? 11 : (charLevel >= 13 ? 10 : (charLevel >= 10 ? 7 : (charLevel >= 7 ? 5 : (charLevel >= 3 ? 3 : 0)))))) : 0);
  const isKnownCasterModal = subL.includes("eldritch knight") || subL.includes("arcane trickster") || clsL.includes("sorcerer") || clsL.includes("bard") || clsL.includes("warlock") || clsL.includes("ranger");
  const prepLimit = (isKnownCasterModal && knownMax > 0) ? Math.min(rawPrepLimit, knownMax) : rawPrepLimit;
  const cantrips = Array.isArray(res.cantrips) ? res.cantrips.filter(Boolean) : [];
  const prepared = Array.isArray(res.prepared_spells) ? res.prepared_spells.filter(Boolean) : [];
  const spellbook = Array.isArray(res.spellbook_spells) ? res.spellbook_spells.filter(Boolean) : [];
  const known = Array.isArray(res.known_spells) ? res.known_spells.filter(Boolean) : [];
  const always = [
    ...(Array.isArray(res.always_prepared_spells) ? res.always_prepared_spells : []),
    ...(Array.isArray(res.permanently_prepared_spells) ? res.permanently_prepared_spells : []),
    ...(Array.isArray(res.innate_spells) ? res.innate_spells : [])
  ].filter(Boolean);
  const recorded = Array.from(new Set([...cantrips, ...prepared, ...spellbook, ...known, ...always].map((s) => String(s).trim()).filter(Boolean)));
  const recordedSet = new Set(recorded.map((s) => s.toLowerCase()));
  const poolByClass = {
    wizard: [
      "Ray of Frost", "Prestidigitation", "Mage Hand", "Minor Illusion", "Fire Bolt", "Shocking Grasp", "Booming Blade", "Green-Flame Blade",
      "Shield", "Absorb Elements", "Magic Missile", "Find Familiar", "Detect Magic", "Comprehend Languages", "Feather Fall",
      "Misty Step", "Mirror Image", "Scorching Ray",
      "Counterspell", "Dispel Magic", "Fireball", "Haste", "Fly",
      "Dimension Door", "Banishment", "Fire Shield", "Polymorph",
      "Steel Wind Strike"
    ],
    cleric: ["Sacred Flame", "Guidance", "Resistance", "Mending", "Bless", "Cure Wounds", "Healing Word", "Shield of Faith", "Spiritual Weapon", "Revivify", "Greater Restoration"],
    druid: ["Druidcraft", "Guidance", "Resistance", "Mending", "Cure Wounds", "Healing Word", "Spike Growth", "Pass without Trace", "Polymorph"],
    bard: ["Prestidigitation", "Mage Hand", "Minor Illusion", "Vicious Mockery", "Healing Word", "Cure Wounds", "Dispel Magic", "Dimension Door", "Polymorph"],
    paladin: ["Bless", "Shield of Faith", "Cure Wounds", "Revivify", "Dispel Magic", "Greater Restoration"],
    ranger: ["Cure Wounds", "Detect Magic", "Spike Growth", "Pass without Trace", "Revivify", "Greater Restoration"],
    sorcerer: ["Fire Bolt", "Ray of Frost", "Prestidigitation", "Mage Hand", "Minor Illusion", "Shocking Grasp", "Shield", "Absorb Elements", "Magic Missile", "Feather Fall", "Misty Step", "Mirror Image", "Scorching Ray", "Counterspell", "Dispel Magic", "Fireball", "Haste", "Fly", "Dimension Door", "Banishment", "Polymorph"],
    warlock: ["Eldritch Blast", "Mage Hand", "Prestidigitation", "Minor Illusion", "Misty Step", "Counterspell", "Dispel Magic", "Dimension Door", "Banishment"]
  };
  const key = subL.includes("eldritch knight") || subL.includes("arcane trickster")
    ? "wizard"
    : (Object.keys(poolByClass).find((k) => clsL.includes(k)) || "");
  const isAllowed = (nm) => {
    const low = String(nm || "").toLowerCase();
    if (always.some((a) => String(a).toLowerCase() === low)) return true;
    if (key && !poolByClass[key].some((p) => p.toLowerCase() === low)) return false;
    if (subL.includes("eldritch knight")) {
      return /\b(ray of frost|prestidigitation|mage hand|minor illusion|fire bolt|shocking grasp|booming blade|green-flame blade|shield|absorb elements|magic missile|find familiar|misty step|mirror image|scorching ray|counterspell|dispel magic|fireball|haste|fly|dimension door|banishment|fire shield)\b/i.test(low);
    }
    return true;
  };
  const catalogExtra = (Array.isArray(state.presets?.preset_spells_and_gear) ? state.presets.preset_spells_and_gear : [])
    .filter((p) => String(p?.entry_type || "").toLowerCase() === "spell")
    .map((p) => String(p?.display_name || "").trim())
    .filter(Boolean);
  const combinedPool = Array.from(new Set([...(key ? poolByClass[key] : []), ...catalogExtra]));
  const eligibleToAdd = combinedPool.filter((nm) => !recordedSet.has(nm.toLowerCase()) && isAllowed(nm));
  const cantripCap = Number.isFinite(Number(res.cantrips_max)) && Number(res.cantrips_max) >= 0
    ? Number(res.cantrips_max)
    : (subL.includes("eldritch knight") ? (charLevel >= 10 ? 3 : (charLevel >= 3 ? 2 : 0)) : 0);
  const cantripLowerSet = new Set(cantrips.map((s) => String(s || "").trim().toLowerCase()));
  const cantripRegex = /\b(ray of frost|prestidigitation|mage hand|minor illusion|fire bolt|shocking grasp|booming blade|green-flame blade|sacred flame|guidance|resistance|mending|druidcraft|vicious mockery|eldritch blast)\b/i;
  const isCantripSpell = (nm) => {
    const low = String(nm || "").trim().toLowerCase();
    return cantripLowerSet.has(low) || cantripRegex.test(low);
  };
  const canAddCantrip = cantripCap <= 0 || cantrips.length < cantripCap;
  const canAddLeveledKnown = knownMax <= 0 || known.length < knownMax;
  if (typeof window !== "undefined") {
    window.__addClassSpell = async (nm) => {
      const target = String(nm || "").trim();
      if (!target || !isAllowed(target)) return;
      const cur = (state.detail?.character?.class_resources_json && typeof state.detail.character.class_resources_json === "object")
        ? state.detail.character.class_resources_json
        : {};
      const isCant = isCantripSpell(target);
      const curCantrips = Array.isArray(cur.cantrips) ? [...cur.cantrips] : [];
      const curKnown = Array.isArray(cur.known_spells) ? [...cur.known_spells] : [];
      const curPrep = Array.isArray(cur.prepared_spells) ? [...cur.prepared_spells] : [];
      const curCantMax = Number.isFinite(Number(cur.cantrips_max)) && Number(cur.cantrips_max) >= 0
        ? Number(cur.cantrips_max)
        : cantripCap;
      const curKnownMax = Number.isFinite(Number(cur.known_spells_max)) && Number(cur.known_spells_max) > 0
        ? Number(cur.known_spells_max)
        : knownMax;
      const next = { ...cur };
      if (isCant) {
        if (curCantrips.some((s) => String(s).toLowerCase() === target.toLowerCase())) return;
        if (curCantMax > 0 && curCantrips.length >= curCantMax) {
          state.spellPrepNotice = `Cantrips known limit reached (${curCantrips.length}/${curCantMax}). Remove a cantrip first.`;
          render();
          return;
        }
        curCantrips.push(target);
        next.cantrips = curCantrips;
      } else {
        if (curKnownMax > 0 && curKnown.length >= curKnownMax) {
          state.spellPrepNotice = `Known spells limit reached (${curKnown.length}/${curKnownMax}). Remove a known spell first.`;
          render();
          return;
        }
        if (!curKnown.some((s) => String(s).toLowerCase() === target.toLowerCase())) {
          curKnown.push(target);
          next.known_spells = curKnown;
        }
        if (curPrep.length < prepLimit && !curPrep.some((s) => String(s).toLowerCase() === target.toLowerCase())) {
          curPrep.push(target);
          next.prepared_spells = curPrep;
        }
      }
      state.detail.character.class_resources_json = next;
      state.spellPrepNotice = "";
      render();
      try {
        await fetch(`${API}/campaigns/${encodeURIComponent(cid)}/character`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ class_resources_json: next })
        });
      } catch (_) {}
    };
    window.__removeClassSpell = async (nm) => {
      const low = String(nm || "").trim().toLowerCase();
      if (!low) return;
      const cur = (state.detail?.character?.class_resources_json && typeof state.detail.character.class_resources_json === "object")
        ? state.detail.character.class_resources_json
        : {};
      const drop = (arr) => (Array.isArray(arr) ? arr : []).filter((s) => String(s).toLowerCase() !== low);
      const next = { ...cur, cantrips: drop(cur.cantrips), prepared_spells: drop(cur.prepared_spells), spellbook_spells: drop(cur.spellbook_spells), known_spells: drop(cur.known_spells) };
      state.detail.character.class_resources_json = next;
      render();
      try {
        await fetch(`${API}/campaigns/${encodeURIComponent(cid)}/character`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ class_resources_json: next })
        });
      } catch (_) {}
    };
  }
  const knownCount = known.length ? known.length : recorded.length;
  const presetSpellMap = new Map(
    (Array.isArray(state.presets?.preset_spells_and_gear) ? state.presets.preset_spells_and_gear : [])
      .filter((p) => String(p?.entry_type || "").toLowerCase() === "spell")
      .map((p) => [String(p?.display_name || "").trim().toLowerCase(), String(p?.tag_label || "")])
  );
  const pickerLevelMap = {
    "ray of frost": "Cantrip", "prestidigitation": "Cantrip", "mage hand": "Cantrip", "minor illusion": "Cantrip",
    "fire bolt": "Cantrip", "shocking grasp": "Cantrip", "booming blade": "Cantrip", "green-flame blade": "Cantrip",
    "sacred flame": "Cantrip", "guidance": "Cantrip", "resistance": "Cantrip", "mending": "Cantrip",
    "druidcraft": "Cantrip", "vicious mockery": "Cantrip", "eldritch blast": "Cantrip",
    "shield": "Level 1", "absorb elements": "Level 1", "magic missile": "Level 1", "find familiar": "Level 1",
    "detect magic": "Level 1", "comprehend languages": "Level 1", "feather fall": "Level 1", "bless": "Level 1",
    "cure wounds": "Level 1", "healing word": "Level 1", "shield of faith": "Level 1", "hunter's mark": "Level 1", "hex": "Level 1",
    "misty step": "Level 2", "mirror image": "Level 2", "scorching ray": "Level 2", "spiritual weapon": "Level 2",
    "counterspell": "Level 3", "dispel magic": "Level 3", "fireball": "Level 3", "haste": "Level 3", "fly": "Level 3", "revivify": "Level 3",
    "dimension door": "Level 4", "banishment": "Level 4", "fire shield": "Level 4", "polymorph": "Level 4",
    "steel wind strike": "Level 5", "greater restoration": "Level 5"
  };
  const resolvePickerSpellLevel = (nm) => {
    const low = String(nm || "").trim().toLowerCase();
    if (pickerLevelMap[low]) return pickerLevelMap[low];
    const tag = presetSpellMap.get(low) || "";
    if (/cantrip/i.test(tag)) return "Cantrip";
    const m = tag.match(/level\s*(\d+)/i);
    if (m) return `Level ${m[1]}`;
    return "Spell";
  };
  const cantripNameSet = new Set([
    "ray of frost", "prestidigitation", "mage hand", "minor illusion", "fire bolt", "shocking grasp",
    "booming blade", "green-flame blade", "sacred flame", "guidance", "resistance", "mending",
    "druidcraft", "vicious mockery", "eldritch blast", ...cantrips.map((c) => String(c).toLowerCase())
  ]);
  const resolvePickerLevelNum = (nm) => {
    const low = String(nm || "").trim().toLowerCase();
    if (pickerLevelMap[low] === "Cantrip" || cantripNameSet.has(low)) return 0;
    const tag = presetSpellMap.get(low) || "";
    if (/cantrip/i.test(tag)) return 0;
    const m = (pickerLevelMap[low] || tag).match(/(\d+)/);
    return m ? Number(m[1]) : 1;
  };
  const groupSpellsByLevel = (names) => {
    const map = new Map();
    for (const nm of names) {
      const lvlNum = resolvePickerLevelNum(nm);
      if (!map.has(lvlNum)) {
        map.set(lvlNum, { levelNum: lvlNum, label: lvlNum === 0 ? "Cantrips (At-Will)" : `Level ${lvlNum} (Spell Slots)`, items: [] });
      }
      map.get(lvlNum).items.push(nm);
    }
    return Array.from(map.values()).sort((a, b) => a.levelNum - b.levelNum);
  };
  const recordedCantripCount = recorded.filter((nm) => resolvePickerLevelNum(nm) === 0).length;
  const recordedLeveledCount = recorded.length - recordedCantripCount;
  const recordedGroups = groupSpellsByLevel(recorded);
  const eligibleGroups = groupSpellsByLevel(eligibleToAdd);
  return `
    <div style="position:fixed; inset:0; z-index:999; background:rgba(7,9,14,0.84); backdrop-filter:blur(6px); overflow-y:auto; padding:24px 16px;" onclick="state.spellPickerOpen=false; render();">
      <div class="card" style="max-width:780px; margin:24px auto; border:1px solid rgba(56,189,248,0.45); background:#111622;" onclick="event.stopPropagation();">
        <div class="row" style="align-items:center; justify-content:space-between; gap:12px; margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">Add Spells — ${esc(ch.character_name || "Adventurer")}</h3>
            <div class="tile-sub" style="margin-top:3px;">Cantrips: ${recordedCantripCount} · ${knownMax ? `Leveled Known: ${recordedLeveledCount}/${knownMax}` : `Leveled Recorded: ${recordedLeveledCount}`} · Prepared: ${prepared.length}/${prepLimit}</div>
          </div>
          <button type="button" class="btn" style="cursor:pointer;" onclick="state.spellPickerOpen=false; render();">Close</button>
        </div>
        ${state.spellPrepNotice ? `<div class="badge warn" style="display:block; margin-bottom:10px; padding:7px 10px; border:1px solid rgba(248,113,113,0.65); background:rgba(239,68,68,0.16); color:#fca5a5;">${esc(state.spellPrepNotice)}</div>` : ""}
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:12px;">
          <div style="padding:10px 12px; border-radius:8px; border:1px solid rgba(148,163,184,0.25); background:rgba(15,23,42,0.55);">
            <div style="font-weight:700; font-size:0.85rem; margin-bottom:8px;">Known / Recorded by Level (${recorded.length})</div>
            ${recordedGroups.length ? recordedGroups.map((grp) => `
              <div style="margin-bottom:10px;">
                <div class="tile-sub" style="font-weight:700; font-size:0.74rem; text-transform:uppercase; letter-spacing:0.06em; color:${grp.levelNum === 0 ? "#86efac" : "#c4b5fd"}; margin-bottom:4px; padding-bottom:2px; border-bottom:1px solid rgba(148,163,184,0.18);">${esc(grp.label)} · ${grp.items.length}</div>
                ${grp.items.map((nm) => {
                  const safeNm = JSON.stringify(nm).replace(/"/g, "&quot;");
                  const ok = isAllowed(nm);
                  const lvl = resolvePickerSpellLevel(nm);
                  return `<div class="row" style="align-items:center; justify-content:space-between; gap:8px; padding:4px 0; border-bottom:1px solid rgba(148,163,184,0.12);"><div class="row" style="gap:6px; align-items:center; flex-wrap:wrap;"><span style="font-size:0.84rem; color:${ok ? "#e2e8f0" : "#fca5a5"};">${esc(nm)}${!ok ? " (Ineligible)" : ""}</span><span class="badge" style="background:rgba(168,85,247,0.16); color:#d8b4fe; border:1px solid rgba(168,85,247,0.4);">${esc(lvl)}</span></div><button type="button" class="btn" style="cursor:pointer; font-size:0.74rem; padding:3px 8px;" onclick="window.__removeClassSpell(${safeNm});">Remove</button></div>`;
                }).join("")}
              </div>
            `).join("") : `<div class="empty">No spells recorded</div>`}
          </div>
          <div style="padding:10px 12px; border-radius:8px; border:1px solid rgba(56,189,248,0.3); background:rgba(15,23,42,0.55);">
            <div style="font-weight:700; font-size:0.85rem; color:#7dd3fc; margin-bottom:8px;">Eligible to Add by Level (${eligibleToAdd.length})</div>
            ${eligibleGroups.length ? eligibleGroups.map((grp) => {
              const isCantGrp = grp.levelNum === 0;
              const grpFull = isCantGrp ? !canAddCantrip : !canAddLeveledKnown;
              const capLabel = isCantGrp
                ? (cantripCap > 0 ? `${cantrips.length}/${cantripCap}` : "")
                : (knownMax > 0 ? `${known.length}/${knownMax}` : "");
              return `
              <div style="margin-bottom:10px;">
                <div class="tile-sub" style="font-weight:700; font-size:0.74rem; text-transform:uppercase; letter-spacing:0.06em; color:${grpFull ? "#fca5a5" : (isCantGrp ? "#86efac" : "#7dd3fc")}; margin-bottom:4px; padding-bottom:2px; border-bottom:1px solid rgba(56,189,248,0.22);">${esc(grp.label)} · ${grp.items.length}${capLabel ? ` · Cap ${esc(capLabel)}${grpFull ? " (FULL)" : ""}` : ""}</div>
                ${grp.items.map((nm) => {
                  const safeNm = JSON.stringify(nm).replace(/"/g, "&quot;");
                  const lvl = resolvePickerSpellLevel(nm);
                  const isCantRow = isCantripSpell(nm);
                  const rowFull = isCantRow ? !canAddCantrip : !canAddLeveledKnown;
                  const fullMsg = isCantRow
                    ? `Cantrips known limit reached (${cantrips.length}/${cantripCap}). Remove a cantrip first.`
                    : `Known spells limit reached (${known.length}/${knownMax}). Remove a known spell first.`;
                  const safeMsg = JSON.stringify(fullMsg).replace(/"/g, "&quot;");
                  return `<div class="row" style="align-items:center; justify-content:space-between; gap:8px; padding:4px 0; border-bottom:1px solid rgba(148,163,184,0.12);"><div class="row" style="gap:6px; align-items:center; flex-wrap:wrap;"><span style="font-size:0.84rem; color:${rowFull ? "var(--muted)" : "#e2e8f0"};">${esc(nm)}</span><span class="badge" style="background:rgba(168,85,247,0.16); color:#d8b4fe; border:1px solid rgba(168,85,247,0.4);">${esc(lvl)}</span></div><button type="button" class="btn" ${rowFull ? `aria-disabled="true" title="${esc(fullMsg)}" style="cursor:not-allowed; opacity:0.48; font-size:0.74rem; padding:3px 9px; background:rgba(148,163,184,0.14); color:#cbd5e1; border:1px solid rgba(148,163,184,0.35);" onclick="event.preventDefault(); state.spellPrepNotice=${safeMsg}; render();"` : `style="cursor:pointer; font-size:0.74rem; padding:3px 9px; background:rgba(16,185,129,0.18); color:#6ee7b7; border:1px solid rgba(52,211,153,0.5);" onclick="window.__addClassSpell(${safeNm});"`}>${rowFull ? "Limit Reached" : "Add"}</button></div>`;
                }).join("")}
              </div>
            `}).join("") : `<div class="empty">No additional eligible spells in pool</div>`}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderDiaryEntryWindow() {
  const logId = String(state.diaryModalLogId || "").trim();
  if (!logId || !state.detail || typeof state.detail !== "object") return "";
  const logs = Array.isArray(state.detail.session_logs) ? state.detail.session_logs : [];
  const entry = logs.find((l) => String(l?.id || "") === logId);
  if (!entry) return "";
  const det = (entry.details_json && typeof entry.details_json === "object") ? entry.details_json : {};
  const baseTitle = det.title || "Story Diary Entry";
  const diaryLevel = det.level ?? det.to_level ?? "";
  const title = diaryLevel ? `${baseTitle} · Lv.${diaryLevel}` : baseTitle;
  const metaBits = [
    det.session ? `Session ${det.session}` : "",
    det.in_game_day ? `Day ${det.in_game_day}` : "",
    det.location_name || ""
  ].filter(Boolean);
  const paragraphs = String(entry.summary || "")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  return `
    <div style="position:fixed; inset:0; z-index:999; background:rgba(7,9,14,0.84); backdrop-filter:blur(6px); overflow-y:auto; padding:24px 16px;" onclick="state.diaryModalLogId=''; render();">
      <div class="card" style="max-width:740px; margin:28px auto; border:1px solid rgba(245,158,11,0.45); background:#111622;" onclick="event.stopPropagation();">
        <div class="row" style="align-items:center; justify-content:space-between; gap:12px; margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">${esc(title)}</h3>
            <div class="tile-sub" style="margin-top:3px;">${esc(metaBits.join(" · "))}${entry.created_at ? `${metaBits.length ? " · " : ""}${esc(entry.created_at)}` : ""}</div>
          </div>
          <button type="button" class="btn" style="cursor:pointer;" onclick="state.diaryModalLogId=''; render();">Close</button>
        </div>
        <div>
          ${(paragraphs.length ? paragraphs : [String(entry.summary || "")]).map((p) => `<p style="margin:10px 0 0; color:#e2e8f0; line-height:1.72; font-size:0.96rem;">${esc(p)}</p>`).join("")}
        </div>
      </div>
    </div>
  `;
}

if (typeof window !== "undefined") {
  window.__manualSaveCampaign = async (btnEl) => {
    const campId = state.selectedCampaignId || state.activeCampaignId || state.detail?.campaign?.campaign_id;
    if (!campId) return;
    const prevLabel = btnEl?.textContent;
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = "Saving…";
    }
    try {
      const ch = state.detail?.character || {};
      const c = state.detail?.campaign || {};
      const curSaveId = String(c.active_save_id || ch.level || "1.1");
      const nextSaveId = /^\d+\.\d+$/.test(curSaveId)
        ? `${curSaveId.split(".")[0]}.${Number(curSaveId.split(".")[1]) + 1}`
        : `${ch.level || 1}.1`;
      const resp = await fetch(`/api/campaigns/${encodeURIComponent(campId)}/saves`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          save_id: nextSaveId,
          save_status: "saved",
          resolved_by_save_id: nextSaveId
        })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        state.saveActionNotice = { ok: false, text: data?.error || `Manual save failed (${resp.status}).` };
        render();
        return;
      }
      if (typeof loadCampaign === "function") {
        await loadCampaign(campId, state.view || "dashboard");
      } else {
        const detailResp = await fetch(`/api/campaigns/${encodeURIComponent(campId)}`);
        if (detailResp.ok) {
          state.detail = await detailResp.json();
        }
      }
      state.saveActionNotice = { ok: true, text: `Saved continuity snapshot ${nextSaveId} and resolved any pending save errors.` };
      render();
    } catch (err) {
      state.saveActionNotice = { ok: false, text: err?.message || "Manual save failed." };
      render();
    } finally {
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = prevLabel || "Manual Save";
      }
    }
  };
}

function render() {
  if (!state.apDetailKey && typeof window !== "undefined" && window.location.hash.startsWith("#ap=")) {
    const hashKey = decodeURIComponent(window.location.hash.slice(4)).trim();
    if (hashKey && (state.presets?.preset_adventure_paths || []).some((a) => a.ap_key === hashKey)) {
      state.apDetailKey = hashKey;
    }
  }
  if (!state.worldDetailKey && typeof window !== "undefined" && window.location.hash.startsWith("#world=")) {
    const worldKey = decodeURIComponent(window.location.hash.slice(7)).trim();
    if (worldKey) {
      state.worldDetailKey = worldKey;
    }
  }
  const host = document.getElementById("app");
  if (state.view === "overview") renderOverview();
  else if (state.view === "setup") renderSetup();
  else if (state.view === "level_up") {
    if (host) host.innerHTML = renderLevelUpPopup();
    return;
  } else renderDashboard();
  if (host) {
    const worldOverlay = renderWorldReaderOverlay();
    if (worldOverlay) host.insertAdjacentHTML("beforeend", worldOverlay);
    const speciesOverlay = renderSpeciesReaderOverlay();
    if (speciesOverlay) host.insertAdjacentHTML("beforeend", speciesOverlay);
    const apOverlay = renderApReaderOverlay();
    if (apOverlay) host.insertAdjacentHTML("beforeend", apOverlay);
    const entityPopup = renderEntityPopup();
    if (entityPopup) host.insertAdjacentHTML("beforeend", entityPopup);
    const spellPicker = renderSpellPickerWindow();
    const diaryModal = renderDiaryEntryWindow();
    const deleteModal = renderDeleteCampaignModal();
    if (spellPicker) host.insertAdjacentHTML("beforeend", spellPicker);
    if (diaryModal) host.insertAdjacentHTML("beforeend", diaryModal);
    if (deleteModal) host.insertAdjacentHTML("beforeend", deleteModal);
    host.querySelectorAll("img[data-load-art]").forEach(img => refreshDossierArt(img));
  }
}

loadInitial();
