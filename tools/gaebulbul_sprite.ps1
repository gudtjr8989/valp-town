param([string]$OutDir)
# gaebulbul: a fluffy yellow chick sitting in the bottom half of its eggshell, tiny black eyes,
# beak wide open in a shout (one little tooth), small wings up, orange feet.  id: gaebulbul
Add-Type -AssemblyName System.Drawing
$N = 32
$G = New-Object 'char[,]' $N, $N
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) { $G[$x, $y] = '.' } }
function Set-Cell($x, $y, [char]$c) { $x = [int][math]::Round($x); $y = [int][math]::Round($y); if ($x -ge 0 -and $x -lt $N -and $y -ge 0 -and $y -lt $N) { $G[$x, $y] = $c } }
function Set-Row($y, $x1, $x2, [char]$c) { for ($x = $x1; $x -le $x2; $x++) { Set-Cell $x $y $c } }
function Fill-Ellipse($cx, $cy, $rx, $ry, [char]$c) {
  for ($j = [math]::Floor($cy - $ry); $j -le [math]::Ceiling($cy + $ry); $j++) { for ($i = [math]::Floor($cx - $rx); $i -le [math]::Ceiling($cx + $rx); $i++) {
    $dx = ($i - $cx) / $rx; $dy = ($j - $cy) / $ry
    if ($dx * $dx + $dy * $dy -le 1.0) { Set-Cell $i $j $c } } }
}

# ---------- orange feet ----------
Set-Row 29 8 12 'F'; Set-Row 30 7 9 'F'; Set-Row 30 11 13 'F'; Set-Cell 10 28 'F'
Set-Row 29 19 23 'F'; Set-Row 30 18 20 'F'; Set-Row 30 22 24 'F'; Set-Cell 21 28 'F'
# ---------- fluffy chick ----------
Fill-Ellipse 15.5 12.5 10.5 10 'Y'
foreach ($p in @(@(9, 3), @(13, 2), @(17, 2), @(22, 3), @(5, 8), @(26, 9), @(4, 13), @(27, 14))) { Set-Cell $p[0] $p[1] 'Y' }   # fluff tufts
Set-Row 3 14 16 'y'; Set-Cell 15 1 'Y'; Set-Cell 16 1 'Y'; Set-Cell 15 0 'Y'                                  # tuft on top
Fill-Ellipse 15.5 7 6 3 'L'                                                                                  # light on top
Fill-Ellipse 15.5 12.5 10.5 10 'Y'; Fill-Ellipse 14 8 5 2.5 'L'
foreach ($p in @(@(6, 16), @(25, 16), @(7, 18), @(24, 18), @(6, 12), @(25, 12))) { Set-Cell $p[0] $p[1] 'y' }  # soft shading
# little wings raised up
Set-Row 12 6 8 'y'; Set-Row 13 6 9 'y'; Set-Row 14 7 9 'y'; Set-Cell 6 11 'y'
Set-Row 12 23 25 'y'; Set-Row 13 22 25 'y'; Set-Row 14 22 24 'y'; Set-Cell 25 11 'y'
# tiny black eyes with shine
Set-Row 9 9 10 'K'; Set-Row 9 21 22 'K'; Set-Cell 9 9 'W'; Set-Cell 21 9 'W'
# beak wide open: top beak, dark red mouth, one tooth, bottom beak
Set-Row 9 13 18 'B'; Set-Row 10 13 18 'B'; Set-Row 10 14 17 'b'
Set-Row 11 13 18 'M'; Set-Row 12 13 18 'M'; Set-Row 13 14 17 'M'; Set-Row 14 14 17 'M'; Set-Row 15 15 16 'M'
Set-Row 11 15 16 'W'
Set-Row 12 14 17 'R'; Set-Row 13 15 16 'R'
Set-Cell 12 11 'B'; Set-Cell 19 11 'B'; Set-Cell 13 13 'B'; Set-Cell 18 13 'B'; Set-Cell 13 14 'B'; Set-Cell 18 14 'B'
Set-Row 16 14 17 'B'; Set-Cell 14 15 'B'; Set-Cell 17 15 'B'
# ---------- bottom half of the eggshell (zig-zag top) ----------
Fill-Ellipse 15.5 22 10.5 6.5 'E'
for ($x = 5; $x -le 26; $x++) {
  $top = 17 + [int](($x % 4) -ge 2)                                     # zig-zag crack
  for ($y = 15; $y -lt $top; $y++) { if ($G[$x, $y] -ceq 'E') { $G[$x, $y] = 'Y' } }
  if ($G[$x, $top] -ceq 'E') { $G[$x, $top] = 'w' }
}
Fill-Ellipse 15.5 26 9 2 'e'; Fill-Ellipse 15.5 22 10.5 5.5 'E'
for ($x = 5; $x -le 26; $x++) { $top = 17 + [int](($x % 4) -ge 2); for ($y = 15; $y -lt $top; $y++) { if ($G[$x, $y] -ceq 'E') { $G[$x, $y] = 'Y' } }; if ($G[$x, $top] -ceq 'E') { $G[$x, $top] = 'w' } }
Set-Cell 9 20 'w'; Set-Cell 10 21 'w'                                                                        # shine on the shell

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
$pairs = 'O=#5a3a1a Y=#ffd83a y=#e8b420 L=#fff07a K=#1a1410 W=#ffffff B=#f2a03a b=#d07a20 M=#6a1018 R=#b8303a E=#d8a888 e=#b8846a w=#f4e0d0 F=#f08a3a'
foreach ($kv in $pairs.Split(' ')) { $pal[$kv.Substring(0, 1)] = $kv.Substring(2) }
$bmp = New-Object System.Drawing.Bitmap $N, $N
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) {
  $c = [string]$G[$x, $y]
  if ($c -ne '.') { $bmp.SetPixel($x, $y, [System.Drawing.ColorTranslator]::FromHtml($pal[$c])) } } }
$bmp.Save((Join-Path $OutDir 'gaebulbul_pixel.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$big = New-Object System.Drawing.Bitmap 320, 320
$gr = [System.Drawing.Graphics]::FromImage($big)
$gr.Clear([System.Drawing.ColorTranslator]::FromHtml('#3d4a6b'))
$gr.InterpolationMode = 'NearestNeighbor'; $gr.PixelOffsetMode = 'Half'
$gr.DrawImage($bmp, (New-Object System.Drawing.Rectangle 0, 0, 320, 320))
$big.Save((Join-Path $OutDir 'gaebulbul_pixel_preview.png'), [System.Drawing.Imaging.ImageFormat]::Png)
"saved"
