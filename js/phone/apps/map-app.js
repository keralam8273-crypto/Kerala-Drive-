// File: js/phone/apps/map-app.js
// Navigation Map App inside Phone: destination distance presets, biome/city routing, Auto-Drive to destination & bookmarks
export function renderMapApp(container, ctx) {
  const navProg = ctx.getNavProgress ? ctx.getNavProgress() : null;

  container.innerHTML = `
    <div class="phone-field">
      <label><span>Active Route</span></label>
      <div style="font-size:12px;color:#ec4899;font-weight:700;padding:6px 8px;border-radius:8px;background:rgba(236,72,153,0.12);border:1px solid rgba(236,72,153,0.3);">
        ${navProg ? `${navProg.destination.label} · ${navProg.distKm.toFixed(2)} km left` : 'No destination set'}
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;margin-bottom:8px;">
      <button class="phone-action-btn" data-dist="2" type="button" style="background:#ec4899;color:#fff;">2 km</button>
      <button class="phone-action-btn" data-dist="5" type="button" style="background:#ec4899;color:#fff;">5 km</button>
      <button class="phone-action-btn" data-dist="10" type="button" style="background:#ec4899;color:#fff;">10 km</button>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px;">
      <button id="map-autodrive-route" class="phone-action-btn" type="button" style="background:${ctx.getAutoDriveMode?.() !== 'off' ? '#22c55e' : '#334155'};color:#fff;">
        ${ctx.getAutoDriveMode?.() !== 'off' ? 'Auto-Drive ON' : 'Auto-Drive Route'}
      </button>
      <button id="map-clear-route" class="phone-action-btn" type="button" style="background:#475569;color:#fff;">Clear Route</button>
    </div>

    <button id="map-app-open" class="phone-action-btn" style="width:100%;padding:9px;margin-bottom:8px;" type="button">Open Full World Map</button>
    <button id="map-add-pin" class="phone-action-btn" style="width:100%;padding:8px;margin-bottom:10px;background:#0ea5a4;color:#fff;" type="button">Bookmark Current Spot</button>
    <div id="map-pins-list"></div>
  `;

  container.querySelectorAll('[data-dist]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ctx.setRouteDistanceKm?.(Number(btn.dataset.dist));
      ctx.refreshApp('map');
    });
  });

  container.querySelector('#map-autodrive-route').addEventListener('click', () => {
    if (!ctx.getNavProgress?.()) {
      ctx.setRouteDistanceKm?.(5);
    }
    const next = ctx.getAutoDriveMode?.() === 'off' ? 'normal' : 'off';
    ctx.setAutoDriveMode?.(next);
    ctx.refreshApp('map');
  });

  container.querySelector('#map-clear-route').addEventListener('click', () => {
    ctx.clearRoute?.();
    ctx.refreshApp('map');
  });

  container.querySelector('#map-app-open').addEventListener('click', () => ctx.openFullMap());
  container.querySelector('#map-add-pin').addEventListener('click', () => {
    ctx.addCurrentBookmark();
    ctx.refreshApp('map');
  });

  const list = container.querySelector('#map-pins-list');
  for (const pin of ctx.bookmarks.getAll()) {
    const row = document.createElement('div');
    row.className = 'phone-list-item';
    row.innerHTML = `<div><strong>📍 ${pin.label}</strong><small>${pin.biomeId}</small></div><div style="display:flex;gap:4px;"><button class="phone-action-btn" data-act="nav" type="button" style="background:#ec4899;color:#fff;">Nav</button><button class="phone-action-btn" data-act="go" type="button">Go</button></div>`;
    row.querySelector('[data-act="nav"]').addEventListener('click', () => {
      ctx.setRouteDestination?.(pin.label, pin.x, pin.z, pin.biomeId);
      ctx.refreshApp('map');
    });
    row.querySelector('[data-act="go"]').addEventListener('click', () => ctx.fastTravelTo(pin.x, pin.z, pin.biomeId));
    list.appendChild(row);
  }
}
