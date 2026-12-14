import { storage } from "hatchable";

export const access = "public";
export const methods = ["GET"];

export default async function (req, res) {
  const key = req.query?.key ? String(req.query.key).trim() : "";
  if (!key || !key.startsWith("campaigns/")) {
    return res.status(400).json({ error: "Valid storage key is required." });
  }
  const url = await storage.url(key, { ttl: 3600 });
  return res.json({ key, url });
}
