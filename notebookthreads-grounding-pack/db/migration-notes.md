# JSON vs Database: 1:1 mapping and migration notes

## What stays the same
- Node IDs and Edge IDs remain stable.
- Node `type`, `title`, `status`, `tags`, and `content` map directly.
- Edges map directly: (from, rel, to) + optional trust/validation fields.
- Events map directly with timestamps and affected IDs.

## Recommended authority during migration
1) JSON remains canonical while you prototype quickly.
2) When your app gains a reliable editor + stable schema, migrate to DB-canonical.
3) After migration, JSON becomes export/import (never hand-edited in parallel).

## A clean migration path (no “two truths”)
- Step A: Import JSON into DB (seed)
- Step B: Switch app reads to DB (but keep JSON export)
- Step C: Make app edits write to DB only
- Step D: Provide “Export JSON” command for portability and backups

## How to avoid divergence
- While JSON is canonical: DB is a derived cache (reseedable).
- While DB is canonical: JSON is a derived export (regenerable).
- Never allow both to be editable sources at the same time.

## Minimal importer logic
- Upsert nodes by id
- Upsert edges by id
- Upsert events by id
- Preserve unknown fields in *_json columns to keep schema flexible

## When to normalize beyond JSON-in-text columns
Normalize only after:
- node types stabilize,
- content block patterns are consistent,
- you know what queries you want (e.g., 'all tensions across active focus areas').
