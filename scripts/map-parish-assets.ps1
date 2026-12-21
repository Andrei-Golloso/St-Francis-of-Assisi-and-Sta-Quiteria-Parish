param(
    [string]$SourceRoot = ".\assets\img",
    [string]$DestRoot = ".\public\images"
)

$ErrorActionPreference = "Stop"

New-Item -ItemType Directory -Path $DestRoot -Force | Out-Null
New-Item -ItemType Directory -Path "$DestRoot\sections" -Force | Out-Null
New-Item -ItemType Directory -Path "$DestRoot\gallery" -Force | Out-Null

$fileMap = @{
    "parish-logo.png" = "parish-logo.png"
    "parish-logo-sm.png" = "parish-logo-sm.png"
    "hero-facade.jpg" = "hero-facade.jpg"
    "exterior-facade.jpg" = "exterior-facade.jpg"
    "sections\about-church-facade.jpg" = "sections\about-church-facade.jpg"
    "interior-sanctuary.jpg" = "interior-sanctuary.jpg"
    "sections\about-sanctuary-altar.jpg" = "sections\about-sanctuary-altar.jpg"
    "sections\feast-st-francis-altar.jpg" = "sections\feast-st-francis-altar.jpg"
    "sections\feast-sta-quiteria-altar.jpg" = "sections\feast-sta-quiteria-altar.jpg"
    "sections\feast-sta-quiteria-venerated.jpg" = "sections\feast-sta-quiteria-venerated.jpg"
    "sections\history-consecration-plaque.jpg" = "sections\history-consecration-plaque.jpg"
    "sections\history-past-pastors.jpg" = "sections\history-past-pastors.jpg"
    "sections\history-pilgrim-decree.jpg" = "sections\history-pilgrim-decree.jpg"
    "gallery\gallery-01-main-retablo.jpg" = "gallery\gallery-01-main-retablo.jpg"
    "gallery\gallery-02-main-portal.jpg" = "gallery\gallery-02-sta-quiteria-portal.jpg"
    "gallery\gallery-03-church-nave.jpg" = "gallery\gallery-03-church-nave.jpg"
    "gallery\gallery-04-st-francis-niche.jpg" = "gallery\gallery-04-sta-quiteria-niche.jpg"
    "gallery\gallery-05-stained-glass-francis.jpg" = "gallery\gallery-05-st-francis-niche.jpg"
    "gallery\gallery-06-stained-glass-quiteria.jpg" = "gallery\gallery-06-stained-glass-quiteria.jpg"
    "gallery\gallery-07-stained-glass-sacred-heart.jpg" = "gallery\gallery-07-credence-liturgical-vessels.jpg"
    "gallery\gallery-08-sacred-heart-shrine.jpg" = "gallery\gallery-08-sacred-heart-shrine.jpg"
    "gallery\gallery-09-dome-belfry.jpg" = "gallery\gallery-09-dome-belfry.jpg"
    "gallery\gallery-10-marian-grotto-garden.jpg" = "gallery\gallery-10-nave-main-doors.jpg"
    "gallery\gallery-11-consecration-plaque-1981.jpg" = "gallery\gallery-11-consecration-plaque-1981.jpg"
    "gallery\gallery-12-parish-schedule-board.jpg" = "gallery\gallery-12-parish-schedule-board.jpg"
}

$copied = 0
$missing = @()

foreach ($entry in $fileMap.GetEnumerator()) {
    $src = Join-Path $SourceRoot $entry.Key
    $dst = Join-Path $DestRoot $entry.Value
    if (Test-Path $src) {
        Copy-Item -Path $src -Destination $dst -Force
        $copied++
    } else {
        $missing += $entry.Key
    }
}

Write-Host "Copied $copied / 25 verified parish assets into $DestRoot" -ForegroundColor Green
if ($missing.Count -gt 0) {
    Write-Warning ("Missing source files under " + $SourceRoot + ": " + ($missing -join ", "))
}
