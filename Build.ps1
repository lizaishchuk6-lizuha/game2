param([string]$Destination = (Join-Path $PSScriptRoot 'build'))
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)
$assets = [ordered]@{
    'night.png' = 'image/png'
    'winter.png' = 'image/png'
    'room.png' = 'image/png'
    'village.webp' = 'image/webp'
    'star.svg' = 'image/svg+xml'
    'snow.ttf' = 'font/ttf'
    'music.mp3' = 'audio/mpeg'
}
$files = @('index.html', 'style.css', 'game.js', 'rigs.js', 'README.md', 'ART.md', 'Build.ps1', 'Build.bat')
function Read-GameText([string]$Name) {
    return [IO.File]::ReadAllText((Join-Path $root $Name), $utf8)
}
$html = Read-GameText 'index.html'
$css = Read-GameText 'style.css'
$scripts = ''
foreach ($file in @('rigs.js','game.js')) {
    $source = Read-GameText $file
    $scripts += "<script>`n$source`n</script>`n"
    $html = $html.Replace(('<script defer src="' + $file + '"></script>'), '')
}
$html = $html.Replace('<link rel="stylesheet" href="style.css">', "<style>`n$css`n</style>")
$html = $html.Replace('</body>', ($scripts + '</body>'))
foreach ($entry in $assets.GetEnumerator()) {
    $path = 'assets/' + $entry.Key
    $files += $path
    $bytes = [IO.File]::ReadAllBytes((Join-Path $root $path))
    if ($bytes.Length -lt 100 -or !$html.Contains($path)) { throw "Missing or unused file $path" }
    $uri = 'data:' + $entry.Value + ';base64,' + [Convert]::ToBase64String($bytes)
    $html = $html.Replace($path,$uri)
}
if ($html.Contains('assets/')) { throw 'A local resource is missing from the asset list.' }
[IO.Directory]::CreateDirectory($Destination) | Out-Null
$outFile = Join-Path $Destination 'SantaMiki.html'
$outZip = Join-Path $Destination 'SantaMiki-Complete.zip'
[IO.File]::WriteAllText($outFile, $html, $utf8)
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.IO.Compression
$stream = [IO.File]::Open($outZip,[IO.FileMode]::Create,[IO.FileAccess]::Write)
try {
    $archive = New-Object IO.Compression.ZipArchive($stream,[IO.Compression.ZipArchiveMode]::Create)
    try {
        foreach ($file in $files) {
            $source = Join-Path $root $file
            [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $source, ('SantaMiki/' + $file)) | Out-Null
        }
    } finally { $archive.Dispose() }
} finally { $stream.Dispose() }
Write-Host "Built $outFile"
Write-Host "Built $outZip"
