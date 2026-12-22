// File: js/phone/swipe-pages.js
export function initSwipePages(apps, onOpenApp) {
  const pages = document.getElementById('phone-pages');
  const dot1 = document.getElementById('dot-page-1');
  const dot2 = document.getElementById('dot-page-2');
  const grid = document.getElementById('phone-app-grid');

  if (grid) {
    grid.innerHTML = '';
    for (const app of apps) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'app-tile';
      btn.innerHTML = `<span class="app-tile-icon">${app.icon}</span><span>${app.label}</span>`;
      btn.addEventListener('click', () => onOpenApp(app.id));
      grid.appendChild(btn);
    }
  }

  function showPage(page) {
    if (!pages) return;
    pages.classList.toggle('show-page-2', page === 2);
    dot1?.classList.toggle('active', page === 1);
    dot2?.classList.toggle('active', page === 2);
  }

  dot1?.addEventListener('click', () => showPage(1));
  dot2?.addEventListener('click', () => showPage(2));

  let startX = null;
  pages?.addEventListener('pointerdown', (e) => { startX = e.clientX; });
  pages?.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (dx < -40) showPage(2);
    if (dx > 40) showPage(1);
    startX = null;
  });

  return { showPage };
}
