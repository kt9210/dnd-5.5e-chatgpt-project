import { db, storage } from "hatchable";
import crypto from "node:crypto";

export const access = "public";
export const methods = ["POST"];

const MAX_BYTES = 6 * 1024 * 1024;
const ALLOWED_MIMES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const VALID_SCOPES = new Set(["character", "location", "npc", "shop", "world"]);

function normalizeName(input = "") {
  return String(input)
    .toLowerCase()
    .replace(/\.[a-z0-9]{2,5}$/i, "")
    .replace(/^(character|npc|location|shop|world)[_-]{1,2}/i, "")
    .replace(/[—–-]+/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseLabel(rawLabel = "") {
  const cleaned = String(rawLabel || "").trim();
  const withoutExt = cleaned.replace(/\.[a-z0-9]{2,5}$/i, "");
  const prefixMatch = withoutExt.match(/^(character|npc|location|shop|world)[_-]{1,2}(.+)$/i);
  if (prefixMatch) {
    return {
      scopeHint: prefixMatch[1].toLowerCase(),
      name: prefixMatch[2].trim(),
      normalized: normalizeName(prefixMatch[2])
    };
  }
  return {
    scopeHint: null,
    name: withoutExt,
    normalized: normalizeName(withoutExt)
  };
}

function extFromMimeOrName(mimeType = "", nameOrUrl = "") {
  const m = String(mimeType).toLowerCase();
  const rawExt = (String(nameOrUrl).split("?")[0].split(".").pop() || "").toLowerCase();
  if (m === "image/jpeg" || rawExt === "jpg" || rawExt === "jpeg") return { mime: "image/jpeg", ext: "jpg" };
  if (m === "image/webp" || rawExt === "webp") return { mime: "image/webp", ext: "webp" };
  if (m === "image/gif" || rawExt === "gif") return { mime: "image/gif", ext: "gif" };
  if (m === "image/png" || rawExt === "png") return { mime: "image/png", ext: "png" };
  return { mime: m || "image/png", ext: "png" };
}

function isSafePublicHttpUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (!["http:", "https:"].includes(parsed.protocol)) return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      host.endsWith(".local") ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch (_err) {
    return false;
  }
}

async function loadCampaignCandidates(campaignId) {
  const candidates = [];

  const [chars, worlds, npcs, locs, shops] = await Promise.all([
    db.query(
      `SELECT id::text AS id, character_name AS name, COALESCE(image_status, 'pending') AS image_status
       FROM characters WHERE campaign_id = $1`,
      [campaignId]
    ).catch(() => ({ rows: [] })),
    db.query(
      `SELECT id::text AS id, COALESCE(current_location_name, 'World Scene') AS name, COALESCE(image_status, 'pending') AS image_status
       FROM world_state WHERE campaign_id = $1`,
      [campaignId]
    ).catch(() => ({ rows: [] })),
    db.query(
      `SELECT id::text AS id, name, COALESCE(image_status, 'pending') AS image_status
       FROM npcs WHERE campaign_id = $1`,
      [campaignId]
    ).catch(() => ({ rows: [] })),
    db.query(
      `SELECT id::text AS id, name, COALESCE(image_status, 'pending') AS image_status
       FROM locations WHERE campaign_id = $1`,
      [campaignId]
    ).catch(() => ({ rows: [] })),
    db.query(
      `SELECT id::text AS id, shop_name AS name, COALESCE(image_status, 'pending') AS image_status
       FROM shops WHERE campaign_id = $1`,
      [campaignId]
    ).catch(() => ({ rows: [] }))
  ]);

  for (const r of chars.rows || []) candidates.push({ scope: "character", id: r.id, name: r.name, norm: normalizeName(r.name) });
  for (const r of worlds.rows || []) candidates.push({ scope: "world", id: r.id, name: r.name, norm: normalizeName(r.name) });
  for (const r of npcs.rows || []) candidates.push({ scope: "npc", id: r.id, name: r.name, norm: normalizeName(r.name) });
  for (const r of locs.rows || []) candidates.push({ scope: "location", id: r.id, name: r.name, norm: normalizeName(r.name) });
  for (const r of shops.rows || []) candidates.push({ scope: "shop", id: r.id, name: r.name, norm: normalizeName(r.name) });

  return candidates;
}

function resolveCandidate(candidates, scopeHint, rawName) {
  const parsed = parseLabel(rawName);
  const effectiveScope = VALID_SCOPES.has(scopeHint) ? scopeHint : parsed.scopeHint;
  const targetNorm = parsed.normalized;
  if (!targetNorm) {
    return { status: "unmatched", reason: "Could not derive a target name.", matches: [] };
  }

  let pool = candidates.filter((c) => c.norm === targetNorm);
  if (effectiveScope) {
    const scoped = pool.filter((c) => c.scope === effectiveScope);
    if (scoped.length === 1) return { status: "matched", match: scoped[0] };
    if (scoped.length > 1) return { status: "ambiguous", reason: "Multiple records share that scope and name.", matches: scoped };
    // If scope hint didn't match exact pool, try all campaign records with same name
    if (pool.length === 1) return { status: "matched", match: pool[0] };
    if (pool.length > 1) return { status: "ambiguous", reason: "Matched multiple scopes; specify scope.", matches: pool };
    return { status: "unmatched", reason: `No ${effectiveScope} matched "${parsed.name}".`, matches: [] };
  }

  if (pool.length === 1) return { status: "matched", match: pool[0] };
  if (pool.length > 1) return { status: "ambiguous", reason: "Matched multiple scopes; use scope__name.", matches: pool };
  return { status: "unmatched", reason: `No campaign record matched "${parsed.name}".`, matches: [] };
}

async function attachToEntity(campaignId, match, key, permanentUrl) {
  if (match.scope === "character") {
    await db.query(
      `UPDATE characters
       SET character_image_key = $1, character_image_url = $2, image_status = 'attached', updated_at = NOW()
       WHERE campaign_id = $3 AND id::text = $4`,
      [key, permanentUrl, campaignId, match.id]
    );
    return;
  }
  if (match.scope === "world") {
    await db.query(
      `UPDATE world_state
       SET image_key = $1, image_url = $2, image_status = 'attached', updated_at = NOW()
       WHERE campaign_id = $3 AND id::text = $4`,
      [key, permanentUrl, campaignId, match.id]
    );
    return;
  }
  const tableMap = { location: "locations", npc: "npcs", shop: "shops" };
  const table = tableMap[match.scope];
  if (!table) throw new Error(`Unsupported scope: ${match.scope}`);
  await db.query(
    `UPDATE ${table}
     SET image_key = $1, image_url = $2, image_status = 'attached', updated_at = NOW()
     WHERE campaign_id = $3 AND id::text = $4`,
    [key, permanentUrl, campaignId, match.id]
  );
}

function parseUrlLines(urlsText = "") {
  const lines = String(urlsText || "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  return lines.map((line, idx) => {
    const parts = line.split("|").map((p) => p.trim());
    let scope = null;
    let name = "";
    let url = "";

    if (parts.length >= 3) {
      scope = VALID_SCOPES.has(parts[0].toLowerCase()) ? parts[0].toLowerCase() : null;
      name = parts[1];
      url = parts[2];
    } else if (parts.length === 2) {
      if (VALID_SCOPES.has(parts[0].toLowerCase())) {
        scope = parts[0].toLowerCase();
        url = parts[1];
      } else {
        name = parts[0];
        url = parts[1];
      }
    } else {
      url = parts[0];
    }

    if (!name && url) {
      try {
        const u = new URL(url);
        const seg = decodeURIComponent(u.pathname.split("/").pop() || `item_${idx + 1}`);
        name = seg.replace(/\.[a-z0-9]{2,5}$/i, "").replace(/[-_+]+/g, " ");
      } catch (_err) {
        name = `item_${idx + 1}`;
      }
    }

    return { source: line, scope, name, url };
  });
}

