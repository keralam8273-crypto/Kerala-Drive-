// File: js/diagnostics/crash-overlay-ui.js
import { resetGameCacheAndReload } from './cache-reset.js';

export function createCrashOverlayUI(callbacks = {}) {
  const overlay = document.getElementById('crash-overlay');
  const summaryEl = document.getElementById('crash-summary');
  const logEl = document.getElementById('crash-log-box');
  const copyBtn = document.getElementById('crash-copy-btn');
  const resetBtn = document.getElementById('crash-reset-btn');
  const continueBtn = document.getElementById('crash-continue-btn');
  const closeBtn = document.getElementById('crash-close-btn');

  let currentLog = '';

  function show(title, summary, logText, fatal = true) {
    if (!overlay) return;
    currentLog = logText || '';
    const titleEl = document.getElementById('crash-title');
    if (titleEl) titleEl.textContent = title || 'Diagnostics & Error Guard';
    if (summaryEl) summaryEl.textContent = summary || '';
    if (logEl) logEl.textContent = currentLog;
    if (continueBtn) continueBtn.classList.toggle('hidden', false);
    if (fatal) {
      callbacks.onPause?.();
    }
    overlay.classList.remove('hidden');
  }

  function hide() {
    overlay?.classList.add('hidden');
  }

  copyBtn?.addEventListener('click', () => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(currentLog).then(() => {
        copyBtn.textContent = 'Copied!';
        window.setTimeout(() => { copyBtn.textContent = 'Copy Error Log'; }, 1600);
      }).catch(() => {});
    } else if (logEl) {
      const range = document.createRange();
      range.selectNodeContents(logEl);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      copyBtn.textContent = 'Selected';
      window.setTimeout(() => { copyBtn.textContent = 'Copy Error Log'; }, 1600);
    }
  });

  resetBtn?.addEventListener('click', () => {
    resetGameCacheAndReload(callbacks.getRenderer?.() || null);
  });

  continueBtn?.addEventListener('click', () => {
    hide();
    callbacks.onContinue?.();
  });

  closeBtn?.addEventListener('click', () => {
    hide();
    callbacks.onContinue?.();
  });

  return { show, hide, isOpen: () => overlay && !overlay.classList.contains('hidden') };
}
