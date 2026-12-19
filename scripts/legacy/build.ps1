$ErrorActionPreference = 'Stop'
$defaultCache = Join-Path $env:LOCALAPPDATA 'TM\BuildCache\TauriDesktopTemplate'
if (-not $env:TM_TAURI_TARGET_DIR) { $env:TM_TAURI_TARGET_DIR = $defaultCache }
$env:CARGO_TARGET_DIR = $env:TM_TAURI_TARGET_DIR
if (-not (Test-Path 'node_modules')) { npm install; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE } }
npm run tauri build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Write-Host "Rust build cache: $env:CARGO_TARGET_DIR"
Write-Host "Frontend output: dist (ignored and reproducible)"
