// File: js/phone/apps/recover-app.js
export function renderRecoverApp(container, ctx) {
  container.innerHTML = `
    <div style="font-size:12px;color:rgba(255,255,255,0.72);line-height:1.5;margin-bottom:14px;">
      Stuck off-road, sunk in water, or need a quick reset onto the highway centerline?
    </div>
    <button id="rec-road-btn" class="phone-action-btn" style="width:100%;padding:11px;margin-bottom:10px;" type="button">Tow Back to Road</button>
    <button id="rec-car-btn" class="phone-action-btn" style="width:100%;padding:11px;background:#0ea5a4;color:#fff;" type="button">Spawn Default Car</button>
  `;
  container.querySelector('#rec-road-btn').addEventListener('click', () => ctx.recoverToRoad());
  container.querySelector('#rec-car-btn').addEventListener('click', () => ctx.spawnVehicleById('car'));
}
