// File: js/phone/apps/weather-app.js
export function renderWeatherApp(container, ctx) {
  container.innerHTML = `
    <div class="phone-field">
      <label><span>Monsoon Rain Intensity</span><span id="wx-rain-val">${Math.round(ctx.rain.getIntensity() * 100)}%</span></label>
      <input id="wx-rain" type="range" min="0" max="1" step="0.05" value="${ctx.rain.getIntensity()}" />
    </div>
    <div class="phone-field">
      <label><span>Fog Density</span><span id="wx-fog-val">${ctx.fog.getExtraFog().toFixed(4)}</span></label>
      <input id="wx-fog" type="range" min="0" max="0.012" step="0.001" value="${ctx.fog.getExtraFog()}" />
    </div>
    <div class="phone-field">
      <label><span>Wind Strength</span><span id="wx-wind-val">${Math.round(ctx.wind.getStrength() * 100)}%</span></label>
      <input id="wx-wind" type="range" min="0" max="1" step="0.05" value="${ctx.wind.getStrength()}" />
    </div>
    <div style="display:flex;gap:8px;margin-top:12px;">
      <button id="wx-clear" class="phone-action-btn" style="flex:1;" type="button">Clear Sky</button>
      <button id="wx-monsoon" class="phone-action-btn" style="flex:1;background:#0284c7;color:#fff;" type="button">Kerala Monsoon</button>
    </div>
  `;

  const rainVal = container.querySelector('#wx-rain-val');
  const fogVal = container.querySelector('#wx-fog-val');
  const windVal = container.querySelector('#wx-wind-val');
  container.querySelector('#wx-rain').addEventListener('input', (e) => {
    const v = Number(e.target.value);
    ctx.rain.setIntensity(v);
    if (rainVal) rainVal.textContent = `${Math.round(v * 100)}%`;
  });
  container.querySelector('#wx-fog').addEventListener('input', (e) => {
    const v = Number(e.target.value);
    ctx.fog.setExtraFog(v);
    if (fogVal) fogVal.textContent = v.toFixed(4);
  });
  container.querySelector('#wx-wind').addEventListener('input', (e) => {
    const v = Number(e.target.value);
    ctx.wind.setStrength(v);
    if (windVal) windVal.textContent = `${Math.round(v * 100)}%`;
  });
  container.querySelector('#wx-clear').addEventListener('click', () => {
    ctx.rain.setIntensity(0);
    ctx.fog.setExtraFog(0);
    ctx.refreshApp('weather');
  });
  container.querySelector('#wx-monsoon').addEventListener('click', () => {
    ctx.rain.setIntensity(0.85);
    ctx.fog.setExtraFog(0.0035);
    ctx.wind.setStrength(0.75);
    ctx.refreshApp('weather');
  });
}
