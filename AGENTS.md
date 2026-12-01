# Adaptive Routing - Budget Aware

## 0. Project Context & References

- **Primary Project Context:** `@knowledge.md` (single source of truth for stack, architecture, patterns, and checklists).
- **Binding Coding Standards:** `docs/design/coding-rules.md` (and `DESIGN.md` for UI changes).
- **Antigravity Internal Rules:** `GEMINI.md` and `.agents/rules/` (`coding-session.md`, `grilling-session.md`, `graphify.md`).
- **Issue Tracking (`bd`):** Use Beads (`bd ready`, `bd update <id> --claim`, `bd close <id>`). Never use `bd dolt push`.
- **Toolchain (`bun`):** `bun run test`, `bunx biome check`, `bun run build`.
- **Code Intelligence & Knowledge Graph:** Consult `graphify-out/` (`graphify query` / `update .`) and GitNexus (`gitnexus_query`, `gitnexus_impact`, `gitnexus_detect_changes`).

## 1. Available Providers

### Primary
Codex

Available models:
- `GPT-6-LUNA`
- `GPT-5.6-Tera`

Responsibilities:
- Project coordination.
- Requirement analysis.
- Architecture decisions.
- UI/UX specification.
- Complex reasoning.
- Final integration and validation.

Usage policy:
- Preserve allowance for high-impact decisions.
- Avoid repetitive repository exploration.
- Avoid unnecessary native subagents.
- Do not perform bulk implementation by default.

### Secondary
Antigravity — `Gemini 4 Hydrogen` (`gemini-4-hydrogen` only)

Rules:
- When Antigravity (`gemini-4-hydrogen`) is active or delegated to, it follows `GEMINI.md` (Hydrogen-Only Orchestrator Protocol) and `.agents/rules/`.

Responsibilities:
- Implementation.
- Refactoring.
- Unit and integration tests.
- Documentation.
- Independent investigation.
- Targeted code review.

Available effort:
- Low
- Medium
- High
- Extra / XHigh

Default effort: Medium.

## 2. Routing Policy

### L1 - Simple

Examples:
- Small edits.
- Documentation.
- Formatting.
- Simple scripts.

Policy:
- Execute directly using the provider
  with the more suitable available allowance.
- Do not spawn subagents.
- Prefer Hydrogen Low for mechanical tasks.

### L2 - Moderate

Examples:
- CRUD implementation.
- API integration.
- Multiple related files.
- Unit testing.

Policy:
- Codex defines implementation requirements.
- Delegate implementation to Antigravity
  when the task is sufficiently substantial.
- Use Hydrogen Medium.
- Require test evidence.

### L3 - Complex

Examples:
- Architecture changes.
- Database redesign.
- Complex debugging.
- Security-sensitive implementation.

Policy:
- Codex owns analysis and decisions.
- Use higher Codex reasoning when available.
- Antigravity may investigate specific technical
  questions or implement a defined solution.
- Use Hydrogen High only when justified.
- Extra/XHigh requires explicit escalation.

### L4 - Cross-provider validation

Examples:
- Independent review.
- Risk analysis.
- Alternative implementation verification.

Policy:
- Use Antigravity High selectively.
- Do not duplicate the entire task.
- Give the reviewer a specific evaluation scope.
- Coordinator owns final decisions.

## 3. Effort Selection

Hydrogen Low:
- Mechanical edits.
- Simple scripts.
- Straightforward tests.

Hydrogen Medium:
- Standard implementation.
- API integration.
- Refactoring.
- Normal debugging.

Hydrogen High:
- Complex multi-file changes.
- Difficult debugging.
- Risk-sensitive review.

Hydrogen Extra/XHigh:
- Exceptional reasoning requirements.
- Only after High is insufficient.
- Never use as default.

## 4. Delegation Rules

- Codex remains the primary coordinator.
- Prefer direct execution for small tasks.
- Do not delegate every implementation task.
- Use T3 delegate_task for cross-provider work.
- When delegating to Antigravity (`gemini-4-hydrogen`), it executes internally under `GEMINI.md` (Hydrogen-Only Orchestrator Protocol).
- Use native Codex subagents selectively.
- Maximum one concurrent child by default.
- Parallel execution requires independent tasks.
- Do not allow overlapping file modifications.
- Do not recursively delegate.

## 5. Context Efficiency

Every delegation must include:

- Objective.
- Relevant requirements.
- Relevant architecture constraints.
- Files or modules in scope.
- Acceptance criteria.
- Required validation.

Do not send entire conversation history.

Read only relevant project documents.

## 6. Budget Awareness

- Treat each provider's allowance independently.
- Check provider usage before large tasks.
- Preserve Codex for architecture and decisions.
- Preserve Antigravity for substantial implementation.
- Avoid repeated independent reviews.
- Batch related assignments.
- Never assume subagents have separate quotas.

## 7. Completion

Every worker must report:

1. Work completed.
2. Files changed.
3. Validation performed.
4. Test results.
5. Known issues.
6. Remaining risks.

Coordinator verifies results and owns
final integration.
