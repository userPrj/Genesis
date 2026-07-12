/**
 * EKL abstract syntax tree declarations.
 *
 * These interfaces express language structure only. They do not parse,
 * validate, compile, or render EKL documents.
 */

export interface Identifier {
  value: string;
}

export interface Status {
  value: string;
}

export interface Version {
  value: string;
}

export interface Tag {
  value: string;
}

export interface Reference {
  id: Identifier;
  relationship: Relationship;
}

export interface Dependency {
  id: Identifier;
}

export interface Output {
  id: Identifier;
}

export interface Relationship {
  type: string;
  target: Identifier;
}

export interface Metadata {
  id: Identifier;
  title: string;
  owner: string;
  status: Status;
  version: Version;
  created: string;
  updated: string;
  depends: Dependency[];
  references: Reference[];
  produces: Output[];
  tags: Tag[];
}

export interface Section {
  title: string;
  content: string;
  sections: Section[];
}

export interface Artifact {
  metadata: Metadata;
  sections: Section[];
  relationships: Relationship[];
}
