$files = Get-ChildItem -Filter *.html | Where-Object Name -NE 'index.html'

foreach ($f in $files) {
    $content = Get-Content $f.FullName -Raw
    
    if ($content -match '<div class="header-actions">') { 
        Write-Host "Skipping $($f.Name)"
        continue 
    }
    
    $pattern = '(?s)</nav>\s*<div class="header-controls">(.*?)<div class="nav-toggle">'
    
    if ($content -match $pattern) {
        $buttons = $matches[1].TrimEnd()
        
        $newNav = "        <div class=`"header-actions`">`n$buttons`n        </div>`n      </nav>`n`n      <div class=`"header-controls`">`n        <div class=`"nav-toggle`">"
        
        $newContent = $content -replace $pattern, $newNav
        Set-Content -Path $f.FullName -Value $newContent -Encoding UTF8
        Write-Host "Updated $($f.Name)"
    }
}
