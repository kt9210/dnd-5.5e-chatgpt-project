const API = window.__HATCHABLE__?.api || "/api";

let state = {
  view: "overview",
  campaignId: null,
  activeTab: "main",
  campaignsGrouped: { active: [], paused: [], archived_and_completed: [] },
  presets: { preset_worlds: [], preset_stat_methods: [] },
  detail: null,
  validationError: "",
  notice: ""
};

function esc(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderIcon(url, label) {
  if (url) {
    return `<div class="icon-box"><img src="${esc(url)}" alt="${esc(label)}" /></div>`;
  }
  const initial = (label || "?").trim().charAt(0).toUpperCase() || "?";
  return `<div class="icon-box">${esc(initial)}</div>`;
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
  state.presets = presetJson || { preset_worlds: [], preset_stat_methods: [] };

  if (targetId) {
    await loadCampaign(targetId, pathMatch ? "setup" : "dashboard");
  } else {
    showOverview();
  }
}

async function loadCampaign(campaignId, targetView = "dashboard") {
  state.campaignId = campaignId;
  state.view = targetView;
  state.validationError = "";
  state.notice = "";
  const res = await fetch(`${API}/campaigns/${encodeURIComponent(campaignId)}`);
  if (!res.ok) {
    state.detail = null;
    showOverview();
    return;
  }
  state.detail = await res.json();
  document.getElementById("btn-setup").style.display = "inline-block";
  document.getElementById("btn-dash").style.display = "inline-block";
  render();
}

function showOverview() {
  state.view = "overview";
  state.campaignId = null;
  state.detail = null;
  document.getElementById("btn-setup").style.display = "none";
  document.getElementById("btn-dash").style.display = "none";
  fetch(`${API}/campaigns`)
    .then((r) => r.json())
    .then((d) => {
      state.campaignsGrouped = d.grouped || { active: [], paused: [], archived_and_completed: [] };
      render();
    });
}

function openSetup() {
  if (!state.campaignId) return;
  state.view = "setup";
  state.validationError = "";
  render();
}

function openDashboard() {
  if (!state.campaignId) return;
  state.view = "dashboard";
  render();
}

async function createQuickCampaign() {
  const res = await fetch(`${API}/campaigns`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      setting_name: state.presets.preset_worlds?.[0]?.world_name || "Forgotten Realms",
      upscaling_mode: "builtin_5e_to_55e"
    })
  });
  const data = await res.json();
  if (data.campaign?.campaign_id) {
    history.pushState({}, "", `/campaigns/${encodeURIComponent(data.campaign.campaign_id)}/setup`);
    await loadCampaign(data.campaign.campaign_id, "setup");
  }
}

function renderTileGroup(title, list) {
  const cards = (list || []).map((c) => {
    const label = c.character_name || c.campaign_name;
    return `
      <div class="tile" onclick="loadCampaign('${esc(c.campaign_id)}', ${c.is_locked ? "'dashboard'" : "'setup'"})">
        ${renderIcon(c.character_image_url, label)}
        <div>
          <div class="tile-title">${esc(c.campaign_name)}</div>
          <div class="tile-sub">${esc(c.setting_name || "Unset World")} · <span class="badge">${esc(c.status)}</span></div>
        </div>
      </div>
    `;
  }).join("");
  return `<h2>${esc(title)}</h2><div class="grid">${cards || '<div class="empty">None yet</div>'}</div>`;
}

function renderOverview() {
  const g = state.campaignsGrouped;
  document.getElementById("app").innerHTML = `
    ${renderTileGroup("Active Campaigns", g.active)}
    ${renderTileGroup("Paused Campaigns", g.paused)}
    ${renderTileGroup("Archived & Completed", g.archived_and_completed)}
  `;
}

function calcMod(score) {
  const m = Math.floor((Number(score || 10) - 10) / 2);
  return m >= 0 ? `+${m}` : `${m}`;
}

