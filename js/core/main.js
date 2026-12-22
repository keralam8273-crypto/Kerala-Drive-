// File: js/core/main.js
// Central orchestrator for Kerala Roads 3D (Zero-Build Native ES Modules)
import * as THREE from 'three';
import { createRenderer } from './renderer.js';
import { createLighting } from './lighting.js';
import { updateHoodCamera } from './camera-hood.js';
import { updateChaseCamera } from './camera-chase.js';
import { createOrbitCameraState, updateOrbitCamera } from './camera-orbit.js';
import { createRearViewMirror } from './camera-rear-view.js';
import { createReverseCamera } from './camera-reverse.js';
import { createCamera360State, attachCamera360Controls, updateCamera360 } from './camera-360.js';
import { createKeyboardControls } from './controls-keyboard.js';
import { createTouchControls } from './controls-touch.js';
import { createChunkPool } from './chunk-pool.js';
import { createRoadTexture } from './procedural-loader.js';
import { createWorldTransitions } from './world-transitions.js';

// Sensors
import { checkFrontProximity } from '../sensors/proximity-front.js';
import { checkSideProximity } from '../sensors/proximity-side.js';
import { checkRearProximity } from '../sensors/proximity-rear.js';
import { createSensorBeepAudio } from '../sensors/sensor-beep-audio.js';

// Audio
import { createAudioManager } from '../audio/audio-manager.js';
import { createEngineAudio } from '../audio/engine.js';
import { createHornAudio } from '../audio/horns.js';
import { createCrossingBellAudio } from '../audio/crossing-bell.js';
import { createRainSound } from '../audio/rain-sound.js';
import { createWaveSound } from '../audio/wave-sound.js';
import { createWindSound } from '../audio/wind-sound.js';
import { createVocalHumming } from '../audio/vocal-humming.js';

// Weather
import { createDayNightCycle } from '../weather/day-night.js';
import { createMonsoonRain } from '../weather/monsoon-rain.js';
import { updateWetRoadReflections } from '../weather/wet-road-reflections.js';
import { createWindshieldWipers } from '../weather/windshield-wipers.js';
import { createFogController } from '../weather/fog.js';
import { createSnowSystem } from '../weather/snow.js';
import { createWindSystem } from '../weather/wind.js';

// Vehicle core, Auto-Drive & Mods
import { createVehicleState, stepVehiclePhysics } from '../vehicles/base-physics.js';
import { computeScenicAutoDrive } from '../vehicles/auto-drive/autodrive-scenic.js';
import { computeNormalAutoDrive } from '../vehicles/auto-drive/autodrive-normal.js';
import { computeSportsAutoDrive } from '../vehicles/auto-drive/autodrive-sports.js';
import { applyPaintMod } from '../vehicles/mods/mod-paint.js';
import { applyPlateMod } from '../vehicles/mods/mod-plates.js';
import { applyRimMod } from '../vehicles/mods/mod-rims.js';
import { getTireGrip } from '../vehicles/mods/mod-tires.js';
import { applySuspensionMod } from '../vehicles/mods/mod-suspension.js';
import { applyLightsMod } from '../vehicles/mods/mod-lights.js';
import { applyAccessoryMod } from '../vehicles/mods/mod-accessories.js';
import { applyDashboardTheme } from '../vehicles/mods/mod-dashboard.js';
import { createTuningState, applyTuning } from '../vehicles/mods/mod-tuning.js';

// Vehicles Roster (all with solid black tinted windows)
import * as vCar from '../vehicles/car.js';
import * as vSuv from '../vehicles/suv-jeep.js';
import * as vAuto from '../vehicles/auto-rickshaw.js';
import * as vTruck from '../vehicles/truck.js';
import * as vAmbulance from '../vehicles/ambulance.js';
import * as vPolice from '../vehicles/police-cruiser.js';
import * as vTractor from '../vehicles/tractor.js';
import * as vRoller from '../vehicles/road-roller.js';
import * as vVanity from '../vehicles/vanity-van.js';
import * as vScooter from '../vehicles/electric-scooter.js';
import * as vShip from '../vehicles/ship.js';
import * as vSpeedboat from '../vehicles/speedboat.js';
import * as vRoro from '../vehicles/roro-ferry.js';

// KSRTC Bus Sub-types
import * as bOrd from '../vehicles/buses/ksrtc-ordinary.js';
import * as bTown from '../vehicles/buses/ksrtc-town-to-town.js';
import * as bFP from '../vehicles/buses/ksrtc-fast-passenger.js';
import * as bLSFP from '../vehicles/buses/ksrtc-limited-stop.js';
import * as bSF from '../vehicles/buses/ksrtc-super-fast.js';
import * as bSE from '../vehicles/buses/ksrtc-super-express.js';
import * as bMinnal from '../vehicles/buses/ksrtc-minnal.js';
import * as bSwift from '../vehicles/buses/ksrtc-swift.js';
import * as bGrama from '../vehicles/buses/ksrtc-gramavandi.js';
import * as bBypass from '../vehicles/buses/ksrtc-bypass-rider.js';
import * as bDouble from '../vehicles/buses/double-decker-bus.js';

// Trains
import * as tReg from '../vehicles/trains/train-regular.js';
import * as tCargo from '../vehicles/trains/cargo-train.js';
import * as tMetro from '../vehicles/trains/metro-train.js';
import * as tVBBlue from '../vehicles/trains/vande-bharat-blue.js';
import * as tVBSaffron from '../vehicles/trains/vande-bharat-saffron.js';

// Biomes
import { BIOME as biVillage } from '../biomes/kerala-village.js';
import { BIOME as biTown } from '../biomes/urban-town.js';
import { BIOME as biMega } from '../biomes/mega-city.js';
import { BIOME as biHill } from '../biomes/hill-station.js';
import { BIOME as biSea } from '../biomes/sea-side.js';
import { BIOME as biBackwater } from '../biomes/backwater-village.js';
import { BIOME as biHarbour } from '../biomes/harbour.js';
import { BIOME as biDam } from '../biomes/dam-reservoir.js';
import { BIOME as biQuarry } from '../biomes/quarry.js';
import { BIOME as biHeritage } from '../biomes/heritage-zone.js';
import { BIOME as biIndustrial } from '../biomes/industrial-area.js';
import { BIOME as biFarm } from '../biomes/farmland.js';
import { BIOME as biChinatown } from '../biomes/chinatown.js';
import { BIOME as biDesert } from '../biomes/desert.js';
import { BIOME as biSnow } from '../biomes/snow-mountains.js';
import { BIOME as biForest } from '../biomes/dense-forest.js';

// Road Presets
import { ROAD_PRESET as rNH66 } from '../roads/nh/nh-66.js';
import { ROAD_PRESET as rNH544 } from '../roads/nh/nh-544.js';
import { ROAD_PRESET as rNH85 } from '../roads/nh/nh-85.js';
import { ROAD_PRESET as rNH744 } from '../roads/nh/nh-744.js';
import { ROAD_PRESET as rNH766 } from '../roads/nh/nh-766.js';
import { ROAD_PRESET as rNH183 } from '../roads/nh/nh-183.js';
import { ROAD_PRESET as rNH966 } from '../roads/nh/nh-966.js';
import { ROAD_PRESET as rSH1 } from '../roads/sh/sh-1.js';
import { ROAD_PRESET as rSH8 } from '../roads/sh/sh-8.js';
import { ROAD_PRESET as rSH11 } from '../roads/sh/sh-11.js';
import { ROAD_PRESET as rSH16 } from '../roads/sh/sh-16.js';

import { getStraightRoadCenterX, getStraightRoadHeading } from '../roads/straight-road.js';
import { getCurvedRoadCenterX, getCurvedRoadHeading } from '../roads/curved-road.js';
import { buildSportsTrackDetour } from '../roads/sports-track.js';
import { buildJunction3Way } from '../roads/junction-3way.js';
import { buildJunction4Way } from '../roads/junction-4way.js';
import { buildServiceRoad } from '../roads/service-road.js';
import { buildExitRamp } from '../roads/exit-ramp.js';
import { buildDirtTrack } from '../roads/dirt-track.js';
import { buildTollBooth } from '../roads/toll-booth.js';
import { buildOverbridge } from '../roads/overbridge.js';
import { buildUnderpass } from '../roads/underpass.js';
import { buildTunnel } from '../roads/tunnel.js';
import { buildLevelCrossing } from '../roads/level-crossing.js';
import { buildFerryCrossing } from '../roads/ferry-crossing.js';

// Props & Flags
import { buildCompoundWall } from '../roads/props/compound-wall.js';
import { buildFence } from '../roads/props/fence.js';
import { buildGuardRail } from '../roads/props/guard-rail.js';
import { buildSpeedBreaker } from '../roads/props/speed-breaker.js';
import { buildMilestone } from '../roads/props/milestone.js';
import { buildWelcomeArch } from '../roads/props/welcome-arch.js';
import { buildBarricade } from '../roads/props/barricade.js';
import { buildFlagStand } from '../roads/props/flag-stand.js';
import { buildNoticeBoard } from '../roads/props/notice-board.js';

