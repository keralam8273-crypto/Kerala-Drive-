// File: js/weather/day-night.js
export function createDayNightCycle(initialHour = 9.5) {
  let hour = initialHour;
  let timeScale = 1.0; // 1.0 = ~12 mins per full day
  let manualOverride = null;

  function update(dt) {
    if (manualOverride === null) {
      hour = (hour + dt * 0.045 * timeScale) % 24;
    }
    const sunAngle = ((hour - 6) / 24) * Math.PI * 2;
    const isNight = hour < 6.1 || hour > 18.4;
    const isDusk = (hour >= 17.2 && hour <= 19.2) || (hour >= 5.2 && hour <= 6.8);
    const hh = String(Math.floor(hour)).padStart(2, '0');
    const mm = String(Math.floor((hour % 1) * 60)).padStart(2, '0');
    return {
      hour,
      sunAngle,
      isNight,
      isDusk,
      timeLabel: `${hh}:${mm}`,
      dateLabel: 'Mon, 21 Dec',
    };
  }

  return {
    update,
    setHour(h) { hour = ((h % 24) + 24) % 24; manualOverride = null; },
    setTimeScale(s) { timeScale = s; },
    getHour: () => hour,
  };
}