function renderSetup() {
  const c = state.detail?.campaign || {};
  const ch = state.detail?.character || {};
  const ws = state.detail?.world_state || {};
  const isLocked = Boolean(c.is_locked) || Boolean(ch.is_locked);

  const worldOptions = (state.presets.preset_worlds || []).map((w) =>
    `<option value="${esc(w.world_name)}" ${(c.setting_name === w.world_name) ? "selected" : ""}>${esc(w.world_name)}</option>`
  ).join("");

  document.getElementById("app").innerHTML = `
    <div class="card">
      <div class="row" style="justify-content:space-between; align-items:center;">
        <div>
          <div style="font-weight:700; font-size:1.1rem;">${esc(c.campaign_name)}</div>
          <div class="tile-sub">ID: ${esc(c.campaign_id)} · Save: ${esc(c.active_save_id || "unsaved")}</div>
        </div>
        <span class="badge">${isLocked ? "Locked (Scene 1+)" : "Pre-Scene-1 Draft"}</span>
      </div>
    </div>
    ${state.validationError ? `<div class="error-box">${esc(state.validationError)}</div>` : ""}
    ${state.notice ? `<div class="ok-box">${esc(state.notice)}</div>` : ""}
    <div class="card">
      <h3>Campaign &amp; World</h3>
      <div class="row">
        <div class="field">
          <label>Campaign Name</label>
          <input id="f-camp-name" value="${esc(c.campaign_name || "")}" />
        </div>
        <div class="field">
          <label>Custom Name?</label>
          <select id="f-custom-name">
            <option value="false" ${!c.is_custom_name ? "selected" : ""}>Auto (Level — Name — Subclass Class)</option>
            <option value="true" ${c.is_custom_name ? "selected" : ""}>Custom Title</option>
          </select>
        </div>
        <div class="field">
          <label>World / Setting</label>
          <select id="f-world">${worldOptions}</select>
        </div>
      </div>
      <div class="field">
        <label>Adventure Hook</label>
        <input id="f-hook" value="${esc(c.adventure_hook || "")}" placeholder="Set by Gemini after world setup" />
      </div>
    </div>

    <div class="card">
      <h3>Primary Character (*)</h3>
      <div class="row">
        <div class="field">
          <label>Character Name *</label>
          <input id="f-char-name" value="${esc(ch.character_name || "")}" />
        </div>
        <div class="field">
          <label>Species / Lineage *</label>
          <input id="f-species" value="${esc(ch.species_or_lineage || "")}" />
        </div>
        <div class="field">
          <label>Class *</label>
          <input id="f-class" value="${esc(ch.class_name || "")}" ${isLocked ? "disabled" : ""} />
        </div>
        <div class="field">
          <label>Subclass</label>
          <input id="f-subclass" value="${esc(ch.subclass_name || "")}" ${isLocked ? "disabled" : ""} />
        </div>
      </div>
      <div class="row">
        <div class="field">
          <label>Starting Level *</label>
          <select id="f-start-level" ${isLocked ? "disabled" : ""}>
            <option value="1" ${Number(ch.starting_level) !== 3 ? "selected" : ""}>Level 1</option>
            <option value="3" ${Number(ch.starting_level) === 3 ? "selected" : ""}>Level 3</option>
          </select>
        </div>
        <div class="field">
          <label>Starting Gear Path *</label>
          <select id="f-gear-mode" ${isLocked ? "disabled" : ""}>
            <option value="pack_plus_gold" ${ch.starting_gear_mode !== "gold_only" ? "selected" : ""}>Gear Pack + Gold</option>
            <option value="gold_only" ${ch.starting_gear_mode === "gold_only" ? "selected" : ""}>Gold-Only Self-Outfitting</option>
          </select>
        </div>
        <div class="field">
          <label>Max HP *</label>
          <input id="f-max-hp" type="number" min="1" value="${esc(ch.max_hp || 12)}" />
        </div>
        <div class="field">
          <label>Character Image URL</label>
          <input id="f-img" value="${esc(ch.character_image_url || "")}" placeholder="Optional image URL" />
        </div>
      </div>
      <div class="row">
        ${["str", "dex", "con", "int", "wis", "cha"].map((k) => {
          const val = ch[`${k}_score`] ?? 10;
          return `<div class="field" style="min-width:120px;">
            <label>${k.toUpperCase()} (${calcMod(val)})</label>
            <input id="f-stat-${k}" type="number" min="1" max="20" value="${esc(val)}" ${isLocked ? "disabled" : ""} />
          </div>`;
        }).join("")}
      </div>
      <div class="field">
        <label>Backstory (Optional)</label>
        <textarea id="f-backstory" rows="2">${esc(ch.backstory || "")}</textarea>
      </div>
    </div>

    <div class="card">
      <h3>Rules &amp; Toggles (No Coin Weight · CP/SP/GP Only Always On)</h3>
      <div class="row">
        <div class="field">
          <label>Combat Mode</label>
          <select id="f-combat">
            <option value="narrative" ${ws.combat_mode !== "turn_by_turn" ? "selected" : ""}>Narrative Combat</option>
            <option value="turn_by_turn" ${ws.combat_mode === "turn_by_turn" ? "selected" : ""}>Turn-by-Turn Combat</option>
          </select>
        </div>
        <div class="field">
          <label>Progression Mode</label>
          <select id="f-prog">
            <option value="milestone" ${ws.progression_mode !== "xp" ? "selected" : ""}>Milestone (Default)</option>
            <option value="xp" ${ws.progression_mode === "xp" ? "selected" : ""}>XP-Based</option>
          </select>
        </div>
        <div class="field">
          <label>Dice Roll Preference</label>
          <select id="f-dice">
            <option value="player_rolls" ${ws.dice_roll_mode !== "dm_rolls" ? "selected" : ""}>Player Rolls &amp; Reports</option>
            <option value="dm_rolls" ${ws.dice_roll_mode === "dm_rolls" ? "selected" : ""}>Prompt &amp; DM / Automated Rolls</option>
          </select>
        </div>
      </div>
      <div class="row">
        <label><input id="f-enc" type="checkbox" ${ws.track_encumbrance ? "checked" : ""} /> Track Encumbrance (non-coin gear)</label>
        <label><input id="f-ammo" type="checkbox" ${ws.abstract_ammo_and_minor_components !== false ? "checked" : ""} /> Abstract Ammo &amp; Minor Components (&lt; 10 gp)</label>
        <label><input id="f-junk" type="checkbox" ${ws.track_everyday_junk ? "checked" : ""} /> Track Everyday Junk</label>
      </div>
    </div>

    <div class="row" style="justify-content:flex-end;">
      <button onclick="saveSetup(false)">Save Draft</button>
      <button class="primary" onclick="saveSetup(true)">Save &amp; Launch Scene 1</button>
    </div>
  `;
}