import { buildFlagMesh as fSamastha } from '../roads/props/flags/flag-samastha.js';
import { buildFlagMesh as fSkssf } from '../roads/props/flags/flag-skssf.js';
import { buildFlagMesh as fSksbv } from '../roads/props/flags/flag-sksbv.js';
import { buildFlagMesh as fSys } from '../roads/props/flags/flag-sys.js';
import { buildFlagMesh as fCpim } from '../roads/props/flags/flag-cpim.js';
import { buildFlagMesh as fInc } from '../roads/props/flags/flag-inc.js';
import { buildFlagMesh as fIuml } from '../roads/props/flags/flag-iuml.js';
import { buildFlagMesh as fBjp } from '../roads/props/flags/flag-bjp.js';
import { buildFlagMesh as fCpi } from '../roads/props/flags/flag-cpi.js';
import { buildFlagMesh as fDyfi } from '../roads/props/flags/flag-dyfi.js';
import { buildFlagMesh as fYc } from '../roads/props/flags/flag-youth-congress.js';

// Buildings
import { buildShop2Floor } from '../buildings/shop-2floor.js';
import { buildCommercialGlass } from '../buildings/commercial-glass.js';
import { buildSchool } from '../buildings/school.js';
import { buildMadrasa } from '../buildings/madrasa.js';
import { buildMosque } from '../buildings/mosque.js';
import { buildTemple } from '../buildings/temple.js';
import { buildChurch } from '../buildings/church.js';
import { buildRationShop } from '../buildings/ration-shop.js';
import { buildPoliceStation } from '../buildings/police-station.js';
import { buildHospital } from '../buildings/hospital.js';
import { buildAirport } from '../buildings/airport.js';
import { buildBusStand } from '../buildings/bus-stand.js';
import { buildBusStop } from '../buildings/bus-stop.js';
import { buildAutoStand } from '../buildings/auto-stand.js';
import { buildTaxiStand } from '../buildings/taxi-stand.js';
import { buildRailwayStation } from '../buildings/railway-station.js';
import { buildAmritBharatStation } from '../buildings/railway-amrit-bharat.js';
import { buildFuelStation } from '../buildings/fuel-station.js';
import { buildEvCharger } from '../buildings/ev-charger.js';
import { buildWeighbridge } from '../buildings/weighbridge.js';
import { buildNalukettu } from '../buildings/nalukettu.js';
import { buildLighthouse } from '../buildings/lighthouse.js';
import { buildOrgUnitOffice } from '../buildings/org-unit-office.js';
import { buildOrgDistrictHq } from '../buildings/org-district-hq.js';
import { buildPartyOffice } from '../buildings/party-office.js';

// Phone & Apps
import { createPhoneFrame } from '../phone/phone-frame.js';
import { createStatusBar } from '../phone/status-bar.js';
import { initSwipePages } from '../phone/swipe-pages.js';
import { createNotificationBanner } from '../phone/notification-banner.js';
import { renderCallApp } from '../phone/apps/call.js';
import { renderMessagesApp } from '../phone/apps/messages.js';
import { renderContactsApp } from '../phone/apps/contacts.js';
import { renderSettingsApp } from '../phone/apps/settings.js';
import { renderMapApp } from '../phone/apps/map-app.js';
import { renderGarageApp } from '../phone/apps/garage-app.js';
import { renderWeatherApp } from '../phone/apps/weather-app.js';
import { renderAudioApp } from '../phone/apps/audio-app.js';
import { renderTripApp } from '../phone/apps/trip-app.js';
import { renderCameraApp } from '../phone/apps/camera-app.js';
import { renderRecoverApp } from '../phone/apps/recover-app.js';

// Map
import { createMinimap } from '../map/minimap.js';
import { createFullMap } from '../map/full-map.js';
import { createBookmarkStore } from '../map/bookmark-pins.js';
import { executeFastTravel } from '../map/fast-travel.js';

// Smart AI NPC Traffic & Marine Traffic
import { createTrafficSpawner } from '../traffic/traffic-spawner.js';
import { createShipTraffic } from '../traffic/ship-traffic.js';

// Menu & Save System
import { GAME_STATES, createStateManager } from '../menu/state-manager.js';
import { saveGameState, loadGameState } from '../menu/save-state.js';
import { createStartScreen } from '../menu/start-screen.js';
import { createPauseMenu } from '../menu/pause-menu.js';
import { executeStartNewGame } from '../menu/start-new-game.js';
import { executeResumeGame } from '../menu/resume-game.js';
import { executeQuitGame } from '../menu/quit-game.js';

// Crash Guard, Lag Monitor & Diagnostics
import { createCrashOverlayUI } from '../diagnostics/crash-overlay-ui.js';
import { installErrorHandler } from '../diagnostics/error-handler.js';
import { createLagMonitor } from '../diagnostics/lag-monitor.js';
import { buildCrashLog } from '../diagnostics/crash-log-builder.js';

const VEHICLE_MODULES = [
  vCar, vSuv, vAuto, vTruck, vAmbulance, vPolice, vTractor, vRoller, vVanity, vScooter,
  bOrd, bTown, bFP, bLSFP, bSF, bSE, bMinnal, bSwift, bGrama, bBypass, bDouble,
  tReg, tCargo, tMetro, tVBBlue, tVBSaffron,
  vShip, vSpeedboat, vRoro,
];

const BIOMES = [
  biVillage, biTown, biMega, biHill, biSea, biBackwater, biHarbour, biDam,
  biQuarry, biHeritage, biIndustrial, biFarm, biChinatown, biDesert, biSnow, biForest,
];

const ROAD_PRESETS = [
  rSH1, rSH8, rSH11, rSH16, rNH66, rNH544, rNH85, rNH744, rNH766, rNH183, rNH966,
];

const FLAG_BUILDERS = [
  fSamastha, fSkssf, fSksbv, fSys, fCpim, fInc, fIuml, fBjp, fCpi, fDyfi, fYc,
];

const BUILDING_BUILDERS = {
  'shop-2floor': buildShop2Floor,
  'commercial-glass': buildCommercialGlass,
  'school': buildSchool,
  'madrasa': buildMadrasa,
  'mosque': buildMosque,
  'temple': buildTemple,
  'church': buildChurch,
  'ration-shop': buildRationShop,
  'police-station': buildPoliceStation,
  'hospital': buildHospital,
  'airport': buildAirport,
  'bus-stand': buildBusStand,
  'bus-stop': buildBusStop,
  'auto-stand': buildAutoStand,
  'taxi-stand': buildTaxiStand,
  'railway-station': buildRailwayStation,
  'railway-amrit-bharat': buildAmritBharatStation,
  'fuel-station': buildFuelStation,
  'ev-charger': buildEvCharger,
  'weighbridge': buildWeighbridge,
  'nalukettu': buildNalukettu,
  'lighthouse': buildLighthouse,
  'org-unit-office': buildOrgUnitOffice,
  'org-district-hq': buildOrgDistrictHq,
  'party-office': buildPartyOffice,
};

// Realistic landmark rotation pool (strictly spaced far apart)
const MAJOR_LANDMARKS = [
  'school', 'madrasa', 'mosque', 'temple', 'church', 'police-station',
  'hospital', 'airport', 'railway-amrit-bharat', 'railway-station',
  'bus-stand', 'org-unit-office', 'org-district-hq', 'party-office',
  'fuel-station', 'ev-charger', 'ration-shop',
];

function createTree(type) {
  const g = new THREE.Group();
  if (type === 'none') return g;
  if (type === 'palm') {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.3, 8.8, 7),
      new THREE.MeshStandardMaterial({ color: 0x7a5534, roughness: 0.92 })
    );
    trunk.position.y = 4.4;
    trunk.rotation.z = (Math.random() - 0.5) * 0.14;
    g.add(trunk);
    const frondMat = new THREE.MeshStandardMaterial({ color: 0x2b7a2c, roughness: 0.78 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.14, 4.4), frondMat);
      frond.position.set(Math.cos(a) * 1.9, 8.7, Math.sin(a) * 1.9);
      frond.rotation.y = -a + Math.PI / 2;
      frond.rotation.x = 0.32;
      g.add(frond);
    }
    return g;
  }
  if (type === 'pine') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 3.2, 6), new THREE.MeshStandardMaterial({ color: 0x5c3a21 }));
    trunk.position.y = 1.6;
    const cone1 = new THREE.Mesh(new THREE.ConeGeometry(2.6, 5.2, 7), new THREE.MeshStandardMaterial({ color: 0x1b4d2b, roughness: 0.9 }));
    cone1.position.y = 4.8;
    const cone2 = new THREE.Mesh(new THREE.ConeGeometry(1.9, 4.2, 7), new THREE.MeshStandardMaterial({ color: 0x236638, roughness: 0.9 }));
    cone2.position.y = 7.4;
    g.add(trunk, cone1, cone2);
    return g;
  }
  if (type === 'cactus') {
    const mat = new THREE.MeshStandardMaterial({ color: 0x3b7a3d, roughness: 0.85 });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 4.2, 8), mat);
    stem.position.y = 2.1;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 1.8, 7), mat);
    arm.position.set(0.65, 2.5, 0);
    arm.rotation.z = -Math.PI / 3;
    g.add(stem, arm);
    return g;
  }
  // Tropical / canopy tree
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 4.4, 7), new THREE.MeshStandardMaterial({ color: 0x5e3c23, roughness: 0.92 }));
  trunk.position.y = 2.2;
  const crown = new THREE.Mesh(
    new THREE.DodecahedronGeometry(type === 'canopy' ? 3.8 : 2.8, 0),
    new THREE.MeshStandardMaterial({ color: type === 'canopy' ? 0x1a5425 : 0x2f7d32, roughness: 0.88 })
  );
  crown.position.y = type === 'canopy' ? 6.6 : 5.4;
  crown.castShadow = true;
  g.add(trunk, crown);
  return g;
}

// ---------- BOOTSTRAP ----------
const rootMount = document.getElementById('game-root');

