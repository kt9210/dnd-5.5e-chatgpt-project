import { storage } from "hatchable";
import { filesByPath, hashBytes } from "lib/compendium.js";

// This connector is deliberately restricted to a pinned, checksum-verified
// release and a narrow SRD 5.2 mechanical metadata projection. Never cache
// the raw upstream corpus, adventure text, images or non-SRD records.
export const REPOSITORY="https://github.com/5etools-mirror-3/5etools-src";
export const RELEASE="v2.42.0";
export const COMMIT="01b77a4f43acd1de2822250d1046f1a4d83334ec";
export const ATTRIBUTION={source:"System Reference Document 5.2, Wizards of the Coast LLC",source_url:"https://www.dndbeyond.com/srd",license:"CC BY 4.0",license_url:"https://creativecommons.org/licenses/by/4.0/",changes:"Adapted to a limited factual rules metadata index; consult the SRD for complete rules. SRD flags are supplied by the upstream project."};
const ROOT="compendium/github-open/";
const ACTIVE=ROOT+"active.json";
const ATTEMPT=ROOT+"last-attempt.json";
const SCHEMA=1;
const TYPES_BY_FILE={
 "data/actions.json":["action"],
 "data/conditionsdiseases.json":["condition","disease","status"],
 "data/backgrounds.json":["background"],
 "data/feats.json":["feat"],
 "data/races.json":["race"],
 "data/spells/spells-xphb.json":["spell"],
 "data/bestiary/bestiary-xmm.json":["monster"],
 "data/items.json":["item","itemGroup"],
 "data/items-base.json":["baseitem","itemMastery"],
 "data/languages.json":["language"],
 "data/skills.json":["skill"],
 "data/senses.json":["sense"],
 "data/variantrules.json":["variantrule"]
};
for(const cls of ["barbarian","bard","cleric","druid","fighter","monk","paladin","ranger","rogue","sorcerer","warlock","wizard"])TYPES_BY_FILE["data/class/class-"+cls+".json"]=["class","subclass","classFeature","subclassFeature"];
export const OPEN_TYPES=[...new Set(Object.values(TYPES_BY_FILE).flat())];
const SRC=new Set(["XPHB","XDMG","XMM"]);
const num=v=>typeof v==="number"&&Number.isFinite(v)?v:undefined;
const bool=v=>typeof v==="boolean"?v:undefined;
const token=v=>typeof v==="string"&&/^[A-Za-z0-9 _.,/+|()-]{1,80}$/.test(v)?v:undefined;
const label=v=>typeof v==="string"&&v.length>0&&v.length<=160&&!/[\x00-\x1f<>@{}]/.test(v)?v:undefined;
const dice=v=>typeof v==="string"&&/^\d+d\d+(?:\s*[+-]\s*\d+)?$/i.test(v)?v:undefined;
function obj(o){return Object.fromEntries(Object.entries(o).filter(([,v])=>v!==undefined));}
function copyNumerics(dst,src,keys){for(const k of keys){const v=num(src[k]);if(v!==undefined)dst[k]=v;}}
function projection(r,type){
 if(!r||r.srd52!==true||!SRC.has(r.source)||!label(r.name)||r._copy)return null;
 const o={name:r.name,source:r.source,srd52:true};
 // Keep only explicitly selected labels and numeric/mechanical values.
 copyNumerics(o,r,["level","page","str","dex","con","int","wis","cha","value","weight","armor","ac"]);
 for(const k of ["school","rarity","spellcastingAbility","casterProgression","dmgType","type"]){const v=token(r[k]);if(v!==undefined)o[k]=v;}
 for(const k of ["className","subclassShortName","raceName"]){const v=label(r[k]);if(v!==undefined)o[k]=v;}
 for(const k of ["dmg1","dmg2"]){const v=dice(r[k]);if(v!==undefined)o[k]=v;}
 if(Array.isArray(r.size))o.size=r.size.filter(v=>typeof v==="string"&&/^[TSMLHG]$/.test(v));
 if(token(r.size)&&/^[TSMLHG]$/.test(r.size))o.size=r.size;
 if(type==="spell"){
  if(Array.isArray(r.time))o.time=r.time.slice(0,5).map(x=>obj({number:num(x?.number),unit:token(x?.unit)}));
  if(r.range&&typeof r.range==="object")o.range=obj({type:token(r.range.type),distance:obj({type:token(r.range.distance?.type),amount:num(r.range.distance?.amount)})});
  if(Array.isArray(r.duration))o.duration=r.duration.slice(0,5).map(x=>obj({type:token(x?.type),concentration:bool(x?.concentration),duration:x?.duration?obj({type:token(x.duration.type),amount:num(x.duration.amount)}):undefined}));
  if(r.components)o.components={v:!!r.components.v,s:!!r.components.s,m:!!r.components.m};
  if(r.meta?.ritual===true)o.meta={ritual:true};
 }
 if(type==="monster"){
  if(Array.isArray(r.ac))o.ac=r.ac.map(x=>num(x)??num(x?.ac)).filter(x=>x!==undefined);
  if(r.hp&&typeof r.hp==="object")o.hp=obj({average:num(r.hp.average),formula:dice(r.hp.formula)});
  if(r.speed&&typeof r.speed==="object")o.speed=obj(Object.fromEntries(["walk","fly","climb","burrow","swim"].map(k=>[k,num(r.speed[k])??num(r.speed[k]?.number)])));
  if(num(r.speed)!==undefined)o.speed=r.speed;
  if(r.type&&typeof r.type==="object"&&token(r.type.type))o.type={type:r.type.type};
  const cr=typeof r.cr==="object"?r.cr?.cr:r.cr;if(typeof cr==="number"||typeof cr==="string"&&/^\d+(?:\/\d+)?$/.test(cr))o.cr=cr;
  if(Array.isArray(r.alignment))o.alignment=r.alignment.filter(x=>typeof x==="string"&&/^[LCNGUEA]$/.test(x));
 }
 if(type==="class"&&num(r.hd?.faces)!==undefined)o.hd={faces:r.hd.faces};
 return o;
}
async function getJSON(key){try{const v=await storage.get(key);if(!v||!v.buffer)return null;return JSON.parse(Buffer.from(v.buffer).toString("utf8"));}catch{return null;}}
async function putJSON(key,data){const b=Buffer.from(JSON.stringify(data),"utf8");await storage.put(key,b,"application/json");return {sha256:await hashBytes(b),bytes:b.length};}
function validPointer(p){return p?.schema===SCHEMA&&p.commit===COMMIT&&typeof p.key==="string"&&p.key.startsWith(ROOT+COMMIT+"/")&&/^[0-9a-f-]+\.json$/.test(p.key.split("/").pop())&&/^[a-f0-9]{64}$/.test(p.sha256)&&typeof p.counts==="object"&&p.counts!==null;}
async function activePointer(){const p=await getJSON(ACTIVE);return validPointer(p)?p:null;}
export async function githubStatus(){
 const p=await activePointer();const attempt=await getJSON(ATTEMPT);
 return {repository:REPOSITORY,release:RELEASE,commit:COMMIT,mode:"SRD 5.2 mechanical metadata only",file_count:Object.keys(TYPES_BY_FILE).length,ready:!!p,record_counts:p?.counts||{},total_records:p?Object.values(p.counts).reduce((a,b)=>a+b,0):0,last_success:p?.synced_at||null,last_attempt:attempt?{at:attempt.at,status:attempt.status,error:attempt.error||null}:null,attribution:ATTRIBUTION};
}
async function getSnapshot(){
 const p=await activePointer();if(!p)throw new Error("GitHub open-rule cache is not synced. Open DM Reference and run Sync GitHub.");
 const obj=await storage.get(p.key);if(!obj?.buffer)throw new Error("GitHub reference cache unavailable");
 const b=Buffer.from(obj.buffer);
 if(await hashBytes(b)!==p.sha256)throw new Error("GitHub reference cache integrity check failed");
 const s=JSON.parse(b.toString("utf8"));if(s.schema!==SCHEMA||s.commit!==COMMIT||!s.types)throw new Error("GitHub reference cache version mismatch");
 return s;
}
async function fetchFile(path){
 const f=filesByPath.get(path);
 if(!f||!Number.isSafeInteger(f.bytes)||f.bytes>4*1024*1024)throw new Error("Unapproved reference file");
 const url="https://raw.githubusercontent.com/5etools-mirror-3/5etools-src/"+COMMIT+"/"+path;
 const r=await fetch(url,{timeout_ms:4500,headers:{Accept:"application/json"}});
 if(!r.ok)throw new Error("GitHub returned HTTP "+r.status+" for "+path);
 const b=new Uint8Array(await r.arrayBuffer());
 if(b.byteLength!==f.bytes||await hashBytes(b)!==f.sha256)throw new Error("Source checksum differs from verified "+RELEASE+": "+path);
 const doc=JSON.parse(new TextDecoder().decode(b));const result={};
 for(const type of TYPES_BY_FILE[path]){
  if(!Array.isArray(doc[type])){result[type]=[];continue;}
  result[type]=doc[type].map(r=>projection(r,type)).filter(Boolean);
 }
 // Discard the full downloaded file; only the open metadata projection leaves this function.
 return result;
}
export async function syncGitHub(){
 const at=new Date().toISOString();
 try{
  const types=Object.fromEntries(OPEN_TYPES.map(t=>[t,[]]));
  const paths=Object.keys(TYPES_BY_FILE);
  // Bounded parallelism, and no changes to the active snapshot until all files validate.
  for(let i=0;i<paths.length;i+=3){
   const parts=await Promise.all(paths.slice(i,i+3).map(fetchFile));
   for(const part of parts)for(const [k,v] of Object.entries(part))types[k].push(...v);
  }
  const counts={};
  for(const t of OPEN_TYPES){
   const seen=new Set();types[t]=types[t].filter(e=>{const k=[e.name,e.source,e.className||"",e.subclassShortName||"",e.level??""].join("|");if(seen.has(k))return false;seen.add(k);return true;});
   types[t].sort((a,b)=>a.name.localeCompare(b.name)||a.source.localeCompare(b.source));counts[t]=types[t].length;
  }
  if(counts.spell<1||counts.monster<1||counts.class<1)throw new Error("Required open-rule categories were missing. Prior cache preserved.");
  const synced_at=new Date().toISOString(),key=ROOT+COMMIT+"/"+crypto.randomUUID()+".json";
  const saved=await putJSON(key,{schema:SCHEMA,commit:COMMIT,release:RELEASE,synced_at,types});
  const stored=await storage.get(key);
  if(!stored?.buffer||await hashBytes(Buffer.from(stored.buffer))!==saved.sha256)throw new Error("Staged reference cache did not verify. Prior cache preserved.");
  // Atomic small pointer replacement after all data is verified. Retain prior snapshot.
  await putJSON(ACTIVE,{schema:SCHEMA,commit:COMMIT,key,sha256:saved.sha256,counts,synced_at});
  const verified=await activePointer();
  if(!verified||verified.key!==key)throw new Error("Active cache pointer could not be verified.");
  try{await putJSON(ATTEMPT,{at,status:"success"});}catch{}
  return {ok:true,...await githubStatus()};
 }catch(e){
  const message=String(e?.message||"GitHub sync failed").slice(0,250);
  try{await putJSON(ATTEMPT,{at,status:"failed",error:message});}catch{}
  return {ok:false,error:message,...await githubStatus()};
 }
}
export async function searchGitHub({type,needle="",source="",offset=0,limit=20}){
 if(!OPEN_TYPES.includes(type))return {type,total:0,offset,limit,entries:[],next_offset:null,backend:"github_open",reference_only:true,notice:"The open rules metadata cache does not contain this category."};
 const s=await getSnapshot(),items=s.types[type]||[];
 const matching=items.flatMap((v,index)=>v.name.toLowerCase().includes(needle)&&(!source||v.source.toLowerCase()===source)?[{name:v.name,source:v.source,path:"github-open/"+s.commit+"/"+type,type,index}]:[]);
 return {type,total:matching.length,offset,limit,entries:matching.slice(offset,offset+limit),next_offset:offset+limit<matching.length?offset+limit:null,backend:"github_open",reference_only:true,commit:s.commit,notice:"Factual metadata only; consult authorized SRD or supplied references for complete mechanics."};
}
export async function getGitHubEntry(path,type,index){
 if(!OPEN_TYPES.includes(type)||path!=="github-open/"+COMMIT+"/"+type||!Number.isSafeInteger(index)||index<0)return null;
 const s=await getSnapshot(),v=s.types[type]?.[index];if(!v)return null;
 return {version:RELEASE,commit:COMMIT,path,type,entry:v,backend:"github_open",reference_only:true,attribution:ATTRIBUTION,notice:"Factual rules metadata only; use an authorized reference for full descriptions and mechanics."};
}