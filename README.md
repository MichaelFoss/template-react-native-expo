# React Native Expo Template

Minimal Expo-first React Native template with a small example app, alias-based
imports, and repo-driven validation.

## Getting Started

Requirements:

- Node.js 22 or another current Node LTS release
- Yarn Classic (`1.22.x`)
- Xcode for iOS, Android Studio for Android, or Expo Go for device testing

```sh
yarn install
yarn dev
```

Then choose a target from the Expo CLI:

- Press `i` for iOS
- Press `a` for Android
- Press `w` for web

This template keeps the Expo app config in `app.json` and the sample UI in
`App.tsx` plus `src/`.

## Scripts

- `yarn dev`: Default local workflow; starts the Expo dev server
- `yarn start`: Same as `yarn dev`
- `yarn android`: Start Expo and open the app on Android
- `yarn ios`: Start Expo and open the app on iOS
- `yarn web`: Start Expo for web
- `yarn build:android:apk:local`: Build a local Android APK to
  `artifacts/android/app-local.apk`
- `yarn lint`: Run ESLint and Markdown linting
- `yarn lint:fix`: Apply ESLint and Markdown lint fixes
- `yarn format`: Check Prettier formatting
- `yarn format:fix`: Write Prettier formatting changes
- `yarn test`: Run the Jest test suite

## Why This Template Defaults To `expo start`

`expo start` is the default because this template is meant to stay Expo-first,
small, and easy to reuse. It gives consumers the shortest path to local
development across iOS, Android, and web without requiring a native rebuild for
every JavaScript change.

Use `yarn dev` or `yarn start` when you are working on app code, styles, basic
navigation, or other changes that fit the standard Expo development loop.

## `expo start` vs `expo run:*`

This template intentionally documents both paths, but defaults to the Expo dev
server path.

- `expo start` runs the Metro dev server and lets you open the app in Expo Go, a
  simulator, an emulator, or web. The scripts in this repo use that model:
  `yarn dev`, `yarn start`, `yarn android`, `yarn ios`, and `yarn web`.
- `expo run:android` and `expo run:ios` generate and build the native projects,
  then install a native app build on the target device or simulator.

Choose the native run path instead when a consumer needs to validate native-only
behavior, work with native modules or config plugins that require a rebuild, or
debug issues that only appear in a compiled native app.

## Local Android APK Builds

This template includes a local APK workflow for consumers who want a shareable
Android build artifact without changing the default dev path.

Run:

```sh
yarn build:android:apk:local
```

Notes:

- The script calls `scripts/build.android.apk.local.sh`.
- `eas-cli` must be installed locally before running the build.
- The build uses the `local-apk` profile in `eas.json`.
- The APK is written to `artifacts/android/app-local.apk`.

This is separate from day-to-day development. Use it when you need an
installable APK for local QA, manual device testing, or handoff outside the Expo
dev server workflow.

## Intentional Defaults

Included by design:

- Expo-first workflow
- Yarn-first scripts
- Alias-based imports with `@` mapped to `src`
- Repo-driven `lint`, `format`, and `test` commands
- Minimal example app structure built around `Home`, `Counter`, and `useCounter`
- Local Android APK build support

Not included by default:

- Navigation
- Camera logic
- Feature-specific assets
- Device-specific workaround logic
- `expo run:*` as the primary workflow
- `expo lint`

## Structure

- `App.tsx`: Thin app root
- `app.json`: Expo app metadata and platform config
- `src/components`: Reusable UI components
- `src/screens`: Screen-level components
- `src/hooks`: Custom hooks
- `src/constants`: Shared constants
- `docs/AGENTS.md`: Repository workflow rules for agent-driven work

## Example App

The included example keeps the template intentionally small:

- `Home` owns state through `useCounter`
- `Counter` stays presentational
- `@` resolves to `src` for internal imports

## Validation

- `yarn lint`
- `yarn format`
- `yarn test`