const engineCtx = createRenderer(rootMount);
const { scene, renderer, camera, isSoftwareGl, afterDraw } = engineCtx;
const lighting = createLighting(scene);
const maxAniso = renderer.capabilities.getMaxAnisotropy();

// Weather & Audio
const dayNight = createDayNightCycle(9.5);
const rainSystem = createMonsoonRain(scene);
const snowSystem = createSnowSystem(scene);
const fogCtrl = createFogController();
const windSystem = createWindSystem();
const wipers = createWindshieldWipers();

const audioManager = createAudioManager();
const engineAudio = createEngineAudio(audioManager);
const hornAudio = createHornAudio(audioManager);
const bellAudio = createCrossingBellAudio(audioManager);
const rainAudio = createRainSound(audioManager);
const waveAudio = createWaveSound(audioManager);
const windAudio = createWindSound(audioManager);
const vocalHumming = createVocalHumming(audioManager);
const sensorBeep = createSensorBeepAudio(audioManager);

// Game State
let currentBiome = BIOMES[0]; // Kerala Village
let currentRoadPreset = ROAD_PRESETS[0]; // SH 1 MC Road
let roadMode = 'curved'; // 'straight' | 'curved'
let sportsModeActive = false;
let lapActive = false;
let lapTime = 0;
let bestLap = null;
let autoDriveMode = 'off'; // 'off' | 'scenic' | 'normal' | 'sports'
let cameraMode = 'chase'; // 'hood' | 'chase' | 'orbit' | '360'
let timeScale = 1.0;
let elapsedSeconds = 0;
let lowFuelAlerted = false;
let activeCall = null;
let arrivedVehicleMod = null;
let messages = [];
let trafficDensity = 'medium';
// Scratch arrays reused across frames to avoid GC stalls
const signalZonesScratch = [];
const landmarksScratch = [];
const roadMatsScratch = [];
const combinedObsScratch = [];

const mods = {
  paint: 0xf1f5f9,
  plate: 'KL-46-K-8273',
  rim: 'alloy-silver',
  tire: 'street',
  suspension: 0,
  accessory: 'none',
  headlight: 'warm',
  underglow: 'none',
  dashboard: 'amber',
  horn: 'car',
  speedMult: 1.0,
  brakeMult: 1.0,
};
const tuning = createTuningState();

// Player Vehicle
let currentVehicleMod = vCar;
let vehicleMesh = currentVehicleMod.createVehicle();
let vehicleState = createVehicleState(currentVehicleMod.SPEC);
scene.add(vehicleMesh);

// Parallel Passing Vande Bharat Express Train
const passingTrainMesh = tVBBlue.createVehicle();
passingTrainMesh.position.set(46, 0.25, -40);
scene.add(passingTrainMesh);

// Smart AI NPC Traffic & Coastal Ship Traffic
const trafficSpawner = createTrafficSpawner(scene, trafficDensity);
const shipTraffic = createShipTraffic(scene);

function getRoadCenterX(z) {
  return roadMode === 'straight' ? getStraightRoadCenterX(z) : getCurvedRoadCenterX(z);
}
function getRoadHeading(z) {
  return roadMode === 'straight' ? getStraightRoadHeading(z) : getCurvedRoadHeading(z);
}

// Chunks
const chunkPool = createChunkPool(scene, 120);

function applyAllMods() {
  applyPaintMod(vehicleMesh, mods.paint);
  const cleaned = applyPlateMod(vehicleMesh, mods.plate);
  mods.plate = cleaned;
  applyRimMod(vehicleMesh, mods.rim);
  applySuspensionMod(vehicleMesh, mods.suspension);
  applyAccessoryMod(vehicleMesh, mods.accessory, vehicleState.spec.height || 1.5);
  applyLightsMod(vehicleMesh, mods.headlight, mods.underglow);
  applyDashboardTheme(mods.dashboard);
  hornAudio.setPreset(mods.horn);
  applyTuning(tuning, mods.speedMult, mods.brakeMult);
  document.getElementById('plate-label').textContent = cleaned;
}

function spawnVehicleByMod(mod, keepPosition = true) {
  const prevPos = vehicleState.position.clone();
  const prevHeading = vehicleState.heading;
  scene.remove(vehicleMesh);

  currentVehicleMod = mod;
  vehicleMesh = mod.createVehicle();
  vehicleState = createVehicleState(mod.SPEC);
  if (keepPosition) {
    vehicleState.position.copy(prevPos);
    vehicleState.heading = prevHeading;
    if (mod.SPEC.isBoat) {
      vehicleState.position.x = Math.min(vehicleState.position.x, -26);
      vehicleState.position.y = -0.2;
    } else {
      vehicleState.position.y = 0;
    }
  }
  mods.horn = mod.SPEC.hornPreset || 'car';
  hornAudio.setPreset(mods.horn);
  scene.add(vehicleMesh);
  applyPlateMod(vehicleMesh, mods.plate);
  document.getElementById('vehicle-label').textContent = mod.SPEC.name;
  document.getElementById('energy-label').textContent = mod.SPEC.isElectric ? 'EV Charge' : 'Fuel';
  document.getElementById('widget-vehicle').textContent = mod.SPEC.name.split(' ')[0];
}

function spawnVehicleById(id) {
  const mod = VEHICLE_MODULES.find((m) => m.SPEC.id === id);
  if (mod) spawnVehicleByMod(mod, true);
}

