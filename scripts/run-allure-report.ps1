param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]] $PlaywrightArgs
)

$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$allureResultsPath = Join-Path $projectRoot 'allure-results'
$allureReportPath = Join-Path $projectRoot 'allure-report'

if (Test-Path -LiteralPath $allureResultsPath) {
  Remove-Item -LiteralPath $allureResultsPath -Recurse -Force
}
New-Item -ItemType Directory -Path $allureResultsPath -Force | Out-Null

Push-Location $projectRoot
try {
  & npx playwright test @PlaywrightArgs
  $testExitCode = $LASTEXITCODE

  & allure generate $allureResultsPath -o $allureReportPath --clean
  $reportExitCode = $LASTEXITCODE
}
finally {
  Pop-Location
}

if ($reportExitCode -ne 0) {
  exit $reportExitCode
}
exit $testExitCode
