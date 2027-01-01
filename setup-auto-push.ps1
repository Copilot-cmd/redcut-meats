# Enables automatic git push to GitHub after every commit.
# Run once inside the repository folder:  powershell -ExecutionPolicy Bypass -File .\setup-auto-push.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host "Git is not installed yet on this PC." -ForegroundColor Yellow
  Write-Host "Install it first with:  winget install Git.Git" -ForegroundColor Cyan
  Write-Host "Then re-open PowerShell and run this script again." -ForegroundColor Cyan
  exit 1
}

if (-not (Test-Path ".git")) {
  git init -b main
  git remote add origin "https://github.com/Copilot-cmd/redcut-meats.git" 2>$null
  git pull origin main --allow-unrelated-histories
}

git config core.hooksPath .githooks
Write-Host "Done! Every 'git commit' in this folder will now auto-push to GitHub (origin main)." -ForegroundColor Green
Write-Host "For hands-free auto-commit + auto-push on file save, run: .\auto-push.ps1" -ForegroundColor Cyan
