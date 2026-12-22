// File: js/phone/notification-timer.js
export function createNotificationTimer(onExpire, durationMs = 5000) {
  let handle = null;

  function start() {
    clear();
    handle = window.setTimeout(() => {
      handle = null;
      onExpire?.();
    }, durationMs);
  }

  function clear() {
    if (handle !== null) {
      window.clearTimeout(handle);
      handle = null;
    }
  }

  return { start, clear };
}
