import { manifest,status,readJson,filesByPath } from "lib/compendium.js";
export const access="public";
export const methods=["GET"];
// Public visitors can look up factual game-mechanics metadata only. Original
// source prose, stat-block actions, adventure content and full records stay gated.
function publicRecord(v) {
  const out={name:v.name,source:v.source};
  const numberFields=["page","level","str","dex","con","int","wis","cha","passive","weight","value","ac","range","speed"];
  for(const k of numberFields) if(typeof v[k]==="number"&&Number.isFinite(v[k]))out[k]=v[k];
  const codes=["school","rarity","type","cr","dmg1","dmg2","dmgType","edition","className","classSource","raceName","raceSource"];
  for(const k of codes) if(typeof v[k]==="string"&&v[k].length<=64&&!/[{}<>\n]/.test(v[k]))out[k]=v[k];
  const numericObject=(v,keys)=>Object.fromEntries(keys.filter(k=>typeof v?.[k]==="number"&&Number.isFinite(v[k])).map(k=>[k,v[k]]));
  if(Array.isArray(v.size))out.size=v.size.filter(x=>typeof x==="string"&&/^[TSMLHG]$/.test(x));
  if(v.hp&&typeof v.hp==="object"){out.hp=numericObject(v.hp,["average"]);if(typeof v.hp.formula==="string"&&/^[0-9dD+*/ ()-]+$/.test(v.hp.formula))out.hp.formula=v.hp.formula}
  if(Array.isArray(v.ac))out.ac=v.ac.map(x=>typeof x==="number"?x:x?.ac).filter(Number.isFinite);
  if(v.speed&&typeof v.speed==="object")out.speed=numericObject(v.speed,["walk","fly","swim","climb","burrow"]);
  if(v.hd&&typeof v.hd==="object")out.hd=numericObject(v.hd,["number","faces"]);
  if(Array.isArray(v.time))out.time=v.time.map(x=>({number:typeof x.number==="number"?x.number:null,unit:/^[a-z ]{1,24}$/i.test(x.unit||"")?x.unit:null}));
  if(v.range&&typeof v.range==="object")out.range={type:typeof v.range.type==="string"?v.range.type:undefined,distance:v.range.distance?{type:v.range.distance.type,amount:typeof v.range.distance.amount==="number"?v.range.distance.amount:undefined}:undefined};
  if(v.components&&typeof v.components==="object")out.components={verbal:!!v.components.v,somatic:!!v.components.s,material:!!v.components.m,material_cost_cp:typeof v.components.m?.cost==="number"?v.components.m.cost:undefined,consumed:v.components.m?.consume===true};
  if(Array.isArray(v.duration))out.duration=v.duration.map(d=>({type:d.type,concentration:d.concentration===true,duration:d.duration?{type:d.duration.type,amount:typeof d.duration.amount==="number"?d.duration.amount:undefined}:undefined}));
  if(v.meta?.ritual===true)out.ritual=true;
  return out;
}

export default async function(req,res){
  const q=req.query||{};
  const mode=String(q.mode||"status");
  if(mode==="status") return res.json(await status());
  if(mode==="search"){
    const type=String(q.type||"spell"), needle=String(q.q||"").trim().toLowerCase().slice(0,120), source=String(q.source||"").trim().toLowerCase().slice(0,40);
    if (!Object.hasOwn(manifest.record_counts,type)) return res.status(400).json({error:"Unknown entry type"});
    const offset=Math.max(0,Math.min(100000,parseInt(q.offset,10)||0)), limit=Math.max(1,Math.min(50,parseInt(q.limit,10)||20));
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
    }catch(e){return res.status(503).json({error:"Reference pack is not available",detail:String(e.message)});}
  }
  if(mode==="entry"){
    const path=String(q.path||""),type=String(q.type||""),index=Number(q.index);
    const f=filesByPath.get(path);
    if(!f||f.kind!=="reference"||!Object.hasOwn(manifest.record_counts,type)||!Number.isSafeInteger(index)||index<0)return res.status(404).json({error:"Reference entry not found"});
    try{
      const doc=await readJson(path);
      const v=Object.hasOwn(doc,type)&&Array.isArray(doc[type])?doc[type][index]:null;
      if(!v||typeof v.name!=="string"||typeof v.source!=="string")return res.status(404).json({error:"Reference entry not found"});
      return res.json({version:manifest.version,path,type,entry:publicRecord(v),reference_only:true});
    }catch(e){return res.status(503).json({error:"Reference pack is not available",detail:String(e.message)});}
  }
  return res.status(400).json({error:"Unknown mode"});
}
