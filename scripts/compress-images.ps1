# One-time: generate smaller JPEGs for web (run from repo root)
Add-Type -AssemblyName System.Drawing

function Save-Jpeg($bitmap, $path, $quality) {
  $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
  $enc = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $enc.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality, $quality)
  $bitmap.Save($path, $codec, $enc)
  $enc.Dispose()
}

function Resize-ToMax($srcPath, $destPath, $maxW, $quality) {
  if (-not (Test-Path $srcPath)) { Write-Warning "Missing $srcPath"; return }
  $src = [System.Drawing.Bitmap]::FromFile((Resolve-Path $srcPath))
  $scale = 1.0
  if ($src.Width -gt $maxW) { $scale = $maxW / $src.Width }
  $w = [Math]::Max(1, [int]($src.Width * $scale))
  $h = [Math]::Max(1, [int]($src.Height * $scale))
  $out = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($out)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($src, 0, 0, $w, $h)
  Save-Jpeg $out $destPath $quality
  $g.Dispose(); $out.Dispose(); $src.Dispose()
  $kb = [math]::Round((Get-Item $destPath).Length / 1KB, 1)
  Write-Host "OK $kb KB -> $destPath"
}

$img = Join-Path $PSScriptRoot "..\images"
Resize-ToMax "$img\BRICK_background1.png" "$img\hero-bg-1.jpg" 1920 82
Resize-ToMax "$img\brick_background2.jpg" "$img\hero-bg-2.jpg" 1920 82
Resize-ToMax "$img\injection2.png" "$img\injection2.jpg" 1200 82
Resize-ToMax "$img\moldshop2.png" "$img\moldshop2.jpg" 900 82
Resize-ToMax "$img\injection-floor.png" "$img\injection-floor.jpg" 900 82
Resize-ToMax "$img\moldshop1.png" "$img\moldshop1.jpg" 900 82
Resize-ToMax "$img\surface-finishing.png" "$img\surface-finishing.jpg" 900 82
Resize-ToMax "$img\BRICK_background1.png" "$img\facility-intro.jpg" 900 82
