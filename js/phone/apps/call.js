// File: js/phone/apps/call.js
export function renderCallApp(container, ctx) {
  const { activeCall, vehicles, startVehicleCall } = ctx;
  if (activeCall) {
    container.innerHTML = `
      <div class="call-screen">
        <div class="call-avatar">${activeCall.vehicle.emoji}</div>
        <div class="call-name">${activeCall.vehicle.name}</div>
        <div class="call-state">${activeCall.vehicle.number}</div>
        <div class="call-state" id="call-status-label" style="margin-top:14px;font-size:14px;">${activeCall.status}</div>
      </div>
    `;
    return;
  }

  container.innerHTML = `<div style="font-size:12px;color:rgba(255,255,255,0.68);margin-bottom:10px;">Quick Dispatch — Tap any vehicle to call it to your location.</div>`;
  for (const v of vehicles.slice(0, 10)) {
    const row = document.createElement('div');
    row.className = 'phone-list-item';
    row.innerHTML = `<div><strong>${v.emoji} ${v.name}</strong><small>${v.number}</small></div><button class="phone-action-btn" type="button">Call</button>`;
    row.querySelector('button').addEventListener('click', () => startVehicleCall(v));
    container.appendChild(row);
  }
}
