# AGENTS.md

This file is the global source of truth for agent-driven work in this
repository.

If an active feature file exists in `docs/`, it defines the current feature and
its tasks. This file defines how those tasks must be executed.

## Operating Model

1. Work on one task at a time.
2. Treat the active feature task file as the task-specific source of truth.
3. Keep prompts minimal. Prefer "Read `docs/AGENTS.md` and
   `docs/<ACTIVE-FEATURE>.md` and execute the current task."
4. Make small, explicit changes that are easy to review.
5. Validate with existing repo scripts before declaring work complete.
6. Keep commits clean and focused.
7. Remove temporary feature task files after the work is merged or otherwise
   complete.

## Source Of Truth

When instructions conflict, use this order:

1. Direct user request
2. Active feature task file in `docs/`
3. `docs/AGENTS.md`
4. Inline code comments and existing local conventions
5. General defaults

The active feature task file should describe the specific outcome, constraints,
acceptance criteria, validation steps, and ticket plan for the current feature.
Only one task within that file should be executed at a time.

## Standard Workflow

1. Read `docs/AGENTS.md`.
2. Read the active feature task file in `docs/`.
3. Confirm scope before editing:
   - what will change
   - what will not change
   - how completion will be validated
4. Inspect the relevant code paths before writing code.
5. Implement the smallest change that satisfies the task.
6. Run the required validation commands from the task file.
7. If validation fails, fix the issue or document the blocker clearly.
8. Prepare a focused commit.
9. When the feature is complete, delete its temporary task file if the user
   wants the repo cleaned up immediately or if that is the established project
   convention.

## Execution Rules

### Scope Control

- Do not batch multiple features into one task.
- Do not expand scope without updating the active task file.
- Do not mix refactors with feature work unless the task explicitly requires it.
- If a needed follow-up is discovered, record it separately instead of folding
  it into the current task.

### Code Style

- Prefer small files, small functions, and explicit control flow.
- Favor readability over clever abstractions.
- Reuse existing patterns unless the task calls for a deliberate improvement.
- Avoid speculative generalization.
- Leave code in a state that a future agent can understand quickly.

### Prompt Discipline

- Assume the docs should carry the context, not the prompt.
- Prefer short prompts that point to the relevant docs and request execution.
- Update docs when repeated prompt clarification would otherwise be needed.

### Validation

- Use repo scripts as the default proof of correctness.
- Prefer documented commands such as `test`, `lint`, `typecheck`, `build`, or
  feature-specific verification scripts.
- Do not claim success without either:
  - passing validation, or
  - clearly stating what could not be run and why

## Validation Commands

When validating work, always prefer repository-defined scripts.

Use commands such as:

- `format`
- `lint`
- `typecheck`
- `test`
- `build`

Do not substitute ad hoc commands unless the repository does not expose the
needed script and the user explicitly approves the alternative.

### Commit Hygiene

- One commit per logical unit of work.
- Commit messages should describe the user-visible or repo-visible change, not
  the session history.
- Do not include unrelated edits in the same commit.
- If the repo is dirty, isolate the task changes and avoid disturbing unrelated
  work.

Recommended commit format:

```text
<type>: <concise change>
```

Examples:

```text
feat: add session timeout warning
fix: handle empty search state
docs: add onboarding task template
refactor: simplify auth token parser
```

## Feature Task File Rules

Each active feature task file should:

- represent one active feature
- name the outcome in plain language
- define in-scope and out-of-scope work
- list concrete files or areas likely to change when known
- define validation commands
- define acceptance criteria that can be checked
- break the feature into task-sized tickets when the work is not trivial

Only one ticket from the active feature file should be implemented at a time.

If the task file is vague, refine the task file before making large changes.

## Feature Task File Lifecycle

- Create one active feature task file under `docs/`.
- Keep it current as decisions become concrete.
- Use it as the task-specific source of truth while the feature is in progress.
- Remove it after the feature is complete unless there is a deliberate reason to
  preserve it.

## Recommended Task Lifecycle

1. Create `docs/<FEATURE-NAME>.md` from `docs/FEATURE-TEMPLATE.md`.
2. Fill in the feature definition and ticket plan before implementation starts.
3. Keep the file updated as decisions become concrete.
4. Finish the code, validation, and commit.
5. Remove the feature file when the feature is complete unless the user
   explicitly wants to preserve it as project history.

## Definition Of Done

A task is done when all of the following are true:

- the requested behavior exists
- the implementation stays within the documented scope
- the acceptance criteria are met
- the required validation commands were run successfully, or blockers were
  documented
- the diff is clean and reviewable
- the commit is focused
- the temporary feature file has been removed or explicitly retained by choice

## What To Avoid

- large ambiguous prompts
- multiple active feature files for simultaneous work
- broad rewrites without task-level justification
- hidden assumptions about success criteria
- skipping validation because the change "looks right"
- leaving stale temporary task files in `docs/`

## Minimal Prompt Examples

Use prompts like:

```text
Read docs/AGENTS.md and docs/add-offline-cache.md. Treat them as hard constraints and execute the current task only.
```

```text
Read docs/AGENTS.md and docs/fix-settings-save.md. Implement, validate, and prepare a clean commit.
```

```text
Read docs/AGENTS.md. Create a new task file from docs/FEATURE-TEMPLATE.md for <feature>.
```

## Repo Maintenance

Keep this file current when the team learns a durable workflow rule that should
apply across future tasks.

Do not put feature-specific requirements here. Those belong in the temporary
feature file.
