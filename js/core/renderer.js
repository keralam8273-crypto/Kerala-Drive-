// File: js/core/renderer.js
import * as THREE from 'three';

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

export function createRenderer(container) {
  const isSoftwareGl = detectSoftwareWebGL();
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x8ec5e8);
  scene.fog = new THREE.FogExp2(0x9ecbe8, 0.0024);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.BasicShadowMap;
  renderer.autoClear = false;

  // Load RoomEnvironment safely so addon failure never blocks boot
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

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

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
