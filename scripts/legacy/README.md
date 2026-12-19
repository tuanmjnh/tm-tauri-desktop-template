# Legacy PowerShell scripts

Reference only. No workflow calls these scripts.

They were replaced by the Rust `xtask` build system:

| Legacy script | Replacement |
|---|---|
| `dev.ps1` | `cargo xtask dev` / `scripts\dev.cmd` |
| `build.ps1` | `cargo xtask build` / `scripts\build.cmd` |
| `build-updater.ps1` | `cargo xtask build --features updater` / `scripts\build-updater.cmd` |
| `clean.ps1` | `cargo xtask clean` / `scripts\clean.cmd` |

The old scripts wrote the Cargo build cache to `%LOCALAPPDATA%\TM\BuildCache\TauriDesktopTemplate`. The new system writes to project `target/`.
