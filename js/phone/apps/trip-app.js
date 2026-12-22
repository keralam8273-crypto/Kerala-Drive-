// File: js/phone/apps/trip-app.js
// Trip Computer & Sports Circuit Race Lap/Position card
export function renderTripApp(container, ctx) {
  const vs = ctx.vehicleState;
  const avg = ctx.elapsedSeconds > 1 ? ((vs.distance / ctx.elapsedSeconds) * 3.6).toFixed(1) : '0.0';
  const race = ctx.getRaceStatus ? ctx.getRaceStatus() : null;

  const raceCard = race
    ? `
      <div class="phone-widget" style="margin-bottom:10px;border:1px solid rgba(250,204,21,0.55);background:rgba(250,204,21,0.12);">
        <div class="widget-label" style="color:#fde047;">🏁 Race Circuit Live</div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:4px;">
          <div class="widget-temp tabular">P${race.position}/${race.total}</div>
          <div style="font-size:14px;font-weight:700;color:#fef08a;">Lap ${race.lap}</div>
        </div>
      </div>
    `
    : '';

  container.innerHTML = `
    ${raceCard}
    <div class="phone-widget">
      <div class="widget-label">Trip Distance</div>
      <div class="widget-temp tabular">${(vs.distance / 1000).toFixed(2)} km</div>
    </div>
    <div class="phone-widget" style="margin-top:10px;">
      <div class="widget-label">Average Speed</div>
      <div class="widget-temp tabular">${avg} km/h</div>
    </div>
    <div class="phone-widget" style="margin-top:10px;">
      <div class="widget-label">${vs.spec.isElectric ? 'EV Charge' : 'Fuel Level'}</div>
      <div class="widget-temp tabular">${Math.round(vs.fuel)}%</div>
    </div>
    <div class="phone-widget" style="margin-top:10px;">
      <div class="widget-label">Active Vehicle</div>
      <div style="font-size:15px;font-weight:700;">${vs.spec.emoji} ${vs.spec.name}</div>
    </div>
  `;
}
