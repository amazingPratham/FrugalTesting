$project = "C:\Users\pj140\OneDrive\Desktop\FrugalTesting"
cd "$project\selenium"
Write-Output "Running: mvn -Dheadless=false test"
mvn -Dheadless=false test

$out = Join-Path $project "selenium\test-output"
if(Test-Path $out){
    $zip = Join-Path $project "selenium\test-output.zip"
    if(Test-Path $zip){ Remove-Item $zip }
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    [System.IO.Compression.ZipFile]::CreateFromDirectory($out,$zip)
    Write-Output "ZIPPED:$zip"
} else { Write-Output "NO_ARTIFACTS_FOUND" }
