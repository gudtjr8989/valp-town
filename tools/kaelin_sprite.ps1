param([string]$OutDir)
# KAELIN: a huge purple-skinned brute (our own design inspired by the picture): slicked black hair, heavy angry brow,
# bare muscular chest, thick gold chain with a medallion, dark pants, big fists.  id: kaelin
Add-Type -AssemblyName System.Drawing
$N = 32
$G = New-Object 'char[,]' $N, $N
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) { $G[$x, $y] = '.' } }
function Set-Cell($x, $y, [char]$c) { if ($x -ge 0 -and $x -lt $N -and $y -ge 0 -and $y -lt $N) { $G[$x, $y] = $c } }
function Set-Row($y, $x1, $x2, [char]$c) { for ($x = $x1; $x -le $x2; $x++) { Set-Cell $x $y $c } }

# ---------- huge arms + fists ----------
for ($y = 14; $y -le 23; $y++) { Set-Row $y 3 7 'P'; Set-Row $y 24 28 'P' }
for ($y = 15; $y -le 22; $y++) { Set-Cell 3 $y 'p'; Set-Cell 28 $y 'p' }
Set-Row 18 4 6 'p'; Set-Row 18 25 27 'p'                                  # elbow crease
Set-Row 24 2 7 'P'; Set-Row 25 2 7 'P'; Set-Row 26 3 6 'P'; Set-Row 24 3 6 'p'
Set-Row 24 24 29 'P'; Set-Row 25 24 29 'P'; Set-Row 26 25 28 'P'; Set-Row 24 25 28 'p'
# ---------- shoulders + chest ----------
Set-Row 13 8 23 'P'
for ($y = 14; $y -le 22; $y++) { Set-Row $y 7 24 'P' }
Set-Row 14 5 26 'P'; Set-Row 15 5 26 'P'
Set-Row 19 9 14 'p'; Set-Row 19 17 22 'p'; Set-Cell 15 19 'p'; Set-Cell 16 19 'p'   # pecs
for ($y = 20; $y -le 22; $y++) { Set-Cell 15 $y 'p' }                              # abs
Set-Row 21 11 13 'p'; Set-Row 21 18 20 'p'
# ---------- head (small on top of that big body) ----------
for ($y = 4; $y -le 12; $y++) { Set-Row $y 11 20 'P' }
Set-Row 13 12 19 'P'
Set-Row 2 12 19 'H'; Set-Row 3 11 20 'H'; Set-Row 4 10 21 'H'; Set-Row 5 10 21 'H'; Set-Row 6 10 12 'H'; Set-Row 6 19 21 'H'
Set-Cell 10 7 'H'; Set-Cell 21 7 'H'; Set-Row 3 13 15 'h'
# angry brow, eyes, nose, frown, stubble
Set-Row 7 12 19 'b'; Set-Cell 15 8 'b'; Set-Cell 16 8 'b'
Set-Row 8 12 14 'W'; Set-Row 8 17 19 'W'; Set-Cell 14 8 'K'; Set-Cell 17 8 'K'
Set-Row 9 15 16 'p'; Set-Row 10 14 17 'p'
Set-Row 11 13 18 'M'; Set-Row 12 12 19 'p'; Set-Cell 13 11 'M'; Set-Cell 18 11 'M'
Set-Cell 11 9 'p'; Set-Cell 20 9 'p'                                         # ears
# ---------- gold chain + medallion ----------
Set-Cell 10 14 'Y'; Set-Cell 11 15 'Y'; Set-Cell 12 16 'Y'; Set-Cell 13 17 'Y'; Set-Cell 14 18 'Y'
Set-Cell 21 14 'Y'; Set-Cell 20 15 'Y'; Set-Cell 19 16 'Y'; Set-Cell 18 17 'Y'; Set-Cell 17 18 'Y'
Set-Cell 11 14 'y'; Set-Cell 20 14 'y'
Set-Row 18 15 16 'Y'; Set-Row 19 14 17 'Y'; Set-Row 20 14 17 'Y'; Set-Row 21 15 16 'Y'
Set-Row 19 15 16 'y'
# ---------- belt + pants ----------
Set-Row 23 8 23 'B'; Set-Row 23 15 16 'Y'
for ($y = 24; $y -le 27; $y++) { Set-Row $y 9 22 'D' }
Set-Row 26 15 16 'd'; Set-Row 27 15 16 'd'
Set-Row 28 10 14 'D'; Set-Row 28 17 21 'D'; Set-Row 29 10 14 'D'; Set-Row 29 17 21 'D'
Set-Row 30 9 14 'K'; Set-Row 30 17 22 'K'

# ---------- outline ----------
$edge = @()
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) {
  if ($G[$x, $y] -eq '.') {
    foreach ($d in @(@(1, 0), @(-1, 0), @(0, 1), @(0, -1))) {
      $nx = $x + $d[0]; $ny = $y + $d[1]
      if ($nx -ge 0 -and $nx -lt $N -and $ny -ge 0 -and $ny -lt $N -and $G[$nx, $ny] -ne '.' -and $G[$nx, $ny] -cne 'O') { $edge += , @($x, $y); break }
    } } } }
foreach ($p in $edge) { $G[$p[0], $p[1]] = 'O' }

$pal = New-Object 'System.Collections.Generic.Dictionary[string,string]'
$pairs = 'O=#1c1426 P=#9a7ad6 p=#6f52ad H=#1e1a28 h=#3e3654 b=#3a2a5a W=#f4f0ff K=#2a1e38 M=#3a1830 Y=#f2c23a y=#b8862a B=#5a3a22 D=#3a3a4a d=#26262f'
foreach ($kv in $pairs.Split(' ')) { $pal[$kv.Substring(0, 1)] = $kv.Substring(2) }
$bmp = New-Object System.Drawing.Bitmap $N, $N
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) {
  $c = [string]$G[$x, $y]
  if ($c -ne '.') { $bmp.SetPixel($x, $y, [System.Drawing.ColorTranslator]::FromHtml($pal[$c])) } } }
$bmp.Save((Join-Path $OutDir 'kaelin_pixel.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$big = New-Object System.Drawing.Bitmap 320, 320
$gr = [System.Drawing.Graphics]::FromImage($big)
$gr.Clear([System.Drawing.ColorTranslator]::FromHtml('#3d4a6b'))
$gr.InterpolationMode = 'NearestNeighbor'; $gr.PixelOffsetMode = 'Half'
$gr.DrawImage($bmp, (New-Object System.Drawing.Rectangle 0, 0, 320, 320))
$big.Save((Join-Path $OutDir 'kaelin_pixel_preview.png'), [System.Drawing.Imaging.ImageFormat]::Png)
"saved"
