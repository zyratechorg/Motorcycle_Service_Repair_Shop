 = Get-ChildItem -Filter *.html
foreach ($file in $files) {
    if ($file.Name -eq 'index.html') { continue }
    $content = Get-Content $file.FullName -Raw
    
    $content = $content -replace '</nav>\s*<div class="header-controls">', '<div class="header-actions">'
    
    $content = $content -replace '(?m)^(\s*)<div class="nav-toggle">', "${1}</div>
${1}</nav>

${1}<div class="header-controls">
${1}<div class="nav-toggle">"
    
    Set-Content $file.FullName $content -NoNewline
    Write-Host "Updated "
}
