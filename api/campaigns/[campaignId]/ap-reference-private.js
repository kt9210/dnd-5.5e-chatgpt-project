import { db } from "hatchable";
export const access="admin";
export const methods=["GET"];
export default async function(req,res){
 const c=(await db.query("SELECT c.adventure_path_key,ws.house_rules_json FROM campaigns c JOIN world_state ws USING(campaign_id) WHERE c.campaign_id=$1",[req.params.campaignId])).rows[0];
 if(!c)return res.status(404).json({error:"Campaign not found"});
 const rules=c.house_rules_json||{};
 return res.json({ap_key:c.adventure_path_key,reference_index:rules.qa_ap_reference_index||rules.ap_reference_index||null});
}
