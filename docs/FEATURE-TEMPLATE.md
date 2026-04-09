# Feature Template

Copy this file to `docs/<feature-name>.md` and fill it in before implementation.

Delete the feature file after the feature is complete unless there is a
deliberate reason to keep it.

---

## <Feature Title>

## Goal

Describe the feature outcome in 1 to 3 sentences.

- What should exist or behave differently when this feature is done?
- Why does this change matter right now?

## Scope

In scope:

- <specific change>
- <specific change>

Out of scope:

- <explicit non-goal>
- <explicit non-goal>

## Context

Relevant background the agent should know before changing code:

- <current behavior>
- <known constraint>
- <design or product note>

## Agreed Behavior

Document the expected behavior and important edge cases before writing
implementation tickets.

- <behavior>
- <behavior>
- <edge case>

If the feature introduces a workflow, state transitions, or precedence rules,
describe them here explicitly.

## Target Areas

List the files, modules, or surfaces most likely to change.

- `<path-or-area>`
- `<path-or-area>`

## Implementation Notes

State any preferences that should shape the implementation.

- Keep code small and explicit.
- Reuse existing patterns unless there is a strong reason not to.
- Avoid unrelated refactors.
- <task-specific instruction>

## Validation

List the repo commands that must pass before the current ticket is complete.

```sh
<validation-command>
<validation-command>
```

If a command is intentionally skipped, explain why in the final handoff.

## Ticket Plan

Break the feature into task-sized tickets. Only one ticket should be implemented
at a time.

### <TASK-ID> — <Task title>

Objective: <what this task accomplishes>

Requirements:

- <specific requirement>
- <specific requirement>

Validation:

```sh
<validation-command>
<validation-command>
```

Definition of done:

- <observable result>
- <observable result>
- Validation passes

---

## Acceptance Criteria

Use concrete, testable statements.

- [ ] <observable behavior>
- [ ] <observable behavior>
- [ ] Required validation commands pass

## Delivery Notes

Document constraints on the final change set for this feature.

- Preferred commit scope: <single commit / small stack / no commit>
- Follow-up work should be captured separately, not folded into this feature
- Remove this file after completion: <yes/no>

## Open Questions

Capture only questions that materially block or shape the implementation.

- <question or `None`>
