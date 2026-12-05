param([string]$OutDir, [string]$PreviewPath)
# Frank, the VALP mutant (our own design): a hulking Frankenstein-style mutant with stitched pale
# green-grey skin, neck bolts, glowing toxic eyes, torn lab-coat scraps, a rusty toxic tank on his back
# feeding a hose into a giant iron gauntlet.  64x64 boss sprite.
Add-Type -AssemblyName System.Drawing
$N = 64
$G = New-Object 'char[,]' $N, $N
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) { $G[$x, $y] = '.' } }
function Set-Cell($x, $y, [char]$c) { $x = [int][math]::Round($x); $y = [int][math]::Round($y); if ($x -ge 0 -and $x -lt $N -and $y -ge 0 -and $y -lt $N) { $G[$x, $y] = $c } }
function Fill-Rect($x, $y, $w, $h, [char]$c) { for ($j = $y; $j -lt $y + $h; $j++) { for ($i = $x; $i -lt $x + $w; $i++) { Set-Cell $i $j $c } } }
function Fill-Ellipse($cx, $cy, $rx, $ry, [char]$c) {
  for ($j = [math]::Floor($cy - $ry); $j -le [math]::Ceiling($cy + $ry); $j++) { for ($i = [math]::Floor($cx - $rx); $i -le [math]::Ceiling($cx + $rx); $i++) {
    $dx = ($i - $cx) / $rx; $dy = ($j - $cy) / $ry
    if ($dx * $dx + $dy * $dy -le 1.0) { Set-Cell $i $j $c } } }
}
function Draw-Line($x1, $y1, $x2, $y2, [char]$c) {
  $n = [math]::Max([math]::Abs($x2 - $x1), [math]::Abs($y2 - $y1))
  for ($s = 0; $s -le $n; $s++) { Set-Cell ($x1 + ($x2 - $x1) * $s / $n) ($y1 + ($y2 - $y1) * $s / $n) $c }
}

# ---------- toxic tank on his back (behind the right shoulder) ----------
Fill-Rect 44 5 12 21 'I'; Fill-Rect 44 5 2 21 'i'
Fill-Rect 46 8 8 15 'K'; Fill-Rect 47 9 2 12 'Z'; Fill-Rect 46 19 8 4 'k'
Fill-Rect 44 4 12 2 'i'; Fill-Rect 44 25 12 2 'i'
foreach ($p in @(@(45, 6), @(54, 6), @(45, 24), @(54, 24))) { Set-Cell $p[0] $p[1] 'R' }
Set-Cell 52 12 'U'; Set-Cell 53 13 'U'

# ---------- hose from the tank, over the shoulders, into the gauntlet ----------
for ($s = 0; $s -le 60; $s++) {
  $t = $s / 60
  $x = (1 - $t) * (1 - $t) * 45 + 2 * (1 - $t) * $t * 28 + $t * $t * 10
  $y = (1 - $t) * (1 - $t) * 8 + 2 * (1 - $t) * $t * (-4) + $t * $t * 30
  $c = if ($s % 8 -lt 2) { 'k' } else { 'N' }
  Set-Cell $x $y $c; Set-Cell $x ($y + 1) $c
}

# ---------- legs, ragged pants, bare feet ----------
Fill-Rect 19 47 12 12 'P'; Fill-Rect 34 47 12 12 'P'
Fill-Rect 28 47 3 12 'p'; Fill-Rect 34 47 3 12 'p'
foreach ($x in 19, 22, 25, 28, 35, 38, 41, 44) { Set-Cell $x 58 '.' }
Fill-Rect 17 58 14 4 'G'; Fill-Rect 34 58 14 4 'G'
Fill-Rect 17 61 14 1 'g'; Fill-Rect 34 61 14 1 'g'
foreach ($x in 20, 23, 26, 37, 40, 43) { Set-Cell $x 59 'g' }
Fill-Rect 18 44 28 4 'P'; Draw-Line 18 45 45 45 'U'

# ---------- huge torso ----------
Fill-Ellipse 32 35 17 13 'G'
Fill-Ellipse 32 42 14 5 'g'
Fill-Ellipse 25 30 7 4.5 'l'; Fill-Ellipse 39 30 7 4.5 'l'
Draw-Line 32 28 32 44 'g'; Draw-Line 27 37 37 37 'g'; Draw-Line 27 41 37 41 'g'
# stitched scars
Draw-Line 23 26 35 40 'X'
foreach ($p in @(@(24, 26), @(26, 28), @(28, 31), @(30, 33), @(32, 35), @(34, 38))) { Set-Cell ($p[0] + 1) ($p[1] - 1) 'X'; Set-Cell ($p[0] - 1) ($p[1] + 1) 'X' }
Draw-Line 40 34 45 39 'X'; Set-Cell 43 36 'X'; Set-Cell 41 38 'X'

# ---------- torn lab-coat scraps ----------
Fill-Ellipse 18 24 6 4 'W'; Fill-Ellipse 46 24 6 4 'W'
Fill-Rect 13 24 7 19 'W'; Fill-Rect 44 24 7 19 'W'
Fill-Rect 18 25 2 17 'w'; Fill-Rect 44 25 2 17 'w'
foreach ($p in @(@(13, 42), @(15, 41), @(17, 42), @(46, 42), @(48, 41), @(50, 42), @(14, 33), @(49, 30))) { Set-Cell $p[0] $p[1] '.' }
Set-Cell 15 30 'w'; Set-Cell 48 36 'w'; Set-Cell 47 28 'U'

