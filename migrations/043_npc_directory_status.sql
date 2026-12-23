-- Introduced named NPCs appear in the player directory. DM-only preparation and incidental encounters remain retained but hidden.
ALTER TABLE npcs ADD COLUMN IF NOT EXISTS directory_status TEXT NOT NULL DEFAULT 'introduced' CHECK (directory_status IN ('introduced','unintroduced','incidental'));
