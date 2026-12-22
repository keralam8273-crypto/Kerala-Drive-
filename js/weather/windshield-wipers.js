// File: js/weather/windshield-wipers.js
// Adds subtle animated wiper sweep overlay in Hood view when wipers are active
export function createWindshieldWipers() {
  let active = false;
  let angle = 0;

  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:12;display:none;overflow:hidden;';
  el.innerHTML = `
    <div id="wiper-left" style="position:absolute;bottom:-10px;left:28%;width:5px;height:44vh;background:#0a0d12;transform-origin:bottom center;border-radius:3px;"></div>
    <div id="wiper-right" style="position:absolute;bottom:-10px;left:62%;width:5px;height:44vh;background:#0a0d12;transform-origin:bottom center;border-radius:3px;"></div>
  `;
  document.body.appendChild(el);
  const wLeft = el.querySelector('#wiper-left');
  const wRight = el.querySelector('#wiper-right');

  function setActive(v) {
    active = !!v;
  }

  function update(isHoodCam, dt) {
    el.style.display = active && isHoodCam ? 'block' : 'none';
    if (!active || !isHoodCam) return;
    angle += dt * 4.4;
    const deg = Math.sin(angle) * 52 - 14;
    wLeft.style.transform = `rotate(${deg}deg)`;
    wRight.style.transform = `rotate(${deg}deg)`;
  }

  return { setActive, toggle: () => { active = !active; return active; }, isActive: () => active, update };
}
