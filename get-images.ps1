# Run once in this folder. Figma links expire 7 days after 26 Dec 2026.
$h = "https://www.figma.com/api/mcp/asset/9a82f640-15b5-4ddf-ab2a-9d3a6ec714b5"
$m = "https://www.figma.com/api/mcp/asset/0df9f037-cbc2-4dbe-82dd-034ab0bceb1f"
$files = @{
 maki="$h/b33a11f11ba251ed.png"; nigiri="$h/575fd23324f93500.png"; udon="$h/424bfe4712818866.png"
 dining="$h/cbdbfdb7c58082d6.png"; teriyaki="$m/46650c14d13d956d.png"
}
New-Item -ItemType Directory -Force "$PSScriptRoot\public\images" | Out-Null
$files.GetEnumerator() | ForEach-Object { Invoke-WebRequest $_.Value -OutFile "$PSScriptRoot\public\images\$($_.Key).png" }
Write-Host "Done. Now run npm start"
