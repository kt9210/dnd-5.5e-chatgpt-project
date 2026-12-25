import { admin } from "hatchable";
// This public entry point exposes no data or actions. It uses Hatchable's
// official owner authentication flow, then returns to the dashboard dialog.
export const access = "public";
export const methods = ["GET"];
export default async function(req,res){
  const allowed = await admin.require(req,res);
  if (!allowed) return;
  res.setHeader("Cache-Control","no-store");
  res.setHeader("Location","/?reference-sync=1");
  return res.status(302).send("Returning to reference sync");
}
