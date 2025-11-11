# Helper script to patch Capacitor Gradle files to use Java 17
# Run this after `npx cap sync android` if you encounter Java 21 errors

Write-Host "Patching Capacitor Gradle files for Java 17 compatibility..." -ForegroundColor Cyan

$files = @(
    "android\app\capacitor.build.gradle",
    "android\capacitor-cordova-android-plugins\build.gradle",
    "node_modules\@capacitor\android\capacitor\build.gradle",
    "node_modules\@capacitor\preferences\android\build.gradle"
)

foreach ($file in $files) {
    $fullPath = Join-Path $PSScriptRoot $file
    if (Test-Path $fullPath) {
        Write-Host "  Patching $file..." -ForegroundColor Yellow
        $content = Get-Content $fullPath -Raw
        $content = $content -replace 'JavaVersion\.VERSION_21', 'JavaVersion.VERSION_17'
        Set-Content $fullPath $content -NoNewline
        Write-Host "  ✓ Patched $file" -ForegroundColor Green
    } else {
        Write-Host "  ⚠ File not found: $file" -ForegroundColor Red
    }
}

Write-Host "`n✅ All files patched for Java 17!" -ForegroundColor Green
Write-Host "You can now run: cd android; .\gradlew assembleDebug" -ForegroundColor Cyan
