/**
 * scripts/seed_from_json.ts (outline)
 * Purpose: load thinking-map/thinking-map.json and upsert into DB.
 * Works with SQLite (better-sqlite3) or Postgres (pg).
 *
 * IMPORTANT: While JSON is canonical, rerunning this should be safe.
 */

// PSEUDO-CODE (fill in with your DB lib of choice)
import fs from "fs";

type ThinkingMap = { meta: any; nodes: any[]; edges: any[]; events: any[] };

const tm: ThinkingMap = JSON.parse(fs.readFileSync("thinking-map/thinking-map.json","utf8"));

// connect db
// begin transaction
// for (node of tm.nodes) upsert into tm_nodes
// for (edge of tm.edges) upsert into tm_edges
// for (event of tm.events) upsert into tm_events
// commit
// close
