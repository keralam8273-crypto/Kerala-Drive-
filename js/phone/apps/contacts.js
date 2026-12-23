// File: js/phone/apps/contacts.js
// Categorized 1-Tap Vehicle Fleet Switcher (Road / Rail / Water / Air) + Call option
// STRICTLY vehicle names ONLY — NO human names
import { VEHICLE_CATEGORIES, getVehicleCategory } from '../../vehicles/vehicle-category.js';

export function renderContactsApp(container, ctx) {
  const { vehicles, startVehicleCall, spawnVehicleById } = ctx;
  let activeCat = 'road';

  const tabs = document.createElement('div');
  tabs.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:8px;';
  container.appendChild(tabs);

  const search = document.createElement('input');
  search.type = 'text';
  search.placeholder = 'Search vehicles (e.g. KSRTC, Vande)…';
  search.style.cssText = 'width:100%;padding:7px 10px;border-radius:7px;border:1px solid rgba(255,255,255,0.16);background:#16222c;color:#fff;margin-bottom:8px;font-size:12px;';
  container.appendChild(search);

  const list = document.createElement('div');
  container.appendChild(list);

  function renderTabs() {
    tabs.innerHTML = '';
    for (const cat of VEHICLE_CATEGORIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'phone-action-btn';
      btn.style.cssText = `padding:6px 4px;font-size:11px;border-radius:7px;${activeCat === cat.id ? 'background:#f59e0b;color:#0f172a;font-weight:700;' : 'background:#1e293b;color:#e2e8f0;'}`;
      btn.textContent = `${cat.icon} ${cat.label}`;
      btn.addEventListener('click', () => {
        activeCat = cat.id;
        renderTabs();
        renderList(search.value);
      });
      tabs.appendChild(btn);
    }
  }

  function renderList(filter = '') {
    list.innerHTML = '';
    const q = filter.toLowerCase().trim();
    const filtered = vehicles.filter((v) => {
      if (q) return v.name.toLowerCase().includes(q) || getVehicleCategory(v).includes(q);
      return getVehicleCategory(v) === activeCat;
    });
    if (filtered.length === 0) {
      list.innerHTML = '<div style="font-size:11px;color:#94a3b8;padding:12px 4px;text-align:center;">No vehicles match.</div>';
      return;
    }
    for (const v of filtered) {
      const row = document.createElement('div');
      row.className = 'phone-list-item';
      row.innerHTML = `
        <div style="min-width:0;flex:1;">
          <strong>${v.emoji} ${v.name}</strong>
          <small>${v.number} · ${v.maxSpeedKmh} km/h</small>
        </div>
        <div style="display:flex;gap:4px;">
          <button class="phone-action-btn" data-act="drive" type="button" style="background:#0ea5a4;color:#fff;">Drive</button>
          <button class="phone-action-btn" data-act="call" type="button">Call</button>
        </div>
      `;
      row.querySelector('[data-act="drive"]').addEventListener('click', () => {
        spawnVehicleById?.(v.id, true);
        ctx.closePhone?.();
      });
      row.querySelector('[data-act="call"]').addEventListener('click', () => startVehicleCall(v));
      list.appendChild(row);
    }
  }

  search.addEventListener('input', () => renderList(search.value));
  renderTabs();
  renderList();
}
