import { manifest,filesByPath,unpack } from "lib/compendium.js";
export const access="admin";
export const methods=["GET"];
export default async function(req,res){
 const path=String(req.query?.path||"");
 if(!path)return res.json({version:manifest.version,files:manifest.files.filter(f=>f.kind!=="index").map(({path,bytes,sha256,category,kind})=>({path,bytes,sha256,category,kind}))});
 const f=filesByPath.get(path);
 if(!f||f.kind==="index")return res.status(404).json({error:"Unknown source file"});
 try {const text=await unpack(path);return res.json({path,version:manifest.version,sha256:f.sha256,content:path.endsWith(".json")?JSON.parse(text):text});}
 catch(e){return res.status(503).json({error:"Reference source unavailable",detail:String(e.message)});}
}
