# TM Tauri Desktop Template

A standalone Tauri 2 + React + TypeScript desktop starter. It contains its own frontend, Rust backend, capabilities, build system, and docs. It does not depend on the Dioxus template or any shared monorepo package.

## Included now

- Tauri 2 + React + TypeScript + Vite shell.
- Frameless window and custom titlebar (drag, double-click maximize/restore, minimize, maximize, close).
- Linear Flat Glassmorphism & Bento-inspired Dark/Light theme.
- Sidebar and responsive Bento dashboard.
- Working example Dialog, Settings Slideover, Toast, CSS Tooltip, and Batch Progress showcase.
- Narrow window capabilities for titlebar controls.
- Rust path resolver initializes app-owned config/data/cache/temp/logs/downloads directories; database storage is created lazily when a database feature is added.
- Windows Release GUI subsystem attribute.
- Optional Tauri updater Cargo feature, disabled by default until signing key and endpoint are configured.
- Rust `xtask` build system with Cargo alias and Windows `.cmd` wrappers. Build data stays inside the project folder (`target/`, `dist/`).

## Requirements

- Node.js 20+ (Node 22 recommended).
- Rust stable toolchain supported by Tauri 2.
- Tauri platform prerequisites: on Windows, WebView2 and MSVC Build Tools; macOS/Linux requirements are in Tauri's official prerequisites documentation.

## Quick Start

From the project root (PowerShell, cmd.exe, or any terminal with Rust and Node on PATH):

```powershell
cargo xtask doctor
cargo xtask dev
```

Or use the Windows wrappers:

```powershell
.\scripts\dev.cmd
```

No PowerShell Execution Policy change is needed.

## Build release

```powershell
cargo xtask build
# or
.\scripts\build.cmd
```

The binary is written to `target\release\`, the frontend to `dist\frontend\`.

## Package release artifacts

```powershell
cargo xtask package
```

Output goes to `dist\<version>\<target-triple>\` with `portable\`, `installer\` (when Tauri produced NSIS/MSI bundles), and `checksums.txt` (SHA-256).

## Clean

```powershell
cargo xtask clean          # removes target\ and dist\frontend
cargo xtask clean --all    # also removes packaged dist\
cargo xtask clean --dry-run
```

`clean` only removes project-local allowlisted folders and preserves `node_modules`, lockfiles, source, settings, downloads, and user data. Delete `node_modules` manually only when you want to reinstall dependencies.

## All commands

| Command | Purpose |
|---|---|
| `cargo xtask doctor [--json]` | Check toolchain and prerequisites |
| `cargo xtask dev [--release] [--features <f>]` | Run the app in development mode |
| `cargo xtask build [--debug] [--target <triple>] [--features <f>]` | Build the app with Tauri |
| `cargo xtask clean [--all] [--dry-run]` | Remove build output |
| `cargo xtask package [--format portable\|installer] [--target <triple>]` | Build and assemble release artifacts |
| `cargo xtask ci [--release]` | Run fmt, check, clippy, tests |
| `cargo xtask tailwind` | Not configured (Tailwind v4 via Vite plugin) |
| `cargo xtask icons` | Not configured (no icon pipeline) |
| `cargo xtask update-tool` | Not configured (no tool updater script) |

See [BUILDING.md](BUILDING.md) for detailed build instructions and troubleshooting.

## Legacy scripts

The old PowerShell scripts are kept for reference only in `scripts/legacy/`. They are no longer used by any workflow. Do not run them; use `cargo xtask` or `scripts\*.cmd` instead.

## Enable auto-update before production

The `updater` feature is optional and off by default. Generate a Tauri updater signing key, keep the private key in protected CI/local secret storage, configure the public key and HTTPS endpoint under `plugins.updater` in `src-tauri/tauri.conf.json`, then build with:

```powershell
cargo xtask build --features updater
# or
.\scripts\build-updater.cmd
```

The command passes the real Cargo feature to the Tauri CLI. Enabling the updater feature requires Rust 1.94 or newer according to the current official updater documentation. Do not commit the private key. The matching frontend updater plugin must also be installed before adding updater UI calls:

```powershell
npm install @tauri-apps/plugin-updater
```

The template does not ship a fake public key or a placeholder trusted endpoint. Therefore auto-update remains deliberately inactive until configured with real signing material and a release feed.

## Scope

This is a runnable starter shell. The full Download Manager and provider-based Update Center are specified in `docs/`. The Tauri official updater plugin is the preferred installer/updater mechanism for supported package types; the generic update manifest must be adapted to the plugin's static JSON or dynamic server contract.
