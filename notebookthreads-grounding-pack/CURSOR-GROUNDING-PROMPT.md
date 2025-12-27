# Cursor Grounding Prompt (JSON-canonical)

Use `thinking-map/thinking-map.json` as canonical grounding for intent and system shape.
Treat this JSON as BOTH ongoing thought substrate and app seed.

When implementing:
- Prefer graph-first representations: nodes + edges + events.
- Build visualizations that can filter by:
  - node.type, node.status, node.tags
  - edge.rel
  - event.type + time ranges
- Never create a second editable source of truth.
  - If you need a database, treat it as derived from JSON until we explicitly migrate authority.
- Any AI-generated relationship suggestion must include:
  - rel (typed), rationale, and optional trust metadata (strength, basis, validation_status, validated_at).
