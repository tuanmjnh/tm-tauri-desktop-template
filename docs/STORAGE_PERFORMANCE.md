# Storage, Performance & Cleanup Contract

## Separation

| Area | Contents | Policy |
|---|---|---|
| config | app settings | keep |
| data | user-owned data | never generic-clean |
| database | SQLite if required | backup/migrate |
| cache | regenerable data | quota + TTL/LRU |
| temp | operation-scoped files | remove after handles close |
| logs | bounded diagnostics | rotate + retention |
| downloads | user-selected outputs | user-controlled |
| WebView profile | WebView runtime cache/cookies | runtime-managed; separate from app cache |
| build cache | Cargo output in project `target/` | repo-local, ignored, removed by `cargo xtask clean` |
| frontend dependencies | node_modules | repo-local, ignored, reproducible via lockfile |

## Rules

- Stream files; do not buffer entire downloads.
- Bound tasks, channels, queues, cache, logs, and concurrent downloads.
- Every Rust task has cancellation and shutdown handling.
- Do not poll CPU/disk at high frequency; initial sampling interval is 3–5 seconds.
- Never delete WebView runtime profile data as a general cleanup operation.
- Cleanup is dry-run capable and confined to canonicalized app-owned roots.
- Defend against path traversal, symlinks, and Windows reparse points.
- Never delete user data, finished downloads, package-lock, node_modules, or Cargo registry during normal app cleanup.

The Rust platform path resolver initializes only runtime folders. Database storage is lazy and is not created until an SQLite feature is introduced.

The Rust `xtask` build system keeps Cargo build artifacts in project `target/` and the generated frontend in `dist/frontend/`, both reproducible and ignored. Release packages go to `dist/<version>/<target-triple>/`. `node_modules` is local development dependency state, not included in release bundles. Legacy PowerShell scripts in `scripts/legacy/` are reference-only and not used.
