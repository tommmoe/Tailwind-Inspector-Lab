Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$manifest = Get-Content -Raw (Join-Path $root "manifest.json") | ConvertFrom-Json
$releaseDirectory = Join-Path $root "release"
$archive = Join-Path $releaseDirectory "tailwind-inspector-lab-$($manifest.version).zip"
$rootPath = [System.IO.Path]::GetFullPath($root).TrimEnd('\') + '\'
$archivePath = [System.IO.Path]::GetFullPath($archive)

if (!$archivePath.StartsWith($rootPath, [System.StringComparison]::OrdinalIgnoreCase)) {
  throw "Refusing to write an archive outside the project."
}

New-Item -ItemType Directory -Force -Path $releaseDirectory | Out-Null

$files = @(
  "manifest.json",
  "devtools.html",
  "devtools.js",
  "panel.html",
  "panel.css",
  "panel.js",
  "compiler.html",
  "compiler.js",
  "LICENSE",
  "PRIVACY.md",
  "vendor\tailwind-browser-4.3.1.js",
  "vendor\TAILWIND-LICENSE.txt",
  "icons\icon-16.png",
  "icons\icon-32.png",
  "icons\icon-48.png",
  "icons\icon-128.png"
)

$stream = [System.IO.File]::Open($archivePath, [System.IO.FileMode]::Create)
$zip = [System.IO.Compression.ZipArchive]::new($stream, [System.IO.Compression.ZipArchiveMode]::Create)

try {
  foreach ($file in $files) {
    $source = Join-Path $root $file
    if (!(Test-Path -LiteralPath $source -PathType Leaf)) {
      throw "Required release file is missing: $file"
    }

    $entryName = $file.Replace('\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $zip,
      $source,
      $entryName,
      [System.IO.Compression.CompressionLevel]::Optimal
    ) | Out-Null
  }
}
finally {
  $zip.Dispose()
  $stream.Dispose()
}

Write-Output "Created $archivePath"
