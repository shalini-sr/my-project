$file = 'src\pages\Process.tsx'
$content = Get-Content $file -Raw
# Replace specific broken path with variable
$content = $content -replace '            image: "src/assets/images/cotton1.jpg"', '            image: cotton1'
Set-Content $file $content -NoNewline
