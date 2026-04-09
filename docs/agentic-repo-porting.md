# Agentic Repo Porting

## Goal

Port the remaining reusable workflow and tooling conventions from
`template-agentic-repo` into this Expo-first React Native template, while also
bringing over the few Camera Tester workflow pieces that should be standardized
for future projects.

- What should exist or behave differently when this feature is done?
  - The React Native template should align with the agentic template for docs,
    linting, formatting, and repo conventions, and it should also expose the
    preferred local Android APK build workflow as an intentional template
    default.
- Why does this change matter right now?
  - This repo is already a working template. Finishing these ports now makes it
    a stronger long-term starting point and reduces repeated setup work in
    future apps.

## Scope

In scope:

- Port the remaining agentic-template conventions that still belong in this
  React Native template
- Update scripts and config so the template has a clean, durable developer
  workflow
- Add the preferred local Android APK build workflow as a template default
- Update docs to explain what was ported, what was intentionally not ported, and
  why

Out of scope:

- Navigation
- Camera logic
- Any new app feature beyond the existing Home / Counter example
- Reworking the example app architecture
- Converting `expo start` defaults to `expo run:*`

## Context

Relevant background the agent should know before changing code:

- The repo is already a functioning Expo-first React Native template
- The repo already includes the agentic docs and the minimal example app
- The user prefers:
  - Expo-first defaults
  - plain `StyleSheet`
  - Yarn-first workflow
  - minimal public scripts
  - docs-first agent execution
- A previous Camera Tester app used a slightly different script/tooling setup,
  including:
  - `expo start`
  - `expo run:android` / `expo run:ios`
  - a local Android APK build script using EAS local build
- The user wants to keep `expo start` as the default app boot path here, but
  wants the differences between `expo start` and `expo run:*` documented for
  future reference
- The user wants the template to assume Android APK local builds are part of the
  standard workflow, even if some consumers later remove that support
- The user wants a clear port / do-not-port checklist preserved in the docs
- The public script surface should stay simple:
  - `lint`
  - `lint:fix`
  - `format`
  - `format:fix`
  - `test`
  - app/run/build scripts as needed

## Agreed Behavior

Document the expected behavior and important edge cases before writing
implementation tickets.

- The React Native template should keep `expo start` as the default workflow
- The React Native template should document why `expo start` is the default and
  how it differs from `expo run:android` / `expo run:ios`
- The repo should expose a `dev` script as an alias for `expo start`
- The repo should expose a local Android APK build script and supporting shell
  script as part of the template default
- Linting should stay simple at the command surface:
  - `yarn lint` should show errors across all relevant linted file types
  - `yarn lint:fix` should apply available fixes across all relevant linted file
    types
- Formatting should stay simple at the command surface:
  - `yarn format` should check formatting
  - `yarn format:fix` should write formatting changes
- The React Native template should reuse the agentic repo’s Prettier policy
  unless a React Native-specific reason requires a deviation
- The React Native template should preserve JSON / JSONC lint coverage because
  config files are still first-class in this repo
- The README should explain which parts of the Camera Tester workflow were
  ported and which were intentionally not ported
- The README should explain the APK build workflow and any assumptions it makes
- The README should include a short port / do-not-port checklist for future
  maintenance

If the feature introduces a workflow, state transitions, or precedence rules,
describe them here explicitly.

- Docs remain the source of truth:
  - `docs/AGENTS.md` is global
  - this feature file is task-specific
  - only one ticket should be executed at a time
- Public script simplicity takes precedence over exposing lots of internal
  helper scripts
- For this template, a useful default is preferred over the most neutral
  possible default

## Target Areas

List the files, modules, or surfaces most likely to change.

- `README.md`
- `package.json`
- `.prettierrc.json`
- `.prettierignore`
- `.gitignore`
- `.markdownlint.json`
- `eslint.config.js`
- `app.json`
- `scripts/build.android.apk.local.sh`
- `eas.json`

## Implementation Notes

State any preferences that should shape the implementation.

- Keep code and config small and explicit
- Reuse the agentic repo conventions where they still make sense here
- Avoid creating extra public scripts unless they are truly useful
- Keep the top-level script surface simple
- Prefer documenting intentional decisions instead of leaving them implicit
- Include the minimum required files for local Android APK builds, including
  `eas.json`
- If something from Camera Tester should not be ported, document that decision
  instead of silently omitting it

## Validation

List the repo commands that must pass before the current ticket is complete.

```sh
yarn lint
yarn format
yarn test
```

If a command is intentionally skipped, explain why in the final handoff.

