# Gera os ícones do app (PWA e instalador) a partir de um desenho simples:
# quadrado arredondado azul-ardósia com "AC" em branco.
#   npm run icons
Add-Type -AssemblyName System.Drawing
$raiz = Split-Path -Parent $PSScriptRoot

function Novo-Icone([int]$tam, [string]$saida, [double]$margem) {
  $bmp = New-Object System.Drawing.Bitmap $tam, $tam
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'
  $g.TextRenderingHint = 'AntiAliasGridFit'
  $g.Clear([System.Drawing.Color]::Transparent)
  $m = [int]($tam * $margem)
  $lado = $tam - 2 * $m
  $r = [int]($lado * 0.22)
  $caminho = New-Object System.Drawing.Drawing2D.GraphicsPath
  $caminho.AddArc($m, $m, 2 * $r, 2 * $r, 180, 90)
  $caminho.AddArc($m + $lado - 2 * $r, $m, 2 * $r, 2 * $r, 270, 90)
  $caminho.AddArc($m + $lado - 2 * $r, $m + $lado - 2 * $r, 2 * $r, 2 * $r, 0, 90)
  $caminho.AddArc($m, $m + $lado - 2 * $r, 2 * $r, 2 * $r, 90, 90)
  $caminho.CloseFigure()
  $fundo = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 74, 96, 116))
  $g.FillPath($fundo, $caminho)
  # barra clara embaixo, lembrando uma régua/nota
  $barra = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(90, 255, 255, 255))
  $g.FillRectangle($barra, [int]($m + $lado * 0.2), [int]($m + $lado * 0.74), [int]($lado * 0.6), [int]($lado * 0.06))
  $fonte = New-Object System.Drawing.Font('Segoe UI', [single]($lado * 0.36), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $fmt = New-Object System.Drawing.StringFormat
  $fmt.Alignment = 'Center'; $fmt.LineAlignment = 'Center'
  $ret = New-Object System.Drawing.RectangleF ([single]$m), ([single]($m - $lado * 0.06)), ([single]$lado), ([single]$lado)
  $g.DrawString('AC', $fonte, [System.Drawing.Brushes]::White, $ret, $fmt)
  $bmp.Save($saida, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
  Write-Output "ok  $saida"
}

$icones = Join-Path $raiz 'web\icons'
New-Item -ItemType Directory -Force $icones | Out-Null
New-Item -ItemType Directory -Force (Join-Path $raiz 'build') | Out-Null
Novo-Icone 512 (Join-Path $icones 'icon-512.png') 0
Novo-Icone 192 (Join-Path $icones 'icon-192.png') 0
Novo-Icone 512 (Join-Path $icones 'maskable-512.png') 0.1
Novo-Icone 180 (Join-Path $icones 'apple-touch-icon.png') 0
Novo-Icone 32 (Join-Path $icones 'favicon-32.png') 0
Novo-Icone 512 (Join-Path $raiz 'build\icon.png') 0