// ---------- CHUNK BUILDER ----------
function buildChunk(idx) {
  const len = chunkPool.chunkLength;
  const zStart = idx * len;
  const zMid = zStart + len / 2;
  const cx = getRoadCenterX(zMid);
  const halfW = currentRoadPreset.width / 2;
  const group = new THREE.Group();
  const obstacles = [];
  const roadMats = [];
  const flags = [];
  const lamps = [];
  const signalZones = [];
  let landmark = null;
  let crossingZ = null;
  let sportsGateZ = null;
  let sportsTrackX = null;

  // Ground plane extending wide so horizon has zero void edges
  const groundMat = new THREE.MeshStandardMaterial({
    color: currentBiome.groundColor,
    roughness: 0.94,
    metalness: 0.02,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(520, len + 2), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(cx, -0.02, zMid);
  ground.receiveShadow = true;
  group.add(ground);

  // Road Ribbon matching straight or curved spline
  const roadTex = createRoadTexture(`${currentRoadPreset.id}_${currentRoadPreset.lanes}`, {
    lanes: currentRoadPreset.lanes,
    repeatY: 4,
  }, maxAniso);
  const roadMat = new THREE.MeshStandardMaterial({
    map: roadTex,
    roughness: 0.85,
    metalness: 0.06,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  roadMats.push(roadMat);

  const segs = 12;
  const segLen = len / segs;
  for (let s = 0; s < segs; s++) {
    const sz = zStart + (s + 0.5) * segLen;
    const rx = getRoadCenterX(sz);
    const rAng = getRoadHeading(sz);
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(currentRoadPreset.width, segLen + 0.45), roadMat);
    strip.rotation.x = -Math.PI / 2;
    strip.rotation.z = -rAng;
    strip.position.set(rx, 0.02, sz);
    strip.receiveShadow = true;
    group.add(strip);
  }

  // Parallel Railway Track (right side at roadX + 46)
  const railBallast = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 0.25, len + 1),
    new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.95 })
  );
  railBallast.position.set(cx + 46, 0.1, zMid);
  group.add(railBallast);
  const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.35 });
  for (const dx of [-0.85, 0.85]) {
    const rBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, len + 1), railMat);
    rBar.position.set(cx + 46 + dx, 0.28, zMid);
    group.add(rBar);
  }

  // Biome-specific scenery
  currentBiome.populate(group, zStart, len, cx, halfW);

  // Roadside trees (respecting sea side & biome type)
  if (currentBiome.treeType !== 'none') {
    for (let i = 0; i < 6; i++) {
      const tz = zStart + 10 + i * 19;
      const rx = getRoadCenterX(tz);
      if (currentBiome.coastalWeight < 0.5) {
        const tL = createTree(currentBiome.treeType);
        tL.position.set(rx - halfW - 6 - (i % 3) * 4, 0, tz);
        group.add(tL);
      }
      const tR = createTree(currentBiome.treeType);
      tR.position.set(rx + halfW + 7 + ((i + 1) % 3) * 4, 0, tz);
      group.add(tR);
    }
  }

  // Automatic Street Lights (turn on at night/dusk)
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 });
  for (let lz = 18; lz < len; lz += 42) {
    const zPos = zStart + lz;
    const rx = getRoadCenterX(zPos);
    const side = (lz / 42) % 2 === 0 ? 1 : -1;
    if (side === -1 && currentBiome.coastalWeight > 0.6) continue;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 6.2, 6), poleMat);
    pole.position.set(rx + side * (halfW + 1.5), 3.1, zPos);
    const lamp = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.2, 0.4),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xfde68a, emissiveIntensity: 0 })
    );
    lamp.position.set(rx + side * (halfW + 0.9), 6.2, zPos);
    lamp.userData.nightLamp = true;
    lamps.push(lamp);
    group.add(pole, lamp);
    obstacles.push({ x: rx + side * (halfW + 1.5), z: zPos, r: 0.4 });
  }

  // Road Props: Compound walls, Fences, Guard rails, Speed breakers, Milestones, Barricades
  if (currentRoadPreset.type === 'NH') {
    group.add(buildGuardRail(cx + halfW + 0.8, zMid, 36));
    if (currentBiome.coastalWeight < 0.4) {
      group.add(buildGuardRail(cx - halfW - 0.8, zMid, 36));
    }
  } else {
    group.add(buildCompoundWall(cx + halfW + 4.8, zStart + 24, 24));
    if (currentBiome.coastalWeight < 0.4) {
      group.add(buildFence(cx - halfW - 4.8, zStart + 80, 22));
    }
  }

  // Bilingual Color-Coded Milestone every chunk
  const kmLabel = Math.max(1, Math.abs(Math.floor(zStart / len)) + 1);
  group.add(buildMilestone(cx + halfW + 1.7, zStart + 8, currentRoadPreset, kmLabel));

  // Speed breaker occasionally in villages/towns
  if (currentRoadPreset.type === 'SH' && Math.abs(idx) % 3 === 1) {
    group.add(buildSpeedBreaker(cx, zStart + 42, currentRoadPreset.width));
  }

  // Barricade occasionally
  if (Math.abs(idx) % 5 === 3) {
    const bx = cx - halfW + 1.4;
    group.add(buildBarricade(bx, zStart + 72));
    obstacles.push({ x: bx, z: zStart + 72, r: 1.1 });
  }

  // Welcome arch at chunk 0 and every 9 chunks
  if (idx === 0 || (idx > 0 && idx % 9 === 0)) {
    group.add(buildWelcomeArch(cx, zStart + 22, currentRoadPreset.width, currentBiome.shortName.toUpperCase(), 'സ്വാഗതം · KERALA ROADS'));
  }

  // Flag stands & abstract Notice boards at junctions/corners (NO humans/animals)
  if (Math.abs(idx) % 2 === 0 && currentBiome.coastalWeight < 0.9) {
    const flagBuilder = FLAG_BUILDERS[Math.abs(idx) % FLAG_BUILDERS.length];
    const stand = buildFlagStand(cx + halfW + 2.8, zStart + 92, flagBuilder);
    stand.traverse((o) => { if (o.userData?.waveFlag) flags.push(o); });
    group.add(stand);
    group.add(buildNoticeBoard(cx + halfW + 5.8, zStart + 95, `NB_${idx}`));
  }

  // Varied Road Infrastructure spaced naturally across chunks
  if (idx > 0 && idx % 7 === 1) {
    group.add(buildJunction3Way(cx, zMid, halfW));
    signalZones.push({ type: 'junction', z: zMid, phaseOffset: idx * 3.1 });
  } else if (idx > 0 && idx % 7 === 4) {
    group.add(buildJunction4Way(cx, zMid, halfW));
    signalZones.push({ type: 'junction', z: zMid, phaseOffset: idx * 4.3 });
  } else if (idx > 0 && idx % 8 === 2) {
    group.add(buildTollBooth(cx, zMid, halfW));
    signalZones.push({ type: 'toll', z: zMid, phaseOffset: 0 });
  } else if (idx > 0 && idx % 10 === 5) {
    group.add(buildOverbridge(cx, zMid, halfW));
  } else if (idx > 0 && idx % 11 === 6) {
    group.add(buildUnderpass(cx, zMid, halfW));
  } else if (idx > 0 && idx % 12 === 7 && currentBiome.id === 'hill-station') {
    group.add(buildTunnel(cx, zMid, halfW));
  } else if (idx > 0 && idx % 9 === 3) {
    const lc = buildLevelCrossing(cx, zMid, halfW);
    crossingZ = lc.userData.crossingZ;
    signalZones.push({ type: 'crossing', z: crossingZ, phaseOffset: idx * 5.7 });
    group.add(lc);
  } else if (idx > 0 && idx % 6 === 2 && currentBiome.coastalWeight > 0.6) {
    group.add(buildFerryCrossing(cx, zMid, halfW));
  }

  if (currentRoadPreset.type === 'NH' && idx % 2 === 0) {
    group.add(buildServiceRoad(cx, zStart, len, halfW));
  }
  if (currentRoadPreset.type === 'NH' && idx % 4 === 2) {
    group.add(buildExitRamp(cx, zStart + 86, halfW));
  }
  if (currentBiome.id === 'kerala-village' && idx % 3 === 2) {
    group.add(buildDirtTrack(cx, zStart + 36, halfW));
  }

  // Optional Sports Track detour side-circuit
  if (sportsModeActive || (idx > 0 && idx % 6 === 4)) {
    const sp = buildSportsTrackDetour(cx, zStart, len, halfW);
    sportsGateZ = sp.gateZ;
    sportsTrackX = sp.trackX;
    group.add(sp.group);
  }

  // REALISTIC SPACING for Major Landmarks: 1 major landmark every 3 chunks (360m apart — never clustered!)
  if (idx >= 1 && idx % 3 === 0) {
    const lmType = MAJOR_LANDMARKS[Math.floor(idx / 3) % MAJOR_LANDMARKS.length];
    const builder = BUILDING_BUILDERS[lmType];
    if (builder) {
      const lm = builder(idx);
      const side = (idx / 3) % 2 === 0 ? 1 : -1;
      const distOut = lmType === 'airport' || lmType === 'railway-amrit-bharat' ? 38 : 22;
      const lx = cx + side * (halfW + distOut);
      const lz = zMid;
      lm.position.set(lx, 0, lz);
      lm.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;
      lm.traverse((o) => { if (o.userData?.waveFlag) flags.push(o); });
      group.add(lm);
      obstacles.push({ x: lx, z: lz, r: lm.userData?.radius || 10 });
      landmark = { x: lx, z: lz, type: lmType, label: lmType.replace(/-/g, ' ') };
    }
  } else if (Math.abs(idx) % 2 === 1 && currentBiome.coastalWeight < 0.7) {
    // Ordinary local Kerala 2-floor shops or commercial glass buildings spaced well apart
    const type = currentBiome.id === 'mega-city' || currentBiome.id === 'urban-town' ? 'commercial-glass' : 'shop-2floor';
    const b = BUILDING_BUILDERS[type](Math.abs(idx));
    const bx = cx + halfW + 17;
    b.position.set(bx, 0, zStart + 46);
    b.rotation.y = -Math.PI / 2;
    group.add(b);
    obstacles.push({ x: bx, z: zStart + 46, r: 9 });
  }

  return { group, obstacles, roadMats, flags, lamps, signalZones, landmark, crossingZ, sportsGateZ, sportsTrackX, zStart };
}

function rebuildWorldAround(z) {
  chunkPool.clearAll();
  const centerIdx = Math.floor(z / chunkPool.chunkLength);
  for (let i = centerIdx - 1; i <= centerIdx + 4; i++) {
    chunkPool.set(i, buildChunk(i));
  }
  trafficSpawner.seedInitial(z, getRoadCenterX, getRoadHeading, currentRoadPreset.width / 2, currentRoadPreset.lanes);
  shipTraffic.resetAround(z, getRoadCenterX);
}

// ---------- UI, PHONE, MAP & WORKFLOW ----------
const notifBanner = createNotificationBanner();
const statusBar = createStatusBar();
const bookmarks = createBookmarkStore();
const rearViewMirror = createRearViewMirror(document.getElementById('rear-view-canvas'));
const reverseCam = createReverseCamera(
  document.getElementById('reverse-camera-panel'),
  document.getElementById('reverse-canvas'),
  document.getElementById('reverse-distance-label')
);

const contextPrompt = document.getElementById('context-prompt');
const contextText = document.getElementById('context-prompt-text');
const contextAction = document.getElementById('context-prompt-action');
const contextDismiss = document.getElementById('context-prompt-dismiss');
let promptHandler = null;

function showPrompt(text, btnLabel, onAction) {
  contextText.textContent = text;
  contextAction.textContent = btnLabel;
  promptHandler = onAction;
  contextPrompt.classList.remove('hidden');
}
function hidePrompt() {
  contextPrompt.classList.add('hidden');
  promptHandler = null;
}
contextAction.addEventListener('click', () => {
  const fn = promptHandler;
  hidePrompt();
  fn?.();
});
contextDismiss.addEventListener('click', hidePrompt);

function pushMessage(from, text) {
  const d = dayNight.update(0);
  messages.push({ from, text, time: d.timeLabel });
}

function startVehicleCall(vehicleSpec) {
  audioManager.unlock();
  activeCall = { vehicle: vehicleSpec, status: 'Calling…' };
  phone.openApp('Phone Call', (c) => renderCallApp(c, phoneAppCtx));

  window.setTimeout(() => {
    if (!activeCall) return;
    activeCall.status = 'Ringing…';
    const lbl = document.getElementById('call-status-label');
    if (lbl) lbl.textContent = 'Ringing…';
  }, 900);

  window.setTimeout(() => {
    if (!activeCall) return;
    activeCall.status = 'Missed Call';
    const lbl = document.getElementById('call-status-label');
    if (lbl) lbl.textContent = 'Missed Call';
    const msgText = `Thank you for calling ${vehicleSpec.name}. It is now on its way to your location.`;
    pushMessage(vehicleSpec.name, msgText);
    notifBanner.show('Messages', msgText, () => phone.openApp('Messages', (c) => renderMessagesApp(c, phoneAppCtx)));
    activeCall = null;

    // Arrive within ~5.5 seconds
    window.setTimeout(() => {
      arrivedVehicleMod = VEHICLE_MODULES.find((m) => m.SPEC.id === vehicleSpec.id) || vCar;
      const arriveMsg = `Your ${vehicleSpec.name} has arrived nearby.`;
      pushMessage(vehicleSpec.name, arriveMsg);
      notifBanner.show('Vehicle Arrived', arriveMsg, () => phone.openApp('Messages', (c) => renderMessagesApp(c, phoneAppCtx)));
      showPrompt(arriveMsg, 'Switch Vehicle', () => {
        if (arrivedVehicleMod) {
          spawnVehicleByMod(arrivedVehicleMod, true);
          arrivedVehicleMod = null;
        }
      });
    }, 5500);
  }, 2400);
}

