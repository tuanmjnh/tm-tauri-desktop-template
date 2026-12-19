$ErrorActionPreference = 'Stop'
$defaultCache = Join-Path $env:LOCALAPPDATA 'TM\BuildCache\TauriDesktopTemplate'
if (-not $env:TM_TAURI_TARGET_DIR) { $env:TM_TAURI_TARGET_DIR = $defaultCache }
$env:CARGO_TARGET_DIR = $env:TM_TAURI_TARGET_DIR
if (-not (Test-Path 'node_modules')) { npm install; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE } }
# This activates the actual Cargo feature; CARGO_FEATURE_* environment variables do not enable Cargo features.
npm run tauri -- build --features updater
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
