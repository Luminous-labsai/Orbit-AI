#!/usr/bin/env pwsh
# Windows test runner script

param(
    [string]$OrbitAppPath,
    [string]$ProcessName,
    [string]$RpToken
)

Write-Host "Starting Auto QA Tests..."

Write-Host "Orbit app path: $OrbitAppPath"
Write-Host "Process name: $ProcessName"
Write-Host "Current working directory: $(Get-Location)"
Write-Host "Contents of current directory:"
Get-ChildItem
Write-Host "Contents of trajectories directory (if exists):"
if (Test-Path "trajectories") {
    Get-ChildItem "trajectories"
} else {
    Write-Host "trajectories directory not found"
}

# Run the main test with proper arguments
if ($OrbitAppPath -and $ProcessName) {
    python main.py --enable-reportportal --rp-token "$RpToken" --jan-app-path "$OrbitAppPath" --jan-process-name "$ProcessName"
} elseif ($OrbitAppPath) {
    python main.py --enable-reportportal --rp-token "$RpToken" --jan-app-path "$OrbitAppPath"
} else {
    python main.py --enable-reportportal --rp-token "$RpToken"
}
