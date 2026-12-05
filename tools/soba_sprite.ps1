param([string]$OutDir)
# SobaMisoMAru: a little reindeer in a big pink floppy hat, blue nose, the famous SHOCKED face
# (huge white eyes with tiny pupils, wide-open mouth with teeth and tongue), arms up in surprise.  id: sobamisomaru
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

# ---------- antlers poking out of the hat ----------
Set-Row 6 2 6 'A'; Set-Cell 2 4 'A'; Set-Cell 2 5 'A'; Set-Cell 4 4 'A'; Set-Cell 4 5 'A'
Set-Row 6 25 29 'A'; Set-Cell 29 4 'A'; Set-Cell 29 5 'A'; Set-Cell 27 4 'A'; Set-Cell 27 5 'A'
# ---------- body (small), arms up in shock, shorts, hooves ----------
Fill-Ellipse 15.5 24.5 5.5 3.5 'F'
Set-Row 26 10 21 'B'; Set-Row 27 10 21 'B'; Set-Row 27 15 16 'b'
Set-Row 28 11 13 'F'; Set-Row 28 18 20 'F'; Set-Row 29 11 13 'F'; Set-Row 29 18 20 'F'
Set-Row 30 10 13 'D'; Set-Row 30 18 21 'D'
Set-Row 22 7 9 'F'; Set-Row 21 6 8 'F'; Set-Row 20 5 7 'F'; Set-Row 19 5 6 'D'     # left arm up
Set-Row 22 22 24 'F'; Set-Row 21 23 25 'F'; Set-Row 20 24 26 'F'; Set-Row 19 25 26 'D'
# ---------- round furry face ----------
Fill-Ellipse 15.5 15.5 8 7 'F'
Set-Row 21 10 21 'f'; Set-Row 22 12 19 'f'
# huge shocked eyes with tiny pupils
Fill-Ellipse 11.5 13.5 3 3 'W'; Fill-Ellipse 19.5 13.5 3 3 'W'
Set-Cell 11 14 'K'; Set-Cell 20 14 'K'
Set-Cell 9 11 'f'; Set-Cell 22 11 'f'
# blue nose
Set-Row 16 15 16 'N'; Set-Cell 15 16 'n'
Set-Cell 17 17 'T'                                                     # a little drop of sweat/drool
# wide-open mouth: teeth on top, tongue at the bottom
Set-Row 18 11 20 'M'; Set-Row 19 11 20 'M'; Set-Row 20 12 19 'M'; Set-Row 21 13 18 'M'
foreach ($x in 12, 13, 15, 16, 18, 19) { Set-Cell $x 18 'W' }
Set-Row 20 14 17 'P'; Set-Row 21 14 17 'P'
# ---------- big pink floppy hat ----------
Fill-Ellipse 15.5 6 9 5.5 'H'
Set-Row 9 5 26 'H'; Set-Row 10 6 25 'h'
Set-Row 3 12 16 'L'; Set-Row 4 10 13 'L'
Set-Row 8 8 23 'h'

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
$pairs = 'O=#3a2418 A=#8a5a35 F=#d9a066 f=#b98048 D=#5a3a24 B=#5a78c8 b=#3f5a9e W=#ffffff K=#1a1410 N=#4d6fd6 n=#8aa8f0 T=#bfe4ff M=#5a1a24 P=#ee6f86 H=#e0607e h=#b8455f L=#f28ea4'
foreach ($kv in $pairs.Split(' ')) { $pal[$kv.Substring(0, 1)] = $kv.Substring(2) }
$bmp = New-Object System.Drawing.Bitmap $N, $N
for ($y = 0; $y -lt $N; $y++) { for ($x = 0; $x -lt $N; $x++) {
  $c = [string]$G[$x, $y]
  if ($c -ne '.') { $bmp.SetPixel($x, $y, [System.Drawing.ColorTranslator]::FromHtml($pal[$c])) } } }
$bmp.Save((Join-Path $OutDir 'sobamisomaru_pixel.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$big = New-Object System.Drawing.Bitmap 320, 320
$gr = [System.Drawing.Graphics]::FromImage($big)
$gr.Clear([System.Drawing.ColorTranslator]::FromHtml('#34466e'))
$gr.InterpolationMode = 'NearestNeighbor'; $gr.PixelOffsetMode = 'Half'
$gr.DrawImage($bmp, (New-Object System.Drawing.Rectangle 0, 0, 320, 320))
$big.Save((Join-Path $OutDir 'sobamisomaru_pixel_preview.png'), [System.Drawing.Imaging.ImageFormat]::Png)
"saved"
