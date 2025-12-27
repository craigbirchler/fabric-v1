-- SQLite/Postgres-friendly schema (v0)
-- Goal: Map 1:1 from thinking-map.json without losing information.
-- Principle: IDs are stable and user-controlled. Relationships are explicit edges.

-- Nodes: focus areas, artifacts, outcomes, question sets, etc.
CREATE TABLE IF NOT EXISTS tm_nodes (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  status TEXT,
  tags_json TEXT,        -- JSON array as text for portability (or use separate table)
  content_json TEXT,     -- JSON content blocks as text (or normalize into blocks table)
  created_at TEXT,
  updated_at TEXT,
  source TEXT            -- e.g., 'thinking-map.json'
);

-- Edges: typed relationships between nodes
CREATE TABLE IF NOT EXISTS tm_edges (
  id TEXT PRIMARY KEY,
  from_id TEXT NOT NULL,
  rel TEXT NOT NULL,
  to_id TEXT NOT NULL,
  rationale TEXT,
  strength TEXT,         -- optional: strong/moderate/weak
  basis TEXT,            -- optional: objective/subjective
  validation_status TEXT,
  validated_by TEXT,
  validated_at TEXT,
  created_at TEXT,
  updated_at TEXT,
  source TEXT,
  FOREIGN KEY(from_id) REFERENCES tm_nodes(id),
  FOREIGN KEY(to_id) REFERENCES tm_nodes(id)
);

-- Events: timeline of changes/movements/revisions
CREATE TABLE IF NOT EXISTS tm_events (
  id TEXT PRIMARY KEY,
  timestamp TEXT NOT NULL,
  type TEXT NOT NULL,    -- revision, movement, validation, etc.
  summary TEXT NOT NULL,
  affects_json TEXT,     -- JSON array of node IDs
  payload_json TEXT,     -- optional extra structured data
  source TEXT
);

-- Optional normalization tables (add later once stable)
-- tm_node_tags(node_id, tag)
-- tm_content_blocks(id, node_id, kind, title, body_json, order_index)
