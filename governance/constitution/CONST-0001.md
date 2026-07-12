# CONST-0001 — Engineering Constitution v1.0

| Field | Value |
| --- | --- |
| **ID** | `CONST-0001` |
| **Title** | Engineering Constitution |
| **Version** | `1.0` |
| **Status** | `approved` |
| **Owner** | Genesis Engineering |
| **Created** | 2026-07-12 |
| **Updated** | 2026-07-12 |
| **Supersedes** | — |
| **Governed by** | [Governance README](../README.md) |
| **Recorded in** | [Architecture Ledger](../ARCHITECTURE-LEDGER.md) |

---

## Preamble

This constitution is the highest normative engineering artifact in the Genesis repository.

It defines **how Genesis is engineered** and **how Genesis evolves**.

It does **not** describe how Genesis works at runtime. Operational behavior belongs in specifications, schemas, package documentation, and Architecture Decision Records (ADRs).

All engineering activity in Genesis is subordinate to this document unless explicitly amended through the process defined in [Section 15](#15-amendment-process).

---

## 1. Purpose of Genesis

Genesis exists to engineer complete software repositories from structured engineering knowledge.

The repository's purpose is to:

1. Establish a durable, machine-readable representation of engineering intent.
2. Govern the evolution of compiler-adjacent packages through specification, not improvisation.
3. Produce reproducible engineering outcomes that downstream projects — including NeuralOS — can consume without inheriting undocumented decisions.

Genesis is an **Engineering Knowledge Compiler**. Its engineering mission is knowledge fidelity, structural clarity, and governed evolution.

---

## 2. Engineering Philosophy

Genesis engineering follows these principles:

| Principle | Requirement |
| --- | --- |
| **Specification before implementation** | Behavior is declared in specifications, schemas, and type declarations before runtime code is introduced. |
| **Knowledge before code** | Engineering artifacts express intent. Code expresses execution. Intent must be legible without reading implementation. |
| **Explicit boundaries** | Every package declares what it owns and what it does not own. Ambiguous responsibility is a defect. |
| **Minimal surface area** | Changes are scoped to the smallest governed unit that satisfies the task. Unrelated modification is prohibited. |
| **Reproducibility** | Build, lint, test, and type-check pipelines must pass for every approved change. |
| **Traceability** | Tasks, freezes, ADRs, and amendments are recorded in the [Architecture Ledger](../ARCHITECTURE-LEDGER.md). |

Philosophy is enforced through review, ledger updates, and the [Definition of Done](#10-definition-of-done).

---

## 3. Architecture Governance

Architecture in Genesis is governed, not improvised.

### 3.1 Authority hierarchy

The normative authority order is:

1. **Engineering Constitution** (`CONST-0001`) — this document
2. **Architecture Ledger** — freezes, milestones, and approved tasks
3. **Architecture Decision Records (ADRs)** — recorded architectural choices
4. **Specifications and schemas** — declarative contracts
5. **Package documentation** — bounded package intent
6. **Implementation** — lowest authority; must conform to all above

See [Governance README](../README.md) for the full hierarchy.

### 3.2 Architecture Freezes

An **Architecture Freeze (AF)** is a ledger-recorded commitment that a defined architectural boundary shall not change without an approved amendment and a new freeze record.

- **AF-1** — Repository scaffold and workspace boundaries. Recorded in [ARCHITECTURE-LEDGER.md](../ARCHITECTURE-LEDGER.md).
- **AF-2** — Foundation declaration packages and engineering governance layer. Active under this constitution.

A freeze does not prohibit implementation within frozen boundaries. It prohibits **unapproved structural change** to those boundaries.

### 3.3 Structural change

The following require an ADR, ledger update, and constitution-compatible amendment where applicable:

- Adding, removing, or renaming workspace packages
- Changing the canonical knowledge pipeline order
- Introducing cross-package runtime dependencies not already declared
- Modifying repository-wide TypeScript, build, or lint configuration

---

## 4. Specification-Driven Development

Genesis evolves through specifications.

A **specification** is a declaration of structure, meaning, or contract — expressed through EKL artifacts, JSON schemas, TypeScript declarations, or governed markdown — that can be validated independently of implementation.

### 4.1 Development sequence

1. **Task approval** — recorded in the Architecture Ledger
2. **Specification** — declare the contract
3. **Schema and examples** — make the contract machine-verifiable
4. **Declaration exports** — publish the contract through package boundaries
5. **Implementation** — permitted only when a prior specification exists and the task explicitly authorizes it

### 4.2 Prohibited patterns

- Implementation-first development
- Behavior embedded only in runtime code without a corresponding specification
- Specifications that contradict an active Architecture Freeze or approved ADR

Specifications are identified using EKL artifact conventions (`SPEC-`, `DOC-`, `RFC-`, etc.) as defined in the Engineering Knowledge Language documentation.

---

## 5. Knowledge-First Engineering

Engineering knowledge is the primary artifact. Code is derivative.

### 5.1 Canonical knowledge pipeline

Knowledge flows through declared stages. The order is normative under AF-2:

```
EKL source → AST → Semantic Model → Knowledge Graph → Graph Operations
```

Each stage is owned by a dedicated package boundary. Stages must not be skipped, merged, or reordered without an ADR and ledger update.

### 5.2 Knowledge artifacts

The following artifact classes carry engineering intent:

| Class | Role |
| --- | --- |
| EKL documents | Human-authored engineering knowledge |
| Schemas | Machine-validated structure |
| Type declarations | Compile-time contracts |
| Examples | Illustrative conformant instances |
| Tasks | Approved units of engineering work |
| ADRs | Recorded architectural decisions |

Knowledge artifacts must remain intelligible without reference to implementation details.

---

## 6. Package Independence

Each workspace package is an independent engineering boundary.

### 6.1 Independence rules

1. A package owns its public contract and internal organization.
2. A package must not reach into another package's private internals.
3. Dependencies between packages must be explicit in `package.json` and justified by the knowledge pipeline or an ADR.
4. Declaration-only packages must not acquire runtime behavior without a specification and an approved task.

### 6.2 Workspace categories

| Category | Governance |
| --- | --- |
| **Foundation declarations** | `ast`, `semantic`, `knowledge-graph` — specification-only; canonical reference implementations |
| **Operational packages** | `parser`, `compiler`, `renderer`, `graph`, `brain`, `cli`, `templates`, `github` — implementation permitted only under specification |
| **Shared utilities** | `shared` — cross-cutting contracts only; no domain logic |
| **Applications** | `portal` — product surface; subordinate to package contracts |

Package independence is a constitutional constraint under AF-1 and AF-2.

---

## 7. Canonical Implementation Rule

When a package pattern is established and approved, subsequent packages **must conform** to that pattern rather than inventing alternatives.

### 7.1 Foundation package reference

`@genesis/ast` and `@genesis/semantic` are the canonical reference implementations for declaration-only packages.

Any declaration-only package — including `@genesis/knowledge-graph` — must match the reference pattern across:

- `package.json` scripts and exports
- `tsconfig.json` compiler settings
- `src/index.ts` export style (`export type` with explicit `.js` extensions)
- `spec/` declaration layout
- Build, lint, test, and type-check integration

### 7.2 Resolution of divergence

If a new package cannot conform to the canonical pattern, an ADR is required before work proceeds. Workarounds, suppressions, and silent convention breaks are prohibited.

---

## 8. Branch Strategy

Branches express governed tasks. Branch names are not decorative.

### 8.1 Branch naming

```
feature/task-<TASK-ID>-<short-description>
```

Example: `feature/task-000005-engineering-constitution`

### 8.2 Branch rules

| Rule | Requirement |
| --- | --- |
| **One task per branch** | A branch addresses exactly one approved task unless the ledger explicitly groups tasks |
| **Ledger alignment** | Branch work must correspond to a task recorded in the Architecture Ledger |
| **No direct constitutional change on `main`** | Constitution and ledger changes merge through reviewed feature branches |
| **Freeze respect** | Branches must not violate active Architecture Freezes |

### 8.3 Integration

Branches integrate through code review satisfying [Section 9](#9-code-review-requirements) and the [Definition of Done](#10-definition-of-done).

---

## 9. Code Review Requirements

No change merges without review against this constitution.

### 9.1 Review checklist

Reviewers must verify:

- [ ] Work corresponds to an approved task in the Architecture Ledger
- [ ] No violation of active Architecture Freezes
- [ ] Specifications precede implementation where applicable
- [ ] Package boundaries are respected
- [ ] Declaration-only packages follow the Canonical Implementation Rule
- [ ] `pnpm turbo run build`, `lint`, `test`, and `check-types` pass
- [ ] Documentation updated when contracts change
- [ ] ADR created when architectural decisions are introduced

### 9.2 Review authority

Reviewers reject changes that:

- Introduce implementation without specification authorization
- Modify frozen architecture without amendment
- Add workarounds or suppressions instead of conforming to conventions
- Expand scope beyond the approved task

---

## 10. Definition of Done

A task is **done** when all criteria below are satisfied.

| Criterion | Verification |
| --- | --- |
| Task is recorded as approved in the Architecture Ledger | Ledger entry exists |
| All acceptance criteria in the task specification are met | Task author confirms |
| `pnpm turbo run build` passes | CI / local |
| `pnpm turbo run lint` passes | CI / local |
| `pnpm turbo run test` passes | CI / local |
| `pnpm turbo run check-types` passes | CI / local |
| Public contracts are declared and exported correctly | Package review |
| Examples and schemas exist when contracts change | Artifact review |
| Documentation reflects the change | Doc review |
| Architecture Ledger updated if freezes, milestones, or tasks change | Ledger PR |
| ADR recorded if architectural decisions were made | ADR artifact |

A task is not done at "compiles locally." A task is done when governance, contracts, and pipelines are all satisfied.

---

## 11. Testing Policy

Testing in Genesis validates contracts and governed behavior.

### 11.1 Test categories

| Category | Purpose |
| --- | --- |
| **Schema validation** | Confirm examples conform to JSON schemas |
| **Type checking** | Confirm declarations compose through `tsc -b` |
| **Unit tests** | Validate package behavior once implementation is authorized |
| **Repository pipelines** | Turbo-orchestrated build, lint, test, and check-types |

### 11.2 Declaration-only packages

Declaration-only packages satisfy the testing policy through:

- Successful `build` and `check-types`
- Lint-clean `src/` and `spec/`
- `vitest run --passWithNoTests` until behavioral tests are specified

Empty test suites are acceptable for declaration-only packages. Pipeline failure is not.

### 11.3 Implementation packages

Once implementation is authorized, behavioral tests are required for all public behavior introduced.

---

## 12. Documentation Policy

Documentation is a governed artifact, not an afterthought.

### 12.1 Required documentation

| Location | Content |
| --- | --- |
| `governance/` | Constitution, ledger, hierarchy |
| `packages/<name>/README.md` | Package purpose, boundaries, commands |
| `packages/<name>/docs/` | Architecture documentation for declaration packages |
| `packages/<name>/CHANGELOG.md` | Versioned package changes |
| `schemas/` | Schema definitions with stable `$id` |
| Root `README.md` | Repository orientation and governance links |

### 12.2 Documentation rules

1. Documentation describes **intent and boundaries**, not implementation internals.
2. Documentation must cross-reference related specifications and governance artifacts.
3. Documentation is updated in the same task that changes the contract it describes.
4. TODO placeholders are permitted only for tasks not yet approved in the ledger.

---

## 13. Semantic Versioning Policy

Genesis packages follow [Semantic Versioning 2.0.0](https://semver.org/).

### 13.1 Version semantics

| Bump | When |
| --- | --- |
| **MAJOR** | Breaking change to public contracts, schemas, or exports |
| **MINOR** | Backward-compatible addition to contracts or declarations |
| **PATCH** | Documentation, examples, or non-contract fixes |

### 13.2 Pre-1.0 governance

While packages remain at `0.x.x`, MINOR bumps may include breaking changes to declaration-only contracts **only when** accompanied by:

- An approved task
- Updated schemas and examples
- CHANGELOG entry
- ADR if the breaking change affects architectural boundaries

### 13.3 Repository versioning

The root repository version reflects overall maturity. Individual package versions are independent and recorded in each `package.json` and `CHANGELOG.md`.

---

## 14. Project Brain Governance

The Project Brain (`@genesis/brain`) is the governed intelligence boundary for engineering reasoning over Genesis knowledge.

### 14.1 Brain scope

The brain package may consume:

- Semantic artifacts
- Knowledge graph snapshots
- Approved tasks and ledger state
- ADRs and constitutional rules

### 14.2 Brain constraints

1. The brain does not override the constitution or Architecture Ledger.
2. The brain does not mutate package contracts without an approved task.
3. Brain behavior must be specified before implementation.
4. Brain outputs are advisory unless an ADR grants autonomous action scope.

### 14.3 Brain evolution

Brain capabilities evolve through the same specification-driven process as all other packages. The brain is not exempt from Architecture Freezes.

---

## 15. Amendment Process

This constitution may be amended only through a governed process.

### 15.1 Amendment requirements

1. An approved task authorizing constitutional change
2. A draft amendment with explicit section changes
3. An ADR explaining rationale and impact
4. Architecture Ledger update recording the new version
5. Code review and merge through a feature branch

### 15.2 Version increments

| Change type | Version bump |
| --- | --- |
| Clarification with no normative change | PATCH (e.g., `1.0` → `1.0.1`) |
| New section or expanded obligation | MINOR (e.g., `1.0` → `1.1`) |
| Removed section, reversed principle, or hierarchy change | MAJOR (e.g., `1.0` → `2.0`) |

### 15.3 Effective date

Amendments take effect on merge to the integration branch. Work in flight must conform on rebase or merge.

---

## 16. Architecture Decision Record (ADR) Process

ADRs record significant architectural decisions that are not constitutional but affect multiple packages or long-term evolution.

### 16.1 When an ADR is required

- Introducing a new package or removing one
- Changing the knowledge pipeline order
- Selecting a technology that binds multiple packages
- Breaking a canonical pattern with justification
- Resolving ambiguity between specifications

### 16.2 ADR format

ADRs use the identifier form `ADR-NNNN` and are stored under `governance/adr/` when that directory is established. Until then, ADRs are recorded as governed markdown artifacts referenced from the Architecture Ledger.

Each ADR contains:

| Field | Description |
| --- | --- |
| **Status** | `proposed`, `accepted`, `deprecated`, `superseded` |
| **Context** | The problem or decision pressure |
| **Decision** | The chosen approach |
| **Consequences** | Trade-offs and follow-on obligations |

### 16.3 ADR authority

Accepted ADRs are subordinate to the constitution but supersede package documentation and implementation precedent.

---

## 17. Deprecation Policy

Deprecation is a governed transition, not silent removal.

### 17.1 Deprecation process

1. An ADR or approved task authorizes deprecation
2. The artifact is marked `deprecated` with a successor identified
3. A migration period is defined in the task or ADR
4. Schemas, types, and documentation are updated
5. Removal occurs only after the migration period and a ledger update

### 17.2 Prohibited deprecation patterns

- Removing exports without a deprecation notice period
- Deprecating constitutional sections without the amendment process
- Breaking frozen architecture under the label of cleanup

---

## 18. Artifact Lifecycle

Every governed artifact follows a declared lifecycle.

### 18.1 Lifecycle states

| State | Meaning |
| --- | --- |
| `draft` | Under development; not normative |
| `proposed` | Ready for review; not yet binding |
| `approved` | Normative and binding |
| `deprecated` | Superseded; retained for transition |
| `retired` | Removed from active governance |

### 18.2 Artifact classes and identifiers

| Class | Identifier pattern | Example |
| --- | --- | --- |
| Constitution | `CONST-NNNN` | `CONST-0001` |
| Architecture Decision | `ADR-NNNN` | `ADR-0001` |
| Task | `TASK-NNNNNN` | `TASK-000005` |
| Specification | `SPEC-NNNN` | `SPEC-0001` |
| Document | `DOC-NNNN` | `DOC-0001` |
| Architecture Freeze | `AF-N` | `AF-2` |

### 18.3 Lifecycle transitions

Transitions require:

- An approved task or amendment
- Ledger recording
- Cross-reference updates in dependent artifacts

No artifact moves to `approved` without satisfying the [Definition of Done](#10-definition-of-done).

---

## References

- [Governance README](../README.md)
- [Architecture Ledger](../ARCHITECTURE-LEDGER.md)
- [Engineering Knowledge Language](../../packages/ast/docs/Engineering-Knowledge-Language.md)
- [Semantic Model](../../packages/semantic/docs/Semantic-Model.md)
- [Knowledge Graph](../../packages/knowledge-graph/docs/Knowledge-Graph.md)
- [Repository README](../../README.md)

---

## Document control

| Version | Date | Change |
| --- | --- | --- |
| `1.0` | 2026-07-12 | Initial Engineering Constitution under AF-2 |
