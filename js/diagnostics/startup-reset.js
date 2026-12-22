// File: js/diagnostics/startup-reset.js
// Lightweight always-available top-bar Settings gear icon (visible even on startup screen or if 3D crashes)
// Provides Reset & Clear Cache, Safe Mode Reload, and Quick Error Diagnostics
const LAST_ERR_KEY = 'kerala_roads_last_error';

export function recordQuickError(summary) {
  try {
    sessionStorage.setItem(LAST_ERR_KEY, String(summary || ''));
  } catch {
    // Ignore storage errors
  }
}

export function initStartupResetControl(getDiagText = null) {
  const existing = document.getElementById('startup-gear-btn');
  if (existing) return existing;

  const btn = document.createElement('button');
  btn.id = 'startup-gear-btn';
  btn.type = 'button';
  btn.className = 'startup-gear-btn';
  btn.title = 'Quick Settings & Reset';
  btn.setAttribute('aria-label', 'Quick Settings and Reset');
  btn.textContent = '⚙️';
  document.body.appendChild(btn);

  const pop = document.createElement('div');
  pop.id = 'startup-reset-popup';
  pop.className = 'startup-reset-popup hidden';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', 'Quick Settings');
  pop.innerHTML = `
    <div class="srp-head">
      <span>Quick Settings</span>
      <button id="srp-close" type="button" class="srp-close" aria-label="Close">✕</button>
    </div>
    <button id="srp-reset" type="button" class="srp-btn">🔄 Reset &amp; Clear Cache</button>
    <button id="srp-safe" type="button" class="srp-btn">🛡️ Safe Mode Reload</button>
    <button id="srp-diag" type="button" class="srp-btn">📋 Quick Diagnostics</button>
    <pre id="srp-diag-out" class="srp-diag-out hidden"></pre>
  `;
  document.body.appendChild(pop);

  const diagOut = pop.querySelector('#srp-diag-out');

  function closePop() {
    pop.classList.add('hidden');
  }

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    pop.classList.toggle('hidden');
  });

  pop.querySelector('#srp-close')?.addEventListener('click', closePop);

  pop.querySelector('#srp-reset')?.addEventListener('click', () => {
    try { localStorage.clear(); } catch { /* ignore */ }
    try { sessionStorage.clear(); } catch { /* ignore */ }
    try {
      if ('caches' in window) {
        caches.keys().then((keys) => keys.forEach((k) => caches.delete(k))).catch(() => {});
      }
    } catch { /* ignore */ }
    const base = window.location.pathname || './';
    window.location.replace(base);
  });

  pop.querySelector('#srp-safe')?.addEventListener('click', () => {
    const url = new URL(window.location.href);
    url.searchParams.set('safemode', '1');
    window.location.replace(url.toString());
  });

  pop.querySelector('#srp-diag')?.addEventListener('click', () => {
    if (!diagOut) return;
    let lastErr = '';
    try { lastErr = sessionStorage.getItem(LAST_ERR_KEY) || ''; } catch { /* ignore */ }
    const extra = typeof getDiagText === 'function' ? getDiagText() : '';
    const isSafe = new URLSearchParams(window.location.search).get('safemode') === '1';
    const lines = [
      `Mode: ${isSafe ? 'Safe Mode (No Traffic / No Shadows)' : 'Standard'}`,
      extra || 'Status: Booting / Active',
      lastErr ? `Last Error: ${lastErr}` : 'Last Error: None caught',
    ];
    diagOut.textContent = lines.join('\n');
    diagOut.classList.remove('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!pop.classList.contains('hidden') && !pop.contains(e.target) && e.target !== btn) {
      closePop();
    }
  });

  return { btn, pop, closePop };
}
