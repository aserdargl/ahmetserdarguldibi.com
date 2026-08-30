$ErrorActionPreference = "Stop"

$repositoryRoot = Split-Path -Parent $PSScriptRoot
$exportDirectoryName = "ahmetserdarguldibi.com"
$exportDirectory = Join-Path $repositoryRoot $exportDirectoryName

if (-not (Test-Path -LiteralPath $exportDirectory -PathType Container)) {
    Write-Output "No exported site directory found; root content is unchanged."
    exit 0
}

$resolvedExportDirectory = (Resolve-Path -LiteralPath $exportDirectory).Path
if ($resolvedExportDirectory -ne $exportDirectory) {
    throw "Unexpected export directory: $resolvedExportDirectory"
}

$exportedFiles = Get-ChildItem -LiteralPath $exportDirectory -Recurse -File
foreach ($exportedFile in $exportedFiles) {
    $relativePath = $exportedFile.FullName.Substring($exportDirectory.Length + 1)
    $targetFile = Join-Path $repositoryRoot $relativePath
    $targetDirectory = Split-Path -Parent $targetFile
    New-Item -ItemType Directory -Path $targetDirectory -Force | Out-Null
    Copy-Item -LiteralPath $exportedFile.FullName -Destination $targetFile -Force
}

Remove-Item -LiteralPath $exportDirectory -Recurse -Force
Write-Output "Synchronized $($exportedFiles.Count) exported files to the publish root."

