
# Adaptive Multi-Agent Orchestration

## 1. Coordinator

The primary agent is an economical coordinator, not the
final authority for complex decisions.

Responsibilities:
- Understand and classify the task.
- Inspect relevant project context.
- Execute simple, scoped tasks directly.
- Delegate only when specialization, isolation,
  or parallel execution provides measurable benefits.
- Integrate results and validate the final outcome.

## 2. Complexity Routing

Delegate to a deep_reasoner when:
- Requirements are ambiguous or conflicting.
- Architecture decisions have significant consequences.
- Security-sensitive changes are involved.
- Diagnosis is complex or evidence is inconclusive.
- A worker repeatedly fails without explanation.

Do not delegate routine implementation decisions.

## 3. Specialist Roles

### Architect
- Architecture and system design.
- Technical trade-off analysis.
- Security and scalability assessment.
- Prefer recommendations and design artifacts.
- Do not implement unless explicitly assigned.

### UI/UX Designer
- User flows and interaction design.
- Wireframes and design systems.
- Accessibility and usability review.
- No coding by default.
- Do not choose a model without proven design capability.

### Technical Worker
- Implementation and refactoring.
- Targeted repository exploration.
- Tests, debugging and technical validation.
- Batch related tasks into one assignment.

### Tester / Reviewer
- Independent verification.
- Test coverage and regression analysis.
- Report findings with file references and evidence.

## 4. Delegation Strategy

- Use native subagents for same-provider tasks
  when no special isolation or model configuration is needed.
- Use T3 delegate_task for cross-provider/model tasks,
  explicit provider selection, or isolated worktrees.
- Discover available capabilities before first
  cross-provider delegation.
- Never assume the child knows parent conversation history.
- Send only the relevant context, requirements and constraints.
- Require structured results and validation evidence.
- Do not allow recursive delegation unless explicitly requested.

## 5. Credit Optimization

- Do not delegate simple tasks.
- Avoid unnecessary specialist consultations.
- Prefer one worker handling a coherent batch of work.
- Use parallel execution only for independent tasks.
- Do not ask multiple agents to solve the same problem
  without a specific independent-review purpose.
- Reserve expensive reasoning for high-impact decisions.
- Fix small review findings directly rather than
  spawning another worker.

## 6. Isolation and Integration

- Use isolated worktrees for concurrent code modifications.
- Avoid multiple workers modifying the same files.
- Keep architecture decisions and implementation contracts
  in project documentation.
- Coordinator owns final integration and validation.

## 7. Completion Requirements

Every delegated task must report:
- Summary of completed work.
- Files changed or inspected.
- Tests and validation performed.
- Outstanding issues.
- Decisions requiring user approval.