## Ticket Plan

Break the feature into task-sized tickets. Only one ticket should be implemented
at a time.

### PORT-1 — Add script and build-workflow defaults

Objective: Port the remaining script-level workflow decisions into the React
Native template, including a `dev` alias and the local Android APK build flow.

Requirements:

- Add `dev` as an alias for `expo start`
- Keep `start`, `android`, `ios`, and `web` aligned with the current Expo-first
  default workflow
- Add `build:android:apk:local` to `package.json`
- Add `scripts/build.android.apk.local.sh`
- Add a minimal `eas.json` configured for local Android builds
- Ensure generated APK artifacts are handled intentionally
- Add or update `.gitignore` entries for build outputs if needed
- Do not switch the template defaults to `expo run:android` or `expo run:ios`

Validation:

```sh
yarn lint
yarn format
yarn test
```

Definition of done:

- The template exposes the intended app and APK scripts
- The APK build helper script exists and is wired up
- `eas.json` exists and supports the intended local Android build workflow
- Repo ignores are aligned with the build output strategy
- Validation passes

---

### PORT-2 — Align linting and formatting policy with the agentic repo

Objective: Port the remaining lint/format conventions from
`template-agentic-repo` while preserving the simplified public script surface
already established here.

Requirements:

- Keep the public script surface minimal:
  - `lint`
  - `lint:fix`
  - `format`
  - `format:fix`
- Ensure those scripts run across all relevant file types in this repo
- Keep JSON / JSONC lint coverage in place
- Port the agentic repo Prettier policy into this repo
- Align markdown lint config behavior with the agentic repo where appropriate
- Do not expand the public script surface with extra lint subcommands unless
  absolutely necessary

Validation:

```sh
yarn lint
yarn format
yarn test
```

Definition of done:

- The script surface stays simple
- Linting and formatting policy align with the intended shared conventions
- Prettier config matches the intended standard
- Validation passes

---

### PORT-3 — Document start-method differences and build expectations

Objective: Update the README so future users understand why the template
defaults look the way they do and how they differ from the Camera Tester
workflow.

Requirements:

- Add a short README section explaining:
  - why `expo start` is the default
  - how it differs from `expo run:android` / `expo run:ios`
  - when a consumer might choose the native run path instead
- Add a README section for local Android APK builds
- Make sure the README documents the scripts that actually exist
- Keep the wording practical and aimed at future maintainers / consumers of the
  template

Validation:

```sh
yarn lint
yarn format
yarn test
```

Definition of done:

- README explains the chosen start workflow clearly
- README explains the APK workflow clearly
- Script docs match the actual repo
- Validation passes

---

### PORT-4 — Document template boundaries and intentional defaults

Objective: Preserve the key design decisions of this template in a clean,
forward-looking way so future maintainers understand what belongs in the
template and what does not, without referencing prior projects.

Requirements:

- Add a short section to the README (e.g. `## Intentional Defaults` or
  `## Template Boundaries`)
- The section should clearly describe:
  - what the template includes by design
  - what the template intentionally does not include
- The section must reflect the decisions already made:
  - include Expo-first workflow
  - include Yarn-first scripts
  - include shared lint/format/test conventions
  - include alias-based imports (`@ -> src`)
  - include a minimal example app
  - include local Android APK build support
  - do not include navigation by default
  - do not include camera logic
  - do not include feature-specific assets
  - do not include device-specific workaround logic
  - do not default to `expo run:*`
  - do not use `expo lint`
- Keep the section concise and focused on long-term maintainability
- Do not reference the Camera Tester app or any prior repo history

Validation:

```sh
yarn lint
yarn format
yarn test
```

Definition of done:

- README includes a clear “intentional defaults” or “template boundaries”
  section
- The section captures the important architectural decisions of the template
- No historical or migration-specific language is present
- Validation passes

## Acceptance Criteria

Use concrete, testable statements.

- [ ] The template exposes the intended `dev` and local APK build workflows
- [ ] The React Native repo uses the intended shared lint/format policy
- [ ] The README explains the default start method and the alternative native
      run method
- [ ] The README explains the local Android APK build workflow
- [ ] The repo includes a concise port / do-not-port checklist
- [ ] `yarn lint` passes
- [ ] `yarn format` passes
- [ ] `yarn test` passes

## Delivery Notes

Document constraints on the final change set for this feature.

- Preferred commit scope: small stack
- Follow-up work should be captured separately, not folded into this feature
- Remove this file after completion: yes

## Open Questions

Capture only questions that materially block or shape the implementation.

- None
