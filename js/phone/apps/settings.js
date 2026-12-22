// File: js/phone/apps/settings.js
// Collapsible accordion Settings App: all categories collapsed by default for clean phone UX
export function renderSettingsApp(container, ctx) {
  const trafficDensity = ctx.getTrafficDensity ? ctx.getTrafficDensity() : 'moderate';
  const controlMode = ctx.getControlMode ? ctx.getControlMode() : 'wheel';
  const steerSide = ctx.getSteerSide ? ctx.getSteerSide() : 'left';
  const drivingSide = ctx.getDrivingSide ? ctx.getDrivingSide() : 'left';
  const camMode = ctx.getCameraMode ? ctx.getCameraMode() : 'chase';
  const autoMode = ctx.getAutoDriveMode ? ctx.getAutoDriveMode() : 'off';
  const beepOn = ctx.getSensorBeepEnabled ? ctx.getSensorBeepEnabled() : false;
  const masterSoundOn = ctx.getMasterSoundEnabled ? ctx.getMasterSoundEnabled() : true;
  const wheelSize = ctx.getWheelSize ? ctx.getWheelSize() : 'large';
  const revCamOn = ctx.getReverseCameraEnabled ? ctx.getReverseCameraEnabled() : true;
  const orbitFollow = ctx.getOrbitFollow ? ctx.getOrbitFollow() : true;

  container.innerHTML = `
    <details class="set-acc">
      <summary>🎮 Controls &amp; Steering</summary>
      <div class="set-acc-body">
        <div class="phone-field">
          <label><span>Control Method</span></label>
          <select id="set-control-mode">
            <option value="wheel" ${controlMode === 'wheel' ? 'selected' : ''}>Steering Wheel (Default)</option>
            <option value="tilt" ${controlMode === 'tilt' ? 'selected' : ''}>Tilt-to-Steer (Gyroscope)</option>
            <option value="swipe" ${controlMode === 'swipe' ? 'selected' : ''}>Swipe Steering</option>
            <option value="arrows" ${controlMode === 'arrows' ? 'selected' : ''}>Arrow Buttons</option>
            <option value="keyboard" ${controlMode === 'keyboard' ? 'selected' : ''}>Keyboard-Only (PC Clean)</option>
          </select>
        </div>
        <div id="set-tilt-note" style="font-size:10px;color:#94a3b8;margin:-4px 0 8px;">${controlMode === 'tilt' ? 'Gyro active: horizon gently counters phone tilt.' : 'Camera stays strictly level (zero roll).'}</div>

        <div class="phone-field">
          <label><span>Steering Side</span></label>
          <select id="set-steer-side">
            <option value="left" ${steerSide === 'left' ? 'selected' : ''}>Left Side of Screen</option>
            <option value="right" ${steerSide === 'right' ? 'selected' : ''}>Right Side of Screen</option>
          </select>
        </div>

        <div class="phone-field">
          <label><span>Steering Wheel Size</span></label>
          <select id="set-wheel-size">
            <option value="small" ${wheelSize === 'small' ? 'selected' : ''}>Small (132px)</option>
            <option value="medium" ${wheelSize === 'medium' ? 'selected' : ''}>Medium (164px)</option>
            <option value="large" ${wheelSize === 'large' ? 'selected' : ''}>Large (184px · Default)</option>
            <option value="xl" ${wheelSize === 'xl' ? 'selected' : ''}>Extra Large (216px)</option>
          </select>
        </div>

        <div class="phone-field">
          <label><span>Camera Angle</span></label>
          <select id="set-cam-mode">
            <option value="chase" ${camMode === 'chase' ? 'selected' : ''}>Chase (Level)</option>
            <option value="hood" ${camMode === 'hood' ? 'selected' : ''}>Hood / Bonnet</option>
            <option value="orbit" ${camMode === 'orbit' ? 'selected' : ''}>Orbit</option>
            <option value="360" ${camMode === '360' ? 'selected' : ''}>360° Free</option>
          </select>
        </div>

        <div class="phone-field">
          <label style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;">
            <span>Smooth Reverse Camera</span>
            <input id="set-rev-cam" type="checkbox" ${revCamOn ? 'checked' : ''} style="width:18px;height:18px;accent-color:#f59e0b;" />
          </label>
        </div>

        <div class="phone-field">
          <label style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;">
            <span>Orbit Auto-Follow</span>
            <input id="set-orbit-follow" type="checkbox" ${orbitFollow ? 'checked' : ''} style="width:18px;height:18px;accent-color:#f59e0b;" />
          </label>
        </div>
      </div>
    </details>

    <details class="set-acc">
      <summary>🚦 Traffic &amp; AI</summary>
      <div class="set-acc-body">
        <div class="phone-field">
          <label><span>Driving Lane Side</span></label>
          <select id="set-driving-side">
            <option value="left" ${drivingSide === 'left' ? 'selected' : ''}>Left-Hand (Kerala / India)</option>
            <option value="right" ${drivingSide === 'right' ? 'selected' : ''}>Right-Hand Traffic</option>
          </select>
        </div>

        <div class="phone-field">
          <label><span>Traffic Density</span></label>
          <select id="set-traffic-density">
            <option value="off" ${trafficDensity === 'off' || trafficDensity === 'empty' ? 'selected' : ''}>Off / Empty (0)</option>
            <option value="light" ${trafficDensity === 'light' || trafficDensity === 'low' ? 'selected' : ''}>Light (3)</option>
            <option value="moderate" ${trafficDensity === 'moderate' || trafficDensity === 'medium' ? 'selected' : ''}>Moderate (7)</option>
            <option value="busy" ${trafficDensity === 'busy' ? 'selected' : ''}>Busy (11)</option>
            <option value="heavy" ${trafficDensity === 'heavy' ? 'selected' : ''}>Heavy (14)</option>
          </select>
        </div>

        <div class="phone-field">
          <label><span>Auto-Drive Mode</span></label>
          <select id="set-auto-mode">
            <option value="off" ${autoMode === 'off' ? 'selected' : ''}>Manual</option>
            <option value="scenic" ${autoMode === 'scenic' ? 'selected' : ''}>Scenic Auto</option>
            <option value="normal" ${autoMode === 'normal' ? 'selected' : ''}>Normal Auto</option>
            <option value="sports" ${autoMode === 'sports' ? 'selected' : ''}>Sports Auto</option>
          </select>
        </div>
      </div>
    </details>

    <details class="set-acc">
      <summary>🌄 Display &amp; World</summary>
      <div class="set-acc-body">
        <div class="phone-field">
          <label><span>Road Layout Mode</span></label>
          <select id="set-road-mode">
            <option value="straight" ${ctx.getRoadMode() === 'straight' ? 'selected' : ''}>Straight Road</option>
            <option value="curved" ${ctx.getRoadMode() === 'curved' ? 'selected' : ''}>Curved Procedural</option>
          </select>
        </div>

        <div class="phone-field">
          <label><span>Biome</span></label>
          <select id="set-biome-select">
            ${(ctx.biomes || []).map((b) => `<option value="${b.id}" ${b.id === ctx.getBiomeId?.() ? 'selected' : ''}>${b.shortName}</option>`).join('')}
          </select>
        </div>

        <div class="phone-field">
          <label><span>Highway / Road</span></label>
          <select id="set-road-preset">
            ${(ctx.roadPresets || []).map((r) => `<option value="${r.id}" ${r.id === ctx.getRoadPresetId?.() ? 'selected' : ''}>${r.code} · ${r.name.split('·')[1] || r.type}</option>`).join('')}
          </select>
        </div>

        <div class="phone-field">
          <label><span>Time of Day</span><span id="set-hour-val">${Math.floor(ctx.dayNight.getHour())}:00</span></label>
          <input id="set-hour" type="range" min="0" max="23.9" step="0.5" value="${ctx.dayNight.getHour()}" />
        </div>

        <div class="phone-field">
          <label><span>Day/Night Speed</span><span id="set-timescale-val">${ctx.getTimeScale().toFixed(1)}x</span></label>
          <input id="set-timescale" type="range" min="0" max="4" step="0.5" value="${ctx.getTimeScale()}" />
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;">
          <button id="set-lights-btn" class="phone-action-btn" type="button">💡 Lights</button>
          <button id="set-wipers-btn" class="phone-action-btn" type="button">🌧 Wipers</button>
        </div>
      </div>
    </details>

    <details class="set-acc">
      <summary>🔊 Audio</summary>
      <div class="set-acc-body">
        <div class="phone-field">
          <label style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;">
            <span>Master Sound</span>
            <input id="set-master-sound" type="checkbox" ${masterSoundOn ? 'checked' : ''} style="width:18px;height:18px;accent-color:#f59e0b;" />
          </label>
        </div>
        <div class="phone-field">
          <label style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;">
            <span>Proximity Sensor Beep</span>
            <input id="set-sensor-beep" type="checkbox" ${beepOn ? 'checked' : ''} style="width:18px;height:18px;accent-color:#f59e0b;" />
          </label>
        </div>
        <button id="set-open-audio" class="phone-action-btn" style="width:100%;padding:8px;" type="button">Open Audio Mixer</button>
      </div>
    </details>

    <details class="set-acc">
      <summary>🛠️ Game &amp; Session</summary>
      <div class="set-acc-body">
        <button id="set-refuel-btn" class="phone-action-btn" style="width:100%;padding:8px;" type="button">Refuel / Charge (100%)</button>
        <button id="set-pause-btn" class="phone-action-btn" style="width:100%;padding:8px;margin-top:6px;background:#334155;color:#fff;" type="button">⏸ Pause / Start Menu</button>
        <button id="set-diag-btn" class="phone-action-btn" style="width:100%;padding:8px;margin-top:6px;background:#1e293b;color:#cbd5e1;" type="button">Diagnostics &amp; Reset Cache</button>
      </div>
    </details>
  `;

  container.querySelector('#set-control-mode').addEventListener('change', async (e) => {
    const res = await ctx.setControlMode?.(e.target.value);
    const note = container.querySelector('#set-tilt-note');
    if (note) {
      if (res && res.ok === false) {
        note.textContent = res.reason || 'Tilt not available on this device.';
        e.target.value = 'wheel';
      } else {
        note.textContent = e.target.value === 'tilt'
          ? 'Gyro active: horizon gently counters phone tilt.'
          : 'Camera stays strictly level (zero roll).';
      }
    }
  });
  container.querySelector('#set-steer-side').addEventListener('change', (e) => ctx.setSteerSide?.(e.target.value));
  container.querySelector('#set-wheel-size').addEventListener('change', (e) => ctx.setWheelSize?.(e.target.value));
  container.querySelector('#set-driving-side').addEventListener('change', (e) => ctx.setDrivingSide?.(e.target.value));
  container.querySelector('#set-traffic-density').addEventListener('change', (e) => ctx.setTrafficDensity?.(e.target.value));
  container.querySelector('#set-cam-mode').addEventListener('change', (e) => ctx.setCameraMode?.(e.target.value));
  container.querySelector('#set-rev-cam')?.addEventListener('change', (e) => ctx.setReverseCameraEnabled?.(e.target.checked));
  container.querySelector('#set-orbit-follow')?.addEventListener('change', (e) => ctx.setOrbitFollow?.(e.target.checked));
  container.querySelector('#set-auto-mode').addEventListener('change', (e) => ctx.setAutoDriveMode?.(e.target.value));
  container.querySelector('#set-road-mode').addEventListener('change', (e) => ctx.setRoadMode(e.target.value));
  container.querySelector('#set-biome-select').addEventListener('change', (e) => ctx.setBiomeById?.(e.target.value));
  container.querySelector('#set-road-preset').addEventListener('change', (e) => ctx.setRoadPresetById?.(e.target.value));
  container.querySelector('#set-hour').addEventListener('input', (e) => {
    const h = Number(e.target.value);
    ctx.dayNight.setHour(h);
    container.querySelector('#set-hour-val').textContent = `${Math.floor(h)}:00`;
  });
  container.querySelector('#set-timescale').addEventListener('input', (e) => {
    const s = Number(e.target.value);
    ctx.setTimeScale(s);
    container.querySelector('#set-timescale-val').textContent = `${s.toFixed(1)}x`;
  });
  container.querySelector('#set-master-sound').addEventListener('change', (e) => ctx.setMasterSoundEnabled?.(e.target.checked));
  container.querySelector('#set-sensor-beep').addEventListener('change', (e) => ctx.setSensorBeepEnabled?.(e.target.checked));
  container.querySelector('#set-open-audio').addEventListener('click', () => ctx.openAudioApp?.());
  container.querySelector('#set-lights-btn').addEventListener('click', () => ctx.toggleLights?.());
  container.querySelector('#set-wipers-btn').addEventListener('click', () => ctx.toggleWipers?.());
  container.querySelector('#set-refuel-btn').addEventListener('click', () => ctx.refuelVehicle());
  container.querySelector('#set-pause-btn').addEventListener('click', () => ctx.openPauseMenu?.());
  container.querySelector('#set-diag-btn').addEventListener('click', () => ctx.openDiagnostics?.());
}
