# Codex quick start: Zingo desktop wallet

## Start with Codex

Open this repository as the Codex workspace and ask Codex to read `AGENTS.md` (if present), `README.md`, and this guide. Tell it your operating system, target network, and whether you want a local preview or a hosted instance. Let it inspect the current branch, available tools, and configuration before it changes anything. Ask it to report the commands it ran and the observed result.

## Credentials

Give Codex **paths and variable names**, never secret values in a prompt. Put API keys, RPC cookies, OAuth credentials, wallet material, and SSH keys in ignored local files or restricted host secret storage. If a service needs a secret, mount a read-only file from outside the Docker build context. Keep server-side secrets out of Git, image layers, build arguments, and container environment variables. Client API keys embedded in browser or mobile builds can be extracted by users; use only keys intended for public clients. Public payout and receiving addresses are configuration, not private keys. Have Codex check tracked and staged files for secrets before any commit or push.

## Install and verify

Install Yarn and the platform Rust/native build dependencies in `README.md`, then run `yarn setup`, `yarn build`, and a relevant test command. Its native module build can take time.

## Configuration for this repository

`SWAPKIT_API_KEY` is optional for ordinary builds. `scripts/generate-swapkit-secrets.js` writes it into ignored `src/swap/swapKitSecrets.ts`, which the desktop package can bundle. Supply only a provider key intended for public clients, with provider-side restrictions. Without it, swaps refuse to run. Keep wallet seed and signing material private.

## Launch and monitor

Run `yarn start` for local Electron development. Desktop packaging uses the platform-specific `dist:*` script; this is not a server deployment. Observe the Electron logs and verify wallet gateway configuration.

## Prompt to give Codex

> Install and build the desktop wallet on my platform, run relevant tests, launch Electron locally, and report its connection status and logs without exposing wallet material.

Ask Codex to state the target repository, branch, network, and proposed changes before any push or hosted deployment. For production, have it follow the repository’s release runbook and verify the running instance after the change.
