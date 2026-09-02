$files = Get-ChildItem -Filter *.html
foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $content = $content -replace 'image/website-logo\.png', 'image/logo.svg'
    $content = $content -replace 'type="image/png" href="image/logo\.svg"', 'type="image/svg+xml" href="image/logo.svg"'
    Set-Content $file.FullName $content
}
