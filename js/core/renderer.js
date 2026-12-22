// File: js/core/renderer.js
import * as THREE from 'three';
import { recordQuickError } from '../diagnostics/startup-reset.js';

export function detectSoftwareWebGL() {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createRenderer(container, opts = {}) {
  const safeMode = !!opts.safeMode;
  const isSoftwareGl = detectSoftwareWebGL();
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x8ec5e8);
  scene.fog = new THREE.FogExp2(0x9ecbe8, 0.0024);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl && !safeMode,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
  } catch (err) {
    recordQuickError(`WebGL init failed: ${err?.message || err}`);
    if (container) {
      container.innerHTML = `<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;background:#0d1518;color:#f8fafc;text-align:center;font-family:system-ui,sans-serif;">
        <div style="max-width:360px;">
          <h2 style="margin:0 0 8px;font-size:18px;">3D Graphics Unavailable</h2>
          <p style="margin:0;color:#cbd5e1;font-size:13px;line-height:1.5;">Tap the ⚙️ icon at the top right to try Safe Mode Reload or Reset &amp; Clear Cache.</p>
        </div>
      </div>`;
    }
    throw err;
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.setPixelRatio(isSoftwareGl || safeMode ? 1 : Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = !isSoftwareGl && !safeMode;
  renderer.shadowMap.type = THREE.BasicShadowMap;
  renderer.autoClear = false;

  // Load RoomEnvironment safely so addon failure never blocks boot
  if (!safeMode) {
    import('three/addons/environments/RoomEnvironment.js')
    .then(({ RoomEnvironment }) => {
      try {
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = envTex;
        pmrem.dispose();
      } catch {
        // Fallback silently to direct hemisphere + key lighting
      }
    })
      .catch(() => {
        // Optional addon unavailable; scene remains brightly lit via Hemisphere + Directional lights
      });
  }

  if (container) {
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
  }

  const camera = new THREE.PerspectiveCamera(
    62,
    window.innerWidth / Math.max(1, window.innerHeight),
    0.25,
    900
  );

  let contextLost = false;
  let onContextLostCb = null;

  renderer.domElement.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    contextLost = true;
    onContextLostCb?.(e);
  });
  renderer.domElement.addEventListener('webglcontextrestored', () => {
    contextLost = false;
  });

  function resize() {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', resize);

  function afterDraw(cb) {
    try {
      const gl = renderer.getContext();
      if (!gl || typeof gl.fenceSync !== 'function') {
        return window.setTimeout(cb, 80);
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      let timer = 0;
      const poll = () => {
        if (contextLost) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          timer = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          timer = window.setTimeout(cb, 80);
        }
      };
      timer = window.setTimeout(poll, 5);
      return timer;
    } catch {
      return window.setTimeout(cb, 80);
    }
  }

  return {
    scene,
    renderer,
    camera,
    isSoftwareGl,
    isContextLost: () => contextLost,
    setOnContextLost: (fn) => { onContextLostCb = fn; },
    resize,
    afterDraw,
  };
}
