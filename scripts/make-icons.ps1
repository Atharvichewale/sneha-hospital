<#
  Regenerates the favicon set and the link-preview image - no extra libraries.
  Uses Microsoft Edge (already on Windows) to draw them and Windows' built-in
  image tools to resize them.

  1. Start the preview in another terminal:   npm run dev
  2. Run:   powershell -ExecutionPolicy Bypass -File scripts/make-icons.ps1

  Inputs:  public/favicon.svg, src/assets/img/logo-placeholder.svg, site.config.js
  Outputs: public/icon-512.png, public/icon-192.png, public/apple-touch-icon.png,
           public/favicon.ico, src/assets/img/og-image.jpg
#>
param([int]$Port = 5173)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$public = Join-Path $root 'public'
$tmp = Join-Path ([IO.Path]::GetTempPath()) ('sneha-icons-' + [guid]::NewGuid())
New-Item -ItemType Directory -Force $tmp | Out-Null

$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'Microsoft Edge or Google Chrome is needed.' }

try { Invoke-WebRequest "http://localhost:$Port/" -UseBasicParsing -TimeoutSec 3 | Out-Null }
catch { throw "Start the preview first (npm run dev) - nothing answered on port $Port." }

function Save-Shot([string]$url, [int]$w, [int]$h, [string]$out, [switch]$Transparent) {
  $argList = @('--headless=new', '--disable-gpu', '--hide-scrollbars', "--window-size=$w,$h",
            '--virtual-time-budget=5000', "--user-data-dir=$tmp\profile", "--screenshot=$out", $url)
  if ($Transparent) { $argList = @('--default-background-color=00000000') + $argList }
  Start-Process -FilePath $edge -ArgumentList $argList -Wait
  if (-not (Test-Path $out)) { throw "Could not render $url" }
}

function Resize-Png([string]$src, [int]$size, [string]$out) {
  $img = [Drawing.Image]::FromFile($src)
  $bmp = New-Object Drawing.Bitmap $size, $size
  $g = [Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.SmoothingMode = 'HighQuality'; $g.PixelOffsetMode = 'HighQuality'
  $g.DrawImage($img, 0, 0, $size, $size)
  $bmp.Save($out, [Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose(); $img.Dispose()
}

function Save-Jpeg([string]$src, [string]$out, [int]$quality) {
  # JPEG keeps the link-preview image well under WhatsApp's ~300 KB limit
  $img = [Drawing.Image]::FromFile($src)
  $codec = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
  $params = New-Object Drawing.Imaging.EncoderParameters 1
  $params.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), ([long]$quality)
  $img.Save($out, $codec, $params)
  $img.Dispose()
}

function Save-Ico([string]$png, [string]$out) {
  # An .ico file that simply wraps one 32x32 PNG (supported by all current browsers)
  $bytes = [IO.File]::ReadAllBytes($png)
  $ms = New-Object IO.MemoryStream
  $bw = New-Object IO.BinaryWriter $ms
  $bw.Write([UInt16]0); $bw.Write([UInt16]1); $bw.Write([UInt16]1)          # header: reserved, type=icon, count
  $bw.Write([Byte]32); $bw.Write([Byte]32); $bw.Write([Byte]0); $bw.Write([Byte]0)
  $bw.Write([UInt16]1); $bw.Write([UInt16]32); $bw.Write([UInt32]$bytes.Length); $bw.Write([UInt32]22)
  $bw.Write($bytes); $bw.Flush()
  [IO.File]::WriteAllBytes($out, $ms.ToArray()); $bw.Dispose()
}

$base = "http://localhost:$Port/__tools"
Save-Shot "$base/icon.html" 512 512 "$tmp\icon-512.png" -Transparent
Save-Shot "$base/icon.html?bg=white" 512 512 "$tmp\apple-512.png"
Save-Shot "$base/og.html" 1200 630 "$tmp\og.png"
Save-Jpeg "$tmp\og.png" (Join-Path $root 'src\assets\img\og-image.jpg') 86

Copy-Item "$tmp\icon-512.png" (Join-Path $public 'icon-512.png') -Force
Resize-Png "$tmp\icon-512.png" 192 (Join-Path $public 'icon-192.png')
Resize-Png "$tmp\apple-512.png" 180 (Join-Path $public 'apple-touch-icon.png')
Resize-Png "$tmp\icon-512.png" 32 "$tmp\icon-32.png"
Save-Ico "$tmp\icon-32.png" (Join-Path $public 'favicon.ico')

Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
Write-Output 'Done: public/icon-512.png, icon-192.png, apple-touch-icon.png, favicon.ico, src/assets/img/og-image.jpg'
