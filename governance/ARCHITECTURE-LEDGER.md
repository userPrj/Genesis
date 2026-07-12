# Architecture Ledger

The Architecture Ledger is the operational record of Genesis architectural state. It is subordinate to [CONST-0001](./constitution/CONST-0001.md) and referenced by the [Governance README](./README.md).

This document records freezes, approved tasks, milestones, and architectural transitions. It does not describe implementation behavior.

---

## Ledger metadata

| Field | Value |
| --- | --- |
| **Maintained under** | [CONST-0001 §3](./constitution/CONST-0001.md#3-architecture-governance) |
| **Last updated** | 2026-07-12 |
| **Current milestone** | Phase 2 — Engineering Governance |

---

## Architecture Freezes

### AF-1 — Repository Scaffold

| Field | Value |
| --- | --- |
| **ID** | `AF-1` |
| **Title** | Repository Scaffold and Workspace Boundaries |
| **Status** | `active` |
| **Established** | 2026-07-12 |
| **Established by** | `TASK-000001` |

**Scope**

The following repository structure is frozen:

- Monorepo layout: `apps/`, `packages/`, `schemas/`, `examples/`, `tests/`, `docs/`
- Workspace packages: `ast`, `semantic`, `knowledge-graph`, `graph`, `parser`, `compiler`, `renderer`, `brain`, `cli`, `templates`, `github`, `shared`
- Application workspace: `portal`
- Build orchestration: Turborepo with `build`, `lint`, `test`, `check-types` tasks
- Package manager: `pnpm` with workspace protocol

**Permitted without amendment**

- Filling placeholder packages with specifications and declarations
- Adding documentation, examples, and schemas within existing boundaries
- Implementing behavior inside packages when authorized by an approved task

**Requires ADR and ledger update**

- Adding, removing, or renaming workspace packages
- Changing monorepo top-level directory structure
- Replacing build orchestration or package manager

---

### AF-2 — Foundation Declarations and Governance

| Field | Value |
| --- | --- |
| **ID** | `AF-2` |
| **Title** | Foundation Declaration Packages and Engineering Governance |
| **Status** | `active` |
| **Established** | 2026-07-12 |
| **Established by** | `TASK-000005` |

**Scope**

The following architectural boundaries are frozen:

- **Knowledge pipeline order**: EKL source → AST → Semantic Model → Knowledge Graph → Graph Operations
- **Foundation declaration packages**: `@genesis/ast`, `@genesis/semantic`, `@genesis/knowledge-graph`
- **Declaration-only pattern**: specification in `spec/`, type-only exports in `src/index.ts`, canonical `package.json` and `tsconfig.json` structure
- **Canonical reference**: `@genesis/ast` and `@genesis/semantic` are the reference implementations for declaration-only packages
- **Governance layer**: `governance/` directory with constitution, ledger, and hierarchy

**Permitted without amendment**

- Adding declarations, schemas, and examples within foundation packages
- Normalizing packages to conform to the canonical declaration pattern
- Recording ADRs, tasks, and constitutional amendments through governed process

**Requires ADR and ledger update**

- Changing knowledge pipeline stage order
- Introducing runtime behavior into foundation declaration packages
- Adding packages to the foundation layer
- Modifying the governance hierarchy defined in [CONST-0001](./constitution/CONST-0001.md)

---

## Approved Tasks

Tasks listed here are authorized for engineering work. A task not recorded in this ledger is not approved.

| Task ID | Title | Status | Branch | Freeze |
| --- | --- | --- | --- | --- |
| `TASK-000001` | Repository Scaffold and Workspace Initialization | `completed` | — | AF-1 |
| `TASK-000002` | Engineering Knowledge Language and AST Foundation | `completed` | — | AF-1 |
| `TASK-000003` | Semantic Model Declaration Package | `completed` | — | AF-1 |
| `TASK-000004` | Knowledge Graph Declaration Package | `completed` | — | AF-2 |
| `TASK-000004B` | Normalize Knowledge Graph Against Foundation Packages | `completed` | `feature/task-000004b-normalize-knowledge-graph` | AF-2 |
| `TASK-000005` | Engineering Constitution v1.0 | `in_progress` | `feature/task-000005-engineering-constitution` | AF-2 |

### Task summaries

**TASK-000001 — Repository Scaffold and Workspace Initialization**

Established the Genesis monorepo: workspace packages, Turborepo pipeline, shared TypeScript configuration, and placeholder boundaries for all compiler-adjacent packages.

**TASK-000002 — Engineering Knowledge Language and AST Foundation**

Defined EKL as the structured language for engineering knowledge. Established `@genesis/ast` as the declaration-only AST package with specification, documentation, and examples.

**TASK-000003 — Semantic Model Declaration Package**

Established `@genesis/semantic` as the declaration-only semantic model package. Defined artifact meaning after AST interpretation with schemas, examples, and architecture documentation.

**TASK-000004 — Knowledge Graph Declaration Package**

Established `@genesis/knowledge-graph` as the declaration-only graph structure package between semantic interpretation and dependency analysis. Added schemas, examples, and architecture documentation.

**TASK-000004B — Normalize Knowledge Graph Against Foundation Packages**

Aligned `@genesis/knowledge-graph` package structure with the canonical declaration-only pattern established by `@genesis/ast` and `@genesis/semantic`. Resolved TS2835 module resolution error.

**TASK-000005 — Engineering Constitution v1.0**

Established the governance layer: Engineering Constitution (`CONST-0001`), governance hierarchy, and Architecture Ledger. Declared AF-2.

---

## Milestones

| Phase | Name | Status | Description |
| --- | --- | --- | --- |
| Phase 1 | Repository Foundation | `completed` | Monorepo scaffold, workspace boundaries, placeholder packages (AF-1) |
| Phase 2 | Engineering Governance | `active` | Foundation declarations, canonical patterns, constitutional governance (AF-2) |
| Phase 3 | Specification Completion | `planned` | Complete specifications for all compiler-adjacent packages |
| Phase 4 | Authorized Implementation | `planned` | Implementation of parser, compiler, renderer, and graph under specification |

### Current milestone

**Phase 2 — Engineering Governance**

Objective: Establish the normative governance layer and freeze the foundation declaration architecture before specification completion and implementation phases begin.

Deliverables under this milestone:

- [x] Foundation declaration packages (`ast`, `semantic`, `knowledge-graph`)
- [x] Canonical declaration-only package pattern
- [x] Engineering Constitution v1.0 (`CONST-0001`)
- [x] Architecture Ledger with AF-1 and AF-2
- [ ] ADR directory and first ADR
- [ ] Complete specifications for operational packages

---

## Amendment and ADR index

| ID | Type | Status | Summary |
| --- | --- | --- | --- |
| `CONST-0001` | Constitution | `approved` | Engineering Constitution v1.0 |
| `AF-1` | Architecture Freeze | `active` | Repository scaffold |
| `AF-2` | Architecture Freeze | `active` | Foundation declarations and governance |

ADRs will be indexed here as they are accepted. See [CONST-0001 §16](./constitution/CONST-0001.md#16-architecture-decision-record-adr-process).

---

## References

- [Governance README](./README.md)
- [Engineering Constitution v1.0](./constitution/CONST-0001.md)
- [Repository README](../README.md)
