# ARCH-0002 — Compiler Pipeline

Status: Approved

Pipeline

EKL
→ Parser
→ AST
→ Semantic Model
→ Knowledge Graph
→ Semantic Analyzer
→ Dependency Graph
→ Compiler
→ Renderer

Each stage has a single responsibility.

No stage may bypass another stage.