const fullMap = createFullMap(bookmarks, (x, z, bId) => {
  executeFastTravel(vehicleState, x, z, (id) => {
    const b = BIOMES.find((item) => item.id === id);
    if (b) switchBiome(b);
  }, bId);
  rebuildWorldAround(vehicleState.position.z);
});

const minimap = createMinimap(
  document.getElementById('minimap-canvas'),
  document.getElementById('minimap-coords'),
  () => fullMap.toggle(true)
);

const PAGE2_APPS = [
  { id: 'map', label: 'Map', icon: '🗺️' },
  { id: 'garage', label: 'Garage', icon: '🛠️' },
  { id: 'weather', label: 'Weather', icon: '🌧️' },
  { id: 'audio', label: 'Audio', icon: '🔊' },
  { id: 'trip', label: 'Trip', icon: '⏱️' },
  { id: 'camera', label: 'Camera', icon: '📷' },
  { id: 'recover', label: 'Recover', icon: '🪝' },
];

const phoneAppCtx = {
  vehicles: VEHICLE_MODULES.map((m) => m.SPEC),
  get activeCall() { return activeCall; },
  get messages() { return messages; },
  startVehicleCall,
  getRoadMode: () => roadMode,
  setRoadMode(mode) {
    roadMode = mode;
    rebuildWorldAround(vehicleState.position.z);
    updateRoadButtons();
  },
  getTrafficDensity: () => trafficDensity,
  setTrafficDensity(val) {
    trafficDensity = val;
    trafficSpawner.setDensity(val);
    persistSnapshot();
  },
  openDiagnostics: () => openDiagnosticsPanel(),
  dayNight,
  getTimeScale: () => timeScale,
  setTimeScale: (s) => { timeScale = s; dayNight.setTimeScale(s); },
  refuelVehicle() {
    vehicleState.fuel = 100;
    lowFuelAlerted = false;
    notifBanner.show('Energy Restored', `${vehicleState.spec.isElectric ? 'Battery charged' : 'Fuel tank filled'} to 100%.`);
  },
  openFullMap: () => fullMap.toggle(true),
  bookmarks,
  addCurrentBookmark: () => bookmarks.add(`${currentBiome.shortName} Spot`, vehicleState.position.x, vehicleState.position.z, currentBiome.id),
  fastTravelTo: (x, z, bId) => {
    executeFastTravel(vehicleState, x, z, (id) => {
      const b = BIOMES.find((item) => item.id === id);
      if (b) switchBiome(b);
    }, bId);
    rebuildWorldAround(vehicleState.position.z);
  },
  mods,
  applyAllMods,
  refreshApp: (id) => openPhoneApp(id),
  rain: rainSystem,
  fog: fogCtrl,
  wind: windSystem,
  audioManager,
  get vehicleState() { return vehicleState; },
  get elapsedSeconds() { return elapsedSeconds; },
  getCameraMode: () => cameraMode,
  setCameraMode: (m) => { cameraMode = m; updateCamButton(); },
  recoverToRoad: () => {
    vehicleState.position.set(getRoadCenterX(vehicleState.position.z), 0, vehicleState.position.z);
    vehicleState.heading = getRoadHeading(vehicleState.position.z);
    vehicleState.speed = 0;
  },
  spawnVehicleById,
};

function openPhoneApp(id) {
  const map = {
    call: ['Phone Call', renderCallApp],
    messages: ['Messages', renderMessagesApp],
    contacts: ['Vehicle Fleet', renderContactsApp],
    settings: ['Settings', renderSettingsApp],
    map: ['Map & Pins', renderMapApp],
    garage: ['Modification Garage', renderGarageApp],
    weather: ['Weather', renderWeatherApp],
    audio: ['Audio Mixer', renderAudioApp],
    trip: ['Trip Computer', renderTripApp],
    camera: ['Camera Angles', renderCameraApp],
    recover: ['Recover / Tow', renderRecoverApp],
  };
  const entry = map[id];
  if (entry) phone.openApp(entry[0], (c) => entry[1](c, phoneAppCtx));
}

const phone = createPhoneFrame(openPhoneApp);
initSwipePages(PAGE2_APPS, openPhoneApp);

// Land-Sea transition hook
const transitions = createWorldTransitions({
  onNotify: (t, msg) => notifBanner.show(t, msg),
  onPrompt: showPrompt,
  onClearPrompt: hidePrompt,
  onBoardShip: () => spawnVehicleByMod(vShip, true),
  onReturnToCar: () => {
    spawnVehicleByMod(vCar, true);
    vehicleState.position.x = getRoadCenterX(vehicleState.position.z);
    vehicleState.position.y = 0;
  },
});

// Controls & Cameras
const orbitState = createOrbitCameraState();
const cam360State = createCamera360State();
attachCamera360Controls(renderer.domElement, cam360State, () => cameraMode === '360');

const CAM_ORDER = ['hood', 'chase', 'orbit', '360'];
const AUTO_ORDER = ['off', 'scenic', 'normal', 'sports'];

function updateCamButton() {
  const btn = document.getElementById('btn-camera-cycle');
  const labels = { hood: 'Hood', chase: 'Chase', orbit: 'Orbit', '360': '360°' };
  if (btn) btn.textContent = labels[cameraMode] || 'Chase';
}
function updateAutoButton() {
  const btn = document.getElementById('btn-autodrive-cycle');
  const labels = { off: 'Manual', scenic: 'Scenic Auto', normal: 'Normal Auto', sports: 'Sports Auto' };
  if (btn) btn.textContent = labels[autoDriveMode] || 'Manual';
}
function updateRoadButtons() {
  document.getElementById('btn-road-straight')?.classList.toggle('active', roadMode === 'straight');
  document.getElementById('btn-road-curved')?.classList.toggle('active', roadMode === 'curved');
  document.getElementById('btn-road-sports')?.classList.toggle('active', sportsModeActive);
}

function cycleCamera() {
  cameraMode = CAM_ORDER[(CAM_ORDER.indexOf(cameraMode) + 1) % CAM_ORDER.length];
  updateCamButton();
}
function cycleAutoDrive() {
  autoDriveMode = AUTO_ORDER[(AUTO_ORDER.indexOf(autoDriveMode) + 1) % AUTO_ORDER.length];
  updateAutoButton();
}
function toggleIndicator(side) {
  vehicleState.indicator = vehicleState.indicator === side ? 'none' : side;
}

const kb = createKeyboardControls({
  onIndicatorLeft: () => toggleIndicator('left'),
  onIndicatorRight: () => toggleIndicator('right'),
  onHornStart: () => hornAudio.start(mods.horn),
  onHornStop: () => hornAudio.stop(),
  onCycleCamera: cycleCamera,
  onTogglePhone: () => phone.toggle(),
  onToggleMap: () => fullMap.toggle(),
  onToggleLights: () => {
    vehicleState.lightsOn = !vehicleState.lightsOn;
    document.getElementById('btn-lights')?.classList.toggle('active', vehicleState.lightsOn);
  },
  onToggleWipers: () => {
    const active = wipers.toggle();
    document.getElementById('btn-wipers')?.classList.toggle('active', active);
  },
  onCycleAutoDrive: cycleAutoDrive,
});
const touch = createTouchControls();

// Populate Biome & Road Drawers
function switchBiome(biome) {
  currentBiome = biome;
  rainSystem.setIntensity(biome.rainDefault || 0);
  snowSystem.setActive(!!biome.snowDefault);
  document.getElementById('hud-biome-name').textContent = biome.name;
  rebuildWorldAround(vehicleState.position.z);
  renderDrawerSelections();
}

function switchRoadPreset(preset) {
  currentRoadPreset = preset;
  document.getElementById('hud-road-name').textContent = preset.name;
  if (preset.defaultBiome) {
    const b = BIOMES.find((item) => item.id === preset.defaultBiome);
    if (b) currentBiome = b;
    document.getElementById('hud-biome-name').textContent = currentBiome.name;
    snowSystem.setActive(!!currentBiome.snowDefault);
  }
  rebuildWorldAround(vehicleState.position.z);
  renderDrawerSelections();
}

function renderDrawerSelections() {
  const bList = document.getElementById('biome-list');
  if (bList) {
    bList.innerHTML = '';
    for (const b of BIOMES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `panel-item ${b.id === currentBiome.id ? 'active' : ''}`;
      btn.innerHTML = `<strong>${b.shortName}</strong><small>${b.name.split('·')[1] || b.id}</small>`;
      btn.addEventListener('click', () => {
        switchBiome(b);
        document.getElementById('biome-panel').classList.add('hidden');
      });
      bList.appendChild(btn);
    }
  }
  const rList = document.getElementById('road-preset-list');
  if (rList) {
    rList.innerHTML = '';
    for (const r of ROAD_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `panel-item ${r.id === currentRoadPreset.id ? 'active' : ''}`;
      btn.innerHTML = `<strong>${r.code}</strong><small>${r.name.split('·')[1] || r.type}</small>`;
      btn.addEventListener('click', () => {
        switchRoadPreset(r);
        document.getElementById('road-panel').classList.add('hidden');
      });
      rList.appendChild(btn);
    }
  }
}
renderDrawerSelections();

