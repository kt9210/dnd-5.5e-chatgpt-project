import { db } from "hatchable";

export const access = "public";
export const methods = ["GET", "DELETE"];

export default async function (req, res) {
  const worldKey = req.params?.worldKey ? String(req.params.worldKey).trim() : "";
  if (!worldKey) {
    return res.status(400).json({ error: "worldKey is required" });
  }

  const { rows: existing } = await db.query(
    "SELECT * FROM preset_worlds WHERE world_key = $1 LIMIT 1",
    [worldKey]
  );
  if (!existing.length) {
    return res.status(404).json({ error: "World not found" });
  }

  if (req.method === "GET") {
    return res.json({ world: existing[0] });
  }

  if (!existing[0].is_custom_homebrew) {
    return res.status(403).json({ error: "Built-in preset worlds cannot be deleted" });
  }

  await db.query("DELETE FROM preset_worlds WHERE world_key = $1", [worldKey]);
  return res.json({ deleted: true, world_key: worldKey });
}
