param(
  [string]$Sprite,          # 32x32 front sprite PNG
  [string]$OutPath,         # walk sheet PNG to write (96x128)
  [int]$FeetRow = 28,       # first row of the legs
  [string]$BackFill,        # colour that covers the face for the back view (e.g. hair colour)
  [int[]]$BackRect,         # x1,y1,x2,y2 of the face area to cover for the back view
  [string]$Outline,         # outline colour (kept when making the back view)
  [string]$PreviewPath
)
# Builds a simple walk sheet from one front-facing sprite (same layout as the other sheets):
# columns = stand, step1, step2 ; rows = down, left, right, up.
# Steps: the body bobs up 1px and one foot lifts. Side rows reuse the front view; the up row covers the face.
Add-Type -AssemblyName System.Drawing
$N = 32
$src = New-Object System.Drawing.Bitmap $Sprite
$clear = [System.Drawing.Color]::FromArgb(0, 0, 0, 0)
function Get-Back {
  $b = New-Object System.Drawing.Bitmap $N, $N
  $fill = [System.Drawing.ColorTranslator]::FromHtml($BackFill)
  $ol = [System.Drawing.ColorTranslator]::FromHtml($Outline).ToArgb()
  for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) {
    $c = $src.GetPixel($x, $y)
    if ($c.A -gt 0 -and $x -ge $BackRect[0] -and $x -le $BackRect[2] -and $y -ge $BackRect[1] -and $y -le $BackRect[3] -and $c.ToArgb() -ne $ol) { $c = $fill }
    $b.SetPixel($x, $y, $c) } }
  return $b
}
function Get-Frame($img, [int]$s, [bool]$flip) {
  $f = New-Object System.Drawing.Bitmap $N, $N
  for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) {
    $c = $img.GetPixel($x, $y); if ($c.A -eq 0) { continue }
    $ty = $y
    if ($s -gt 0) {
      if ($y -lt $FeetRow) { $ty = $y - 1 }
      elseif (($s -eq 1 -and $x -lt 16) -or ($s -eq 2 -and $x -ge 16)) { $ty = $y - 1 }
    }
    if ($ty -ge 0) { $f.SetPixel($x, $ty, $c) }
  } }
  if ($s -gt 0) {   # stretch the standing leg up into the gap left by the bob
    for ($x = 0; $x -lt $N; $x++) {
      $standing = ($s -eq 1 -and $x -ge 16) -or ($s -eq 2 -and $x -lt 16)
      if ($standing -and $f.GetPixel($x, $FeetRow - 1).A -eq 0) { $c = $img.GetPixel($x, $FeetRow); if ($c.A -gt 0) { $f.SetPixel($x, $FeetRow - 1, $c) } }
    }
  }
  if ($flip) { $f.RotateFlip([System.Drawing.RotateFlipType]::RotateNoneFlipX) }
  return $f
}
$back = Get-Back
$sheet = New-Object System.Drawing.Bitmap (3 * $N), (4 * $N)
$g = [System.Drawing.Graphics]::FromImage($sheet)
for ($s = 0; $s -le 2; $s++) {
  $g.DrawImageUnscaled((Get-Frame $src $s $false), $s * $N, 0)
  $g.DrawImageUnscaled((Get-Frame $src $s $true), $s * $N, $N)
  $g.DrawImageUnscaled((Get-Frame $src $s $false), $s * $N, 2 * $N)
  $g.DrawImageUnscaled((Get-Frame $back $s $false), $s * $N, 3 * $N)
}
$sheet.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
if ($PreviewPath) {
  $K = 4
  $pv = New-Object System.Drawing.Bitmap (3 * $N * $K + 32), (4 * $N * $K + 32)
  $gp = [System.Drawing.Graphics]::FromImage($pv)
  $gp.Clear([System.Drawing.ColorTranslator]::FromHtml('#5f9a4c'))
  $gp.InterpolationMode = 'NearestNeighbor'; $gp.PixelOffsetMode = 'Half'
  $gp.DrawImage($sheet, (New-Object System.Drawing.Rectangle 16, 16, (3 * $N * $K), (4 * $N * $K)))
  $pv.Save($PreviewPath, [System.Drawing.Imaging.ImageFormat]::Png)
}
"saved"
