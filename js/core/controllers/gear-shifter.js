// File: js/core/controllers/gear-shifter.js
// Single compact transparent Gear Icon showing active gear (D / R / N / P)
// Tap pops out translucent pill menu (P, R, N, D); selecting collapses back automatically
const GEARS = ['P', 'R', 'N', 'D'];

export function createGearShifter(initialGear = 'D', onChange = null) {
  let current = GEARS.includes(initialGear) ? initialGear : 'D';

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

  function syncActive() {
    toggleBtn.textContent = current;
    toggleBtn.classList.toggle('is-reverse', current === 'R');
    toggleBtn.classList.toggle('is-park', current === 'P');
    for (const g of GEARS) {
      buttons[g].classList.toggle('active', g === current);
    }
  }

  function setGear(g) {
    if (!GEARS.includes(g)) return;
    current = g;
    syncActive();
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
  syncActive();

  return {
    el: wrap,
    setGear,
    getGear: () => current,
    destroy: () => {
      document.removeEventListener('click', onOutside);
      wrap.remove();
    },
  };
}
