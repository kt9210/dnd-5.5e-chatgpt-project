/* Reference maintenance is project-level, never campaign-level.
   All reads and writes are gated by the existing owner/admin endpoint. */
(() => {
  "use strict";
  const button = document.getElementById("btn-reference-sync");
  const dialog = document.getElementById("reference-sync-dialog");
  const close = document.getElementById("reference-sync-close");
  const status = document.getElementById("reference-sync-status");
  const meta = document.getElementById("reference-sync-meta");
  const sync = document.getElementById("reference-sync-run");
  const login = document.getElementById("reference-sync-login");
  if (!button || !dialog || !close || !status || !meta || !sync || !login) return;
  const endpoint = "/api/compendium/github-sync";
  let busy = false;
  let request = 0;
  function message(text, tone = "") {
    status.textContent = text;
    status.dataset.tone = tone;
  }
  function controls({canSync = false, signIn = false} = {}) {
    sync.hidden = !canSync;
    sync.disabled = !canSync || busy;
    login.hidden = !signIn;
  }
  function unauthenticated() {
    meta.hidden = true;
    controls({signIn:true});
    message("Sign in to Hatchable as the project owner or admin to check and synchronize references.");
  }
  function forbidden() {
    meta.hidden = true;
    controls();
    message("Only the project owner or an admin collaborator can synchronize references.", "error");
  }
  async function call(method) {
    const options = {method, credentials:"same-origin", redirect:"manual", cache:"no-store", headers:{Accept:"application/json"}};
    if (method === "POST") {
      options.headers["Content-Type"] = "application/json";
      options.body = JSON.stringify({action:"sync"});
    }
    const response = await fetch(endpoint, options);
    if (response.type === "opaqueredirect" || response.status === 401) return {auth:"required"};
    if (response.status === 403) return {auth:"forbidden"};
    const body = await response.json().catch(() => null);
    if (!body || typeof body !== "object") throw new Error("Unexpected server response. Try again.");
    return {response, body};
  }
  function showCache(data, synced = false) {
    if (typeof data.ready !== "boolean") throw new Error("Reference cache status is unavailable.");
    const count = Number(data.total_records || 0).toLocaleString();
    const time = data.last_success ? new Date(data.last_success).toLocaleString() : null;
    const release = typeof data.release === "string" ? data.release : "Pinned release";
    meta.textContent = release + (data.commit ? " · " + String(data.commit).slice(0,8) : "") + (time ? " · Last verified: " + time : "");
    meta.hidden = false;
    const lastFailed = data.last_attempt?.status === "failed";
    let text = data.ready ? count + " open-rules metadata entries cached." : "Open-rules cache not synchronized yet.";
    if (synced) text = "Sync complete. " + text;
    if (lastFailed) text += " Previous sync failed; " + (data.ready ? "last verified cache retained." : "try again when ready.");
    message(text, lastFailed ? "error" : data.ready ? "ok" : "");
    controls({canSync:true});
  }
  async function refresh() {
    if (busy) return;
    const ownRequest = ++request;
    meta.hidden = true;
    controls();
    message("Checking reference cache…");
    try {
      const result = await call("GET");
      if (ownRequest !== request) return;
      if (result.auth === "required") return unauthenticated();
      if (result.auth === "forbidden") return forbidden();
      if (!result.response.ok) throw new Error("Could not check reference cache (HTTP " + result.response.status + ").");
      showCache(result.body);
    } catch (error) {
      if (ownRequest === request) {
        controls();
        message(error.message || "Could not check reference cache. Close and reopen to retry.", "error");
      }
    }
  }
  function open() {
    if (!dialog.open) dialog.showModal();
    if (!busy) refresh();
  }
  async function runSync() {
    if (busy || sync.hidden || sync.disabled) return;
    busy = true;
    ++request;
    sync.disabled = true;
    sync.textContent = "Syncing…";
    message("Checking GitHub files and verifying the staged cache…");
    try {
      const result = await call("POST");
      if (result.auth === "required") return unauthenticated();
      if (result.auth === "forbidden") return forbidden();
      if (!result.response.ok || result.body.ok !== true) {
        if (typeof result.body.ready === "boolean") showCache(result.body);
        message((result.body.error || "Sync failed.") + (result.body.ready ? " Last verified cache retained." : " No new verified cache was installed."), "error");
        controls({canSync:true});
        return;
      }
      // Read the committed cache independently before reporting success.
      const verified = await call("GET");
      if (verified.auth === "required") return unauthenticated();
      if (verified.auth === "forbidden") return forbidden();
      if (!verified.response.ok || !verified.body.ready || verified.body.last_attempt?.status !== "success") {
        controls({canSync:true});
        return message("Sync returned success, but the committed cache could not be verified. Reopen this panel to check status.", "error");
      }
      showCache(verified.body, true);
    } catch (error) {
      message("Sync status could not be confirmed. Close and reopen to check the verified cache before trying again.", "error");
      controls();
    } finally {
      busy = false;
      sync.textContent = "Sync open rules";
      if (!sync.hidden) sync.disabled = false;
    }
  }
  button.addEventListener("click", open);
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => button.focus({preventScroll:true}));
  sync.addEventListener("click", runSync);
  const url = new URL(window.location.href);
  if (url.searchParams.get("reference-sync") === "1") {
    url.searchParams.delete("reference-sync");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    open();
  }
})();
