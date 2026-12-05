param([string]$OutDir)
# Nezuko-style member character (our own design): long black hair with orange tips, pink ribbon, pink eyes,
# patterned pink kimono, dark brown haori, biting a bamboo piece.  Character id: nezuko
Add-Type -AssemblyName System.Drawing
$N = 32
$G = New-Object 'char[,]' $N, $N
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) { $G[$x, $y] = '.' } }
function Set-Cell($x, $y, [char]$c) { if ($x -ge 0 -and $x -lt $N -and $y -ge 0 -and $y -lt $N) { $G[$x, $y] = $c } }
function Set-Row($y, $x1, $x2, [char]$c) { for ($x = $x1; $x -le $x2; $x++) { Set-Cell $x $y $c } }

# ---------- long hair (back layer) ----------
Set-Row 3 11 20 'H'; Set-Row 4 9 22 'H'
for ($y = 5; $y -le 22; $y++) { Set-Row $y 8 23 'H' }
for ($y = 23; $y -le 26; $y++) { Set-Row $y 8 23 'Q' }               # orange tips
Set-Row 22 8 23 'q'; Set-Row 27 9 11 'Q'; Set-Row 27 20 22 'Q'
# ---------- face ----------
for ($y = 8; $y -le 15; $y++) { Set-Row $y 10 21 'S' }
Set-Row 16 11 20 'S'; Set-Row 17 13 18 's'
# bangs (split fringe)
Set-Row 5 10 21 'H'; Set-Row 6 10 21 'H'; Set-Row 7 10 21 'H'
Set-Row 8 10 14 'H'; Set-Row 8 17 21 'H'; Set-Row 9 10 12 'H'; Set-Row 9 19 21 'H'; Set-Cell 15 8 'H'
Set-Cell 10 10 'H'; Set-Cell 21 10 'H'; Set-Cell 10 11 'H'; Set-Cell 21 11 'H'
Set-Cell 13 6 'h'; Set-Cell 12 7 'h'; Set-Cell 18 5 'h'               # shine
# pink ribbon
Set-Row 3 20 24 'R'; Set-Row 4 21 25 'R'; Set-Row 5 22 24 'r'; Set-Cell 22 4 'r'
# eyes (pink), lashes, blush, small mouth
Set-Row 10 11 13 'E'; Set-Row 10 18 20 'E'
Set-Row 11 12 13 'P'; Set-Cell 12 11 'e'; Set-Row 12 12 13 'p'
Set-Row 11 18 19 'P'; Set-Cell 18 11 'e'; Set-Row 12 18 19 'p'
Set-Row 13 11 12 'C'; Set-Row 13 19 20 'C'
# bamboo piece held in her mouth (her trademark), tied with a dark red cord
Set-Row 14 11 20 'G'; Set-Row 15 11 20 'G'; Set-Row 14 12 19 'L'
Set-Cell 13 14 'g'; Set-Cell 13 15 'g'; Set-Cell 18 14 'g'; Set-Cell 18 15 'g'
Set-Cell 10 14 'r'; Set-Cell 21 14 'r'; Set-Cell 10 15 'r'; Set-Cell 21 15 'r'

# ---------- kimono + haori ----------
for ($y = 18; $y -le 27; $y++) { Set-Row $y 10 21 'K' }
for ($y = 18; $y -le 27; $y++) { for ($x = 10; $x -le 21; $x++) { if ((($x + $y) % 4) -eq 0) { Set-Cell $x $y 'k' } } }   # diamond pattern
Set-Row 18 14 17 'S'; Set-Row 19 15 16 'S'                             # collar V
Set-Cell 13 18 'W'; Set-Cell 18 18 'W'; Set-Cell 14 19 'W'; Set-Cell 17 19 'W'
Set-Row 22 10 21 'B'; Set-Row 23 10 21 'B'; Set-Row 22 15 16 'b'       # obi belt
for ($y = 18; $y -le 27; $y++) { Set-Row $y 8 10 'J'; Set-Row $y 21 23 'J' }   # haori sides
Set-Row 18 7 9 'J'; Set-Row 18 22 24 'J'
for ($y = 19; $y -le 24; $y++) { Set-Row $y 5 7 'J'; Set-Row $y 24 26 'J' }    # wide sleeves
Set-Row 25 5 7 'j'; Set-Row 25 24 26 'j'
Set-Row 26 6 7 'S'; Set-Row 26 25 26 'S'                                # hands

# ---------- long locks falling over the shoulders (black, fading to orange) ----------
for ($y = 12; $y -le 20; $y++) { Set-Row $y 8 9 'H'; Set-Row $y 22 23 'H' }
Set-Row 21 8 9 'q'; Set-Row 21 22 23 'q'
for ($y = 22; $y -le 25; $y++) { Set-Row $y 8 9 'Q'; Set-Row $y 22 23 'Q' }
Set-Cell 9 26 'Q'; Set-Cell 22 26 'Q'
Set-Cell 9 14 'h'; Set-Cell 22 16 'h'
# ---------- legs + sandals ----------
Set-Row 28 12 14 'W'; Set-Row 28 17 19 'W'
Set-Row 29 12 14 'W'; Set-Row 29 17 19 'W'
Set-Row 30 11 14 'Z'; Set-Row 30 17 20 'Z'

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
$pairs = 'O=#1a1420 H=#1f1a26 h=#4a4258 Q=#e0773a q=#b2552e S=#f8dccb s=#e6b9a3 R=#f27aa6 r=#c9507f E=#1a1420 P=#e0558c p=#a8325f e=#ffffff C=#f7a8b8 M=#c4566e K=#f4a9c4 k=#d9709c W=#f7f2ea B=#f0e2c8 b=#c9a86a J=#6b3a2e j=#4e2820 G=#7cbf52 g=#4f8a34 L=#b8e58f Z=#7a4a2a'
foreach ($kv in $pairs.Split(' ')) { $pal[$kv.Substring(0, 1)] = $kv.Substring(2) }
$bmp = New-Object System.Drawing.Bitmap $N, $N
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) {
  $c = [string]$G[$x, $y]
  if ($c -ne '.') { $bmp.SetPixel($x, $y, [System.Drawing.ColorTranslator]::FromHtml($pal[$c])) } } }
$bmp.Save((Join-Path $OutDir 'nezuko523_pixel.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$big = New-Object System.Drawing.Bitmap 320, 320
$gr = [System.Drawing.Graphics]::FromImage($big)
$gr.Clear([System.Drawing.ColorTranslator]::FromHtml('#3d4a6b'))
$gr.InterpolationMode = 'NearestNeighbor'; $gr.PixelOffsetMode = 'Half'
$gr.DrawImage($bmp, (New-Object System.Drawing.Rectangle 0, 0, 320, 320))
$big.Save((Join-Path $OutDir 'nezuko523_pixel_preview.png'), [System.Drawing.Imaging.ImageFormat]::Png)
"saved"
