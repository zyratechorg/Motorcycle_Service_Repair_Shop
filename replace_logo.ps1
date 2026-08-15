$files = Get-ChildItem -Filter *.html
foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $content = $content -replace '(?s)<div class="logo-icon"><i class="fa-solid fa-motorcycle"></i></div>\s*<div class="logo-text">\s*MotoForge\s*<span>Service & Repair</span>\s*</div>', '<img src="image/logo.png" alt="MotoForge Logo" style="height: 50px; width: auto; object-fit: contain;">'
    Set-Content $file.FullName $content
}
