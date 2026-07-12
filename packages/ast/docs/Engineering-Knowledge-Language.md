# Engineering Knowledge Language

## Purpose

Engineering Knowledge Language (EKL) is the structured language used to express engineering knowledge for Genesis. EKL describes artifacts and their metadata, sections, references, dependencies, outputs, relationships, and tags.

## Design goals

EKL provides a stable, machine-readable representation of engineering knowledge while preserving a clear structure for human authors. The language identifies artifacts explicitly and carries canonical metadata with each artifact.

## Grammar philosophy

EKL is declarative. Its structure distinguishes artifact metadata from content sections and explicit relationships. The language specification describes shape and meaning; parsing, validation, compilation, and rendering are outside this package's scope.

## Core concepts

- **Artifact**: a unit of engineering knowledge.
- **Section**: a structured portion of an artifact.
- **Reference**: an explicit link to an identified artifact.
- **Dependency**: an identified prerequisite artifact.
- **Metadata**: canonical descriptive fields attached to an artifact.
- **Output**: an artifact result declared by metadata.
- **Relationship**: an explicit connection from an artifact to another identifier.
- **Tag**: a descriptive label.
- **Identifier**: a stable artifact identifier.
- **Status**: a lifecycle value supplied by the artifact author.
- **Version**: a version value supplied by the artifact author.

## Artifact identifiers

EKL recognizes identifiers in these forms: `DOC-0001`, `SPEC-0001`, `ADR-0001`, `RFC-0001`, `NOS-0001`, `TASK-000001`, `MM-0001`, and `PATTERN-0001`.

## Canonical metadata

Every EKL artifact carries `id`, `title`, `owner`, `status`, `version`, `created`, `updated`, `depends`, `references`, `produces`, and `tags`.

## Extensibility

EKL is extended through versioned specifications and schemas. Extensions must preserve the canonical metadata boundary and maintain explicit relationships between artifacts.

## Versioning

The artifact `version` field records the version supplied for that artifact. Language and schema evolution are represented through versioned specifications; this document does not prescribe an implementation or migration process.

## Relationship to Genesis

Genesis consumes structured engineering knowledge expressed in EKL as the source material for generating engineering repositories. EKL defines language structure only; Genesis implementation behavior is not defined here.
