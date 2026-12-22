// File: js/phone/apps/trip-app.js
export function renderTripApp(container, ctx) {
  const vs = ctx.vehicleState;
  const avg = ctx.elapsedSeconds > 1 ? ((vs.distance / ctx.elapsedSeconds) * 3.6).toFixed(1) : '0.0';
  container.innerHTML = `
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
