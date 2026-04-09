# React Native Expo Template

Minimal Expo-first React Native template with a small example app, alias-based
imports, and repo-driven validation.

## Getting Started

```sh
yarn install
yarn start
```

## Scripts

- `yarn start`: Start the Expo dev server
- `yarn android`: Open the app in Android
- `yarn ios`: Open the app in iOS
- `yarn web`: Run the app on web
- `yarn lint`: Run ESLint and Markdown linting
- `yarn format`: Check Prettier formatting
- `yarn test`: Run the Jest test suite

## Structure

- `App.tsx`: Thin app root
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
