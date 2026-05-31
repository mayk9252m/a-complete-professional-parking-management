$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$zipPath = Join-Path $root "Smart-Parking-Management-System.zip"
$stage = Join-Path $env:TEMP ("smart-parking-package-" + [guid]::NewGuid().ToString())
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
New-Item -ItemType Directory -Force -Path $stage | Out-Null
robocopy $root $stage /E /XD node_modules dist .git backups /XF .env *.log "Smart-Parking-Management-System.zip" | Out-Null
if ($LASTEXITCODE -gt 7) { throw "Robocopy failed with exit code $LASTEXITCODE" }
Compress-Archive -Path (Join-Path $stage "*") -DestinationPath $zipPath -Force
Remove-Item $stage -Recurse -Force
Write-Host "Created $zipPath"
