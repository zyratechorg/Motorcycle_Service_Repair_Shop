$files = Get-ChildItem -Filter *.html
foreach ($f in $files) {
    $content = Get-Content $f.FullName -Raw -Encoding UTF8
    if ($content -match 'Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©') {
        $content = $content -replace 'Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©', 'العربية'
        Set-Content -Path $f.FullName -Value $content -Encoding UTF8
        Write-Host "Fixed $($f.Name)"
    }
}
