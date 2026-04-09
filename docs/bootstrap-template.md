
# React Native Expo Template Bootstrap

Build a minimal, reusable Expo-first React Native template that includes the
agentic workflow docs, project tooling, a simple Home screen, a presentational
Counter component, a tiny state hook, and a colocated test.

Delete the feature file after the feature is complete unless there is a
deliberate reason to keep it.

---

## Goal

Create a clean Expo-first starter repo that reflects my preferred React Native
structure and workflow without carrying over any camera-specific logic or
unnecessary framework complexity.

- What should exist or behave differently when this feature is done?
  - The repo should be ready to use as a reusable template for future React
    Native apps.
- Why does this change matter right now?
  - It turns the lessons from Camera Tester into a durable starting point
    instead of repeating setup work in future projects.

## Scope

In scope:

- Bring over the agentic workflow docs from the agentic template repo
- Set up linting, formatting, markdown linting, and JSON linting
- Set up alias support so `@` maps to `src`
- Create a minimal example app:
  - `App.tsx` renders only `Home`
  - `Home` uses `useCounter`
  - `Counter` is presentational only
- Add Jest + React Native Testing Library for the Counter component
- Establish the directory structure for future work

Out of scope:

- Navigation
- Camera logic
- Routing
- Expo-generated example app surfaces that are not needed
- Feature-specific app logic beyond the minimal counter example

## Context

Relevant background the agent should know before changing code:

- This repo should consume the workflow ideas from the separate
  `template-agentic-repo`
- The template should be Expo-first, not generic React Native
- Styling should use plain `StyleSheet` only
- The app example should stay intentionally small
- The `utils` directory should exist, but may only need `.gitkeep` for now

## Agreed Behavior

Document the expected behavior and important edge cases before writing
implementation tickets.

- `App.tsx` should be a thin root that renders only the Home screen
- `Home` should own the counter state through a tiny custom hook
- `Counter` should receive `counter` and `onClick` props only
- `Counter` should render a button-like control with the click count
- The test should verify rendering and click behavior for `Counter`
- The repo should support `@` imports from `src`
- Linting and formatting should use repo scripts
- The repo should include the docs from the agentic template repo
- The repo should not include navigation or camera-specific logic

If the feature introduces a workflow, state transitions, or precedence rules,
describe them here explicitly.

- The template should prefer docs-first task execution:
  - `docs/AGENTS.md` is global
  - `docs/bootstrap-template.md` is feature-specific
  - only one ticket should be executed at a time

## Target Areas

List the files, modules, or surfaces most likely to change.

- `package.json`
- `tsconfig.json`
- `babel.config.js`
- `eslint.config.js`
- `jest.config.js`
- `jest.setup.ts`
- `App.tsx`
- `README.md`
- `docs/AGENTS.md`
- `docs/FEATURE-TEMPLATE.md`
- `docs/PROJECT-README-TEMPLATE.md`
- `src/components/Counter/*`
- `src/screens/Home/*`
- `src/hooks/useCounter.ts`
- `src/constants/app.ts`
- `src/utils/.gitkeep`

## Implementation Notes

State any preferences that should shape the implementation.

- Keep code small and explicit
- Reuse existing patterns unless there is a strong reason not to
- Avoid unrelated refactors
- Prefer plain `StyleSheet` with sibling `.styles.ts` files
- Do not introduce barrel exports
- Prefer direct imports
- Prefer `import type` for type-only imports
- Keep the example app intentionally boring

## Validation

List the repo commands that must pass before the current ticket is complete.

```sh
yarn lint
yarn format
```

If a command is intentionally skipped, explain why in the final handoff.

## Ticket Plan

Break the feature into task-sized tickets. Only one ticket should be implemented
at a time.

### RN-1 — Align Expo scaffold with template structure

Objective: Replace the Expo starter surface with the intended template structure
and bring over the agentic docs.

Requirements:

- Ensure the `docs/` files are present and correct
- Remove or replace Expo starter example files that do not belong
- Create the target `src/` directory structure
- Add placeholder files where appropriate, including `src/utils/.gitkeep`
- Make `App.tsx` a thin root, but do not fully implement Home/Counter yet

Validation:

```sh
yarn lint
yarn format
```

Definition of done:

- Repo structure matches the intended template layout
- Unneeded Expo starter surfaces are removed or replaced
- `App.tsx` is simplified
- Validation passes

---

### RN-2 — Add tooling and alias configuration

Objective: Set up linting, formatting, JSON/Markdown linting, testing
scaffolding, and `@ -> src` alias support.

Requirements:

- Configure ESLint
- Configure Prettier
- Configure markdownlint
- Configure JSON linting
- Configure Babel and TypeScript alias support
- Ensure repo scripts are present for lint / lint:fix / format / format:fix
- Add Jest config and setup files

Validation:

```sh
yarn lint
yarn format
```

Definition of done:

- Tooling is configured and script-driven
- `@` resolves to `src`
- Validation passes

---

### RN-3 — Add Home, Counter, and useCounter example

Objective: Implement the minimal example app that demonstrates the project
architecture.

Requirements:

- Add `src/screens/Home/Home.tsx`
- Add `src/screens/Home/Home.styles.ts`
- Add `src/components/Counter/Counter.tsx`
- Add `src/components/Counter/Counter.styles.ts`
- Add `src/hooks/useCounter.ts`
- Add `src/constants/app.ts`
- Ensure `App.tsx` renders only `Home`
- Keep state at the hook/screen level, not inside `Counter`

Validation:

```sh
yarn lint
yarn format
```

Definition of done:

- Home renders
- Counter renders with props
- Counter increments through the hook flow
- Validation passes

---

### RN-4 — Add Counter test coverage

Objective: Add a simple colocated test proving the testing setup works.

Requirements:

- Add `src/components/Counter/Counter.test.tsx`
- Test that the component renders the current count
- Test that clicking the control calls `onClick`

Validation:

```sh
yarn lint
yarn format
```

Definition of done:

- Counter test exists
- Test setup is functional
- Validation passes

---

### RN-5 — Final cleanup and README

Objective: Finish the template with cleanup and human-facing documentation.

Requirements:

- Update `README.md` to describe the template clearly
- Document the included structure and workflow briefly
- Remove this feature file when complete
- Ensure the repo is clean and consistent

Validation:

```sh
yarn lint
yarn format
```

Definition of done:

- README is accurate
- Template is clean
- Feature file is removed
- Validation passes

---

## Acceptance Criteria

Use concrete, testable statements.

- [ ] The repo is a usable Expo-first React Native template
- [ ] The agentic docs are present and integrated
- [ ] `App.tsx` renders only `Home`
- [ ] `Home`, `Counter`, and `useCounter` demonstrate the intended structure
- [ ] `Counter` has a colocated test
- [ ] `@` imports resolve from `src`
- [ ] Required validation commands pass

## Delivery Notes

Document constraints on the final change set for this feature.

- Preferred commit scope: small stack
- Follow-up work should be captured separately, not folded into this feature
- Remove this file after completion: yes

## Open Questions

Capture only questions that materially block or shape the implementation.

- None
