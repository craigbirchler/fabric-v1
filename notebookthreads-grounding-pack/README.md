# NotebookThreads Grounding Pack (JSON-canonical) — v0

This pack contains a canonical JSON "thinking substrate" meant to serve **both**:
1) your evolving grounding (ongoing thoughts), and
2) the initial fuel/seed for an application you build in Cursor.

## Single source of truth
- Edit: `thinking-map/thinking-map.json`
- Do not create a second canonical copy elsewhere.
- If you later adopt a database, treat the DB as canonical only after migration; until then, keep JSON canonical.

## What’s inside
- `thinking-map/thinking-map.json` — Nodes + edges + events graph
- `db/schema.sql` — Suggested relational schema mapping (1:1 with JSON concepts)
- `db/migration-notes.md` — How to migrate JSON → DB cleanly (keeping IDs stable)
- `scripts/seed_from_json.ts` — Example seed script outline (pseudo-minimal)

## Cursor usage
In Cursor, open this folder as a workspace and prompt:
“Use thinking-map/thinking-map.json as canonical grounding. Build visualizations that read nodes/edges/events.”