# ---------- right arm: bare, stitched, clawed hand ----------
Fill-Ellipse 53 30 6 7 'G'
Fill-Rect 50 35 10 12 'G'; Fill-Rect 58 35 2 12 'g'
Fill-Ellipse 55 49 6 4.5 'G'
foreach ($x in 52, 55, 58) { Draw-Line $x 50 $x 53 'g' }
Draw-Line 50 31 57 34 'X'; Set-Cell 52 31 'X'; Set-Cell 55 34 'X'

# ---------- left arm: giant iron gauntlet ----------
Fill-Ellipse 15 27 7 5 'I'
Fill-Rect 8 28 11 10 'I'
Fill-Rect 3 36 16 10 'I'
Fill-Ellipse 11 50 9.5 7.5 'I'
Fill-Rect 3 36 2 10 'i'; Fill-Rect 8 28 2 8 'i'
Draw-Line 3 46 19 46 'i'; Draw-Line 4 51 19 51 'i'
foreach ($x in 6, 10, 14, 18) { Draw-Line $x 46 $x 56 'i' }
foreach ($p in @(@(5, 38), @(17, 38), @(5, 44), @(17, 44), @(10, 30), @(16, 30), @(8, 48), @(12, 48), @(16, 48))) { Set-Cell $p[0] $p[1] 'R' }
Set-Cell 13 41 'U'; Set-Cell 14 42 'U'; Set-Cell 7 54 'U'; Set-Cell 15 32 'U'
Fill-Rect 7 38 3 6 'K'; Set-Cell 8 39 'Z'; Set-Cell 8 40 'Z'

# ---------- head ----------
Fill-Rect 23 6 19 17 'G'
Fill-Rect 24 22 17 4 'G'
Fill-Rect 21 12 2 6 'g'; Fill-Rect 42 12 2 6 'g'
Fill-Rect 22 3 21 5 'H'; Fill-Rect 22 8 4 2 'H'; Fill-Rect 39 8 4 2 'H'; Set-Cell 29 8 'H'; Set-Cell 34 8 'H'
Set-Cell 24 3 '.'; Set-Cell 30 3 '.'; Set-Cell 37 3 '.'; Set-Cell 41 3 '.'
# forehead stitches
Draw-Line 27 10 37 10 'X'; foreach ($x in 28, 31, 34, 37) { Set-Cell $x 9 'X'; Set-Cell $x 11 'X' }
# angry brows and glowing eyes
Draw-Line 25 12 30 14 'g'; Draw-Line 39 12 34 14 'g'
Fill-Rect 27 14 3 2 'E'; Fill-Rect 35 14 3 2 'E'; Set-Cell 28 14 'e'; Set-Cell 36 14 'e'
# nose
Set-Cell 32 15 'g'; Set-Cell 32 16 'g'; Set-Cell 31 17 'g'; Set-Cell 33 17 'g'
# roaring mouth with crooked teeth
Fill-Rect 28 18 9 6 'M'
foreach ($x in 28, 30, 31, 34, 36) { Set-Cell $x 18 'T' }
foreach ($x in 29, 32, 35) { Set-Cell $x 23 'T' }
Fill-Rect 24 25 17 1 'g'
# neck and bolts
Fill-Rect 26 25 13 3 'g'
Fill-Rect 19 22 5 3 'B'; Set-Cell 19 23 'i'
Fill-Rect 41 22 5 3 'B'; Set-Cell 45 23 'i'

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
$pairs = 'O=#18121e G=#a3b89c g=#7c9177 l=#c2d4b9 H=#2a2833 E=#9dff4a e=#ffffff M=#4a1520 T=#e8e2c8 X=#3b2a35 W=#ddd6c3 w=#b2a993 P=#4b4a37 p=#35342a I=#8f98a6 i=#5b6371 R=#d6dce5 U=#8a5a3a K=#5fe03a k=#2f8a24 Z=#d2ff9a B=#bcc2cc N=#3a3f45'
foreach ($kv in $pairs.Split(' ')) { $pal[$kv.Substring(0, 1)] = $kv.Substring(2) }
$bmp = New-Object System.Drawing.Bitmap $N, $N
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) {
  $c = [string]$G[$x, $y]
  if ($c -ne '.') { $bmp.SetPixel($x, $y, [System.Drawing.ColorTranslator]::FromHtml($pal[$c])) } } }
New-Item -ItemType Directory -Force $OutDir | Out-Null
$bmp.Save((Join-Path $OutDir 'frank.png'), [System.Drawing.Imaging.ImageFormat]::Png)
if ($PreviewPath) {
  $K = 6
  $pv = New-Object System.Drawing.Bitmap ($N * $K + 48), ($N * $K + 48)
  $gr = [System.Drawing.Graphics]::FromImage($pv)
  $gr.Clear([System.Drawing.ColorTranslator]::FromHtml('#3a4150'))
  $gr.InterpolationMode = 'NearestNeighbor'; $gr.PixelOffsetMode = 'Half'
  $gr.DrawImage($bmp, (New-Object System.Drawing.Rectangle 24, 24, ($N * $K), ($N * $K)))
  $pv.Save($PreviewPath, [System.Drawing.Imaging.ImageFormat]::Png)
}
"saved"
