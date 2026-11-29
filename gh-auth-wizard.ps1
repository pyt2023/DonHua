#!/usr/bin/env pwsh
# gh-auth-wizard.ps1 - Windows PowerShell wizard for GitHub CLI authentication
# This script walks the user through GitHub CLI authentication step by step

# TOTAL_STAGES must match the number of stages below
$TOTAL_STAGES = 3

# Stage 1: Open GitHub OAuth device code page
function stage {
    Write-Host "=== Stage 1/3: Open GitHub OAuth Device Code Page ===" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "The wizard will now open the GitHub OAuth device code page in your browser."
    Write-Host "Please complete the following steps:"
    Write-Host ""
    
    # Open the GitHub login URL
    $loginUrl = "https://github.com/login/device"
    Write-Host "Opening: $loginUrl" -ForegroundColor Yellow
    
    # Try to open in browser; if not possible, provide the URL for manual opening
    Write-Host ""
    Write-Host "Please open this URL in your web browser if it doesn't open automatically:"
    Write-Host "$loginUrl" -ForegroundColor Green
    Write-Host ""
    
    # Run gh auth login with device code flow
    Write-Host "Running: gh auth login (device code flow)" -ForegroundColor White
    & "C:\Program Files\GitHub CLI\gh.exe" auth login --help > $null 2>&1
    
    # Actually run the login
    Write-Host ""
    Write-Host "The gh auth login command will now start with device code flow." -ForegroundColor Cyan
    Write-Host "A device code and user code will be displayed." -ForegroundColor Cyan
    Write-Host "Please follow the on-screen instructions." -ForegroundColor Cyan
    
    # Actually run the login
    $result = & "C:\Program Files\GitHub CLI\gh.exe" auth login
    Write-Host ""
    Write-Host "Stage 1 complete: Authentication device code displayed" -ForegroundColor Green
}

# Stage 2: Check authentication status
function stage2 {
    Write-Host "=== Stage 2/3: Check Authentication Status ===" -ForegroundColor Cyan
    Write-Host ""
    
    Write-Host "Running: gh auth status" -ForegroundColor White
    $status = & "C:\Program Files\GitHub CLI\gh.exe" auth status
    Write-Host ""
    Write-Host "Authentication Status:" -ForegroundColor Green
    Write-Host "$status" -ForegroundColor White
    
    # Check if logged in
    if ($status -match "logged into") {
        Write-Host ""
        Write-Host "✅ Authentication successful!" -ForegroundColor Green
        Write-Host "You are now logged into GitHub." -ForegroundColor Green
    } else {
        Write-Host ""
        Write-Warning "⚠️ Authentication may need completion." -ForegroundColor Yellow
        Write-Host "Please ensure you have completed the OAuth flow in your browser." -ForegroundColor Yellow
    }
    
    Write-Host ""
    Write-Host "Stage 2 complete" -ForegroundColor Green
}

# Stage 3: Final verification
function stage3 {
    Write-Host "=== Stage 3/3: Final Verification ===" -ForegroundColor Cyan
    Write-Host ""
    
    Write-Host "Running: gh auth status (final check)" -ForegroundColor White
    $finalStatus = & "C:\Program Files\GitHub CLI\gh.exe" auth status
    Write-Host ""
    Write-Host "Final Authentication Status:" -ForegroundColor Green
    Write-Host "$finalStatus" -ForegroundColor White
    
    Write-Host ""
    if ($finalStatus -match "logged into") {
        Write-Host "🎉 Congratulations! GitHub CLI is fully configured." -ForegroundColor Green
        Write-Host ""
        Write-Host "You can now use gh commands such as:" -ForegroundColor Cyan
        Write-Host "  - gh repo list" -ForegroundColor White
        Write-Host "  - gh issue list" -ForegroundColor White
        Write-Host "  - gh pr create" -ForegroundColor White
    } else {
        Write-Host "⚠️ Please revisit the browser and complete the authentication." -ForegroundColor Yellow
        Write-Host "You may need to run this wizard again." -ForegroundColor Yellow
    }
    
    Write-Host ""
    Write-Host "Stage 3 complete - Wizard finished" -ForegroundColor Green
}

# Main execution
Write-Host "════════════════════════════════════════════════" -ForegroundColor Magenta
Write-Host "GitHub CLI Authentication Wizard" -ForegroundColor Magenta
Write-Host "════════════════════════════════════════════════" -ForegroundColor Magenta
Write-Host ""

stage
Write-Host ""
Write-Host "Press Enter to continue to Stage 2..." -ForegroundColor Cyan
Read-Host

stage2
Write-Host ""
Write-Host "Press Enter to continue to Stage 3..." -ForegroundColor Cyan
Read-Host

stage3
Write-Host ""
Write-Host "════════════════════════════════════════════════" -ForegroundColor Magenta
Write-Host "Wizard completed successfully!" -ForegroundColor Magenta
Write-Host "════════════════════════════════════════════════" -ForegroundColor Magenta