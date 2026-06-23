$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$packageRoot = Join-Path $root "node_modules\@tailwindcss\browser"
$vendorDirectory = Join-Path $root "vendor"

$sourceScript = Join-Path $packageRoot "dist\index.global.js"
$sourceLicense = Join-Path $packageRoot "LICENSE"
$destinationScript = Join-Path $vendorDirectory "tailwind-browser-4.3.1.js"
$destinationLicense = Join-Path $vendorDirectory "TAILWIND-LICENSE.txt"

if (!(Test-Path -LiteralPath $sourceScript -PathType Leaf)) {
  throw "Run npm install before syncing the Tailwind browser compiler."
}

New-Item -ItemType Directory -Force -Path $vendorDirectory | Out-Null
Copy-Item -Force -LiteralPath $sourceScript -Destination $destinationScript
Copy-Item -Force -LiteralPath $sourceLicense -Destination $destinationLicense

Write-Output "Synced @tailwindcss/browser 4.3.1 into $vendorDirectory"
