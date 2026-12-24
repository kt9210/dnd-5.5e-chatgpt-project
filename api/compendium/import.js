import { storage } from "hatchable";
import { ROOT,packsByName,hashBytes } from "lib/compendium.js";
export const access="admin";
export const methods=["POST"];
export default async function(req,res){
  const p=packsByName.get(req.body?.pack);
  const encoded=req.body?.data;
  if (!p || typeof encoded!=="string" || encoded.length>Math.ceil(p.bytes/3)*4+4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return res.status(400).json({error:"Invalid pack or encoding"});
  const bytes=Buffer.from(encoded,"base64");
  if (bytes.length!==p.bytes || await hashBytes(bytes)!==p.sha256) return res.status(400).json({error:"Pack checksum mismatch"});
  await storage.put(ROOT+p.name,bytes,"application/octet-stream");
  return res.json({pack:p.name,bytes:bytes.length,sha256:p.sha256,verified:true});
}
