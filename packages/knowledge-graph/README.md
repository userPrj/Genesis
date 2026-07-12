# @genesis/knowledge-graph

Declaration-only TypeScript interfaces and JSON schemas for the Genesis Knowledge Graph.

The Knowledge Graph represents engineering knowledge after semantic interpretation and before dependency analysis. It expresses artifact meaning as explicit nodes and edges without defining traversal, search, visualization, persistence, or dependency resolution.

## Position in the pipeline

```
EKL source → @genesis/ast → @genesis/semantic → @genesis/knowledge-graph → @genesis/graph
```

| Stage | Package | Responsibility |
| --- | --- | --- |
| Language structure | `@genesis/ast` | EKL abstract syntax |
| Artifact meaning | `@genesis/semantic` | Normalized semantic artifacts |
| Graph structure | `@genesis/knowledge-graph` | Node-and-edge knowledge representation |
| Dependency analysis | `@genesis/graph` | Graph operations (not implemented here) |

This package does not perform semantic interpretation or graph operations. It declares the graph shape that downstream packages may consume.

## Package layout

```
packages/knowledge-graph/
├── spec/knowledge-graph.model.ts   # TypeScript declarations
├── src/index.ts              # Public exports
├── docs/Knowledge-Graph.md   # Architecture documentation
├── examples/*.graph.json     # Example graph snapshots
└── tests/                    # Reserved for future tests
```

JSON schemas live at the repository root:

- `schemas/knowledge-graph.schema.json`
- `schemas/graph-node.schema.json`
- `schemas/graph-edge.schema.json`

## Core concepts

- **Node** — An identified unit of engineering knowledge with a declared type.
- **Edge** — A directed connection between two nodes with a type and relationship.
- **Snapshot** — A versioned graph instance with metadata, nodes, edges, and statistics.
- **Statistics** — Aggregate `nodeCount` and `edgeCount` for a snapshot.

## Node types

Specialized node types alias `GraphNode` as semantic markers. The `type.value` field carries the declared category:

| Type alias | Typical `type.value` | Semantic source |
| --- | --- | --- |
| `ArtifactNode` | `artifact`, `document` | `Artifact` |
| `ConceptNode` | `concept` | `KnowledgeNode` |
| `RequirementNode` | `requirement` | `Requirement` |
| `DecisionNode` | `decision` | `Decision` |
| `CapabilityNode` | `capability` | `Capability` |
| `StandardNode` | `standard` | `Standard` |
| `SpecificationNode` | `specification` | `Specification` |
| `TaskNode` | `task` | `Task` |
| `ReviewNode` | `review` | `Review` |
| `ValidationNode` | `validation` | `ValidationResult` |

## Edge conventions

Edges use value wrappers consistent with node identifiers:

| Field | Example `value` | Meaning |
| --- | --- | --- |
| `type` | `relationship` | Edge category |
| `relationship` | `contains`, `implements`, `references`, `depends` | Semantic relationship |
| `source` | `TASK-000001` | Origin node identifier |
| `target` | `SPEC-0001` | Destination node identifier |

## Usage

Import declarations only. No runtime behavior is provided.

```typescript
import type { KnowledgeGraph, GraphNode, GraphEdge } from "@genesis/knowledge-graph";
```

## Examples

| File | Description |
| --- | --- |
| `examples/simple.graph.json` | Single artifact node |
| `examples/artifact.graph.json` | Artifact with contained concept |
| `examples/project.graph.json` | Task implementing a specification |
| `examples/semantic-mapping.graph.json` | Graph aligned with semantic examples |

## Commands

```bash
pnpm --filter @genesis/knowledge-graph build
pnpm --filter @genesis/knowledge-graph check-types
pnpm --filter @genesis/knowledge-graph lint
pnpm --filter @genesis/knowledge-graph test
```

## Related documentation

- [Knowledge Graph architecture](./docs/Knowledge-Graph.md)
- [Semantic Model](../semantic/docs/Semantic-Model.md)
- [Engineering Knowledge Language](../ast/docs/Engineering-Knowledge-Language.md)
