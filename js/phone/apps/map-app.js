// File: js/phone/apps/map-app.js
export function renderMapApp(container, ctx) {
  container.innerHTML = `<button id="map-app-open" class="phone-action-btn" style="width:100%;padding:10px;margin-bottom:12px;" type="button">Open Full World Map</button>`;
  container.querySelector('#map-app-open').addEventListener('click', () => ctx.openFullMap());

  const addPin = document.createElement('button');
  addPin.type = 'button';
  addPin.className = 'phone-action-btn';
  addPin.style.cssText = 'width:100%;padding:9px;margin-bottom:12px;background:#0ea5a4;color:#fff;';
  addPin.textContent = 'Bookmark Current Location';
  addPin.addEventListener('click', () => {
    ctx.addCurrentBookmark();
    ctx.refreshApp('map');
  });
  container.appendChild(addPin);

  for (const pin of ctx.bookmarks.getAll()) {
    const row = document.createElement('div');
    row.className = 'phone-list-item';
    row.innerHTML = `<div><strong>📍 ${pin.label}</strong><small>${pin.biomeId}</small></div><button class="phone-action-btn" type="button">Travel</button>`;
    row.querySelector('button').addEventListener('click', () => ctx.fastTravelTo(pin.x, pin.z, pin.biomeId));
    container.appendChild(row);
  }
}
