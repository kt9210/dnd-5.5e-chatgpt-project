ALTER TABLE preset_species ADD COLUMN IF NOT EXISTS blurb TEXT;

UPDATE preset_species SET blurb = 'Celestial-touched travelers bearing radiant halos, inner light, and a quiet sense of destiny. Ideal for oath-bound protectors, guides, or characters wrestling with divine expectations.' WHERE species_key = 'aasimar';

UPDATE preset_species SET blurb = 'Draconic descendants carrying elemental breath, armored scales, and clan pride. Built for frontline leaders, relic hunters, and characters whose lineage draws immediate awe or suspicion.' WHERE species_key = 'dragonborn';

UPDATE preset_species SET blurb = 'Stone-steady craftfolk and delve-veterans known for resilience, grit, and ancestral craft. Great for bastion builders, tunnel scouts, and characters who value debts kept in iron.' WHERE species_key = 'dwarf';

UPDATE preset_species SET blurb = 'Long-lived observers shaped by arcana, deep canopies, or subterranean intrigue. Lineages: High Elf (arcane-touched scholar-nobles), Wood Elf (canopy-born scouts), Drow (underdark-born tacticians).' WHERE species_key = 'elf';

UPDATE preset_species SET blurb = 'Inventive tinkerers and illusionists who meet danger with curiosity and misdirection. Lineages: Forest Gnome (woodland illusionists), Rock Gnome (brass-stained tinkerers).' WHERE species_key = 'gnome';

UPDATE preset_species SET blurb = 'Towering peak-born athletes wired for trials, rivalries, and feats of sheer endurance. Fits storm-chasers, duelists, and characters who measure worth in deeds.' WHERE species_key = 'goliath';

UPDATE preset_species SET blurb = 'Nimble fortune-seekers who slip past disaster with timing, warmth, and nerve. Great for infiltrators, quartermasters, and party hearts who keep morale intact.' WHERE species_key = 'halfling';

UPDATE preset_species SET blurb = 'Adaptable frontier-makers whose ambition, networks, and improvisation bridge every faction. Works effortlessly in any role, especially diplomats, sellswords, and cross-setting drifters.' WHERE species_key = 'human';

UPDATE preset_species SET blurb = 'Fierce, kinetic survivors driven by momentum, loyalty, and hard-won territory. Ideal for shock vanguard fighters, war-drummers, and characters reshaping their people''s legacy.' WHERE species_key = 'orc';

UPDATE preset_species SET blurb = 'Fiendish-blooded outsiders whose horns, tails, and planar spark turn heads in every ward. Lineages: Abyssal (chaotic casters), Chthonic (underworld travelers), Infernal (hellfire operatives).' WHERE species_key = 'tiefling';

UPDATE preset_species SET blurb = 'Shape-shifting operatives who trade fixed identities for leverage, secrets, and clean exits. Built for espionage arcs, double lives, and high-stakes social play.' WHERE species_key = 'changeling';

UPDATE preset_species SET blurb = 'Elemental-infused kin whose temperaments echo gales, bedrock, embers, or tides. Lineages: Air, Earth, Fire, and Water Genasi.' WHERE species_key = 'genasi';

UPDATE preset_species SET blurb = 'Agile, curiosity-driven hunters obsessed with stories, motion, and rare trinkets. Natural fits for rooftop scouts, courier-rogues, and characters chasing the next horizon.' WHERE species_key = 'tabaxi';

UPDATE preset_species SET blurb = 'Living constructs forged for war or industry, now charting purpose in peacetime. Fits sentinel guardians, artificer companions, and characters questioning what makes someone alive.' WHERE species_key = 'warforged';

UPDATE preset_species SET blurb = 'Hungering or returned souls carrying death-touched instincts and unfinished business. Lineages: Dhampir (dusk-haunted hunters) and Reborn (relic-bound returnees).' WHERE species_key = 'dhampir_reborn';

UPDATE preset_species SET blurb = 'Scavenging raccoons and omen-wise corvids built for woodland politics, barter, and sharp wit. Lineages: Mapach (mask-faced scavengers) and Corvum (feather-cloaked corvids).' WHERE species_key = 'mapach_corvum';
