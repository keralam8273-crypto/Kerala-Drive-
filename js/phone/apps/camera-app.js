// File: js/phone/apps/camera-app.js
export function renderCameraApp(container, ctx) {
  const modes = [
    { id: 'hood', label: 'Hood View' },
    { id: 'chase', label: 'Chase Camera' },
    { id: 'orbit', label: 'Orbit Camera' },
    { id: '360', label: '360° Live Camera (Drag)' },
  ];
  container.innerHTML = `<div style="font-size:12px;color:rgba(255,255,255,0.68);margin-bottom:10px;">Select active camera angle without interrupting driving.</div>`;
  for (const m of modes) {
    const row = document.createElement('div');
    row.className = 'phone-list-item';
    row.innerHTML = `<strong>${m.label}</strong><button class="phone-action-btn" type="button">${ctx.getCameraMode() === m.id ? 'Active' : 'Use'}</button>`;
    row.querySelector('button').addEventListener('click', () => {
      ctx.setCameraMode(m.id);
      ctx.refreshApp('camera');
    });
    container.appendChild(row);
  }
}
