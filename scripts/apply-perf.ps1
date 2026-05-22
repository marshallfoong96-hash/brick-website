$root = "c:\Users\ASUS\Desktop\BRICK-website"
$fontPattern = '\s*<link\s+href="https://fonts\.googleapis\.com/css2\?family=DM\+Sans[^"]+"\s+rel="stylesheet"\s*/>'

Get-ChildItem $root -Recurse -Filter "*.html" | ForEach-Object {
  $c = [IO.File]::ReadAllText($_.FullName)
  $jsBase = if ($_.DirectoryName -eq $root) { "js/" } else { "../js/" }

  $c = [regex]::Replace($c, $fontPattern, "`n    <script src=`"${jsBase}load-fonts.js`" defer></script>")

  $pairs = @(
    @("images/BRICK_background1.png", "images/hero-bg-1.jpg"),
    @("images/brick_background2.jpg", "images/hero-bg-2.jpg"),
    @("images/injection2.png", "images/injection2.jpg"),
    @("images/moldshop2.png", "images/moldshop2.jpg"),
    @("images/injection-floor.png", "images/injection-floor.jpg"),
    @("images/moldshop1.png", "images/moldshop1.jpg"),
    @("images/surface-finishing.png", "images/surface-finishing.jpg"),
    @("../images/BRICK_background1.png", "../images/hero-bg-1.jpg"),
    @("../images/brick_background2.jpg", "../images/hero-bg-2.jpg"),
    @("../images/injection2.png", "../images/injection2.jpg"),
    @("../images/moldshop2.png", "../images/moldshop2.jpg"),
    @("../images/injection-floor.png", "../images/injection-floor.jpg"),
    @("../images/moldshop1.png", "../images/moldshop1.jpg"),
    @("../images/surface-finishing.png", "../images/surface-finishing.jpg")
  )
  foreach ($p in $pairs) { $c = $c.Replace($p[0], $p[1]) }

  $c = $c -replace '<div class="hero__slide is-active" style="background-image: url\(''images/hero-bg-1\.jpg''\)"></div>',
    '<div class="hero__slide is-active" data-bg="images/hero-bg-1.jpg"></div>'
  $c = $c -replace '<div class="hero__slide" style="background-image: url\(''images/hero-bg-2\.jpg''\)"></div>',
    '<div class="hero__slide" data-bg="images/hero-bg-2.jpg"></div>'

  $c = [regex]::Replace($c, '<script src="([^"]+\.js)(\?v=[^"]+)?"></script>', {
    param($m)
    if ($m.Value -match ' defer') { return $m.Value }
    '<script src="{0}{1}" defer></script>' -f $m.Groups[1].Value, $m.Groups[2].Value
  })

  [IO.File]::WriteAllText($_.FullName, $c)
  Write-Host $_.FullName
}
