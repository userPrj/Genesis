# Semantic Model

## Purpose

The semantic model describes the meaning and normalized structure that engineering artifacts follow after parsing. It establishes declaration-only concepts for artifacts and their relationships without defining operational behavior.

## Design philosophy

The model is explicit, artifact-centered, and relationship-aware. Interfaces express semantic concepts independently of any source notation, execution flow, or output format.

## Relationship to AST

The AST represents EKL language structure. The semantic model represents the meaning of engineering artifacts after AST interpretation. This package does not define or perform that interpretation.

## Relationship to Compiler

The compiler may consume semantic artifacts as input. The semantic model does not prescribe compiler behavior or implement compilation.

## Relationship to Project Brain

The Project Brain may use knowledge nodes and artifact relationships as semantic inputs. This package defines only the model boundaries and does not implement Project Brain behavior.

## Relationship to Renderers

Renderers may consume semantic artifacts to produce target representations. The semantic model does not select targets or implement rendering.
