import { githubStatus, syncGitHub } from "lib/github-compendium.js";
export const access="admin";
export const methods=["GET","POST"];
export default async function(req,res){
 if(req.method==="GET")return res.json(await githubStatus());
 if(req.body?.action!=="sync")return res.status(400).json({error:"Explicit sync action required."});
 const result=await syncGitHub();
 return res.status(result.ok?200:502).json(result);
}