// Wire Top-Right & HUD Buttons
function toggleDrawer(id) {
  const target = document.getElementById(id);
  const willShow = target.classList.contains('hidden');
  document.getElementById('biome-panel')?.classList.add('hidden');
  document.getElementById('road-panel')?.classList.add('hidden');
  if (willShow) target.classList.remove('hidden');
}
document.getElementById('btn-biome-menu')?.addEventListener('click', () => toggleDrawer('biome-panel'));
document.getElementById('btn-road-menu')?.addEventListener('click', () => toggleDrawer('road-panel'));
document.querySelectorAll('.panel-close').forEach((btn) => {
  btn.addEventListener('click', () => document.getElementById(btn.dataset.close)?.classList.add('hidden'));
});
document.getElementById('btn-camera-cycle')?.addEventListener('click', cycleCamera);
document.getElementById('btn-autodrive-cycle')?.addEventListener('click', cycleAutoDrive);
document.getElementById('btn-map-toggle')?.addEventListener('click', () => fullMap.toggle());
document.getElementById('btn-phone-toggle')?.addEventListener('click', () => phone.toggle());

document.getElementById('btn-road-straight')?.addEventListener('click', () => { roadMode = 'straight'; rebuildWorldAround(vehicleState.position.z); updateRoadButtons(); });
document.getElementById('btn-road-curved')?.addEventListener('click', () => { roadMode = 'curved'; rebuildWorldAround(vehicleState.position.z); updateRoadButtons(); });
document.getElementById('btn-road-sports')?.addEventListener('click', () => {
  sportsModeActive = !sportsModeActive;
  rebuildWorldAround(vehicleState.position.z);
  updateRoadButtons();
});

document.getElementById('indicator-left')?.addEventListener('click', () => toggleIndicator('left'));
document.getElementById('indicator-right')?.addEventListener('click', () => toggleIndicator('right'));
document.getElementById('indicator-hazard')?.addEventListener('click', () => toggleIndicator('hazard'));
document.getElementById('btn-horn')?.addEventListener('pointerdown', () => hornAudio.start(mods.horn));
document.getElementById('btn-horn')?.addEventListener('pointerup', () => hornAudio.stop());
document.getElementById('btn-wipers')?.addEventListener('click', () => {
  const on = wipers.toggle();
  document.getElementById('btn-wipers')?.classList.toggle('active', on);
});
document.getElementById('btn-lights')?.addEventListener('click', () => {
  vehicleState.lightsOn = !vehicleState.lightsOn;
  document.getElementById('btn-lights')?.classList.toggle('active', vehicleState.lightsOn);
});
document.getElementById('btn-hud-collapse')?.addEventListener('click', () => {
  const dock = document.getElementById('hud-bottom-dock');
  const collapsed = dock.classList.toggle('collapsed');
  document.getElementById('btn-hud-collapse').textContent = collapsed ? '▴' : '▾';
});

// ---------- MENU, SAVE/LOAD, DIAGNOSTICS & LAG MONITOR ----------
function getDiagSnapshot() {
  return {
    state: stateManager?.getState() || 'BOOT',
    biome: currentBiome.id,
    road: currentRoadPreset.id,
    roadMode,
    vehicle: vehicleState.spec.id,
    speedKmh: Math.round(Math.abs(vehicleState.speed) * 3.6),
    position: {
      x: Number(vehicleState.position.x.toFixed(1)),
      y: Number(vehicleState.position.y.toFixed(1)),
      z: Number(vehicleState.position.z.toFixed(1)),
    },
    activeChunks: chunkPool.getActiveCount(),
    npcCount: trafficSpawner.getCount(),
    trafficDensity,
    fps: lagMonitor?.getFps?.() || 60,
  };
}

function collectSaveData() {
  return {
    biomeId: currentBiome.id,
    roadPresetId: currentRoadPreset.id,
    roadMode,
    vehicleId: currentVehicleMod.SPEC.id,
    position: { x: vehicleState.position.x, y: vehicleState.position.y, z: vehicleState.position.z },
    heading: vehicleState.heading,
    distance: vehicleState.distance,
    fuel: vehicleState.fuel,
    hour: dayNight.getHour(),
    mods: { ...mods },
    trafficDensity,
    bookmarks: bookmarks.getAll ? bookmarks.getAll() : [],
  };
}

function persistSnapshot() {
  if (stateManager && stateManager.isPlaying()) {
    saveGameState(collectSaveData());
  }
}

function resetWorldState() {
  currentBiome = BIOMES[0];
  currentRoadPreset = ROAD_PRESETS[0];
  roadMode = 'curved';
  sportsModeActive = false;
  autoDriveMode = 'off';
  cameraMode = 'chase';
  lowFuelAlerted = false;
  elapsedSeconds = 0;
  lapActive = false;
  lapTime = 0;
  spawnVehicleByMod(vCar, false);
  vehicleState.position.set(getRoadCenterX(0) + 2.3, 0, 0);
  vehicleState.heading = getRoadHeading(0);
  vehicleState.speed = 0;
  vehicleState.distance = 0;
  vehicleState.fuel = 100;
  dayNight.setHour(9.5);
  rainSystem.setIntensity(currentBiome.rainDefault || 0);
  snowSystem.setActive(false);
  document.getElementById('hud-biome-name').textContent = currentBiome.name;
  document.getElementById('hud-road-name').textContent = currentRoadPreset.name;
  updateCamButton();
  updateAutoButton();
  updateRoadButtons();
  rebuildWorldAround(0);
  renderDrawerSelections();
}

function restoreSavedGame() {
  const saved = loadGameState();
  if (!saved) {
    resetWorldState();
    return;
  }
  const b = BIOMES.find((item) => item.id === saved.biomeId);
  if (b) currentBiome = b;
  const r = ROAD_PRESETS.find((item) => item.id === saved.roadPresetId);
  if (r) currentRoadPreset = r;
  if (saved.roadMode === 'straight' || saved.roadMode === 'curved') roadMode = saved.roadMode;
  if (saved.trafficDensity) {
    trafficDensity = saved.trafficDensity;
    trafficSpawner.setDensity(trafficDensity);
  }
  if (saved.mods && typeof saved.mods === 'object') Object.assign(mods, saved.mods);
  const vMod = VEHICLE_MODULES.find((m) => m.SPEC.id === saved.vehicleId) || vCar;
  spawnVehicleByMod(vMod, false);
  applyAllMods();
  if (saved.position) {
    vehicleState.position.set(saved.position.x || 0, saved.position.y || 0, saved.position.z || 0);
  }
  vehicleState.heading = Number.isFinite(saved.heading) ? saved.heading : 0;
  vehicleState.distance = Number.isFinite(saved.distance) ? saved.distance : 0;
  vehicleState.fuel = Number.isFinite(saved.fuel) ? saved.fuel : 100;
  vehicleState.speed = 0;
  if (Number.isFinite(saved.hour)) dayNight.setHour(saved.hour);
  rainSystem.setIntensity(currentBiome.rainDefault || 0);
  snowSystem.setActive(!!currentBiome.snowDefault);
  document.getElementById('hud-biome-name').textContent = currentBiome.name;
  document.getElementById('hud-road-name').textContent = currentRoadPreset.name;
  updateRoadButtons();
  rebuildWorldAround(vehicleState.position.z);
  renderDrawerSelections();
}

const confirmBox = document.getElementById('start-confirm-box');
const confirmYes = document.getElementById('start-confirm-yes');
const confirmNo = document.getElementById('start-confirm-no');

const stateManager = createStateManager(GAME_STATES.MENU, (next) => {
  const inMenu = next === GAME_STATES.MENU || next === GAME_STATES.ENDED;
  document.getElementById('hud-top-left')?.classList.toggle('hidden', inMenu);
  document.getElementById('hud-top-right')?.classList.toggle('hidden', inMenu);
  document.getElementById('hud-bottom-dock')?.classList.toggle('hidden', inMenu);
  document.getElementById('minimap-container')?.classList.toggle('hidden', inMenu);
  document.getElementById('rear-view-mirror')?.classList.toggle('hidden', inMenu);
  document.getElementById('controls-hint')?.classList.toggle('hidden', inMenu);
  if (inMenu || next === GAME_STATES.PAUSED) {
    hornAudio.stop();
    audioManager.silence();
  } else if (next === GAME_STATES.PLAYING) {
    audioManager.unlock();
    audioManager.resume();
    lastTime = performance.now();
  }
});

const startScreen = createStartScreen({
  onResumeSaved: () => {
    confirmBox?.classList.add('hidden');
    restoreSavedGame();
    executeResumeGame(menuCtx);
  },
  onStartNew: () => {
    confirmBox?.classList.add('hidden');
    executeStartNewGame(menuCtx);
  },
  onConfirmNewGame: () => {
    confirmBox?.classList.remove('hidden');
  },
});

confirmYes?.addEventListener('click', () => {
  confirmBox?.classList.add('hidden');
  executeStartNewGame(menuCtx);
});
confirmNo?.addEventListener('click', () => confirmBox?.classList.add('hidden'));

const pauseMenu = createPauseMenu({
  onResume: () => executeResumeGame(menuCtx),
  onNewGame: () => executeStartNewGame(menuCtx),
  onDiagnostics: () => openDiagnosticsPanel(),
  onQuit: () => executeQuitGame(menuCtx),
});

const menuCtx = {
  stateManager,
  resetWorldState,
  collectSaveData,
  hideStartScreen: () => startScreen.hide(),
  showStartScreen: (hasSave) => startScreen.show(hasSave),
  hidePauseMenu: () => pauseMenu.hide(),
  unlockAudio: () => { audioManager.unlock(); audioManager.resume(); },
  silenceAudio: () => audioManager.silence(),
};

