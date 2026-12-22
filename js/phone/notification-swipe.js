// File: js/phone/notification-swipe.js
export function attachNotificationSwipe(el, onDismiss) {
  if (!el) return;
  let startX = null;
  el.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
  });
  el.addEventListener('pointermove', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    el.style.transform = `translateX(calc(-50% + ${dx}px))`;
    el.style.opacity = String(Math.max(0.25, 1 - Math.abs(dx) / 220));
  });
  el.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    el.style.transform = '';
    el.style.opacity = '';
    startX = null;
    if (Math.abs(dx) > 75) {
      onDismiss?.();
    }
  });
}
