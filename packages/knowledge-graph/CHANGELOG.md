# Changelog

## 0.0.0 — 2026-07-12

### Added

- Declaration-only TypeScript interfaces for knowledge graph nodes, edges, metadata, statistics, and snapshots.
- Specialized node type aliases: `ArtifactNode`, `ConceptNode`, `RequirementNode`, `DecisionNode`, `CapabilityNode`, `StandardNode`, `SpecificationNode`, `TaskNode`, `ReviewNode`, and `ValidationNode`.
- Public exports from `@genesis/knowledge-graph`.
- Architecture documentation in `docs/Knowledge-Graph.md`.
- JSON schemas: `knowledge-graph.schema.json`, `graph-node.schema.json`, and `graph-edge.schema.json`.
- Example graph snapshots in `examples/`.

### Notes

- This package declares graph structure only. Traversal, search, visualization, persistence, and dependency analysis are out of scope.
