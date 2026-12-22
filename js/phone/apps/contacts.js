// File: js/phone/apps/contacts.js
// STRICTLY vehicle names ONLY with emoji profile avatars — NO human names
export function renderContactsApp(container, ctx) {
  const { vehicles, startVehicleCall } = ctx;
  const search = document.createElement('input');
  search.type = 'text';
  search.placeholder = 'Search vehicles (e.g. KSRTC, Vande)…';
  search.style.cssText = 'width:100%;padding:7px 10px;border-radius:7px;border:1px solid rgba(255,255,255,0.16);background:#16222c;color:#fff;margin-bottom:10px;font-size:12px;';
  container.appendChild(search);

  const list = document.createElement('div');
  container.appendChild(list);

  function renderList(filter = '') {
    list.innerHTML = '';
    const q = filter.toLowerCase();
    for (const v of vehicles) {
      if (q && !v.name.toLowerCase().includes(q)) continue;
      const row = document.createElement('div');
      row.className = 'phone-list-item';
      row.innerHTML = `<div><strong>${v.emoji} ${v.name}</strong><small>${v.number} · ${v.maxSpeedKmh} km/h</small></div><button class="phone-action-btn" type="button">Call</button>`;
      row.querySelector('button').addEventListener('click', () => startVehicleCall(v));
      list.appendChild(row);
    }
  }

  search.addEventListener('input', () => renderList(search.value));
  renderList();
}