const crashOverlay = createCrashOverlayUI({
  getRenderer: () => renderer,
  onPause: () => {
    if (stateManager.isPlaying()) {
      stateManager.setState(GAME_STATES.PAUSED);
    }
  },
  onContinue: () => {
    if (stateManager.isPaused() && !pauseMenu.isVisible()) {
      stateManager.setState(GAME_STATES.PLAYING);
    }
  },
});

function openDiagnosticsPanel() {
  const report = buildCrashLog({
    type: 'DiagnosticsReport',
    message: 'On-demand system health snapshot.',
    filename: 'js/core/main.js',
    lineno: 0,
    colno: 0,
    stack: '',
  }, getDiagSnapshot);
  crashOverlay.show(
    'Diagnostics & Error Guard',
    `Running ${currentBiome.shortName} · ${lagMonitor.getFps()} FPS · ${chunkPool.getActiveCount()} chunks · ${trafficSpawner.getCount()} AI vehicles`,
    report,
    false
  );
}

const lagMonitor = createLagMonitor((lowFps) => {
  notifBanner.show(
    'Performance Notice',
    `Frame rate dropped to ${lowFps} FPS. Try lowering Traffic Density to Low or Off in Phone → Settings.`
  );
}, isSoftwareGl);

installErrorHandler(crashOverlay, getDiagSnapshot, engineCtx.setOnContextLost);

function togglePause() {
  if (stateManager.isMenu()) return;
  if (crashOverlay.isOpen()) {
    crashOverlay.hide();
    return;
  }
  if (stateManager.isPlaying()) {
    persistSnapshot();
    pauseMenu.show();
    stateManager.setState(GAME_STATES.PAUSED);
  } else if (stateManager.isPaused()) {
    executeResumeGame(menuCtx);
  }
}

document.getElementById('btn-pause-toggle')?.addEventListener('click', togglePause);
window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape') {
    e.preventDefault();
    togglePause();
  }
});

// Initial World Build & Start Screen Presentation
vehicleState.position.set(getRoadCenterX(0) + 2.3, 0, 0);
vehicleState.heading = getRoadHeading(0);
rebuildWorldAround(0);
document.getElementById('hud-top-left')?.classList.add('hidden');
document.getElementById('hud-top-right')?.classList.add('hidden');
document.getElementById('hud-bottom-dock')?.classList.add('hidden');
document.getElementById('minimap-container')?.classList.add('hidden');
document.getElementById('rear-view-mirror')?.classList.add('hidden');
document.getElementById('controls-hint')?.classList.add('hidden');
startScreen.show();

// Sensor & HUD DOM refs
const speedValEl = document.getElementById('speed-value');
const gearValEl = document.getElementById('gear-value');
const energyPctEl = document.getElementById('energy-percent');
const energyFillEl = document.getElementById('energy-fill');
const hudTimeEl = document.getElementById('hud-time-label');
const sensorAlertEl = document.getElementById('sensor-alert');
const arcFront = document.getElementById('arc-front');
const arcLeft = document.getElementById('arc-left');
const arcRight = document.getElementById('arc-right');
const arcRear = document.getElementById('arc-rear');
const sensorDistText = document.getElementById('sensor-distance-text');

const indLBtn = document.getElementById('indicator-left');
const indRBtn = document.getElementById('indicator-right');
const indHBtn = document.getElementById('indicator-hazard');

// Main Simulation Loop
let lastTime = performance.now();
let blinkTimer = 0;
let uiAccum = 0;
let saveAccum = 0;
let menuOrbitAngle = 0.35;
let frameId = 0;

function gatherChunkRefs() {
  signalZonesScratch.length = 0;
  landmarksScratch.length = 0;
  roadMatsScratch.length = 0;
  const entries = chunkPool.getAllEntries();
  for (let i = 0; i < entries.length; i++) {
    const c = entries[i];
    if (c.signalZones) {
      for (let j = 0; j < c.signalZones.length; j++) signalZonesScratch.push(c.signalZones[j]);
    }
    if (c.landmark) landmarksScratch.push(c.landmark);
    if (c.roadMats) {
      for (let j = 0; j < c.roadMats.length; j++) roadMatsScratch.push(c.roadMats[j]);
    }
  }
  return entries;
}

