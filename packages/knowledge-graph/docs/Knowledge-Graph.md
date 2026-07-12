# Knowledge Graph

## Purpose

The Knowledge Graph represents engineering knowledge after semantic interpretation and before dependency analysis. It declares graph-shaped knowledge without defining graph operations.

## Graph philosophy

The graph is explicit about nodes, edges, identifiers, types, relationships, metadata, statistics, versions, and snapshots. Its structure is independent of traversal and storage mechanisms.

Value wrappers (`{ value: string }`) carry identifiers, types, and relationships so graph instances remain structurally consistent with semantic artifacts and JSON schemas.

## Core concepts

- **Node** — An identified unit of engineering knowledge with a declared type.
- **Edge** — A directed link from a source node to a target node.
- **Snapshot** — A complete graph instance at a point in time.
- **Metadata** — Canonical `id` and `version` for a snapshot.
- **Statistics** — Aggregate `nodeCount` and `edgeCount` for a snapshot.

## Node types

Nodes are declared through `GraphNode` and specialized type aliases. The `type.value` field identifies the node category:

| Type alias | Typical `type.value` | Semantic model source |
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

Marker types do not add fields. They document intended node categories for consumers and future transformers.

## Edge conventions

Edges connect nodes through value-wrapped identifiers:

```json
{
  "type": { "value": "relationship" },
  "relationship": { "value": "implements" },
  "source": { "value": "TASK-000001" },
  "target": { "value": "SPEC-0001" }
}
```

Common relationship values include `contains`, `implements`, `references`, and `depends`. Edge and relationship values are open strings; this package does not validate or resolve them.

## Relationship to AST

The AST (`@genesis/ast`) represents EKL language structure. The Knowledge Graph does not represent source syntax. A future semantic interpretation stage maps AST artifacts into graph nodes.

## Relationship to Semantic Model

The semantic model (`@genesis/semantic`) provides artifact meaning. The Knowledge Graph provides a node-and-edge representation of that meaning. This package does not perform the semantic interpretation.

Semantic concepts map to graph nodes as follows:

| Semantic concept | Graph node | Typical edge |
| --- | --- | --- |
| `Artifact` | Typed artifact node | `contains` → `KnowledgeNode` |
| `KnowledgeNode` | `ConceptNode` | — |
| `Relationship` | `GraphEdge` | `relationship` with semantic `type` |
| `Dependency` | `GraphEdge` | `depends` |
| `Reference` | `GraphEdge` | `references` |

## Relationship to Project Brain

Project Brain may consume the graph as structured engineering knowledge. This package does not implement Project Brain behavior.

## Relationship to Search

Search may consume graph data in the future. The graph model does not implement search or prescribe search behavior.

## Relationship to Visualization

Visualization may consume graph data in the future. The graph model does not implement visualization or prescribe presentation behavior.

## Relationship to Dependency Analysis

Dependency analysis (`@genesis/graph`) may operate on graph nodes and edges after this stage. The graph model does not resolve, traverse, or analyze dependencies.

## Versioning

Graph snapshots carry `metadata.version`. Snapshot versioning is independent of artifact versions in the semantic model. This package does not prescribe migration or compatibility rules.
