$indexContent = Get-Content 'index.html' -Raw -Encoding UTF8
$pattern = '(?s)<header class="header">.*?</header>'
$indexHeader = [regex]::Match($indexContent, $pattern).Value

$safeIndexHeader = $indexHeader.Replace('$', '$$')

$files = Get-ChildItem -Filter *.html | Where-Object Name -NE 'index.html'

foreach ($f in $files) {
    $content = Get-Content $f.FullName -Raw -Encoding UTF8
    
    # Replace the whole header
    $newContent = [regex]::Replace($content, $pattern, $safeIndexHeader)
    
    # Remove 'active' from home link (the first one)
    $newContent = $newContent -replace 'class="nav-link active" data-i18n="home"', 'class="nav-link" data-i18n="home"'
    
    # Add 'active' to the correct link based on the filename
    $filename = $f.Name
    if ($filename -eq 'index2.html') {
        $newContent = $newContent -replace 'class="nav-link" data-i18n="home"', 'class="nav-link active" data-i18n="home"'
    } elseif ($filename -match '^(about|services|inventory|contact)\.html$') {
        $basename = $filename.Split('.')[0]
        $newContent = $newContent -replace "class=`"nav-link`" data-i18n=`"$basename`"", "class=`"nav-link active`" data-i18n=`"$basename`""
    }
    
    Set-Content -Path $f.FullName -Value $newContent -Encoding UTF8
    Write-Host "Fixed header in $($f.Name)"
}
