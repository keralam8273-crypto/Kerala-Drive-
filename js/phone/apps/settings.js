// File: js/phone/apps/settings.js
export function renderSettingsApp(container, ctx) {
  const trafficDensity = ctx.getTrafficDensity ? ctx.getTrafficDensity() : 'medium';
  container.innerHTML = `
    <div class="phone-field">
      <label><span>Road Layout Mode</span></label>
      <select id="set-road-mode">
        <option value="straight" ${ctx.getRoadMode() === 'straight' ? 'selected' : ''}>Straight Road Mode</option>
        <option value="curved" ${ctx.getRoadMode() === 'curved' ? 'selected' : ''}>Curved Procedural Mode</option>
      </select>
    </div>
    <div class="phone-field">
      <label><span>Traffic Density</span></label>
      <select id="set-traffic-density">
        <option value="off" ${trafficDensity === 'off' ? 'selected' : ''}>Off</option>
        <option value="low" ${trafficDensity === 'low' ? 'selected' : ''}>Low</option>
        <option value="medium" ${trafficDensity === 'medium' ? 'selected' : ''}>Medium</option>
        <option value="heavy" ${trafficDensity === 'heavy' ? 'selected' : ''}>Heavy</option>
      </select>
    </div>
    <div class="phone-field">
      <label><span>Time of Day</span><span id="set-hour-val">${Math.floor(ctx.dayNight.getHour())}:00</span></label>
      <input id="set-hour" type="range" min="0" max="23.9" step="0.5" value="${ctx.dayNight.getHour()}" />
    </div>
    <div class="phone-field">
      <label><span>Day/Night Cycle Speed</span><span id="set-timescale-val">${ctx.getTimeScale().toFixed(1)}x</span></label>
      <input id="set-timescale" type="range" min="0" max="4" step="0.5" value="${ctx.getTimeScale()}" />
    </div>
    <button id="set-refuel-btn" class="phone-action-btn" style="width:100%;padding:9px;margin-top:8px;" type="button">Emergency Refuel / Charge (100%)</button>
    <button id="set-diag-btn" class="phone-action-btn" style="width:100%;padding:9px;margin-top:6px;opacity:0.86;" type="button">Diagnostics &amp; Reset Cache</button>
  `;

  container.querySelector('#set-road-mode').addEventListener('change', (e) => ctx.setRoadMode(e.target.value));
  container.querySelector('#set-traffic-density').addEventListener('change', (e) => ctx.setTrafficDensity?.(e.target.value));
  container.querySelector('#set-hour').addEventListener('input', (e) => {
    const h = Number(e.target.value);
    ctx.dayNight.setHour(h);
    container.querySelector('#set-hour-val').textContent = `${Math.floor(h)}:00`;
  });
  container.querySelector('#set-timescale').addEventListener('input', (e) => {
    const s = Number(e.target.value);
    ctx.setTimeScale(s);
    container.querySelector('#set-timescale-val').textContent = `${s.toFixed(1)}x`;
  });
  container.querySelector('#set-refuel-btn').addEventListener('click', () => ctx.refuelVehicle());
  container.querySelector('#set-diag-btn').addEventListener('click', () => ctx.openDiagnostics?.());
}
