// File: js/phone/status-bar.js
export function createStatusBar() {
  const timeEl = document.getElementById('phone-time');
  const dateEl = document.getElementById('phone-date');
  const miniWeather = document.getElementById('phone-weather-mini');
  const tempVal = document.getElementById('widget-temp-val');
  const weatherDesc = document.getElementById('widget-weather-desc');
  const locEl = document.getElementById('widget-location');
  const batteryEl = document.getElementById('phone-battery');

  function update(dayState, biome, roadPreset, rainIntensity) {
    if (timeEl) timeEl.textContent = dayState.timeLabel;
    if (dateEl) dateEl.textContent = dayState.dateLabel;
    const temp = biome.id === 'snow-mountains' ? -4 : biome.id === 'desert' ? 41 : biome.id === 'hill-station' ? 16 : rainIntensity > 0.3 ? 23 : 29;
    if (miniWeather) miniWeather.textContent = `${temp}°C`;
    if (tempVal) tempVal.textContent = `${temp}°C`;
    if (weatherDesc) {
      weatherDesc.textContent = biome.id === 'snow-mountains' ? 'Snowfall' : rainIntensity > 0.5 ? 'Heavy Monsoon' : rainIntensity > 0.15 ? 'Light Rain' : dayState.isNight ? 'Clear Night' : 'Tropical Clear';
    }
    if (locEl) locEl.textContent = `${biome.shortName} · ${roadPreset.code}`;
    if (batteryEl) {
      const pct = Math.max(18, 96 - Math.floor((dayState.hour * 1.4) % 40));
      batteryEl.textContent = `${pct}%`;
    }
  }

  return { update };
}
