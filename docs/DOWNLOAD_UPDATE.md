# Download & Update Contract — Tauri

## Download Manager

General downloads are an application-owned Rust service, separate from application updates.

Requirements:
- Bounded queue and global/per-host concurrency.
- Stream to a `.part` file in controlled staging storage.
- Pause/resume only if server byte ranges and validators (ETag/Last-Modified) allow safe continuation.
- Cooperative cancellation and bounded retry with exponential backoff + jitter.
- Throttled progress event/channel to React.
- Filename sanitization, path traversal protection, destination selection.
- SHA-256 verification when provided; optional publisher signature for executable files.
- Atomic rename only after successful verification.
- Never execute a downloaded file automatically.
- Startup reconciliation of metadata and partial files.

## Update providers

Keep update discovery behind a provider interface:

1. GitHub Releases API (public repo support; never embed a GitHub PAT).
2. Signed static JSON manifest on HTTPS/CDN/object storage.
3. Custom HTTPS update server.
4. Local package selected by user.

Validate app identifier, SemVer, channel, OS, architecture, minimum supported version, rollout policy, asset size, checksum and signature.

## Official Tauri updater

Use the official Tauri 2 updater plugin where its platform and bundle support match the product. This template makes it optional so a new app does not carry updater code or configuration before the owner creates release signing material. The current official updater documentation states Rust 1.94 as the minimum for the plugin; upgrade the toolchain before enabling the optional feature.

Enable only after:
1. Generate updater signing keys.
2. Store the private key securely outside Git and outside the distributed app.
3. Configure the public key and HTTPS endpoint(s) in `tauri.conf.json`.
4. Add the updater plugin permission to the capability file.
5. Add Rust feature `updater` and frontend package `@tauri-apps/plugin-updater`.
6. Configure release CI to create signed updater artifacts and publish the endpoint/manifest.
7. Test update, install, relaunch, and failed-install recovery for each target installer.

Tauri updater supports a static JSON feed or dynamic update server with its own schema. Do not pass a generic manifest to the plugin without an adapter. Production transport must use HTTPS and signature verification must remain enabled.

## Default UX

- Delayed check on startup enabled by preference.
- Daily/weekly check, not aggressive polling.
- Stable channel by default.
- Automatic download optional.
- Ask before install/restart by default.
- Manual Check now.
- Exponential backoff after errors.
- Show release notes, version, channel, asset size, and current status.

## Release pipeline

Build -> sign -> checksum -> create updater metadata -> publish artifacts -> publish endpoint manifest -> clean-environment verification. Never publish metadata before every referenced artifact is available.
