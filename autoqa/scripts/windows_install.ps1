#!/usr/bin/env pwsh
# Windows install script for Orbit app

param(
    [string]$IsNightly = "false"
)

$installerPath = "$env:TEMP\jan-installer.exe"
$isNightly = [System.Convert]::ToBoolean($IsNightly)

Write-Host "Installing Orbit app..."
Write-Host "Is nightly build: $isNightly"

# Try silent installation first
try {
    Start-Process -FilePath $installerPath -ArgumentList "/S" -Wait -NoNewWindow
    Write-Host "Orbit app installed silently"
}
catch {
    Write-Host "Silent installation failed, trying normal installation..."
    Start-Process -FilePath $installerPath -Wait -NoNewWindow
}

# Wait a bit for installation to complete
Start-Sleep -Seconds 10

Write-Host "[INFO] Waiting for Orbit app first initialization (120 seconds)..."
Write-Host "This allows Orbit to complete its initial setup and configuration"
Start-Sleep -Seconds 120
Write-Host "[SUCCESS] Initialization wait completed"

# Verify installation based on nightly flag
if ($isNightly) {
    $defaultOrbitPath = "$env:LOCALAPPDATA\Programs\jan-nightly\Orbit-Desktop-nightly.exe"
    $processName = "Orbit-Desktop-nightly.exe"
} else {
    $defaultOrbitPath = "$env:LOCALAPPDATA\Programs\jan\Orbit-Desktop.exe"
    $processName = "Orbit-Desktop.exe"
}

if (Test-Path $defaultOrbitPath) {
    Write-Host "Orbit app installed successfully at: $defaultOrbitPath"
    Write-Output "JAN_APP_PATH=$defaultOrbitPath" >> $env:GITHUB_ENV
    Write-Output "JAN_PROCESS_NAME=$processName" >> $env:GITHUB_ENV
} else {
    Write-Warning "Orbit app not found at expected location: $defaultOrbitPath"
    Write-Host "Will auto-detect during test run"
}
