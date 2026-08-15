$files = Get-ChildItem -Filter *.html

foreach ($f in $files) {
    $content = Get-Content $f.FullName -Raw -Encoding UTF8
    
    if ($content -match 'â€”') {
        $newContent = $content -replace 'â€”', '-'
        Set-Content -Path $f.FullName -Value $newContent -Encoding UTF8
        Write-Host "Fixed mojibake in $($f.Name)"
    }
}
