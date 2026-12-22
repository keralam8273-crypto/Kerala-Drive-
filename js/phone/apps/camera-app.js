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

  const revOn = ctx.getReverseCameraEnabled ? ctx.getReverseCameraEnabled() : true;
  const orbitFollow = ctx.getOrbitFollow ? ctx.getOrbitFollow() : true;

  const opts = document.createElement('div');
  opts.style.marginTop = '12px';
  opts.innerHTML = `
    <div class="phone-field">
      <label style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;">
        <span>Auto Reverse Camera (R Gear)</span>
        <input id="cam-rev-toggle" type="checkbox" ${revOn ? 'checked' : ''} style="width:18px;height:18px;accent-color:#f59e0b;" />
      </label>
    </div>
    <div class="phone-field">
      <label style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;">
        <span>Orbit Auto-Follow Heading</span>
        <input id="cam-orbit-follow" type="checkbox" ${orbitFollow ? 'checked' : ''} style="width:18px;height:18px;accent-color:#f59e0b;" />
      </label>
    </div>
  `;
  container.appendChild(opts);
  opts.querySelector('#cam-rev-toggle')?.addEventListener('change', (e) => ctx.setReverseCameraEnabled?.(e.target.checked));
  opts.querySelector('#cam-orbit-follow')?.addEventListener('change', (e) => ctx.setOrbitFollow?.(e.target.checked));
}
