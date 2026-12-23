// File: js/phone/apps/garage-app.js
import { PAINT_SWATCHES } from '../../vehicles/mods/mod-paint.js';
import { RIM_STYLES } from '../../vehicles/mods/mod-rims.js';
import { TIRE_TYPES } from '../../vehicles/mods/mod-tires.js';
import { HEADLIGHT_TINTS, UNDERGLOW_COLORS } from '../../vehicles/mods/mod-lights.js';
import { ROOF_ACCESSORIES } from '../../vehicles/mods/mod-accessories.js';
import { DASHBOARD_THEMES } from '../../vehicles/mods/mod-dashboard.js';
import { HORN_PRESETS } from '../../audio/horns.js';
import { VEHICLE_CATEGORIES, getVehicleCategory } from '../../vehicles/vehicle-category.js';

export function renderGarageApp(container, ctx) {
  const { mods, applyAllMods, vehicles = [], spawnVehicleById } = ctx;
  const currentId = ctx.vehicleState?.spec?.id || '';
  const currentCat = getVehicleCategory(ctx.vehicleState?.spec);
  container.innerHTML = `
    <details class="set-acc" open style="margin-bottom:8px;">
      <summary>🚗 Switch Vehicle (1-Tap)</summary>
      <div class="set-acc-body">
        <div id="gar-cat-tabs" style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:6px;"></div>
        <div id="gar-veh-list" style="display:flex;flex-direction:column;gap:4px;max-height:150px;overflow-y:auto;"></div>
      </div>
    </details>
    <div class="phone-field">
      <label><span>Paint Color</span></label>
      <div class="swatch-row" id="gar-paint"></div>
    </div>
    <div class="phone-field">
      <label><span>Kerala Number Plate</span></label>
      <input id="gar-plate" type="text" value="${mods.plate}" maxlength="14" />
    </div>
    <div class="phone-field">
      <label><span>Wheel Rims</span></label>
      <select id="gar-rim">${RIM_STYLES.map((r) => `<option value="${r.id}" ${mods.rim === r.id ? 'selected' : ''}>${r.label}</option>`).join('')}</select>
    </div>
    <div class="phone-field">
      <label><span>Tire Grip Type</span></label>
      <select id="gar-tire">${TIRE_TYPES.map((t) => `<option value="${t.id}" ${mods.tire === t.id ? 'selected' : ''}>${t.label}</option>`).join('')}</select>
    </div>
    <div class="phone-field">
      <label><span>Suspension Height</span><span id="gar-susp-val">${mods.suspension.toFixed(2)}m</span></label>
      <input id="gar-susp" type="range" min="-0.15" max="0.4" step="0.05" value="${mods.suspension}" />
    </div>
    <div class="phone-field">
      <label><span>Roof Accessory</span></label>
      <select id="gar-acc">${ROOF_ACCESSORIES.map((a) => `<option value="${a.id}" ${mods.accessory === a.id ? 'selected' : ''}>${a.label}</option>`).join('')}</select>
    </div>
    <div class="phone-field">
      <label><span>Headlight Tint</span></label>
      <select id="gar-hl">${HEADLIGHT_TINTS.map((h) => `<option value="${h.id}" ${mods.headlight === h.id ? 'selected' : ''}>${h.label}</option>`).join('')}</select>
    </div>
    <div class="phone-field">
      <label><span>Night Underglow</span></label>
      <select id="gar-ug">${UNDERGLOW_COLORS.map((u) => `<option value="${u.id}" ${mods.underglow === u.id ? 'selected' : ''}>${u.label}</option>`).join('')}</select>
    </div>
    <div class="phone-field">
      <label><span>Dashboard Accent</span></label>
      <select id="gar-dash">${DASHBOARD_THEMES.map((d) => `<option value="${d.id}" ${mods.dashboard === d.id ? 'selected' : ''}>${d.label}</option>`).join('')}</select>
    </div>
    <div class="phone-field">
      <label><span>Horn Selector</span></label>
      <select id="gar-horn">${HORN_PRESETS.map((h) => `<option value="${h.id}" ${mods.horn === h.id ? 'selected' : ''}>${h.label}</option>`).join('')}</select>
    </div>
    <div class="phone-field">
      <label><span>Top Speed Tuning</span><span id="gar-spd-val">${Math.round(mods.speedMult * 100)}%</span></label>
      <input id="gar-spd" type="range" min="0.8" max="1.5" step="0.05" value="${mods.speedMult}" />
    </div>
    <div class="phone-field">
      <label><span>Brake Strength</span><span id="gar-brk-val">${Math.round(mods.brakeMult * 100)}%</span></label>
      <input id="gar-brk" type="range" min="0.8" max="1.6" step="0.05" value="${mods.brakeMult}" />
    </div>
  `;

  const paintRow = container.querySelector('#gar-paint');
  for (const sw of PAINT_SWATCHES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `swatch-btn ${mods.paint === sw.hex ? 'active' : ''}`;
    b.style.background = '#' + sw.hex.toString(16).padStart(6, '0');
    b.title = sw.label;
    b.addEventListener('click', () => {
      mods.paint = sw.hex;
      applyAllMods();
      ctx.refreshApp('garage');
    });
    paintRow.appendChild(b);
  }

  container.querySelector('#gar-plate').addEventListener('change', (e) => { mods.plate = e.target.value; applyAllMods(); });
  container.querySelector('#gar-rim').addEventListener('change', (e) => { mods.rim = e.target.value; applyAllMods(); });
  container.querySelector('#gar-tire').addEventListener('change', (e) => { mods.tire = e.target.value; applyAllMods(); });
  const suspVal = container.querySelector('#gar-susp-val');
  const spdVal = container.querySelector('#gar-spd-val');
  const brkVal = container.querySelector('#gar-brk-val');
  container.querySelector('#gar-susp').addEventListener('input', (e) => {
    mods.suspension = Number(e.target.value);
    if (suspVal) suspVal.textContent = `${mods.suspension.toFixed(2)}m`;
    applyAllMods();
  });
  container.querySelector('#gar-acc').addEventListener('change', (e) => { mods.accessory = e.target.value; applyAllMods(); });
  container.querySelector('#gar-hl').addEventListener('change', (e) => { mods.headlight = e.target.value; applyAllMods(); });
  container.querySelector('#gar-ug').addEventListener('change', (e) => { mods.underglow = e.target.value; applyAllMods(); });
  container.querySelector('#gar-dash').addEventListener('change', (e) => { mods.dashboard = e.target.value; applyAllMods(); });
  container.querySelector('#gar-horn').addEventListener('change', (e) => { mods.horn = e.target.value; applyAllMods(); });
  container.querySelector('#gar-spd').addEventListener('input', (e) => {
    mods.speedMult = Number(e.target.value);
    if (spdVal) spdVal.textContent = `${Math.round(mods.speedMult * 100)}%`;
    applyAllMods();
  });
  container.querySelector('#gar-brk').addEventListener('input', (e) => {
    mods.brakeMult = Number(e.target.value);
    if (brkVal) brkVal.textContent = `${Math.round(mods.brakeMult * 100)}%`;
    applyAllMods();
  });

  // Categorized 1-tap Vehicle Switcher (Road / Rail / Water / Air)
  const catTabsEl = container.querySelector('#gar-cat-tabs');
  const vehListEl = container.querySelector('#gar-veh-list');
  if (catTabsEl && vehListEl && vehicles.length > 0) {
    let activeCat = currentCat || 'road';
    const renderSwitcher = () => {
      catTabsEl.innerHTML = '';
      for (const cat of VEHICLE_CATEGORIES) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'phone-action-btn';
        b.style.cssText = `padding:5px 3px;font-size:10px;border-radius:6px;${activeCat === cat.id ? 'background:#f59e0b;color:#0f172a;font-weight:700;' : 'background:#1e293b;color:#e2e8f0;'}`;
        b.textContent = `${cat.icon} ${cat.label}`;
        b.addEventListener('click', () => {
          activeCat = cat.id;
          renderSwitcher();
        });
        catTabsEl.appendChild(b);
      }

      vehListEl.innerHTML = '';
      const filtered = vehicles.filter((v) => getVehicleCategory(v) === activeCat);
      for (const v of filtered) {
        const row = document.createElement('div');
        row.className = 'phone-list-item';
        row.style.padding = '5px 7px';
        const isCurrent = v.id === currentId;
        row.innerHTML = `<span style="font-size:11px;"><strong>${v.emoji} ${v.name}</strong></span><button class="phone-action-btn" type="button" style="font-size:10px;padding:4px 8px;${isCurrent ? 'background:#22c55e;color:#052e16;' : 'background:#0ea5a4;color:#fff;'}">${isCurrent ? 'Active' : 'Drive'}</button>`;
        row.querySelector('button').addEventListener('click', () => {
          spawnVehicleById?.(v.id, true);
          ctx.refreshApp('garage');
        });
        vehListEl.appendChild(row);
      }
    };
    renderSwitcher();
  }
}
