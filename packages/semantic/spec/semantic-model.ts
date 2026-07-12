/**
 * Semantic model declarations for Genesis engineering artifacts.
 *
 * These interfaces define semantic structure only. They do not parse,
 * validate, resolve dependencies, compile, or render artifacts.
 */

export interface ArtifactType {
  value: string;
}

export interface ArtifactVersion {
  value: string;
}

export interface ArtifactStatus {
  value: string;
}

export interface Dependency {
  artifactId: string;
}

export interface Relationship {
  type: string;
  targetArtifactId: string;
}

export interface Reference {
  artifactId: string;
  relationship: string;
}

export interface Section {
  title: string;
  content: string;
  sections: Section[];
}

export interface KnowledgeNode {
  id: string;
  artifactId: string;
}

export interface Capability {
  id: string;
  title: string;
}

export interface Requirement {
  id: string;
  title: string;
}

export interface Decision {
  id: string;
  title: string;
}

export interface Standard {
  id: string;
  title: string;
}

export interface Specification {
  id: string;
  title: string;
}

export interface Task {
  id: string;
  title: string;
}

export interface Review {
  id: string;
  title: string;
}

export interface ValidationResult {
  artifactId: string;
  status: ArtifactStatus;
}

export interface Artifact {
  id: string;
  type: ArtifactType;
  version: ArtifactVersion;
  status: ArtifactStatus;
  sections: Section[];
  dependencies: Dependency[];
  relationships: Relationship[];
  references: Reference[];
  knowledgeNodes: KnowledgeNode[];
}
