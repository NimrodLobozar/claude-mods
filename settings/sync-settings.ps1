# Syncs ~/.claude/settings.json with the copy in this repo.
#   push: copy local settings into the repo, commit and push
#   pull: pull the repo and copy its settings over the local file (old file kept as settings.json.bak)
param([Parameter(Mandatory)][ValidateSet('push', 'pull')][string]$Mode)
$ErrorActionPreference = 'Stop'

$repo  = Split-Path $PSScriptRoot
$copy  = Join-Path $PSScriptRoot 'settings.json'
$local = Join-Path $HOME '.claude\settings.json'

git -C $repo pull --rebase --quiet
if ($LASTEXITCODE) { throw 'git pull failed' }

if ($Mode -eq 'push') {
    Copy-Item $local $copy
    git -C $repo add settings/settings.json
    git -C $repo diff --cached --quiet
    if (-not $LASTEXITCODE) { Write-Host 'Settings unchanged, nothing to push.'; return }
    git -C $repo commit --quiet -m "Update settings.json from $env:COMPUTERNAME"
    git -C $repo push --quiet
    if ($LASTEXITCODE) { throw 'git push failed' }
    Write-Host 'Pushed local settings to the repo.'
} else {
    if (Test-Path $local) { Copy-Item $local "$local.bak" }
    New-Item -ItemType Directory -Force (Split-Path $local) | Out-Null
    Copy-Item $copy $local
    Write-Host 'Copied repo settings to ~/.claude/settings.json. Restart Claude Code to load them.'
}
