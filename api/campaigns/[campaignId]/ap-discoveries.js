import { db } from "hatchable";
export const access="admin";
export const methods=["GET","POST"];
const categories=new Set(["npc","location","faction","creature","artifact","quest"]);
export default async function(req,res){
 const campaignId=req.params?.campaignId;
 const c=(await db.query("SELECT campaign_id,adventure_path_key FROM campaigns WHERE campaign_id=$1",[campaignId])).rows[0];
 if(!c)return res.status(404).json({error:"Campaign not found"});
 if(!c.adventure_path_key)return res.status(409).json({error:"No adventure path selected"});
 if(req.method==="GET"){
  const rows=(await db.query("SELECT d.* FROM ap_reference_discoveries d JOIN session_logs l ON l.id=d.evidence_log_id AND l.campaign_id=d.campaign_id WHERE d.campaign_id=$1 AND d.ap_key=$2 ORDER BY d.created_at",[campaignId,c.adventure_path_key])).rows;
  return res.json({discoveries:rows});
 }
 const b=req.body||{};
 const category=String(b.category||"").trim(),name=String(b.name||"").trim(),context=String(b.known_context||"").trim(),logId=String(b.evidence_log_id||"").trim();
 if(b.source!=="dm"||b.known!==true||!categories.has(category)||!name||name.length>200||!context||context.length>1800||!logId)return res.status(422).json({error:"DM reveal requires source:'dm', known:true, category, name, player-known context and a same-campaign evidence log ID."});
 const log=(await db.query("SELECT id,event_type FROM session_logs WHERE campaign_id=$1 AND id=$2",[campaignId,logId])).rows[0];
 if(!log||["qa_test","qa_audit","state_reconciliation"].includes(String(log.event_type).toLowerCase()))return res.status(422).json({error:"Discovery evidence must be a recorded in-game event from this campaign."});
 const key=name.normalize("NFKC").replace(/\s+/g," ").toLowerCase();
 const row=(await db.query(`INSERT INTO ap_reference_discoveries(campaign_id,ap_key,category,reference_key,name,known_context,evidence_log_id) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(campaign_id,ap_key,category,reference_key) DO UPDATE SET name=EXCLUDED.name,known_context=EXCLUDED.known_context,evidence_log_id=EXCLUDED.evidence_log_id,updated_at=NOW() RETURNING *`,[campaignId,c.adventure_path_key,category,key,name,context,logId])).rows[0];
 return res.status(201).json({discovery:row});
}