async function saveSetup(launchScene1) {
  const charName = document.getElementById("f-char-name").value.trim();
  const species = document.getElementById("f-species").value.trim();
  const className = document.getElementById("f-class").value.trim();
  const startLevel = Number(document.getElementById("f-start-level").value || 1);
  const maxHp = Number(document.getElementById("f-max-hp").value || 0);

  const missing = [];
  if (!charName) missing.push("Character Name");
  if (!species) missing.push("Species / Lineage");
  if (!className) missing.push("Class");
  if (!startLevel) missing.push("Starting Level");
  if (!maxHp || maxHp < 1) missing.push("Max HP");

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
  const stats = {};
  for (const k of ["str", "dex", "con", "int", "wis", "cha"]) {
    stats[`${k}_score`] = Number(document.getElementById(`f-stat-${k}`).value || 10);
    stats[`base_${k}`] = stats[`${k}_score`];
  }

  await fetch(`${API}/campaigns/${encodeURIComponent(id)}/character`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      character_name: charName,
      species_or_lineage: species,
      class_name: className,
      subclass_name: document.getElementById("f-subclass").value.trim(),
      starting_level: startLevel,
      level: startLevel,
      max_hp: maxHp,
      current_hp: maxHp,
      backstory: document.getElementById("f-backstory").value,
      character_image_url: document.getElementById("f-img").value.trim() || null,
      starting_gear_mode: document.getElementById("f-gear-mode").value,
      ...stats
    })
  });

  await fetch(`${API}/campaigns/${encodeURIComponent(id)}/world`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      combat_mode: document.getElementById("f-combat").value,
      progression_mode: document.getElementById("f-prog").value,
      dice_roll_mode: document.getElementById("f-dice").value,
      track_encumbrance: document.getElementById("f-enc").checked,
      abstract_ammo_and_minor_components: document.getElementById("f-ammo").checked,
      track_everyday_junk: document.getElementById("f-junk").checked
    })
  });

  await fetch(`${API}/campaigns/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      campaign_name: document.getElementById("f-camp-name").value.trim(),
      is_custom_name: document.getElementById("f-custom-name").value === "true",
      setting_name: document.getElementById("f-world").value,
      adventure_hook: document.getElementById("f-hook").value.trim() || null,
      is_locked: launchScene1,
      scene_1_launched: launchScene1
    })
  });

  await loadCampaign(id, launchScene1 ? "dashboard" : "setup");
  state.notice = launchScene1
    ? `Saved and locked for Scene 1! Return to Gemini chat to launch Scene 1 for Campaign ID: ${id}.`
    : "Draft saved.";
  render();
}

function renderDashboard() {
  const d = state.detail || {};
  const c = d.campaign || {};
  const ch = d.character || {};
  const ws = d.world_state || {};

  const tabList = [
    ["main", "Main Campaign"],
    ["world", "World"],
    ["locations", "Locations"],
    ["npcs", "NPCs"],
    ["shops", "Shops"]
  ];

  let bodyHtml = "";
  if (state.activeTab === "main") {
    const quests = (d.quests_or_clocks || []).filter((q) => q.scope !== "world");
    const logs = d.session_logs || [];
    bodyHtml = `
      <div class="card">
        <h3>${esc(c.campaign_name)}</h3>
        <div class="tile-sub">Setting: ${esc(c.setting_name || "Unset")} · Hook: ${esc(c.adventure_hook || "Pending")} · Save: ${esc(c.active_save_id || "none")}</div>
        <div style="margin-top:8px;">PC: <strong>${esc(ch.character_name || "None")}</strong> (${esc(ch.class_name || "")} Lv.${esc(ch.level || 1)}) · HP ${esc(ch.current_hp ?? 0)}/${esc(ch.max_hp ?? 0)} (Temp ${esc(ch.temp_hp ?? 0)})</div>
      </div>
      <div class="card">
        <h3>Quests &amp; Campaign Clocks</h3>
        ${quests.map((q) => `<div><strong>[${esc(q.entry_type)}]</strong> ${esc(q.title)} (${esc(q.progress_current)}/${esc(q.progress_max)}) — ${esc(q.status)}</div>`).join("") || '<div class="empty">No campaign quests or clocks yet</div>'}
      </div>
      <div class="card">
        <h3>Recent Session Logs</h3>
        ${logs.map((l) => `<div><strong>[${esc(l.event_type)}]</strong> ${esc(l.summary)}</div>`).join("") || '<div class="empty">No session logs yet</div>'}
      </div>
    `;
  } else if (state.activeTab === "world") {
    const worldClocks = (d.quests_or_clocks || []).filter((q) => q.scope === "world");
    bodyHtml = `
      <div class="card">
        <h3>World State</h3>
        <div>Location: <strong>${esc(ws.current_location_name || "Unknown")}</strong> · Day ${esc(ws.in_game_day || 1)} (${esc(ws.in_game_time || "Morning")}) · Weather: ${esc(ws.weather || "Clear")}</div>
        <div style="margin-top:8px;">Always-On: <strong>No Coin Weight</strong> · <strong>CP/SP/GP Only</strong> · Combat: <strong>${esc(ws.combat_mode)}</strong> · Leveling: <strong>${esc(ws.progression_mode)}</strong></div>
      </div>
      <div class="card">
        <h3>World &amp; Faction Clocks</h3>
        ${worldClocks.map((q) => `<div>${esc(q.title)} (${esc(q.progress_current)}/${esc(q.progress_max)}) — ${esc(q.status)}</div>`).join("") || '<div class="empty">No world clocks yet</div>'}
      </div>
    `;
  } else if (state.activeTab === "locations") {
    bodyHtml = (d.locations || []).map((loc) => `
      <div class="card row" style="align-items:center;">
        ${renderIcon(loc.image_url, loc.name)}
        <div>
          <div style="font-weight:700;">${esc(loc.name)} <span class="badge">${esc(loc.image_status)}</span></div>
          <div class="tile-sub">${esc(loc.location_type)} — ${esc(loc.summary || loc.notes)}</div>
        </div>
      </div>
    `).join("") || '<div class="empty">No locations discovered yet</div>';
  } else if (state.activeTab === "npcs") {
    bodyHtml = (d.npcs || []).map((npc) => `
      <div class="card row" style="align-items:center;">
        ${renderIcon(npc.image_url, npc.name)}
        <div>
          <div style="font-weight:700;">${esc(npc.name)} <span class="badge">${esc(npc.relationship_status)}</span> <span class="badge">${esc(npc.image_status)}</span></div>
          <div class="tile-sub">Location: ${esc(npc.current_location_name || "Unknown")} · Companion: ${npc.is_companion ? "Yes" : "No"}</div>
        </div>
      </div>
    `).join("") || '<div class="empty">No NPCs met yet</div>';
  } else if (state.activeTab === "shops") {
    bodyHtml = (d.shops || []).map((sh) => `
      <div class="card row" style="align-items:center;">
        ${renderIcon(sh.image_url, sh.shop_name)}
        <div>
          <div style="font-weight:700;">${esc(sh.shop_name)} <span class="badge">${esc(sh.image_status)}</span></div>
          <div class="tile-sub">Location: ${esc(sh.location_name || "Unknown")} · Stock items: ${Array.isArray(sh.stock_json) ? sh.stock_json.length : 0}</div>
        </div>
      </div>
    `).join("") || '<div class="empty">No shops discovered yet</div>';
  }

  document.getElementById("app").innerHTML = `
    ${state.notice ? `<div class="ok-box">${esc(state.notice)}</div>` : ""}
    <div class="tabs">
      ${tabList.map(([k, label]) =>
        `<button class="${state.activeTab === k ? "active" : ""}" onclick="state.activeTab='${k}'; render();">${esc(label)}</button>`
      ).join("")}
    </div>
    ${bodyHtml}
  `;
}

function render() {
  if (state.view === "overview") return renderOverview();
  if (state.view === "setup") return renderSetup();
  return renderDashboard();
}

loadInitial();