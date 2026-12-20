<?php
/**
 * Safe Media Renderer with Architectural SVG Fallback
 * St. Francis of Assisi & Sta. Quiteria Parish Portal
 */
function render_parish_img(string $relativePath, string $alt, string $class = 'img-fluid', string $fallbackLabel = 'Parish Photo'): string {
    $diskPath = __DIR__ . '/../' . ltrim($relativePath, '/');
    if (file_exists($diskPath)) {
        $safeSrc = htmlspecialchars($relativePath, ENT_QUOTES, 'UTF-8');
        $safeAlt = htmlspecialchars($alt, ENT_QUOTES, 'UTF-8');
        $safeCls = htmlspecialchars($class, ENT_QUOTES, 'UTF-8');
        return "<img src=\"{$safeSrc}\" alt=\"{$safeAlt}\" class=\"{$safeCls}\" loading=\"lazy\">";
    }
    $label = htmlspecialchars($fallbackLabel, ENT_QUOTES, 'UTF-8');
    $safeCls = htmlspecialchars($class, ENT_QUOTES, 'UTF-8');
    return <<<HTML
<div class="{$safeCls} d-flex flex-column align-items-center justify-content-center bg-light border rounded text-muted p-4" style="min-height:220px;">
  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
    <path d="M12 2v4M10 4h4M5 10l7-4 7 4v10H5V10z"/><path d="M10 20v-5h4v5"/>
  </svg>
  <small class="mt-2 fw-semibold">{$label}</small>
</div>
HTML;
}
