// File: js/phone/notification-banner.js
import { createNotificationTimer } from './notification-timer.js';
import { attachNotificationSwipe } from './notification-swipe.js';

export function createNotificationBanner() {
  const banner = document.getElementById('notification-banner');
  const titleEl = document.getElementById('notif-title');
  const textEl = document.getElementById('notif-text');
  const closeBtn = document.getElementById('notif-close-btn');
  const clickArea = document.getElementById('notif-click-area');
  let clickCallback = null;

  function hide() {
    banner?.classList.add('hidden');
    timer.clear();
  }

  const timer = createNotificationTimer(hide, 5000);
  closeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    hide();
  });
  clickArea?.addEventListener('click', () => {
    const cb = clickCallback;
    hide();
    cb?.();
  });
  attachNotificationSwipe(banner, hide);

  function show(title, text, onClick = null) {
    if (!banner) return;
    titleEl.textContent = title;
    textEl.textContent = text;
    clickCallback = onClick;
    banner.classList.remove('hidden');
    timer.start();
  }

  return { show, hide };
}
