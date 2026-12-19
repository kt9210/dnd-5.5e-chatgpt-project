import { db } from "hatchable";

export const access = "public";
export const methods = ["GET"];

async function safeQuery(sql) {
  try {
    const res = await db.query(sql);
    return res.rows || [];
  } catch (_err) {
    return [];
  }
}

export default async function (req, res) {
  const [
    worlds,
    statMethods,
    adventurePaths,
    species,
    classesList,
    subclasses,
    backgroundsAndFeats,
    spellsAndGear
  ] = await Promise.all([
    safeQuery("SELECT * FROM preset_worlds ORDER BY is_custom_homebrew ASC, world_name ASC"),
    safeQuery("SELECT * FROM preset_stat_methods ORDER BY method_key ASC"),
    safeQuery("SELECT * FROM preset_adventure_paths WHERE ap_key NOT IN ('ap_2014_lost_mine_of_phandelver', 'ap_2014_hoard_of_the_dragon_queen', 'ap_2014_rise_of_tiamat') ORDER BY is_legacy_upscaled ASC, ap_title ASC"),
    safeQuery("SELECT * FROM preset_species ORDER BY category ASC, display_name ASC"),
    safeQuery("SELECT * FROM preset_classes ORDER BY category ASC, display_name ASC"),
    safeQuery("SELECT * FROM preset_subclasses ORDER BY class_key ASC, display_name ASC"),
    safeQuery("SELECT * FROM preset_backgrounds_and_feats ORDER BY entry_type ASC, category ASC, display_name ASC"),
    safeQuery("SELECT * FROM preset_spells_and_gear ORDER BY entry_type ASC, category ASC, display_name ASC")
  ]);

  return res.json({
    preset_worlds: worlds,
    preset_stat_methods: statMethods,
    preset_adventure_paths: adventurePaths,
    preset_species: species,
    preset_classes: classesList,
    preset_subclasses: subclasses,
    preset_backgrounds_and_feats: backgroundsAndFeats,
    preset_spells_and_gear: spellsAndGear
  });
}
