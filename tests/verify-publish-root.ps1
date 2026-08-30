$ErrorActionPreference = "Stop"

$repositoryRoot = Split-Path -Parent $PSScriptRoot
$obsoleteDirectoryName = "ahmetserdarguldibi.com"
$requiredSiteFiles = @("index.html", "MEE101.html", "MEE101.css")
$obsoleteDirectory = Join-Path $repositoryRoot $obsoleteDirectoryName

if (Test-Path -LiteralPath $obsoleteDirectory) {
    $obsoleteFiles = Get-ChildItem -LiteralPath $obsoleteDirectory -Recurse -File
    if ($obsoleteFiles) {
        throw "Obsolete publish content returned: $obsoleteDirectoryName"
    }
}

foreach ($relativePath in $requiredSiteFiles) {
    $siteFile = Join-Path $repositoryRoot $relativePath
    if (-not (Test-Path -LiteralPath $siteFile -PathType Leaf)) {
        throw "Required root site file is missing: $relativePath"
    }
}

$trackedObsoleteFiles = git -C $repositoryRoot ls-files -- "$obsoleteDirectoryName/*"
if ($trackedObsoleteFiles) {
    throw "Obsolete publish path is still tracked: $obsoleteDirectoryName"
}

Write-Output "Publish-root verification passed."
