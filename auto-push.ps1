# Rasila Meat Live Auto-Push Watcher (Windows PowerShell)
# Watches this folder for any file edits and automatically commits + pushes to GitHub.
# Usage:  powershell -ExecutionPolicy Bypass -File .\auto-push.ps1
# Press Ctrl+C to stop watching.

param(
  [int]$DebounceSeconds = 5,
  [string]$Branch = "main"
)

$ErrorActionPreference = "Continue"
$Root = $PSScriptRoot
Set-Location $Root

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host "[Rasila Meat Auto-Push] Git is not installed yet." -ForegroundColor Yellow
  Write-Host "Install Git first:  winget install Git.Git" -ForegroundColor Cyan
  exit 1
}

if (-not (Test-Path ".git")) {
  Write-Host "[Rasila Meat Auto-Push] Not a git checkout yet. Run .\setup-auto-push.ps1 first." -ForegroundColor Yellow
  exit 1
}

$IgnoreRegex = '(\\.git\\|\\android\\build\\|\\android\\app\\build\\|\\android\\\.gradle\\|\\android\\app\\src\\main\\assets\\www\\|\.auto-push\.log$|\.log$|\.tmp$)'
$script:Pending = $false
$script:LastChange = Get-Date

$watcher = New-Object System.IO.FileSystemWatcher
$watcher.Path = $Root
$watcher.IncludeSubdirectories = $true
$watcher.EnableRaisingEvents = $true

$handler = {
  $path = $Event.SourceEventArgs.FullPath
  if ($path -notmatch $IgnoreRegex) {
    $script:Pending = $true
    $script:LastChange = Get-Date
  }
}

$subs = @(
  Register-ObjectEvent $watcher Changed -Action $handler
  Register-ObjectEvent $watcher Created -Action $handler
  Register-ObjectEvent $watcher Deleted -Action $handler
  Register-ObjectEvent $watcher Renamed -Action $handler
)

Write-Host "[Rasila Meat Auto-Push] Watching $Root -> origin/$Branch (Ctrl+C to stop)" -ForegroundColor Green

try {
  while ($true) {
    Start-Sleep -Seconds 1
    if ($script:Pending -and ((Get-Date) - $script:LastChange).TotalSeconds -ge $DebounceSeconds) {
      $script:Pending = $false
      $status = git status --porcelain
      if ($status) {
        $ts = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        Write-Host "[$ts] Changes detected — committing & pushing..." -ForegroundColor Cyan
        git add -A
        git commit -m "chore: auto-update ($ts)" --no-verify
        git push origin $Branch
        Add-Content -Path "$Root\.auto-push.log" -Value "[$ts] Pushed changes to origin/$Branch"
      }
    }
  }
} finally {
  $subs | ForEach-Object { Unregister-Event -SourceIdentifier $_.Name -ErrorAction SilentlyContinue }
  $watcher.Dispose()
  Write-Host "`n[Rasila Meat Auto-Push] Stopped." -ForegroundColor Yellow
}
