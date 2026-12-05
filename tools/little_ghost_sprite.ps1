param([string]$OutDir)
# little_ghost: pink-haired girl with an ahoge, Santa hat with a holly bow, closed happy eyes, big open smile,
# red Santa capelet with white fur, gold bell, pom-poms, one arm raised cheerfully (finger pointing up).  id: little_ghost
Add-Type -AssemblyName System.Drawing
$N = 32
$G = New-Object 'char[,]' $N, $N
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) { $G[$x, $y] = '.' } }
function Set-Cell($x, $y, [char]$c) { if ($x -ge 0 -and $x -lt $N -and $y -ge 0 -and $y -lt $N) { $G[$x, $y] = $c } }
function Set-Row($y, $x1, $x2, [char]$c) { for ($x = $x1; $x -le $x2; $x++) { Set-Cell $x $y $c } }

# ---------- long pink hair (back layer) ----------
for ($y = 6; $y -le 26; $y++) { Set-Row $y 8 23 'H' }
Set-Row 27 9 12 'H'; Set-Row 27 19 22 'H'
for ($y = 20; $y -le 26; $y++) { Set-Cell 8 $y 'h'; Set-Cell 23 $y 'h' }
# ---------- face ----------
for ($y = 9; $y -le 15; $y++) { Set-Row $y 10 21 'S' }
Set-Row 16 11 20 'S'; Set-Row 17 13 18 's'
# bangs
Set-Row 8 10 21 'H'; Set-Row 9 10 13 'H'; Set-Row 9 15 17 'H'; Set-Row 9 19 21 'H'
Set-Cell 10 10 'H'; Set-Cell 21 10 'H'; Set-Cell 10 11 'H'; Set-Cell 21 11 'H'; Set-Cell 16 10 'H'
Set-Cell 12 8 'L'; Set-Cell 19 8 'L'
# closed happy eyes (^ ^), blush
Set-Cell 11 12 'E'; Set-Cell 12 11 'E'; Set-Cell 13 12 'E'
Set-Cell 18 12 'E'; Set-Cell 19 11 'E'; Set-Cell 20 12 'E'
Set-Row 13 10 11 'C'; Set-Row 13 20 21 'C'
# big open smile with tongue
Set-Row 14 14 17 'M'; Set-Row 15 14 17 'M'; Set-Row 16 15 16 'M'; Set-Row 15 15 16 'P'
# ---------- Santa hat ----------
Set-Row 2 12 19 'R'; Set-Row 3 10 21 'R'; Set-Row 4 9 23 'R'; Set-Row 5 9 24 'R'
Set-Row 3 22 24 'R'; Set-Row 4 24 25 'R'
Set-Row 6 8 23 'W'; Set-Row 7 8 23 'W'; Set-Cell 8 7 'w'; Set-Cell 23 7 'w'; Set-Row 7 12 14 'w'
Set-Row 2 25 26 'W'; Set-Row 3 25 27 'W'; Set-Row 4 26 27 'W'                # pom-pom
Set-Row 3 13 15 'r'; Set-Cell 12 4 'r'
# holly bow on the hat
Set-Row 4 18 20 'B'; Set-Row 5 17 21 'B'; Set-Cell 19 5 'b'; Set-Cell 21 4 'V'; Set-Cell 22 4 'V'; Set-Cell 22 5 'V'; Set-Cell 20 3 'b'
# ahoge sticking up out of the hat
Set-Cell 15 1 'H'; Set-Cell 16 0 'H'; Set-Cell 17 0 'H'; Set-Cell 18 1 'H'; Set-Cell 16 1 'L'
# ---------- red Santa capelet with white fur ----------
for ($y = 18; $y -le 26; $y++) { Set-Row $y 10 21 'R' }
for ($y = 19; $y -le 23; $y++) { Set-Row $y 8 9 'R'; Set-Row $y 22 23 'R' }
Set-Row 24 8 23 'W'; Set-Row 25 8 23 'W'; Set-Row 24 10 12 'w'
Set-Row 18 10 21 'W'; Set-Row 18 14 17 'S'
Set-Row 19 14 17 'B'; Set-Cell 15 19 'b'; Set-Cell 16 19 'b'                # red bow
Set-Row 20 15 16 'Y'; Set-Row 21 15 16 'y'                                   # gold bell
Set-Cell 13 22 'W'; Set-Cell 18 22 'W'; Set-Cell 13 23 'W'; Set-Cell 18 23 'W'  # pom-poms
Set-Cell 11 21 'w'; Set-Cell 20 20 'w'                                       # snowflake specks
Set-Row 26 11 20 'R'; Set-Row 27 12 19 'r'
# ---------- arms: left raised high, right resting ----------
for ($y = 13; $y -le 18; $y++) { Set-Row $y 5 7 'R' }
Set-Row 12 5 7 'W'; Set-Row 18 7 9 'R'
Set-Row 10 5 7 'S'; Set-Row 11 5 7 'S'; Set-Cell 6 8 'S'; Set-Cell 6 9 'S'      # hand, finger up
Set-Row 26 23 24 'S'; Set-Row 25 24 24 'W'
# ---------- hair locks over the shoulders ----------
for ($y = 12; $y -le 23; $y++) { Set-Cell 9 $y 'H'; Set-Row $y 22 23 'H' }
Set-Cell 22 15 'L'; Set-Cell 9 16 'L'
# ---------- legs + boots ----------
Set-Row 28 12 14 'W'; Set-Row 28 17 19 'W'
Set-Row 29 12 14 'R'; Set-Row 29 17 19 'R'
Set-Row 30 11 14 'r'; Set-Row 30 17 20 'r'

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
$pairs = 'O=#4a1f2a H=#f6b8c8 h=#e08fa6 L=#ffe0ea S=#fde3d6 s=#f2c4b2 E=#5a2632 C=#f79ab0 M=#8a2234 P=#f2708a R=#d8293a r=#9e1b2a W=#ffffff w=#d9dde6 B=#e8303f b=#a81c2a V=#3c8a3a Y=#f2c03a y=#b8862a'
foreach ($kv in $pairs.Split(' ')) { $pal[$kv.Substring(0, 1)] = $kv.Substring(2) }
$bmp = New-Object System.Drawing.Bitmap $N, $N
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) {
  $c = [string]$G[$x, $y]
  if ($c -ne '.') { $bmp.SetPixel($x, $y, [System.Drawing.ColorTranslator]::FromHtml($pal[$c])) } } }
$bmp.Save((Join-Path $OutDir 'little_ghost_pixel.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$big = New-Object System.Drawing.Bitmap 320, 320
$gr = [System.Drawing.Graphics]::FromImage($big)
$gr.Clear([System.Drawing.ColorTranslator]::FromHtml('#3d4a6b'))
$gr.InterpolationMode = 'NearestNeighbor'; $gr.PixelOffsetMode = 'Half'
$gr.DrawImage($bmp, (New-Object System.Drawing.Rectangle 0, 0, 320, 320))
$big.Save((Join-Path $OutDir 'little_ghost_pixel_preview.png'), [System.Drawing.Imaging.ImageFormat]::Png)
"saved"