export default async function (req, res) {
  const body = req.body || {};
  const campaignId = String(body.campaign_id || req.query?.campaign_id || "").trim();
  const dryRun = Boolean(body.dry_run === true || body.dry_run === "true");

  if (!campaignId) {
    return res.status(400).json({ error: "campaign_id is required." });
  }

  const candidates = await loadCampaignCandidates(campaignId);
  const results = [];

  // 1. Multipart files (browse upload)
  const files = Array.isArray(req.files) ? req.files : [];
  for (const file of files) {
    const filename = file.filename || file.field || "upload.png";
    const resolution = resolveCandidate(candidates, null, filename);

    if (resolution.status !== "matched") {
      results.push({
        source: filename,
        type: "file",
        status: resolution.status,
        reason: resolution.reason,
        matches: resolution.matches || []
      });
      continue;
    }

    const buffer = file.buffer;
    if (!buffer || buffer.length === 0) {
      results.push({ source: filename, type: "file", status: "failed", reason: "Empty file." });
      continue;
    }
    if (buffer.length > MAX_BYTES) {
      results.push({ source: filename, type: "file", status: "failed", reason: "Exceeds 6 MB limit." });
      continue;
    }
    const { mime, ext } = extFromMimeOrName(file.contentType, filename);
    if (!ALLOWED_MIMES.has(mime)) {
      results.push({ source: filename, type: "file", status: "failed", reason: `Unsupported type ${mime}.` });
      continue;
    }

    if (dryRun) {
      results.push({
        source: filename,
        type: "file",
        status: "matched",
        scope: resolution.match.scope,
        entity_id: resolution.match.id,
        entity_name: resolution.match.name
      });
      continue;
    }

    const key = `campaigns/${campaignId}/${resolution.match.scope}/${crypto.randomUUID()}.${ext}`;
    const signedUrl = await storage.put(key, buffer, mime);
    let permanentUrl = signedUrl;
    try {
      permanentUrl = await storage.urlPermanent(key);
    } catch (_err) {
      permanentUrl = signedUrl;
    }

    await attachToEntity(campaignId, resolution.match, key, permanentUrl);
    results.push({
      source: filename,
      type: "file",
      status: "attached",
      scope: resolution.match.scope,
      entity_id: resolution.match.id,
      entity_name: resolution.match.name,
      image_key: key,
      image_url: permanentUrl
    });
  }

  // 2. Batch URL lines (urls_text or items array)
  const urlItems = [];
  if (typeof body.urls_text === "string" && body.urls_text.trim()) {
    urlItems.push(...parseUrlLines(body.urls_text));
  }
  if (Array.isArray(body.items)) {
    for (const item of body.items) {
      if (!item || !item.url) continue;
      urlItems.push({
        source: item.name || item.url,
        scope: item.scope ? String(item.scope).toLowerCase() : null,
        name: item.name || "",
        url: String(item.url).trim()
      });
    }
  }

  for (const item of urlItems) {
    const labelForMatch = item.name || item.url;
    const resolution = resolveCandidate(candidates, item.scope, labelForMatch);

    if (resolution.status !== "matched") {
      results.push({
        source: item.source,
        type: "url",
        status: resolution.status,
        reason: resolution.reason,
        matches: resolution.matches || []
      });
      continue;
    }

    if (!isSafePublicHttpUrl(item.url)) {
      results.push({
        source: item.source,
        type: "url",
        status: "failed",
        reason: "URL must be a valid public HTTP(S) image URL."
      });
      continue;
    }

    if (dryRun) {
      results.push({
        source: item.source,
        type: "url",
        status: "matched",
        scope: resolution.match.scope,
        entity_id: resolution.match.id,
        entity_name: resolution.match.name
      });
      continue;
    }

    try {
      const fetched = await fetch(item.url);
      if (!fetched.ok) {
        results.push({ source: item.source, type: "url", status: "failed", reason: `Fetch failed (${fetched.status}).` });
        continue;
      }
      const headerMime = String(fetched.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
      const { mime, ext } = extFromMimeOrName(headerMime, item.url);
      if (!ALLOWED_MIMES.has(mime)) {
        results.push({ source: item.source, type: "url", status: "failed", reason: `Unsupported type ${mime}.` });
        continue;
      }
      const buffer = Buffer.from(await fetched.arrayBuffer());
      if (!buffer.length || buffer.length > MAX_BYTES) {
        results.push({ source: item.source, type: "url", status: "failed", reason: "Empty or exceeds 6 MB limit." });
        continue;
      }

      const key = `campaigns/${campaignId}/${resolution.match.scope}/${crypto.randomUUID()}.${ext}`;
      const signedUrl = await storage.put(key, buffer, mime);
      let permanentUrl = signedUrl;
      try {
        permanentUrl = await storage.urlPermanent(key);
      } catch (_err) {
        permanentUrl = signedUrl;
      }

      await attachToEntity(campaignId, resolution.match, key, permanentUrl);
      results.push({
        source: item.source,
        type: "url",
        status: "attached",
        scope: resolution.match.scope,
        entity_id: resolution.match.id,
        entity_name: resolution.match.name,
        image_key: key,
        image_url: permanentUrl
      });
    } catch (err) {
      results.push({ source: item.source, type: "url", status: "failed", reason: err?.message || "Fetch error." });
    }
  }

  if (!results.length) {
    return res.status(400).json({ error: "Provide files or urls_text/items for batch matching." });
  }

  const summary = {
    total: results.length,
    attached: results.filter((r) => r.status === "attached").length,
    matched: results.filter((r) => r.status === "matched").length,
    ambiguous: results.filter((r) => r.status === "ambiguous").length,
    unmatched: results.filter((r) => r.status === "unmatched").length,
    failed: results.filter((r) => r.status === "failed").length
  };

  return res.json({ campaign_id: campaignId, dry_run: dryRun, summary, results });
}
