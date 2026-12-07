# Developer best practices: zingo-pc

Read [Catecash developer best practices](https://github.com/catecash/.github/blob/main/docs/DEVELOPER_BEST_PRACTICES.md) first. Ask the coding agent for the full task list, review and split vague tasks into atomic leaves, and execute the approved dependency tree. For any build or test, instruct the agent to start it without active monitoring. The developer will prompt a result check; that check reports only passed, failed, or still running and triggers no follow-up action.

## Project checks

`yarn test:run` and `yarn cargo:check`; run the relevant platform build before a release.

## Review and release

Review wallet data migration, backup, and signing flows. Keep build secrets out of generated artifacts.

Follow this repository's upstream contribution and security policies. Coordinate Catecash-specific integration changes in the Catecash fork or consuming repository.

## Naming

Follow [.editorconfig](.editorconfig) and the existing ESLint and Prettier configuration. Use `PascalCase` for React components and types, `camelCase` for values and functions, and the established filename pattern in each directory. Keep native binding names aligned with Rust exports.

Use the shared [repository naming conventions](https://github.com/catecash/.github/blob/main/docs/REPOSITORY_NAMING.md). The shared naming document will be expanded as new conventions are defined. Read local `AGENTS.md` and `CONTRIBUTING.md` when present before editing.
