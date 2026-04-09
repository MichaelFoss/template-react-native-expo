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
yarn start
```

Then choose a target from the Expo CLI:

- Press `i` for iOS
- Press `a` for Android
- Press `w` for web

This template keeps the Expo app config in `app.json` and the sample UI in
`App.tsx` plus `src/`.

## Scripts

- `yarn start`: Start the Expo dev server
- `yarn android`: Open the app in Android
- `yarn ios`: Open the app in iOS
- `yarn web`: Run the app on web
- `yarn lint`: Run ESLint and Markdown linting
- `yarn lint:fix`: Apply ESLint and Markdown lint fixes
- `yarn format`: Check Prettier formatting
- `yarn format:fix`: Write Prettier formatting changes
- `yarn test`: Run the Jest test suite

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
