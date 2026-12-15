<#
.SYNOPSIS
Creates catchup/lab-01 through catchup/lab-06 git branches on the current repository
from the verified snapshots in workshop/catchup/.

.EXAMPLE
pwsh .\workshop\scripts\publish-catchup-branches.ps1
pwsh .\workshop\scripts\publish-catchup-branches.ps1 -Push
#>
param(
    [string]$BaseBranch = "main",
    [switch]$Push
)

$ErrorActionPreference = "Stop"

$originalBranch = (git rev-parse --abbrev-ref HEAD).Trim()
$dirty = (git status --porcelain)
if ($dirty) {
    throw "Working tree has uncommitted changes. Commit or stash before generating catch-up branches."
}

$labs = @("lab-01", "lab-02", "lab-03", "lab-04", "lab-05", "lab-06")

try {
    foreach ($lab in $labs) {
        $branchName = "catchup/$lab"
        Write-Host "Building $branchName from $BaseBranch..."
        git checkout -B $branchName $BaseBranch | Out-Null
        node workshop/scripts/workshop.mjs catchup $lab
        git add -A
        $staged = git diff --cached --name-only
        if ($staged) {
            git commit -m "Workshop catch-up checkpoint for $lab" | Out-Null
        } else {
            git commit --allow-empty -m "Workshop catch-up checkpoint for $lab" | Out-Null
        }

        if ($Push) {
            git push -u origin $branchName --force-with-lease
        }
    }
} finally {
    git checkout $originalBranch | Out-Null
}

Write-Host "Done. Catch-up branches ready: $($labs | ForEach-Object { "catchup/$_" } | Join-String -Separator ', ')"
