// File: js/phone/phone-frame.js
export function createPhoneFrame(onOpenApp) {
  const container = document.getElementById('phone-container');
  const appView = document.getElementById('phone-app-view');
  const appTitle = document.getElementById('phone-app-title');
  const appBody = document.getElementById('phone-app-body');
  const backBtn = document.getElementById('phone-app-back');
  const closeInline = document.getElementById('phone-close-inline');

  function toggle(forceState = null) {
    if (!container) return false;
    const show = forceState !== null ? forceState : container.classList.contains('hidden');
    container.classList.toggle('hidden', !show);
    return show;
  }

  function openApp(title, renderFn) {
    if (!appView) return;
    toggle(true);
    appTitle.textContent = title;
    appBody.innerHTML = '';
    renderFn(appBody);
    appView.classList.remove('hidden');
  }

  function closeApp() {
    appView?.classList.add('hidden');
  }

  backBtn?.addEventListener('click', closeApp);
  closeInline?.addEventListener('click', () => {
    closeApp();
    toggle(false);
  });

  // Wire home dock buttons
  document.querySelectorAll('#phone-dock .dock-btn').forEach((btn) => {
    btn.addEventListener('click', () => onOpenApp?.(btn.dataset.app));
  });

  return {
    toggle,
    isOpen: () => container && !container.classList.contains('hidden'),
    openApp,
    closeApp,
  };
}
