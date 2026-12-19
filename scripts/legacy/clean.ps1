$ErrorActionPreference = 'Stop'
$defaultCache = Join-Path $env:LOCALAPPDATA 'TM\BuildCache\TauriDesktopTemplate'
if (-not $env:TM_TAURI_TARGET_DIR) { $env:TM_TAURI_TARGET_DIR = $defaultCache }
$target = [System.IO.Path]::GetFullPath($env:TM_TAURI_TARGET_DIR)
$approved = [System.IO.Path]::GetFullPath((Join-Path $env:LOCALAPPDATA 'TM\BuildCache'))
if (-not $target.StartsWith($approved, [System.StringComparison]::OrdinalIgnoreCase)) {
  throw "Refusing to clean outside approved build cache: $target"
}
if (Test-Path $target) { Remove-Item -LiteralPath $target -Recurse -Force }
if (Test-Path 'dist') { Remove-Item -LiteralPath 'dist' -Recurse -Force }
Write-Host "Removed Tauri build cache and generated frontend dist. node_modules and package-lock are preserved."
