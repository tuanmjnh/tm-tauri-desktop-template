# Tauri Implementation Roadmap

1. Verify clean install, `cargo xtask dev`, `cargo xtask build`, and `cargo xtask package`.
2. Complete component showcase: tooltip, popover, dropdown, data table, forms, skeletons.
3. Add typed Rust task manager and event channels.
4. Implement app storage resolver, bounded logs/cache, and safe cleanup.
5. Implement streaming Download Manager in Rust.
6. Enable and configure official updater plugin with real signing key and HTTPS feed.
7. Add GitHub Releases and custom/static update source adapters if required beyond the plugin's native server format.
8. Add resource center, benchmarks, security tests, disk-growth tests, and CI release validation.

Do not add optional packages until the matching phase. Remove unused imports and dependencies after each milestone.
