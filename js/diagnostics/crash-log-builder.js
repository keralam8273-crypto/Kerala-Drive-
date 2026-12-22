// File: js/diagnostics/crash-log-builder.js
export function buildCrashLog(errorInfo, getSnapshot) {
  const snap = typeof getSnapshot === 'function' ? getSnapshot() : {};
  const lines = [
    '=== KERALA ROADS 3D DIAGNOSTIC REPORT ===',
    `Timestamp: ${new Date().toISOString()}`,
    `Error Type: ${errorInfo.type || 'RuntimeError'}`,
    `Message: ${errorInfo.message || 'Unknown error'}`,
    `File: ${errorInfo.filename || 'unknown'}`,
    `Line: ${errorInfo.lineno ?? 'N/A'} | Column: ${errorInfo.colno ?? 'N/A'}`,
    '',
    '--- Game State ---',
    `State: ${snap.gameState || 'unknown'}`,
    `Biome: ${snap.biome || 'unknown'}`,
    `Road: ${snap.road || 'unknown'}`,
    `Vehicle: ${snap.vehicle || 'unknown'}`,
    `Camera: ${snap.camera || 'unknown'}`,
    `FPS: ${snap.fps ?? 'N/A'}`,
    `Active Chunks: ${snap.chunks ?? 'N/A'}`,
    `Traffic Density: ${snap.trafficDensity || 'unknown'}`,
    '',
    '--- Environment ---',
    `User Agent: ${navigator.userAgent}`,
    `Viewport: ${window.innerWidth}x${window.innerHeight} @ DPR ${window.devicePixelRatio || 1}`,
    `URL: ${window.location.href}`,
    '',
    '--- Stack Trace ---',
    errorInfo.stack || '(No stack trace available)',
  ];
  return lines.join('\n');
}