function tick() {
  if (engineCtx.isContextLost()) {
    frameId = isSoftwareGl ? afterDraw(tick) : requestAnimationFrame(tick);
    return;
  }

  const now = performance.now();
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;

  // PAUSED: freeze simulation & audio, keep frame rendered cleanly
  if (stateManager.isPaused()) {
    renderer.clear();
    renderer.render(scene, camera);
    frameId = isSoftwareGl ? afterDraw(tick) : requestAnimationFrame(tick);
    return;
  }

  // MENU: live orbiting Kerala 3D background with gentle AI traffic flow
  if (stateManager.isMenu()) {
    menuOrbitAngle += dt * 0.14;
    const vx = vehicleState.position.x;
    const vz = vehicleState.position.z;
    camera.position.set(
      vx + Math.sin(menuOrbitAngle) * 16.5,
      6.4 + Math.sin(menuOrbitAngle * 0.5) * 1.1,
      vz + Math.cos(menuOrbitAngle) * 16.5
    );
    camera.lookAt(vx, 1.35, vz + 8);

    const dayState = dayNight.update(dt * 0.15);
    const entries = gatherChunkRefs();
    lighting.update(vehicleState.position, dayState, currentBiome.fogColor, currentBiome.fogDensity);
    shipTraffic.update(vz, getRoadCenterX, currentBiome.coastalWeight, menuOrbitAngle * 6, dt);
    const sway = windSystem.update(dt);
    for (let i = 0; i < entries.length; i++) {
      const c = entries[i];
      if (c.flags) for (let j = 0; j < c.flags.length; j++) c.flags[j].rotation.y = sway * 2.2;
      if (c.lamps) {
        const em = dayState.isNight || dayState.isDusk ? 2.2 : 0;
        for (let j = 0; j < c.lamps.length; j++) c.lamps[j].material.emissiveIntensity = em;
      }
    }
    trafficSpawner.update(
      vehicleState,
      getRoadCenterX,
      getRoadHeading,
      currentRoadPreset.width / 2,
      currentRoadPreset.lanes,
      signalZonesScratch,
      menuOrbitAngle * 7,
      Math.floor(menuOrbitAngle * 14) % 2 === 0,
      dayState.isNight || dayState.isDusk,
      dt
    );

    renderer.clear();
    renderer.render(scene, camera);
    frameId = isSoftwareGl ? afterDraw(tick) : requestAnimationFrame(tick);
    return;
  }

  // PLAYING
  elapsedSeconds += dt;
  blinkTimer += dt;
  saveAccum += dt;
  const blinkOn = Math.floor(blinkTimer * 2.6) % 2 === 0;
  lagMonitor.sample(dt);

  if (saveAccum >= 10) {
    saveAccum = 0;
    persistSnapshot();
  }

  // Input (manual or Auto-Drive)
  const kbIn = kb.getInput();
  const tIn = touch.getInput();
  let input = {
    throttle: Math.max(kbIn.throttle, tIn.throttle),
    brake: Math.max(kbIn.brake, tIn.brake),
    steer: kbIn.steer || tIn.steer,
    handbrake: kbIn.handbrake || tIn.handbrake,
  };

  const roadCX = getRoadCenterX(vehicleState.position.z);
  const roadH = getRoadHeading(vehicleState.position.z);
  if (autoDriveMode !== 'off' && input.throttle === 0 && input.brake === 0 && input.steer === 0) {
    input =
      autoDriveMode === 'scenic'
        ? computeScenicAutoDrive(vehicleState, roadCX, roadH)
        : autoDriveMode === 'normal'
        ? computeNormalAutoDrive(vehicleState, roadCX, roadH)
        : computeSportsAutoDrive(vehicleState, roadCX, roadH);
  }

  // Physics Step
  const tireGrip = getTireGrip(mods.tire);
  const rainWet = rainSystem.getIntensity();
  const surfaceGrip = currentBiome.surfaceGrip * (1 - rainWet * 0.14);
  stepVehiclePhysics(
    vehicleState,
    input,
    { speedMult: tuning.speedMult, brakeMult: tuning.brakeMult, tireGrip },
    surfaceGrip,
    dt
  );
  vehicleState.roadOffset = vehicleState.position.x - getRoadCenterX(vehicleState.position.z);

  // Sync 3D vehicle transform & wheels
  vehicleMesh.position.copy(vehicleState.position);
  vehicleMesh.rotation.y = vehicleState.heading;
  if (vehicleMesh.userData.wheels) {
    for (let i = 0; i < vehicleMesh.userData.wheels.length; i++) {
      const wh = vehicleMesh.userData.wheels[i];
      wh.rotation.x = vehicleState.wheelSpin;
      if (wh.position.z > 0) wh.rotation.y = vehicleState.steerAngle * 0.85;
    }
  }

  // Headlights & Turn Indicator meshes
  const dayState = dayNight.update(dt);
  const lightsActive = vehicleState.lightsOn || dayState.isNight || dayState.isDusk;
  const lr = vehicleMesh.userData.lightRefs;
  if (lr) {
    lr.beam.intensity = lightsActive ? 2.4 : 0;
    lr.headMat.emissiveIntensity = lightsActive ? 1.8 : 0.3;
    lr.tailMat.emissiveIntensity = input.brake > 0 ? 2.4 : lightsActive ? 1.2 : 0.35;
    lr.indLeftMat.emissiveIntensity = (vehicleState.indicator === 'left' || vehicleState.indicator === 'hazard') && blinkOn ? 2.5 : 0;
    lr.indRightMat.emissiveIntensity = (vehicleState.indicator === 'right' || vehicleState.indicator === 'hazard') && blinkOn ? 2.5 : 0;
  }

  // Stream Chunks around Player (tightened radius for smooth frame times)
  const curIdx = Math.floor(vehicleState.position.z / chunkPool.chunkLength);
  for (let i = curIdx - 1; i <= curIdx + 4; i++) {
    if (!chunkPool.has(i)) {
      chunkPool.set(i, buildChunk(i));
    }
  }
  chunkPool.pruneOutside(curIdx, 1, 4);
  const entries = gatherChunkRefs();

  // Animate Parallel Vande Bharat Express Train
  passingTrainMesh.position.z += 28 * dt;
  if (passingTrainMesh.position.z > vehicleState.position.z + 240) {
    passingTrainMesh.position.z = vehicleState.position.z - 260;
  }
  passingTrainMesh.position.x = getRoadCenterX(passingTrainMesh.position.z) + 46;

  // Smart AI NPC Road Traffic & Coastal Ship Traffic
  trafficSpawner.update(
    vehicleState,
    getRoadCenterX,
    getRoadHeading,
    currentRoadPreset.width / 2,
    currentRoadPreset.lanes,
    signalZonesScratch,
    elapsedSeconds,
    blinkOn,
    dayState.isNight || dayState.isDusk,
    dt
  );
  shipTraffic.update(vehicleState.position.z, getRoadCenterX, currentBiome.coastalWeight, elapsedSeconds, dt);

  // Proximity Sensors (chunk obstacles + live NPC traffic)
  const chunkObs = chunkPool.getNearbyObstacles(vehicleState.position.z, 45);
  const npcObs = trafficSpawner.getObstacles();
  combinedObsScratch.length = 0;
  for (let i = 0; i < chunkObs.length; i++) combinedObsScratch.push(chunkObs[i]);
  for (let i = 0; i < npcObs.length; i++) combinedObsScratch.push(npcObs[i]);

  const frontD = checkFrontProximity(vehicleState, combinedObsScratch);
  const sideD = checkSideProximity(vehicleState, combinedObsScratch, currentRoadPreset.width / 2);
  const rearD = checkRearProximity(vehicleState, combinedObsScratch);
  const minAny = Math.min(frontD, rearD, sideD.leftDist, sideD.rightDist);
  const sensorActive = minAny < 4.5 && !vehicleState.spec.isBoat;

  sensorAlertEl.classList.toggle('hidden', !sensorActive);
  if (sensorActive) {
    const cls = (d) => (d < 1.5 ? 'danger' : d < 3.6 ? 'warn' : '');
    arcFront.setAttribute('class', cls(frontD));
    arcLeft.setAttribute('class', cls(sideD.leftDist));
    arcRight.setAttribute('class', cls(sideD.rightDist));
    arcRear.setAttribute('class', cls(rearD));
    sensorDistText.textContent = `${minAny.toFixed(1)} m`;
  }
  sensorBeep.update(minAny, dt, sensorActive);

  // Land <-> Sea Seamless Transitions
  transitions.update(vehicleState, currentBiome.id, dt);

  // Weather, Wind, Night Lights & Flag Sway (iterating active chunks only — zero leaks)
  const sway = windSystem.update(dt);
  const lampEmissive = dayState.isNight || dayState.isDusk ? 2.2 : 0;
  for (let i = 0; i < entries.length; i++) {
    const c = entries[i];
    if (c.flags) for (let j = 0; j < c.flags.length; j++) c.flags[j].rotation.y = sway * 2.2;
    if (c.lamps) for (let j = 0; j < c.lamps.length; j++) c.lamps[j].material.emissiveIntensity = lampEmissive;
  }
  rainSystem.update(vehicleState.position, dt);
  snowSystem.update(vehicleState.position, dt);
  updateWetRoadReflections(roadMatsScratch, rainWet);
  wipers.update(cameraMode === 'hood', dt);

  // Lighting & Fog
  lighting.update(
    vehicleState.position,
    dayState,
    currentBiome.fogColor,
    currentBiome.fogDensity + fogCtrl.getExtraFog()
  );

  // Audio synthesis
  const speedKmh = Math.abs(vehicleState.speed) * 3.6;
  engineAudio.update(speedKmh, vehicleState.spec.isElectric, vehicleState.spec.length > 8);
  rainAudio.update(rainWet);
  waveAudio.update(currentBiome.coastalWeight);
  windAudio.update(speedKmh, windSystem.getStrength());
  vocalHumming.update(dt);

  // Level Crossing Bell chime when near crossing
  let nearCrossing = false;
  for (let i = 0; i < entries.length; i++) {
    const c = entries[i];
    if (c.crossingZ && Math.abs(c.crossingZ - vehicleState.position.z) < 32) {
      nearCrossing = true;
      break;
    }
  }
  bellAudio.update(nearCrossing, dt);

  // Sports Track Lap Timer detection
  let onSports = false;
  for (let i = 0; i < entries.length; i++) {
    const c = entries[i];
    if (c.sportsTrackX && Math.abs(vehicleState.position.x - c.sportsTrackX) < 8) {
      onSports = true;
      break;
    }
  }
  const lapBar = document.getElementById('hud-lap-bar');
  lapBar.classList.toggle('hidden', !onSports && !lapActive);
  if (onSports) {
    if (!lapActive) { lapActive = true; lapTime = 0; }
    lapTime += dt;
    document.getElementById('hud-lap-time').textContent = `${lapTime.toFixed(1)}s`;
    if (lapTime > 20 && Math.abs(vehicleState.position.z % 120 - 18) < 3) {
      if (bestLap === null || lapTime < bestLap) bestLap = lapTime;
      document.getElementById('hud-lap-best').textContent = `${bestLap.toFixed(1)}s`;
      lapTime = 0;
    }
  } else {
    lapActive = false;
  }

  // Low fuel phone alert
  if (vehicleState.fuel < 18 && !lowFuelAlerted) {
    lowFuelAlerted = true;
    const msg = `Low ${vehicleState.spec.isElectric ? 'battery' : 'fuel'} (${Math.round(vehicleState.fuel)}%). Nearest ${vehicleState.spec.isElectric ? 'EV charger' : 'fuel station'} is ahead on the map.`;
    pushMessage('Vehicle Alert', msg);
    notifBanner.show('Low Fuel Alert', msg);
  }

  // Camera Mode Update
  if (cameraMode === 'hood') updateHoodCamera(camera, vehicleState, dt);
  else if (cameraMode === 'orbit') updateOrbitCamera(camera, vehicleState, orbitState, dt);
  else if (cameraMode === '360') updateCamera360(camera, vehicleState, cam360State, dt);
  else updateChaseCamera(camera, vehicleState, dt);

  // Secondary Views & UI Throttle
  uiAccum += dt;
  if (uiAccum >= 0.08) {
    uiAccum = 0;
    speedValEl.textContent = String(Math.round(speedKmh));
    gearValEl.textContent = vehicleState.isReversing ? 'R' : speedKmh < 1 ? 'N' : speedKmh < 20 ? '1' : speedKmh < 42 ? '2' : speedKmh < 68 ? '3' : speedKmh < 96 ? '4' : '5';
    energyPctEl.textContent = `${Math.round(vehicleState.fuel)}%`;
    energyFillEl.style.width = `${Math.max(0, Math.min(100, vehicleState.fuel))}%`;
    energyFillEl.classList.toggle('low', vehicleState.fuel < 20);
    hudTimeEl.textContent = dayState.timeLabel;

    indLBtn.classList.toggle('active-blink', (vehicleState.indicator === 'left' || vehicleState.indicator === 'hazard') && blinkOn);
    indRBtn.classList.toggle('active-blink', (vehicleState.indicator === 'right' || vehicleState.indicator === 'hazard') && blinkOn);
    indHBtn.classList.toggle('hazard-blink', vehicleState.indicator === 'hazard' && blinkOn);

    document.getElementById('widget-dist').textContent = (vehicleState.distance / 1000).toFixed(1);
    document.getElementById('widget-avg').textContent = String(Math.round(speedKmh));

    statusBar.update(dayState, currentBiome, currentRoadPreset, rainWet);

    const worldMirrorState = {
      biomeGroundCss: currentBiome.groundCss,
      isWet: rainWet > 0.25,
      roadCurveAt: getRoadCenterX,
      rearVehicleDist: trafficSpawner.getNearestRearDistance(vehicleState.position.z),
    };
    rearViewMirror.render(vehicleState, worldMirrorState, dayState);
    reverseCam.update(vehicleState.isReversing, vehicleState, worldMirrorState, rearD, dayState);
    minimap.render(vehicleState, currentBiome, currentRoadPreset, getRoadCenterX, landmarksScratch);
    if (fullMap.isOpen()) {
      fullMap.draw(vehicleState, currentBiome, currentRoadPreset, getRoadCenterX, landmarksScratch);
    }
  }

  // Render Scene
  renderer.clear();
  renderer.render(scene, camera);

  frameId = isSoftwareGl ? afterDraw(tick) : requestAnimationFrame(tick);
}

tick();

window.addEventListener('beforeunload', () => {
  persistSnapshot();
  cancelAnimationFrame(frameId);
  clearTimeout(frameId);
  trafficSpawner.clearAll();
  shipTraffic.dispose();
  renderer.dispose();
});
