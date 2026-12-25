import { manifest,status,readJson,filesByPath } from "lib/compendium.js";
import { githubStatus, searchGitHub, getGitHubEntry } from "lib/github-compendium.js";
export const access="admin";
export const methods=["GET"];
// Private DM reference. The full imported corpus stays available to the engine.
export default async function(req,res){
  const q=req.query||{};
  const mode=String(q.mode||"status");
  if(mode==="status"){const local=await status();return res.json({...local,github:await githubStatus()});}
  if(mode==="search"){
    const type=String(q.type||"spell"), needle=String(q.q||"").trim().toLowerCase().slice(0,120), source=String(q.source||"").trim().toLowerCase().slice(0,40);
    if (!Object.hasOwn(manifest.record_counts,type)) return res.status(400).json({error:"Unknown entry type"});
    const offset=Math.max(0,Math.min(100000,parseInt(q.offset,10)||0)), limit=Math.max(1,Math.min(50,parseInt(q.limit,10)||20));
    const library=String(q.library||"auto");
    if(!["auto","installed","github"].includes(library))return res.status(400).json({error:"Unknown reference library"});
    if(library==="github"){try{return res.json(await searchGitHub({type,needle,source,offset,limit}));}catch(e){return res.status(503).json({error:String(e.message)});}}
    try{
      const files=manifest.files.filter(f=>f.kind==="index" && f.path.startsWith("index/"+type+"/"));
      const matches=[]; let total=0;
      for (const f of files) {
        for(const row of await readJson(f.path)){
          if((!needle||row[0].toLowerCase().includes(needle))&&(!source||row[1].toLowerCase()===source)){
            if(total>=offset&&matches.length<limit) matches.push({name:row[0],source:row[1],path:row[2],type:row[3],index:row[4]});
            total++;
          }
        }
      }
      return res.json({type,total,offset,limit,entries:matches,next_offset:offset+matches.length<total?offset+matches.length:null});
    }catch(e){
      if(library==="auto"){try{return res.json(await searchGitHub({type,needle,source,offset,limit}));}catch{}}
      return res.status(503).json({error:"Reference pack is not available",detail:String(e.message)});
    }
  }
  if(mode==="entry"){
    const path=String(q.path||""),type=String(q.type||""),index=Number(q.index);
    if(path.startsWith("github-open/")){try{const v=await getGitHubEntry(path,type,index);return v?res.json(v):res.status(404).json({error:"Open reference entry not found"});}catch(e){return res.status(503).json({error:String(e.message)});}}
    const f=filesByPath.get(path);
    if(!f||f.kind!=="reference"||!Object.hasOwn(manifest.record_counts,type)||!Number.isSafeInteger(index)||index<0)return res.status(404).json({error:"Reference entry not found"});
    try{
      const doc=await readJson(path);
      const v=Object.hasOwn(doc,type)&&Array.isArray(doc[type])?doc[type][index]:null;
      if(!v||typeof v.name!=="string"||typeof v.source!=="string")return res.status(404).json({error:"Reference entry not found"});
      return res.json({version:manifest.version,path,type,entry:v,reference_only:false});
    }catch(e){return res.status(503).json({error:"Reference pack is not available",detail:String(e.message)});}
  }
  return res.status(400).json({error:"Unknown mode"});
}
