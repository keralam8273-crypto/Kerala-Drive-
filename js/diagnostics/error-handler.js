// File: js/diagnostics/error-handler.js
import { buildCrashLog } from './crash-log-builder.js';
import { recordQuickError } from './startup-reset.js';

export function installErrorHandler(overlayUI, getSnapshot, setWebGLHook = null) {
  let handling = false;

  function reportError(errorInfo, fatal = true) {
    if (handling) return;
    handling = true;
    try {
      const report = buildCrashLog(errorInfo, getSnapshot);
      const summary = `${errorInfo.type || 'Error'}: ${errorInfo.message || 'Unexpected failure'} (${errorInfo.filename || 'inline'}:${errorInfo.lineno || 0})`;
      recordQuickError(summary);
      overlayUI?.show(
        fatal ? 'Runtime Error Caught' : 'System Notice',
        summary,
        report,
        fatal
      );
    } finally {
      window.setTimeout(() => { handling = false; }, 250);
    }
  }

  window.addEventListener('error', (event) => {
    // Ignore benign cross-origin font/script warnings without detail
    if (event.message === 'Script error.' && !event.filename) return;
    reportError({
      type: event.error?.name || 'Error',
      message: event.message || String(event.error || 'Unknown error'),
      filename: event.filename || '',
      lineno: event.lineno || 0,
      colno: event.colno || 0,
      stack: event.error?.stack || '',
    }, true);
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    reportError({
      type: 'UnhandledPromiseRejection',
      message: reason?.message || String(reason || 'Unhandled promise rejection'),
      filename: '',
      lineno: 0,
      colno: 0,
      stack: reason?.stack || '',
    }, false);
  });

  if (typeof setWebGLHook === 'function') {
    setWebGLHook(() => {
      reportError({
        type: 'WebGLContextLost',
        message: 'The graphics context was lost. Try Reset Cache & Reload if the viewport stays blank.',
        filename: 'js/core/renderer.js',
        lineno: 0,
        colno: 0,
        stack: '',
      }, true);
    });
  }

  return { reportError };
}
