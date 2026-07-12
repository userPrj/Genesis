/**
 * Knowledge Graph declarations for Genesis engineering knowledge.
 *
 * These interfaces describe graph structure only. They do not implement
 * traversal, search, visualization, persistence, or dependency analysis.
 *
 * The graph sits after semantic interpretation (@genesis/semantic) and before
 * dependency analysis (@genesis/graph). It re-expresses artifact meaning as
 * explicit nodes and edges without performing that transformation.
 */

/** Stable identifier for a graph node. */
export interface NodeIdentifier {
  value: string;
}

/** Declared category of a graph node. */
export interface NodeType {
  value: string;
}

/** Declared category of a graph edge. */
export interface EdgeType {
  value: string;
}

/** Declared relationship carried by a graph edge. */
export interface RelationshipType {
  value: string;
}

/** Version value attached to graph metadata. */
export interface GraphVersion {
  value: string;
}

/** Canonical metadata for a graph snapshot. */
export interface GraphMetadata {
  id: string;
  version: GraphVersion;
}

/** Aggregate counts for a graph snapshot. */
export interface GraphStatistics {
  nodeCount: number;
  edgeCount: number;
}

/** A node in the knowledge graph. */
export interface GraphNode {
  id: NodeIdentifier;
  type: NodeType;
}

/** A node representing an engineering artifact. */
export type ArtifactNode = GraphNode;

/** A node representing extracted knowledge from an artifact. */
export type ConceptNode = GraphNode;

/** A node representing a requirement. */
export type RequirementNode = GraphNode;

/** A node representing an architecture or design decision. */
export type DecisionNode = GraphNode;

/** A node representing a capability. */
export type CapabilityNode = GraphNode;

/** A node representing a standard. */
export type StandardNode = GraphNode;

/** A node representing a specification. */
export type SpecificationNode = GraphNode;

/** A node representing a task. */
export type TaskNode = GraphNode;

/** A node representing a review. */
export type ReviewNode = GraphNode;

/** A node representing a validation result. */
export type ValidationNode = GraphNode;

/** A directed edge between two graph nodes. */
export interface GraphEdge {
  type: EdgeType;
  relationship: RelationshipType;
  source: NodeIdentifier;
  target: NodeIdentifier;
}

/** A versioned graph snapshot with nodes, edges, and statistics. */
export interface GraphSnapshot {
  metadata: GraphMetadata;
  nodes: GraphNode[];
  edges: GraphEdge[];
  statistics: GraphStatistics;
}

/** The canonical knowledge graph representation. */
export type KnowledgeGraph = GraphSnapshot;
