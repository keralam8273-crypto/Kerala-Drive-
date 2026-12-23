// File: js/core/controllers/gear-shifter.js
// Single compact transparent Gear Icon showing active gear (P / R / N / D1..D5)
// Tap pops out translucent pill menu (P, R, N, D); selecting collapses back automatically.
// D is ALWAYS selectable after R.
const GEARS = ['P', 'R', 'N', 'D'];

export function createGearShifter(initialGear = 'D', onChange = null) {
  let current = GEARS.includes(initialGear) ? initialGear : 'D';
  let lastLabel = current;

  const wrap = document.createElement('div');
  wrap.className = 'hud-gear-wrap';

  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'ghost-btn ghost-icon-sm hud-gear-btn';
  toggleBtn.setAttribute('aria-label', 'Gear Selector');
  toggleBtn.title = 'Gear (P / R / N / D)';
  toggleBtn.textContent = current;

  const menu = document.createElement('div');
  menu.className = 'hud-gear-menu hidden';

  const buttons = {};
  for (const g of GEARS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'hud-gear-pill';
    b.dataset.gear = g;
    b.textContent = g;
    b.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setGear(g);
      menu.classList.add('hidden');
      onChange?.(g);
    });
    buttons[g] = b;
    menu.appendChild(b);
  }

  function syncActive(labelOverride = null) {
    const nextLbl = labelOverride || current;
    if (nextLbl !== lastLabel) {
      toggleBtn.textContent = nextLbl;
      lastLabel = nextLbl;
    }
    toggleBtn.classList.toggle('is-reverse', current === 'R');
    toggleBtn.classList.toggle('is-park', current === 'P');
    for (const g of GEARS) {
      buttons[g].classList.toggle('active', g === current);
    }
  }

  function setGear(g) {
    if (!GEARS.includes(g)) return;
    current = g;
    syncActive(g === 'D' ? 'D1' : g);
  }

  function setDriveSpeedKmh(speedKmh) {
    if (current !== 'D') return;
    const s = Math.max(0, Number(speedKmh) || 0);
    const ratio = s < 22 ? 'D1' : s < 48 ? 'D2' : s < 78 ? 'D3' : s < 112 ? 'D4' : 'D5';
    syncActive(ratio);
  }

  toggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    menu.classList.toggle('hidden');
  });

  const onOutside = (e) => {
    if (!wrap.contains(e.target)) menu.classList.add('hidden');
  };
  document.addEventListener('click', onOutside);

  wrap.appendChild(menu);
  wrap.appendChild(toggleBtn);
  syncActive(current === 'D' ? 'D1' : current);

  return {
    el: wrap,
    setGear,
    setDriveSpeedKmh,
    getGear: () => current,
    destroy: () => {
      document.removeEventListener('click', onOutside);
      wrap.remove();
    },
  };
}
