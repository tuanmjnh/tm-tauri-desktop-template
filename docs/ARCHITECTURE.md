# Tauri Template Architecture

## Layers

- React presentation: shell, pages, dialogs, settings, and progress presentation.
- Typed frontend services: narrow wrappers around Tauri commands/events/plugins.
- Rust backend: OS-aware app paths, filesystem policy, downloads, update orchestration, task lifecycle, logging, and OS integrations.
- Tauri capability layer: explicit allowlist of frontend-accessible commands.

## Dependency policy

The starter intentionally uses React, React DOM, Vite, TypeScript, and `@tauri-apps/api` only. Do not add a UI kit, icon system, state manager, HTTP client, or plugin until a feature needs it. CSS variables and small local components are enough for the initial shell.

Use React state for UI-only state. Do not mirror large backend objects into React. Backend owns durable tasks and sends throttled progress snapshots.

## Build tooling

- Cargo workspace at the project root contains `src-tauri` (app) and `xtask` (developer build tooling).
- `cargo xtask` (alias in `.cargo/config.toml`) drives dev, build, clean, package, doctor, and ci workflows.
- `scripts/*.cmd` are thin Windows wrappers only. They call `cargo xtask` and forward arguments and exit codes.
- Build output stays in the project: `target/` for Cargo/Tauri, `dist/frontend/` for Vite output, `dist/<version>/<target-triple>/` for packages.
- Legacy PowerShell scripts live in `scripts/legacy/` and are not called by any workflow.
- Detail: `BUILDING.md` and `docs/TM-RUST-NATIVE-BUILD-SYSTEM-SPEC.md`.

## Security

- Never expose arbitrary filesystem paths or shell execution to the WebView.
- Add only required capabilities.
- Validate every IPC argument in Rust.
- Do not place secrets in Vite environment variables; any `VITE_` value is shipped to the frontend.
- Keep updater signing private key outside the repository and binary.
