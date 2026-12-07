# Developer onboarding: zingo-pc

## Start here

This repository contains the electron desktop wallet. Start with [README](README.md) for the current behavior and operating instructions. Read any local `AGENTS.md`, `CONTRIBUTING.md`, `CODEX.md`, and security guidance before changing code. This workspace contains independent Git repositories; run Git commands inside this repository.

Follow [README](README.md) for Yarn, Rust, and platform build prerequisites; use `yarn setup` for dependencies.

## Shared development workflow

Follow the [Catecash development workflow](https://github.com/catecash/.github/blob/main/docs/DEVELOPMENT_WORKFLOW.md) for project item selection, solution and step planning, parallel work, verification, pushes, and status updates. Apply the repository-specific checks and release instructions below.

## Local verification

`yarn test:run` and `yarn cargo:check`; run the relevant platform build before a release.

## Naming conventions

Follow [.editorconfig](.editorconfig) and the existing ESLint and Prettier configuration. Use `PascalCase` for React components and types, `camelCase` for values and functions, and the established filename pattern in each directory. Keep native binding names aligned with Rust exports.

## Review and release

Review wallet data migration, backup, and signing flows. Keep build secrets out of generated artifacts.

Follow this repository's upstream contribution and security policies. Coordinate Catecash-specific integration changes in the Catecash fork or consuming repository.
