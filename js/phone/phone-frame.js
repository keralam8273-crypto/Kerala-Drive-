// File: js/phone/phone-frame.js
// In-game Android smartphone frame wired with Back/Home/Recents navigation bar & history stack
import { createAppHistory } from './app-history.js';
import { createPhoneNavBar } from './nav-bar.js';

const APP_ICONS = {
  call: '📞',
  messages: '💬',
  contacts: '🚗',
  settings: '⚙️',
  map: '🗺️',
  garage: '🛠️',
  weather: '🌧️',
  audio: '🔊',
  trip: '⏱️',
  camera: '📷',
  recover: '🪝',
};

export function createPhoneFrame(onOpenApp) {
  const container = document.getElementById('phone-container');
  const appView = document.getElementById('phone-app-view');
  const appTitle = document.getElementById('phone-app-title');
  const appBody = document.getElementById('phone-app-body');
  const backBtn = document.getElementById('phone-app-back');
  const closeInline = document.getElementById('phone-close-inline');

  const appHistory = createAppHistory(8);

  const navBar = createPhoneNavBar({
    backBtn: document.getElementById('phone-nav-back'),
    homeBtn: document.getElementById('phone-nav-home'),
    recentsBtn: document.getElementById('phone-nav-recents'),
    recentsOverlay: document.getElementById('phone-recents-overlay'),
    recentsList: document.getElementById('phone-recents-list'),
    appHistory,
    onResumeApp: (id, push = true) => onOpenApp?.(id, push),
    onGoHome: () => closeApp(),
    onClosePhone: () => toggle(false),
  });

  function toggle(forceState = null) {
    if (!container) return false;
    const show = forceState !== null ? forceState : container.classList.contains('hidden');
    container.classList.toggle('hidden', !show);
    if (!show) navBar.setRecentsVisible(false);
    return show;
  }

  function openApp(title, renderFn, appId = null, recordHistory = true) {
    if (!appView) return;
    toggle(true);
    navBar.setRecentsVisible(false);
    appTitle.textContent = title;
    appBody.innerHTML = '';
    renderFn(appBody);
    appView.classList.remove('hidden');
    if (recordHistory && appId) {
      appHistory.push({ id: appId, title, icon: APP_ICONS[appId] || '📱' });
    }
  }

  function closeApp() {
    appView?.classList.add('hidden');
    navBar.setRecentsVisible(false);
  }

  backBtn?.addEventListener('click', () => {
    const prev = appHistory.pop();
    if (prev) onOpenApp?.(prev.id, false);
    else closeApp();
  });
  closeInline?.addEventListener('click', () => {
    closeApp();
    toggle(false);
  });

  // Wire home dock buttons
  document.querySelectorAll('#phone-dock .dock-btn').forEach((btn) => {
    btn.addEventListener('click', () => onOpenApp?.(btn.dataset.app, true));
  });

  return {
    toggle,
    isOpen: () => container && !container.classList.contains('hidden'),
    openApp,
    closeApp,
    appHistory,
  };
}
