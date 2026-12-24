import { storage } from "hatchable";
import { manifest } from "lib/compendium-manifest.js";
const ROOT = "compendium/5etools-v2.42.0/";
export { manifest, ROOT };
export const packsByName = new Map(manifest.packs.map(x => [x.name,x]));
export const filesByPath = new Map(manifest.files.map(x => [x.path,x]));
export async function hashBytes(b) {
  const hash = await crypto.subtle.digest("SHA-256", b);
  return Array.from(new Uint8Array(hash), x => x.toString(16).padStart(2,"0")).join("");
}
export async function unpack(path, cache = new Map()) {
  const f = filesByPath.get(path);
  if (!f) throw new Error("Unknown reference path");
  let packed = cache.get(f.pack);
  if (!packed) {
    const obj = await storage.get(ROOT + f.pack);
    if (!obj || !obj.buffer) throw new Error("Reference pack not installed");
    packed = Buffer.from(obj.buffer);
    cache.set(f.pack,packed);
  }
  const ds = new DecompressionStream("gzip");
  const writer = ds.writable.getWriter();
  const reader = ds.readable.getReader();
  await writer.write(packed.subarray(f.offset,f.offset+f.size));
  await writer.close();
  const chunks=[];
  while(true) { const r=await reader.read(); if(r.done)break; chunks.push(Buffer.from(r.value)); }
  const bytes=Buffer.concat(chunks);
  if(bytes.length!==f.bytes || await hashBytes(bytes)!==f.sha256) throw new Error("Reference integrity check failed");
  return bytes.toString("utf8");
}
export async function readJson(path,cache) { return JSON.parse(await unpack(path,cache)); }
export async function status() {
  const listed=await storage.list(ROOT,{limit:100});
  const found=new Map((listed.items||[]).map(x=>[x.key,x.size]));
  const missing=manifest.packs.filter(p=>Number(found.get(ROOT+p.name))!==p.bytes);
  return {version:manifest.version,ready:missing.length===0,installed_packs:manifest.packs.length-missing.length,total_packs:manifest.packs.length,source_files:manifest.source_files,source_bytes:manifest.total_source_bytes,record_counts:manifest.record_counts};
}
