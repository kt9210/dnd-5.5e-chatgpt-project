import { db } from "hatchable";

export const access = "public";
export const methods = ["GET"];

export default async function (req, res) {
  const { rows: worlds } = await db.query(
    "SELECT * FROM preset_worlds ORDER BY is_custom_homebrew ASC, world_name ASC"
  );
  const { rows: statMethods } = await db.query(
    "SELECT * FROM preset_stat_methods ORDER BY method_key ASC"
  );
  return res.json({ preset_worlds: worlds, preset_stat_methods: statMethods });
}