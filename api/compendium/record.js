import { manifest,readJson,filesByPath } from "lib/compendium.js";
export const access="member";
export const methods=["GET"];
export default async function(req,res){
 const q=req.query||{},path=String(q.path||""),type=String(q.type||""),index=Number(q.index);
 const f=filesByPath.get(path);
 if(!f||f.kind!=="reference"||!Object.hasOwn(manifest.record_counts,type)||!Number.isSafeInteger(index)||index<0)return res.status(404).json({error:"Reference entry not found"});
 try{
  const doc=await readJson(path);
  const v=Object.hasOwn(doc,type)&&Array.isArray(doc[type])?doc[type][index]:null;
  if(!v||typeof v.name!=="string"||typeof v.source!=="string")return res.status(404).json({error:"Reference entry not found"});
  return res.json({version:manifest.version,path,type,entry:v,reference_only:false});
 }catch(e){return res.status(503).json({error:"Reference pack is not available",detail:String(e.message)});}
}
