// File: js/core/touch-guard.js
// Prevents iOS/Android text selection, magnifying loupe, callout popup, and accidental zoom/scroll during touch holds
export function installTouchGuard(rootEl) {
  const target = rootEl || document;

  const isInteractive = (el) => {
    if (!el || typeof el.closest !== 'function') return false;
    return Boolean(
      el.closest(
        'button, input, select, textarea, label, a, summary, [role="button"], ' +
        '#start-menu-overlay, #pause-menu-overlay, #crash-overlay, #phone-container, ' +
        '#full-map-overlay, .startup-reset-popup, .hud-gear-wrap, .extra-drawer-wrap, ' +
        '.context-prompt, .notif-banner, .phone-app-body, .phone-page, .map-legend'
      )
    );
  };

  const isTextInput = (el) => {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  };

  const onContextOrSelect = (e) => {
    if (isTextInput(e.target)) return;
    if (e.cancelable) e.preventDefault();
  };

  const onTouchMove = (e) => {
    if (isInteractive(e.target)) return;
    if (e.cancelable) e.preventDefault();
  };

  target.addEventListener('contextmenu', onContextOrSelect, { passive: false });
  target.addEventListener('selectstart', onContextOrSelect, { passive: false });
  target.addEventListener('touchmove', onTouchMove, { passive: false });

  return () => {
    target.removeEventListener('contextmenu', onContextOrSelect);
    target.removeEventListener('selectstart', onContextOrSelect);
    target.removeEventListener('touchmove', onTouchMove);
  };
}
