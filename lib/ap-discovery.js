import { db } from "hatchable";
const CATEGORIES=new Set(["npc","location","faction","creature","artifact","quest"]);
const gameplay=new Set(["combat","combat_start","combat_round","combat_end","discovery","exploration","investigation","travel","social","rescue","confrontation","quest_update","quest_reward","milestone","session_recap","chapter_recap","session_end","campaign_recap","batch_recap","long_rest","short_rest","diary","inventory","inventory_transaction","session_zero"]);
const combat=new Set(["combat","combat_start","combat_round","combat_end","confrontation"]);
const arr=x=>Array.isArray(x)?x:[];
const str=x=>typeof x==="string"?x.trim():"";
const norm=x=>str(x).normalize("NFKC").replace(/\s+/g," ").toLowerCase();
const nameOf=x=>typeof x==="string"?str(x):str(x?.name||x?.title||x?.item_name||x?.location_name||x?.faction);
const clip=(s,n=1800)=>str(s).slice(0,n);
const useful=x=>{const k=norm(x);return k&&k!=="unknown"&&k!=="none"&&k!=="?"};
export function playerWorldState(world){
 if(!world)return world;
 const {qa_ap_reference_index,ap_reference_index,ap_reference_private,...rules}=world.house_rules_json||{};
 return {...world,house_rules_json:rules};
}
function knownDetails(v){
 return arr(v).filter(x=>typeof x==="string"||(x&&x.known!==false&&x.secret!==true&&x.hidden!==true)).map(x=>typeof x==="string"?str(x):str(x?.detail||x?.text||x?.summary||x?.description)).filter(Boolean).slice(0,4).join("\n\n");
}
export function buildKnownApReference({campaign,world,npcs=[],locations=[],inventory=[],quests=[],logs=[],explicit=[]}){
 const key=str(campaign?.adventure_path_key);
 if(!key)return null;
 const catalog=world?.house_rules_json?.qa_ap_reference_index||world?.house_rules_json?.ap_reference_index;
 const hasCatalog=Array.isArray(catalog?.entries);
 // Whole-module catalog serves only as a matching aid. Never return its descriptions,
 // aliases, chapter list, titles of unknown entries or source links.
 const allowed=new Set();
 if(hasCatalog)for(const entry of catalog.entries){
  if(!CATEGORIES.has(entry?.category))continue;
  for(const name of [entry.name,...arr(entry.aliases)])if(useful(name))allowed.add(entry.category+"|"+norm(name));
 }
 const result=new Map();
 function add(category,name,context,status,evidence,force=false){
  if(!CATEGORIES.has(category)||!useful(name))return;
  const id=category+"|"+norm(name);
  // Actual campaign evidence takes priority over the reference-only catalog, which may intentionally omit already-known entries.
  const entry={category,name:clip(name,200),context:clip(context),status:clip(status,80),evidence:clip(evidence,100)};
  if(!result.has(id)||force)result.set(id,entry);
 }
 // A draft may contain prebuilt entities; exclude automatic reveals before play.
 if(campaign.scene_1_launched!==true&&campaign.is_locked!==true&&!["completed","archived"].includes(campaign.status)){
  for(const e of arr(explicit)){if(e.ap_key===key&&e.evidence_log_id)add(e.category,e.name,e.known_context,"Discovered","log:"+e.evidence_log_id,true);}
  return {title:campaign.adventure_path_title||"Adventure Path",entries:[...result.values()]};
 }
 const introduced=arr(npcs).filter(n=>n?.directory_status==="introduced");
 for(const n of introduced){
  const context=knownDetails(n.learned_details_json)||"This person has been introduced in your adventure.";
  add("npc",n.name,context,"Introduced","npc:"+n.id);
 }
 const locationIds=new Set(),locationNames=new Set();
 function markLocation(id,name){if(useful(id))locationIds.add(str(id));if(useful(name))locationNames.add(norm(name));}
 markLocation(world?.current_location_id,world?.current_location_name);
 const knownQuestIds=new Set();
 for(const log of arr(logs)){
  const type=norm(log?.event_type);if(!gameplay.has(type))continue;
  const d=log.details_json||{};
  markLocation(d.location_id,nameOf(d.location_name)||nameOf(d.location));
  if(d.quest_id)knownQuestIds.add(str(d.quest_id));
  for(const q of arr(d.quest_ids))knownQuestIds.add(str(q));
  if(combat.has(type)){
   for(const enemy of [d.enemy,...arr(d.enemies)]){
    const name=nameOf(enemy);
    if(enemy?.known===false||enemy?.hidden===true||enemy?.secret===true)continue;
    if(useful(name))add("creature",name,"This creature or opponent was recorded in a combat encounter.","Encountered","log:"+log.id);
   }
  }
  if(["inventory","inventory_transaction","quest_reward","discovery"].includes(type)){
   // Explicit artifact/clue keys, rather than arbitrary inventory prose or guessed aliases.
   for(const item of [d.artifact,d.clue,...arr(d.artifacts_discovered)])
    if(typeof item==="object"&&item?.known===true&&useful(nameOf(item)))add("artifact",nameOf(item),str(item.known_context)||"Discovered during the adventure.","Discovered","log:"+log.id);
  }
 }
 for(const l of arr(locations)){
  if(locationIds.has(str(l.id))||locationNames.has(norm(l.name))||/^Discovered location:/i.test(str(l.summary))){
   add("location",l.name,"This location is recorded as known or visited.","Known location","location:"+l.id);
  }
 }
 if(useful(world?.current_location_name)&&!arr(locations).some(l=>norm(l.name)===norm(world.current_location_name)))add("location",world.current_location_name,"Current location.","Visited","world");
 for(const f of arr(world?.faction_state_json)){
  if(f?.known===false||f?.hidden===true||f?.secret===true)continue;
  if(f?.known!==true&&!arr(f?.known_contacts).some(c=>c?.known===true)&&!arr(f?.known_quest_ids).length)continue;
  const name=nameOf(f);
  if(useful(name))add("faction",name,"This faction is known through recorded contacts or quest activity.","Known faction","faction");
 }
 for(const q of arr(quests)){
  if(q.entry_type!=="quest"||q.scope==="world")continue;
  const status=norm(q.status);
  if(knownQuestIds.has(str(q.id))||["active","completed","failed","resolved","abandoned","in_progress"].includes(status)){
   const label=status==="completed"||status==="resolved"?"Completed":status==="failed"?"Failed":"Known quest";
   add("quest",q.title,"This quest is part of your recorded adventure.",label,"quest:"+q.id);
  }
 }
 for(const item of arr(inventory)){
  const category=norm(item.item_category);
  if(!Number(item.quantity))continue;
  if(allowed.has("artifact|"+norm(item.item_name))||["artifact","magic_item","magic","quest_item","clue","relic"].includes(category)){
   add("artifact",item.item_name,"Recorded among your acquired belongings.","Acquired","inventory:"+item.id);
  }
 }
 for(const e of arr(explicit)){
  if(e.ap_key!==key||!e.evidence_log_id)continue;
  add(e.category,e.name,e.known_context,"Discovered","log:"+e.evidence_log_id,true);
 }
 const entries=[...result.values()].sort((a,b)=>a.category.localeCompare(b.category)||a.name.localeCompare(b.name));
 return {title:campaign.adventure_path_title||"Adventure Path",entries};
}
export async function getKnownApReference(campaign,world,entities){
 if(!campaign?.adventure_path_key)return null;
 const id=campaign.campaign_id;
 // History is not truncated to the most recent 250 feed entries; select only
 // explicit discovery signals and no summaries, monster stat blocks or secret notes.
 const [logs,explicit]=await Promise.all([
  db.query(`SELECT id,event_type,jsonb_strip_nulls(jsonb_build_object('location_id',details_json->'location_id','location_name',details_json->'location_name','location',details_json->'location','quest_id',details_json->'quest_id','quest_ids',details_json->'quest_ids','enemy',details_json->'enemy','enemies',details_json->'enemies','artifact',details_json->'artifact','clue',details_json->'clue','artifacts_discovered',details_json->'artifacts_discovered')) AS details_json FROM session_logs WHERE campaign_id=$1 AND (details_json ?| ARRAY['location_id','location_name','location','quest_id','quest_ids','enemy','enemies','artifact','clue','artifacts_discovered'])`,[id]),
  db.query("SELECT d.* FROM ap_reference_discoveries d JOIN session_logs l ON l.id=d.evidence_log_id AND l.campaign_id=d.campaign_id WHERE d.campaign_id=$1 AND d.ap_key=$2 ORDER BY d.created_at",[id,campaign.adventure_path_key])
 ]);
 return buildKnownApReference({campaign,world,...entities,logs:logs.rows,explicit:explicit.rows});
}
