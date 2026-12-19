# Building TM Tauri Desktop Template

Build follows the TM Rust Native Build System (`docs/TM-RUST-NATIVE-BUILD-SYSTEM-SPEC.md`):
Cargo builds Rust, the Rust `xtask` crate drives every workflow, and thin `.cmd` wrappers are only shortcuts.

## 1. Prerequisites

| Tool | Version | Notes |
|---|---|---|
| Rust | stable, MSRV 1.77.2 (Tauri 2 requirements apply) | Install from rustup.rs. Updater feature needs Rust 1.94+. |
| Node.js | 20+ (22 recommended) | npm is used to run the pinned local `@tauri-apps/cli` and Vite. |
| Tauri prerequisites | Windows: WebView2 + MSVC Build Tools | See Tauri 2 prerequisites for macOS/Linux. |

Install frontend dependencies once:

```powershell
npm install
```

You do not need to change the PowerShell Execution Policy or run as Administrator.

## 2. Check the environment

```powershell
cargo xtask doctor
cargo xtask doctor --json
```

`doctor` only reports. It never installs or changes tools.

## 3. Commands

```powershell
cargo xtask help
cargo xtask dev [--release] [--features <f>] [-- <app-args...>]
cargo xtask build [--release|--debug] [--target <triple>] [--features <f>]
cargo xtask clean [--all] [--dry-run]
cargo xtask package [--format portable|installer] [--target <triple>]
cargo xtask ci [--release]
cargo xtask tailwind [--watch]       # not configured
cargo xtask icons [--check]          # not configured
cargo xtask update-tool [--check-only] # not configured
```

Windows wrappers in `scripts\` call the same commands and forward arguments and exit codes:

```powershell
.\scripts\dev.cmd
.\scripts\build.cmd
.\scripts\build-updater.cmd
.\scripts\clean.cmd
.\scripts\package.cmd
.\scripts\tailwind.cmd
.\scripts\build-icons.cmd
.\scripts\update-tool.cmd
```

The alias is defined in `.cargo/config.toml` (`xtask = "run --package xtask --"`). `xtask` finds the project root from its own crate location, so it works from any terminal directory via the wrappers.

## 4. Build data locations

All build data stays inside the project folder:

| Path | Contents | Commit? |
|---|---|---|
| `target/` | Cargo build cache, Rust binary, Tauri bundles (`target/release/bundle/`) | No (ignored) |
| `dist/frontend/` | Vite production output used by Tauri (`frontendDist`) | No (ignored) |
| `dist/<version>/<target-triple>/portable/` | Packaged executable | No (ignored) |
| `dist/<version>/<target-triple>/installer/` | NSIS/MSI installers if produced by Tauri | No (ignored) |
| `dist/<version>/<target-triple>/checksums.txt` | SHA-256 checksums | No (ignored) |
| `node_modules/` | Local frontend dependencies | No (ignored) |

`CARGO_TARGET_DIR` is set to `<project>/target` by `xtask` for every Tauri/Cargo call, and `.cargo/config.toml` sets `build.target-dir = "target"` for direct Cargo calls. `.cargo/config.toml` and `xtask` also point `TEMP`/`TMP` to `target/tmp`, so linker temp files stay in the project. Tauri CLI downloads WiX/NSIS once to `%LOCALAPPDATA%\tauri\` and reuses that cache.

`bundle.targets` in `src-tauri/tauri.conf.json` is `["nsis"]`. WiX MSI validation (ICE) fails in some local Windows sessions with `Windows Installer Service could not be accessed`; set `"all"` or add `"msi"` where WiX works. Bundle icons are listed in `bundle.icon`.

## 5. Tailwind / icons / tool updater

- **Tailwind**: Tailwind CSS v4 (`tailwindcss` + `@tailwindcss/vite`, pinned in `package-lock.json`). It is imported at the top of `src/app/globals.css` (`@import "tailwindcss";`) and compiled by Vite during `npm run build`. There is no separate Tailwind CLI step, so `cargo xtask tailwind` prints `[SKIP]`. Existing custom classes stay unlayered, so they override Tailwind preflight.
- **Icons**: default Tauri icon set is generated in `src-tauri/icons/` (including `icon.ico`). There is no custom icon pipeline, so the command prints `[SKIP]`. The icon files in `src-tauri/icons/` are tracked in Git because the build needs them.
- **update-tool**: no developer-tool updater script exists in this project. The command prints `[SKIP]`. Update Rust with `rustup update` and Node dependencies with `npm install` manually. This is separate from the app auto-updater feature.

## 6. Package

```powershell
cargo xtask package
```

1. Runs `tauri build` (release).
2. Copies `target/release/tm-tauri-desktop-template.exe` to `dist/<version>/<triple>/portable/`.
3. Copies NSIS/MSI artifacts from `target/release/bundle/` to `dist/<version>/<triple>/installer/` when present.
4. Writes SHA-256 checksums to `dist/<version>/<triple>/checksums.txt`.

`--format installer` fails if Tauri produced no installer bundle. `--target <triple>` selects a cross-compiled output.

## 7. Signing

Code signing is not configured. Release artifacts are unsigned. To sign later, configure the Windows certificate and timestamping in the release environment and keep private keys and passwords out of Git and logs. Use `WINDOWS_SIGNING_*` secret names in CI. Signing keys never go in this repository.

SmartScreen: a signature verifies publisher and integrity. It does not guarantee that SmartScreen shows no warning for a new file. Self-signed certificates are not suitable for public distribution.

## 8. Troubleshooting

| Problem | Fix |
|---|---|
| `node_modules not found` | Run `npm install` in the project root. |
| `LNK1104` on a `Temp\lnk{...}.tmp` file | Keep the `TEMP`/`TMP` overrides in `.cargo/config.toml` (`target/tmp`). |
| WiX `LGHT0217` / ICE error | Use `"targets": ["nsis"]`, or build MSI in a session where the Windows Installer service is accessible. |
| `required tool 'npm' was not found` | Install Node.js 20+ and reopen the terminal. |
| `cargo xtask` is not a Cargo command | Run from the project root, or use `scripts\*.cmd` which changes to the project root. |
| `clean` refuses a path | `clean` only removes `target/`, `dist/frontend`, and (with `--all`) `dist/`. Symlinks are refused. |
| `Cargo.lock` missing | Run `cargo generate-lockfile`. |
| Tauri build fails on Windows | Install MSVC Build Tools and WebView2. |
| Clippy warnings in `ci` | `ci` reports clippy warnings as warnings and keeps the existing baseline. |
