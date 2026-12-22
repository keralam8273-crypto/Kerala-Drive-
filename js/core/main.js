// File: js/core/main.js
// Central orchestrator for Kerala Roads 3D (Zero-Build Native ES Modules)
import * as THREE from 'three';
import { createRenderer } from './renderer.js';
import { createLighting } from './lighting.js';
import { updateHoodCamera } from './camera-hood.js';
import { updateChaseCamera } from './camera-chase.js';
import { createOrbitCameraState, updateOrbitCamera } from './camera-orbit.js';
import { updateRealReverseCamera } from './camera-reverse.js';
import { createCamera360State, attachCamera360Controls, updateCamera360 } from './camera-360.js';
import { createKeyboardControls } from './controls-keyboard.js';
import { createTiltSteerControl } from './controls-tilt-steer.js';
import { applyKeyboardOnlyMode } from './controls-keyboard-only.js';
import { createCarBusController } from './controllers/ctrl-car-bus.js';
import { createAutoScooterController } from './controllers/ctrl-auto-scooter.js';
import { createTrainController } from './controllers/ctrl-train.js';
import { createBoatShipController } from './controllers/ctrl-boat-ship.js';
import { createAirplaneController, stepAirplanePhysics } from './controllers/ctrl-airplane.js';
import { createHelicopterController, stepHelicopterPhysics } from './controllers/ctrl-helicopter.js';
import { createChunkPool } from './chunk-pool.js';
import { createRoadTexture } from './procedural-loader.js';
import { createWorldTransitions } from './world-transitions.js';

// Smart Collision-Risk-Only Sensors
import { checkFrontProximity } from '../sensors/proximity-front.js';
import { checkSideProximity } from '../sensors/proximity-side.js';
import { checkRearProximity } from '../sensors/proximity-rear.js';
import { createSensorBeepAudio } from '../sensors/sensor-beep-audio.js';

// Audio (Web Audio API procedural only — NO instrumental background music)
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

// Vehicle core, Smart Auto-Drive & Mods
import { createVehicleState, stepVehiclePhysics } from '../vehicles/base-physics.js';
import { computeScenicAutoDrive } from '../vehicles/auto-drive/autodrive-scenic.js';
import { computeNormalAutoDrive } from '../vehicles/auto-drive/autodrive-normal.js';
import { computeSportsAutoDrive } from '../vehicles/auto-drive/autodrive-sports.js';
import { mergeAutoDriveWithManual } from '../vehicles/auto-drive/autodrive-override.js';
import { applyPaintMod } from '../vehicles/mods/mod-paint.js';
import { applyPlateMod } from '../vehicles/mods/mod-plates.js';
import { applyRimMod } from '../vehicles/mods/mod-rims.js';
import { getTireGrip } from '../vehicles/mods/mod-tires.js';
import { applySuspensionMod } from '../vehicles/mods/mod-suspension.js';
import { applyLightsMod } from '../vehicles/mods/mod-lights.js';
import { applyAccessoryMod } from '../vehicles/mods/mod-accessories.js';
import { applyDashboardTheme } from '../vehicles/mods/mod-dashboard.js';
import { createTuningState, applyTuning } from '../vehicles/mods/mod-tuning.js';

// Vehicles Roster (all with solid black tinted windows & safe fictional KL-00 plates)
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
import * as vPropPlane from '../vehicles/airplane-prop.js';
import * as vJetPlane from '../vehicles/airplane-jet.js';
import * as vHeli from '../vehicles/helicopter.js';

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

// Trains (10+ coaches each)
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

// Road Presets & Multi-Track Railway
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
import { getRailCenterX, getRailHeading, buildMultiTrackChunk, getTrackLaneOffset } from '../roads/rail-track-multi.js';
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

// Props, Footpaths & Flags
import { buildFootpath } from '../roads/props/footpath.js';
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

// Phone & Apps (Android Nav Bar + Recents history)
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

// Map & Navigation Routing
import { createCircleMinimap } from '../map/minimap-circle.js';
import { createNavRouter } from '../map/nav-routing.js';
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
  vPropPlane, vJetPlane, vHeli,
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

const MAJOR_LANDMARKS = [
  'school', 'madrasa', 'mosque', 'temple', 'church', 'police-station',
  'hospital', 'airport', 'railway-amrit-bharat', 'railway-station',
  'bus-stand', 'org-unit-office', 'org-district-hq', 'party-office',
  'fuel-station', 'ev-charger', 'ration-shop',
];

const FOOTPATH_BIOMES = new Set([
  'urban-town', 'mega-city', 'heritage-zone', 'industrial-area', 'chinatown',
]);

// ---------- SHARED-GEOMETRY LUSH TREES & OFF-ROAD TERRAIN PROPS ----------
let treeAssets = null;
let sharedPondGeo = null;
let sharedPondMat = null;
let sharedMoundGeo = null;
let sharedMoundMat = null;
let sharedDirtMat = null;

function ensureTreeAssets() {
  if (treeAssets) return treeAssets;
  const palmCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.35, 3.0, 0.12),
    new THREE.Vector3(0.95, 6.2, -0.08),
    new THREE.Vector3(1.2, 9.0, 0.1),
  ]);
  const palmTrunkGeo = new THREE.TubeGeometry(palmCurve, 9, 0.24, 6, false);
  const frondCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.55, 1.5),
    new THREE.Vector3(0, 0.15, 3.2),
    new THREE.Vector3(0, -1.05, 4.7),
  ]);
  const palmFrondGeo = new THREE.TubeGeometry(frondCurve, 6, 0.26, 4, false);
  palmFrondGeo.scale(2.4, 0.26, 1);

  treeAssets = {
    palmTrunkGeo,
    palmTrunkMat: new THREE.MeshStandardMaterial({ color: 0x6f4c2f, roughness: 0.94 }),
    palmFrondGeo,
    palmFrondMatDark: new THREE.MeshStandardMaterial({ color: 0x1e6b29, roughness: 0.8 }),
    palmFrondMatLight: new THREE.MeshStandardMaterial({ color: 0x2f8532, roughness: 0.78 }),
    coconutGeo: new THREE.SphereGeometry(0.24, 6, 5),
    coconutMat: new THREE.MeshStandardMaterial({ color: 0x4d6b26, roughness: 0.82 }),

    pineTrunkGeo: new THREE.CylinderGeometry(0.22, 0.34, 3.4, 6),
    pineTrunkMat: new THREE.MeshStandardMaterial({ color: 0x563720, roughness: 0.95 }),
    pineCone1Geo: new THREE.ConeGeometry(2.7, 5.2, 7),
    pineCone2Geo: new THREE.ConeGeometry(1.95, 4.3, 7),
    pineCone3Geo: new THREE.ConeGeometry(1.25, 3.2, 7),
    pineMat1: new THREE.MeshStandardMaterial({ color: 0x174426, roughness: 0.9 }),
    pineMat2: new THREE.MeshStandardMaterial({ color: 0x1f5c33, roughness: 0.88 }),

    cactusStemGeo: new THREE.CylinderGeometry(0.32, 0.38, 4.2, 8),
    cactusArmGeo: new THREE.CylinderGeometry(0.2, 0.22, 1.8, 7),
    cactusMat: new THREE.MeshStandardMaterial({ color: 0x3b7a3d, roughness: 0.86 }),

    canopyTrunkGeo: new THREE.CylinderGeometry(0.24, 0.44, 4.8, 7),
    canopyTrunkMat: new THREE.MeshStandardMaterial({ color: 0x5c3c24, roughness: 0.94 }),
    canopyBlobGeo: new THREE.DodecahedronGeometry(2.55, 1),
    canopyMatDeep: new THREE.MeshStandardMaterial({ color: 0x165224, roughness: 0.86 }),
    canopyMatMid: new THREE.MeshStandardMaterial({ color: 0x267330, roughness: 0.84 }),
  };

  sharedPondGeo = new THREE.CircleGeometry(14, 18);
  sharedPondMat = new THREE.MeshStandardMaterial({ color: 0x0e7490, roughness: 0.16, metalness: 0.45 });
  sharedMoundGeo = new THREE.SphereGeometry(22, 10, 6);
  sharedMoundGeo.scale(1.6, 0.26, 1.2);
  sharedMoundMat = new THREE.MeshStandardMaterial({ color: 0x2d6a36, roughness: 0.95 });
  sharedDirtMat = new THREE.MeshStandardMaterial({ color: 0x8b6f4e, roughness: 0.96 });
  return treeAssets;
}

function tagShared(mesh) {
  mesh.userData.sharedGeo = true;
  mesh.userData.sharedMat = true;
  return mesh;
}

function createTree(type, seed = 0) {
  const g = new THREE.Group();
  if (type === 'none') return g;
  const a = ensureTreeAssets();

  if (type === 'palm') {
    g.add(tagShared(new THREE.Mesh(a.palmTrunkGeo, a.palmTrunkMat)));
    for (let c = 0; c < 3; c++) {
      const ca = (c / 3) * Math.PI * 2;
      const nut = tagShared(new THREE.Mesh(a.coconutGeo, a.coconutMat));
      nut.position.set(1.2 + Math.cos(ca) * 0.34, 8.6, 0.1 + Math.sin(ca) * 0.34);
      g.add(nut);
    }
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + (seed % 5) * 0.18;
      const frond = tagShared(new THREE.Mesh(a.palmFrondGeo, i % 2 === 0 ? a.palmFrondMatDark : a.palmFrondMatLight));
      frond.position.set(1.2, 8.95 + (i % 2 === 0 ? 0.12 : -0.05), 0.1);
      frond.rotation.y = ang;
      frond.rotation.x = i % 2 === 0 ? -0.18 : 0.12;
      g.add(frond);
    }
    g.rotation.y = (seed * 2.13) % (Math.PI * 2);
    const sc = 0.88 + ((Math.abs(seed) % 5) * 0.08);
    g.scale.set(sc, sc, sc);
    return g;
  }

  if (type === 'pine') {
    const trunk = tagShared(new THREE.Mesh(a.pineTrunkGeo, a.pineTrunkMat));
    trunk.position.y = 1.7;
    const c1 = tagShared(new THREE.Mesh(a.pineCone1Geo, a.pineMat1));
    c1.position.y = 4.6;
    const c2 = tagShared(new THREE.Mesh(a.pineCone2Geo, a.pineMat2));
    c2.position.y = 7.2;
    const c3 = tagShared(new THREE.Mesh(a.pineCone3Geo, a.pineMat1));
    c3.position.y = 9.4;
    g.add(trunk, c1, c2, c3);
    return g;
  }

  if (type === 'cactus') {
    const stem = tagShared(new THREE.Mesh(a.cactusStemGeo, a.cactusMat));
    stem.position.y = 2.1;
    const armR = tagShared(new THREE.Mesh(a.cactusArmGeo, a.cactusMat));
    armR.position.set(0.68, 2.55, 0);
    armR.rotation.z = -Math.PI / 3;
    const armL = tagShared(new THREE.Mesh(a.cactusArmGeo, a.cactusMat));
    armL.position.set(-0.62, 1.95, 0);
    armL.rotation.z = Math.PI / 3;
    g.add(stem, armR, armL);
    return g;
  }

  const trunk = tagShared(new THREE.Mesh(a.canopyTrunkGeo, a.canopyTrunkMat));
  trunk.position.y = 2.4;
  const s = type === 'canopy' ? 1.25 : 0.96;
  const b1 = tagShared(new THREE.Mesh(a.canopyBlobGeo, a.canopyMatDeep));
  b1.position.set(0, 5.8 * s, 0);
  b1.scale.set(1.15 * s, 0.85 * s, 1.05 * s);
  const b2 = tagShared(new THREE.Mesh(a.canopyBlobGeo, a.canopyMatMid));
  b2.position.set(1.35 * s, 5.2 * s, 0.6 * s);
  b2.scale.set(0.75 * s, 0.68 * s, 0.78 * s);
  const b3 = tagShared(new THREE.Mesh(a.canopyBlobGeo, a.canopyMatMid));
  b3.position.set(-1.15 * s, 5.35 * s, -0.55 * s);
  b3.scale.set(0.72 * s, 0.66 * s, 0.74 * s);
  g.add(trunk, b1, b2, b3);
  g.rotation.y = (seed * 1.618) % (Math.PI * 2);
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
let currentBiome = BIOMES[0];
let currentRoadPreset = ROAD_PRESETS[0];
let roadMode = 'curved';
let sportsModeActive = false;
let autoDriveMode = 'off';
let cameraMode = 'chase';
let controlMode = 'wheel';
let steerSide = 'left';
let drivingSide = 'left';
let timeScale = 1.0;
let elapsedSeconds = 0;
let lowFuelAlerted = false;
let routeArrivedNotified = false;
let activeCall = null;
let arrivedVehicleMod = null;
let messages = [];
let trafficDensity = 'moderate';
let trainTrackIdx = 0;

// Scratch arrays reused across frames to avoid GC stalls
const signalZonesScratch = [];
const landmarksScratch = [];
const roadMatsScratch = [];
const combinedObsScratch = [];
const pondsScratch = [];

// Safe fictional simulation plate default (NO real RTO registration numbers)
const mods = {
  paint: 0xf1f5f9,
  plate: 'KL-00-SIM',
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

function getRoadCenterX(z) {
  return roadMode === 'straight' ? getStraightRoadCenterX(z) : getCurvedRoadCenterX(z);
}
function getRoadHeading(z) {
  return roadMode === 'straight' ? getStraightRoadHeading(z) : getCurvedRoadHeading(z);
}
function getRailCenterXWorld(z) {
  return getRailCenterX(z, getRoadCenterX);
}

// ---------- MULTI-TRACK BIDIRECTIONAL 10+ COACH TRAINS ----------
function prepareArticulatedTrain(mod, startZ, trackIndex, speedMs) {
  const mesh = mod.createVehicle();
  mesh.position.set(0, 0, 0);
  mesh.rotation.set(0, 0, 0);
  mesh.children.forEach((child) => {
    if (child.isMesh && child.geometry?.type === 'PlaneGeometry') {
      child.visible = false;
    }
  });
  scene.add(mesh);
  return {
    mesh,
    centerZ: startZ,
    trackIndex,
    speedMs,
    trackOffset: getTrackLaneOffset(trackIndex, 2),
  };
}

function updateArticulatedTrain(train, playerZ, dt) {
  train.centerZ += train.speedMs * dt;
  if (train.speedMs > 0 && train.centerZ > playerZ + 320) {
    train.centerZ = playerZ - 360;
  } else if (train.speedMs < 0 && train.centerZ < playerZ - 320) {
    train.centerZ = playerZ + 380;
  }

  const coaches = train.mesh.userData?.coaches;
  const coachStep = train.mesh.userData?.coachStep || 12.22;
  if (!coaches || coaches.length === 0) {
    const rx = getRailCenterX(train.centerZ, getRoadCenterX);
    const ang = getRailHeading(train.centerZ, getRoadCenterX);
    train.mesh.position.set(rx + Math.cos(ang) * train.trackOffset, 0.34, train.centerZ - Math.sin(ang) * train.trackOffset);
    train.mesh.rotation.y = ang;
    return;
  }

  const count = coaches.length;
  const halfSpan = ((count - 1) * coachStep) / 2;
  for (let i = 0; i < count; i++) {
    const coachZ = train.centerZ + (halfSpan - i * coachStep);
    const rx = getRailCenterX(coachZ, getRoadCenterX);
    const ang = getRailHeading(coachZ, getRoadCenterX);
    const coach = coaches[i];
    coach.position.set(
      rx + Math.cos(ang) * train.trackOffset,
      0.34,
      coachZ - Math.sin(ang) * train.trackOffset
    );
    coach.rotation.y = ang;
  }
}

const trainA = prepareArticulatedTrain(tVBBlue, -40, 0, 29);
const trainB = prepareArticulatedTrain(tVBSaffron, 240, 1, -24);

// Smart AI NPC Traffic & Coastal Ship Traffic
const trafficSpawner = createTrafficSpawner(scene, trafficDensity);
trafficSpawner.setDrivingSide(drivingSide);
const shipTraffic = createShipTraffic(scene);

// True 360° 2D Radial Chunk Pool
const CHUNK_SIZE = 120;
const chunkPool = createChunkPool(scene, CHUNK_SIZE);

// ---------- VEHICLE-SPECIFIC TRANSPARENT CONTROLLERS ----------
const controlsLayerEl = document.getElementById('drive-controls-layer');
const tiltCtrl = createTiltSteerControl();
let activeController = null;

function mountControllerForVehicle(spec) {
  if (activeController) {
    activeController.destroy();
    activeController = null;
  }
  if (!controlsLayerEl) return;

  if (spec.isAirplane) {
    activeController = createAirplaneController(controlsLayerEl);
  } else if (spec.isHelicopter) {
    activeController = createHelicopterController(controlsLayerEl);
  } else if (spec.isTrain) {
    activeController = createTrainController(controlsLayerEl, {
      onHornStart: () => hornAudio.start('train'),
      onHornStop: () => hornAudio.stop(),
      onSwitchTrack: () => {
        trainTrackIdx = trainTrackIdx === 0 ? 1 : 0;
        notifBanner.show('Track Switch', `Shifted to Track ${trainTrackIdx + 1}`);
      },
    });
  } else if (spec.isBoat) {
    activeController = createBoatShipController(controlsLayerEl);
  } else if (spec.id === 'auto-rickshaw' || spec.id === 'electric-scooter') {
    activeController = createAutoScooterController(controlsLayerEl);
  } else {
    activeController = createCarBusController(controlsLayerEl, { controlMode });
  }
  syncControlVisibility();
}

function syncControlVisibility() {
  const inPlaying = stateManager ? stateManager.isPlaying() : false;
  const hideForKb = controlMode === 'keyboard' && !vehicleState.spec.isAir;
  applyKeyboardOnlyMode(hideForKb || !inPlaying, controlsLayerEl);
  controlsLayerEl?.classList.toggle('steer-right', steerSide === 'right');
  activeController?.setSteerMode?.(controlMode);
}

async function applyControlMode(mode) {
  const valid = ['wheel', 'tilt', 'swipe', 'arrows', 'keyboard'];
  const next = valid.includes(mode) ? mode : 'wheel';
  if (next === 'tilt') {
    const res = await tiltCtrl.enable();
    if (!res.ok) {
      tiltCtrl.disable();
      controlMode = 'wheel';
      syncControlVisibility();
      return res;
    }
  } else {
    tiltCtrl.disable();
  }
  controlMode = next;
  syncControlVisibility();
  persistSnapshot();
  return { ok: true };
}

function applySteerSide(side) {
  steerSide = side === 'right' ? 'right' : 'left';
  controlsLayerEl?.classList.toggle('steer-right', steerSide === 'right');
  persistSnapshot();
}

function applyDrivingSide(side) {
  drivingSide = side === 'right' ? 'right' : 'left';
  trafficSpawner.setDrivingSide(drivingSide);
  persistSnapshot();
}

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
      vehicleState.position.y = -0.2;
    } else if (mod.SPEC.isAir) {
      vehicleState.position.y = Math.max(prevPos.y, 6);
      vehicleState.speed = mod.SPEC.isAirplane ? 32 : 0;
    } else if (mod.SPEC.isTrain) {
      const rx = getRailCenterX(prevPos.z, getRoadCenterX);
      vehicleState.position.x = rx + getTrackLaneOffset(trainTrackIdx, 2);
      vehicleState.position.y = 0.34;
    } else {
      vehicleState.position.y = 0;
    }
  }
  mods.horn = mod.SPEC.hornPreset || 'car';
  hornAudio.setPreset(mods.horn);
  scene.add(vehicleMesh);
  if (!mod.SPEC.isAir && !mod.SPEC.isBoat) {
    applyPlateMod(vehicleMesh, mod.SPEC.number || mods.plate);
  }
  mountControllerForVehicle(mod.SPEC);
  const wv = document.getElementById('widget-vehicle');
  if (wv) wv.textContent = mod.SPEC.name.split(' ')[0];
}

function spawnVehicleById(id) {
  const mod = VEHICLE_MODULES.find((m) => m.SPEC.id === id);
  if (mod) spawnVehicleByMod(mod, true);
}

// ---------- 2D OPEN-WORLD CHUNK BUILDERS (ZERO VOID IN 360°) ----------
let sharedStreetPoleGeo = null;
let sharedStreetPoleMat = null;

function buildOffRoadChunk(ix, iz) {
  ensureTreeAssets();
  const len = CHUNK_SIZE;
  const xCenter = ix * len;
  const zStart = iz * len;
  const zMid = zStart + len / 2;
  const group = new THREE.Group();
  const obstacles = [];
  const ponds = [];
  const seed = ix * 73856093 ^ iz * 19349663;
  const hash = (n) => Math.abs(Math.sin((seed + n) * 0.00173) * 43758.5453) % 1;

  // Sea water plane on far western side for coastal biomes
  const isWesternSea = currentBiome.coastalWeight > 0.35 && ix <= -1;
  const groundMat = new THREE.MeshStandardMaterial({
    color: isWesternSea ? 0x0c4a6e : currentBiome.groundColor,
    roughness: isWesternSea ? 0.18 : 0.94,
    metalness: isWesternSea ? 0.45 : 0.02,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(len + 1.5, len + 1.5), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(xCenter, isWesternSea ? -0.15 : -0.03, zMid);
  ground.receiveShadow = true;
  group.add(ground);

  if (isWesternSea) {
    return { group, obstacles, roadMats: [], flags: [], lamps: [], signalZones: [], landmark: null, crossingZ: null, ponds, zStart };
  }

  // Rolling Kerala hillock / paddy berm
  if (hash(11) > 0.45) {
    const mound = tagShared(new THREE.Mesh(sharedMoundGeo, sharedMoundMat));
    mound.position.set(xCenter + (hash(13) - 0.5) * 40, -1.2, zMid + (hash(17) - 0.5) * 40);
    group.add(mound);
  }

  // Rural dirt track crossing east-west when adjacent to junctions
  if (Math.abs(iz) % 3 === 1 && Math.abs(ix) <= 2) {
    const dirt = new THREE.Mesh(new THREE.PlaneGeometry(len + 1, 6.2), sharedDirtMat);
    dirt.rotation.x = -Math.PI / 2;
    dirt.position.set(xCenter, 0.015, zMid);
    dirt.userData.sharedMat = true;
    group.add(dirt);
  }

  // Occasional village pond / backwater pocket (triggers real Water-to-Boat transition!)
  if (hash(23) > 0.72 && Math.abs(ix) >= 1) {
    const px = xCenter + (hash(29) - 0.5) * 34;
    const pz = zMid + (hash(31) - 0.5) * 34;
    const pond = tagShared(new THREE.Mesh(sharedPondGeo, sharedPondMat));
    pond.rotation.x = -Math.PI / 2;
    pond.position.set(px, 0.02, pz);
    group.add(pond);
    ponds.push({ x: px, z: pz, r: 13 });
  }

  // Traditional Kerala Nalukettu village house tucked in the greenery
  if (hash(41) > 0.62) {
    const hx = xCenter + (hash(43) - 0.5) * 52;
    const hz = zMid + (hash(47) - 0.5) * 52;
    const house = buildNalukettu(Math.abs(ix * 7 + iz));
    house.position.set(hx, 0, hz);
    house.rotation.y = hash(53) * Math.PI * 2;
    group.add(house);
    obstacles.push({ x: hx, z: hz, r: 8.5 });
  }

  // Scattered coconut palms & tropical canopy trees (shared geometry = ultra low lag)
  const treeType = currentBiome.treeType === 'none' ? 'palm' : currentBiome.treeType;
  for (let i = 0; i < 8; i++) {
    const tx = xCenter + (hash(60 + i * 3) - 0.5) * (len - 14);
    const tz = zStart + 10 + hash(70 + i * 5) * (len - 20);
    const t = createTree(i % 3 === 0 ? 'canopy' : treeType, seed + i * 11);
    t.position.set(tx, 0, tz);
    group.add(t);
    obstacles.push({ x: tx, z: tz, r: 0.7 });
  }

  return { group, obstacles, roadMats: [], flags: [], lamps: [], signalZones: [], landmark: null, crossingZ: null, ponds, zStart };
}

function buildCorridorChunk(iz) {
  const len = CHUNK_SIZE;
  const zStart = iz * len;
  const zMid = zStart + len / 2;
  const cx = getRoadCenterX(zMid);
  const halfW = currentRoadPreset.width / 2;
  const group = new THREE.Group();
  const obstacles = [];
  const roadMats = [];
  const flags = [];
  const lamps = [];
  const signalZones = [];
  const ponds = [];
  let landmark = null;
  let crossingZ = null;
  let sportsGateZ = null;
  let sportsTrackX = null;

  // Seamless base ground covering corridor tile width (matches adjacent 2D off-road chunks)
  const groundMat = new THREE.MeshStandardMaterial({
    color: currentBiome.groundColor,
    roughness: 0.94,
    metalness: 0.02,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(len + 1.5, len + 1.5), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -0.025, zMid);
  ground.receiveShadow = true;
  group.add(ground);

  // Wider Textured Charcoal Asphalt Road Ribbon with Crisp White Dashed Dividers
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

  // Multi-Track Curved Railway Corridor (swings gracefully across fields/hills)
  group.add(buildMultiTrackChunk(zStart, len, getRoadCenterX, 2));

  // Footpaths / Sidewalks
  const isJunctionChunk = iz > 0 && (iz % 5 === 1 || iz % 5 === 3);
  const isLandmarkChunk = iz >= 1 && iz % 3 === 0;
  const showFootpath =
    FOOTPATH_BIOMES.has(currentBiome.id) ||
    isJunctionChunk ||
    isLandmarkChunk ||
    (Math.abs(iz) % 2 === 1 && currentBiome.coastalWeight < 0.7);
  if (showFootpath) {
    group.add(
      buildFootpath(cx, zStart, len, halfW, {
        left: currentBiome.coastalWeight < 0.5,
        right: true,
        withRailing: isJunctionChunk || isLandmarkChunk,
      })
    );
  }

  // Biome-specific scenery
  currentBiome.populate(group, zStart, len, cx, halfW);

  // Roadside lush trees
  if (currentBiome.treeType !== 'none') {
    for (let i = 0; i < 6; i++) {
      const tz = zStart + 10 + i * 19;
      const rx = getRoadCenterX(tz);
      if (currentBiome.coastalWeight < 0.5) {
        const tL = createTree(currentBiome.treeType, iz * 17 + i * 3);
        const lx = rx - halfW - 7.8 - (i % 3) * 4;
        tL.position.set(lx, 0, tz);
        group.add(tL);
        obstacles.push({ x: lx, z: tz, r: 0.65 });
      }
      const tR = createTree(currentBiome.treeType, iz * 23 + i * 5 + 1);
      const rxt = rx + halfW + 8.8 + ((i + 1) % 3) * 4;
      tR.position.set(rxt, 0, tz);
      group.add(tR);
      obstacles.push({ x: rxt, z: tz, r: 0.65 });
    }
  }

  // Automatic Street Lights
  if (!sharedStreetPoleGeo) {
    sharedStreetPoleGeo = new THREE.CylinderGeometry(0.1, 0.14, 6.2, 6);
    sharedStreetPoleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 });
  }
  const footOffset = showFootpath ? 2.6 : 1.6;
  for (let lz = 18; lz < len; lz += 42) {
    const zPos = zStart + lz;
    const rx = getRoadCenterX(zPos);
    const side = (lz / 42) % 2 === 0 ? 1 : -1;
    if (side === -1 && currentBiome.coastalWeight > 0.6) continue;
    const pole = tagShared(new THREE.Mesh(sharedStreetPoleGeo, sharedStreetPoleMat));
    pole.position.set(rx + side * (halfW + footOffset), 3.1, zPos);
    const lamp = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.2, 0.4),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xfde68a, emissiveIntensity: 0 })
    );
    lamp.position.set(rx + side * (halfW + footOffset - 0.6), 6.2, zPos);
    lamp.userData.nightLamp = true;
    lamps.push(lamp);
    group.add(pole, lamp);
    obstacles.push({ x: rx + side * (halfW + footOffset), z: zPos, r: 0.4 });
  }

  // Road Props
  if (currentRoadPreset.type === 'NH') {
    group.add(buildGuardRail(cx + halfW + (showFootpath ? 2.8 : 0.8), zMid, 36));
    if (currentBiome.coastalWeight < 0.4) {
      group.add(buildGuardRail(cx - halfW - (showFootpath ? 2.8 : 0.8), zMid, 36));
    }
  } else {
    group.add(buildCompoundWall(cx + halfW + 5.8, zStart + 24, 24));
    if (currentBiome.coastalWeight < 0.4) {
      group.add(buildFence(cx - halfW - 5.8, zStart + 80, 22));
    }
  }

  const kmLabel = Math.max(1, Math.abs(Math.floor(zStart / len)) + 1);
  group.add(buildMilestone(cx + halfW + (showFootpath ? 2.8 : 1.7), zStart + 8, currentRoadPreset, kmLabel));

  if (currentRoadPreset.type === 'SH' && Math.abs(iz) % 3 === 1) {
    group.add(buildSpeedBreaker(cx, zStart + 42, currentRoadPreset.width));
  }
  if (Math.abs(iz) % 5 === 3) {
    const bx = cx - halfW + 1.4;
    group.add(buildBarricade(bx, zStart + 72));
    obstacles.push({ x: bx, z: zStart + 72, r: 1.0 });
  }
  if (iz === 0 || (iz > 0 && iz % 9 === 0)) {
    group.add(buildWelcomeArch(cx, zStart + 22, currentRoadPreset.width, currentBiome.shortName.toUpperCase(), 'സ്വാഗതം · KERALA ROADS'));
  }

  if (Math.abs(iz) % 2 === 0 && currentBiome.coastalWeight < 0.9) {
    const flagBuilder = FLAG_BUILDERS[Math.abs(iz) % FLAG_BUILDERS.length];
    const stand = buildFlagStand(cx + halfW + 3.4, zStart + 92, flagBuilder);
    stand.traverse((o) => { if (o.userData?.waveFlag) flags.push(o); });
    group.add(stand);
    group.add(buildNoticeBoard(cx + halfW + 6.4, zStart + 95, `NB_${iz}`));
  }

  // Real Connected Branching Roads & Junctions (3-way T-junctions & 4-way crossroads!)
  if (iz > 0 && iz % 5 === 1) {
    const side = (iz / 5) % 2 < 1 ? 1 : -1;
    group.add(buildJunction3Way(cx, zMid, halfW, side));
    signalZones.push({ type: 'junction', z: zMid, phaseOffset: iz * 3.1 });
  } else if (iz > 0 && iz % 5 === 3) {
    group.add(buildJunction4Way(cx, zMid, halfW));
    signalZones.push({ type: 'junction', z: zMid, phaseOffset: iz * 4.3 });
  } else if (iz > 0 && iz % 8 === 2) {
    group.add(buildTollBooth(cx, zMid, halfW));
    signalZones.push({ type: 'toll', z: zMid, phaseOffset: 0 });
  } else if (iz > 0 && iz % 10 === 5) {
    group.add(buildOverbridge(cx, zMid, halfW));
  } else if (iz > 0 && iz % 11 === 6) {
    group.add(buildUnderpass(cx, zMid, halfW));
  } else if (iz > 0 && iz % 12 === 7 && currentBiome.id === 'hill-station') {
    group.add(buildTunnel(cx, zMid, halfW));
  } else if (iz > 0 && iz % 9 === 3) {
    const lc = buildLevelCrossing(cx, zMid, halfW);
    crossingZ = lc.userData.crossingZ;
    signalZones.push({ type: 'crossing', z: crossingZ, phaseOffset: iz * 5.7 });
    group.add(lc);
  } else if (iz > 0 && iz % 6 === 2 && currentBiome.coastalWeight > 0.6) {
    group.add(buildFerryCrossing(cx, zMid, halfW));
  }

  if (currentRoadPreset.type === 'NH' && iz % 2 === 0) {
    group.add(buildServiceRoad(cx, zStart, len, halfW));
  }
  if (currentRoadPreset.type === 'NH' && iz % 4 === 2) {
    group.add(buildExitRamp(cx, zStart + 86, halfW));
  }
  if (currentBiome.id === 'kerala-village' && iz % 3 === 2) {
    group.add(buildDirtTrack(cx, zStart + 36, halfW));
  }

  if (sportsModeActive || (iz > 0 && iz % 6 === 4)) {
    const sp = buildSportsTrackDetour(cx, zStart, len, halfW);
    sportsGateZ = sp.gateZ;
    sportsTrackX = sp.trackX;
    group.add(sp.group);
  }

  // Major Landmarks strictly spaced 360m+ apart
  if (isLandmarkChunk) {
    const lmType = MAJOR_LANDMARKS[Math.floor(iz / 3) % MAJOR_LANDMARKS.length];
    const builder = BUILDING_BUILDERS[lmType];
    if (builder) {
      const lm = builder(iz);
      const side = (iz / 3) % 2 === 0 ? 1 : -1;
      const distOut = lmType === 'airport' || lmType === 'railway-amrit-bharat' ? 38 : 23;
      const lx = cx + side * (halfW + distOut);
      const lz = zMid;
      lm.position.set(lx, 0, lz);
      lm.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2;
      lm.traverse((o) => { if (o.userData?.waveFlag) flags.push(o); });
      group.add(lm);
      obstacles.push({ x: lx, z: lz, r: lm.userData?.radius || 10 });
      landmark = { x: lx, z: lz, type: lmType, label: lmType.replace(/-/g, ' ') };
    }
  } else if (Math.abs(iz) % 2 === 1 && currentBiome.coastalWeight < 0.7) {
    const type = currentBiome.id === 'mega-city' || currentBiome.id === 'urban-town' ? 'commercial-glass' : 'shop-2floor';
    const b = BUILDING_BUILDERS[type](Math.abs(iz));
    const bx = cx + halfW + 18;
    b.position.set(bx, 0, zStart + 46);
    b.rotation.y = -Math.PI / 2;
    group.add(b);
    obstacles.push({ x: bx, z: zStart + 46, r: 9 });
  }

  return { group, obstacles, roadMats, flags, lamps, signalZones, landmark, crossingZ, sportsGateZ, sportsTrackX, ponds, zStart };
}

function buildChunk2D(ix, iz) {
  return ix === 0 ? buildCorridorChunk(iz) : buildOffRoadChunk(ix, iz);
}

function stream2DChunks(px, pz) {
  const cIx = Math.round(px / CHUNK_SIZE);
  const cIz = Math.floor(pz / CHUNK_SIZE);
  const rX = 2;
  const behindZ = 1;
  const aheadZ = 2;
  for (let ix = cIx - rX; ix <= cIx + rX; ix++) {
    for (let iz = cIz - behindZ; iz <= cIz + aheadZ; iz++) {
      if (!chunkPool.has(ix, iz)) {
        chunkPool.set(ix, iz, buildChunk2D(ix, iz));
      }
    }
  }
  chunkPool.pruneOutside2D(cIx, cIz, rX, behindZ, aheadZ);
}

function rebuildWorldAround(z, x = 0) {
  chunkPool.clearAll();
  stream2DChunks(x, z);
  trafficSpawner.seedInitial(z, getRoadCenterX, getRoadHeading, currentRoadPreset.width / 2, currentRoadPreset.lanes);
  shipTraffic.resetAround(z, getRoadCenterX);
}

// ---------- UI, PHONE, CIRCULAR MINIMAP & NAVIGATION ----------
const notifBanner = createNotificationBanner();
const statusBar = createStatusBar();
const bookmarks = createBookmarkStore();
const navRouter = createNavRouter();
const sensorDangerPill = document.getElementById('sensor-danger-pill');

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
contextAction?.addEventListener('click', () => {
  const fn = promptHandler;
  hidePrompt();
  fn?.();
});
contextDismiss?.addEventListener('click', hidePrompt);

function pushMessage(from, text) {
  const d = dayNight.update(0);
  messages.push({ from, text, time: d.timeLabel });
}

function startVehicleCall(vehicleSpec) {
  audioManager.unlock();
  activeCall = { vehicle: vehicleSpec, status: 'Calling…' };
  phone.openApp('Phone Call', (c) => renderCallApp(c, phoneAppCtx), 'call', true);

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
    notifBanner.show('Messages', msgText, () => openPhoneApp('messages'));
    activeCall = null;

    window.setTimeout(() => {
      arrivedVehicleMod = VEHICLE_MODULES.find((m) => m.SPEC.id === vehicleSpec.id) || vCar;
      const arriveMsg = `Your ${vehicleSpec.name} has arrived nearby.`;
      pushMessage(vehicleSpec.name, arriveMsg);
      notifBanner.show('Vehicle Arrived', arriveMsg, () => openPhoneApp('messages'));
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
  rebuildWorldAround(vehicleState.position.z, vehicleState.position.x);
});

const minimap = createCircleMinimap(
  document.getElementById('minimap-canvas'),
  () => fullMap.toggle(true)
);

const PAGE2_APPS = [
  { id: 'map', label: 'Map', icon: '🗺️' },
  { id: 'garage', label: 'Garage', icon: '🛠️' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
  { id: 'weather', label: 'Weather', icon: '🌧️' },
  { id: 'audio', label: 'Audio', icon: '🔊' },
  { id: 'trip', label: 'Trip', icon: '⏱️' },
  { id: 'camera', label: 'Camera', icon: '📷' },
  { id: 'recover', label: 'Recover', icon: '🪝' },
];

function switchBiome(biome) {
  currentBiome = biome;
  rainSystem.setIntensity(biome.rainDefault || 0);
  snowSystem.setActive(!!biome.snowDefault);
  rebuildWorldAround(vehicleState.position.z, vehicleState.position.x);
  persistSnapshot();
}

function switchRoadPreset(preset) {
  currentRoadPreset = preset;
  if (preset.defaultBiome) {
    const b = BIOMES.find((item) => item.id === preset.defaultBiome);
    if (b) {
      currentBiome = b;
      snowSystem.setActive(!!currentBiome.snowDefault);
    }
  }
  rebuildWorldAround(vehicleState.position.z, vehicleState.position.x);
  persistSnapshot();
}

const phoneAppCtx = {
  vehicles: VEHICLE_MODULES.map((m) => m.SPEC),
  biomes: BIOMES,
  roadPresets: ROAD_PRESETS,
  get activeCall() { return activeCall; },
  get messages() { return messages; },
  startVehicleCall,
  getControlMode: () => controlMode,
  setControlMode: (m) => applyControlMode(m),
  getSteerSide: () => steerSide,
  setSteerSide: (s) => applySteerSide(s),
  getDrivingSide: () => drivingSide,
  setDrivingSide: (s) => applyDrivingSide(s),
  getRoadMode: () => roadMode,
  setRoadMode(mode) {
    roadMode = mode === 'straight' ? 'straight' : 'curved';
    rebuildWorldAround(vehicleState.position.z, vehicleState.position.x);
    persistSnapshot();
  },
  getBiomeId: () => currentBiome.id,
  setBiomeById(id) {
    const b = BIOMES.find((item) => item.id === id);
    if (b) switchBiome(b);
  },
  getRoadPresetId: () => currentRoadPreset.id,
  setRoadPresetById(id) {
    const r = ROAD_PRESETS.find((item) => item.id === id);
    if (r) switchRoadPreset(r);
  },
  getAutoDriveMode: () => autoDriveMode,
  setAutoDriveMode(mode) {
    autoDriveMode = ['off', 'scenic', 'normal', 'sports'].includes(mode) ? mode : 'off';
  },
  getTrafficDensity: () => trafficDensity,
  setTrafficDensity(val) {
    trafficDensity = val;
    trafficSpawner.setDensity(val);
    persistSnapshot();
  },
  openDiagnostics: () => openDiagnosticsPanel(),
  openPauseMenu: () => {
    phone.toggle(false);
    togglePause();
  },
  toggleLights: () => {
    vehicleState.lightsOn = !vehicleState.lightsOn;
    notifBanner.show('Lights', vehicleState.lightsOn ? 'Headlights ON' : 'Headlights AUTO/OFF');
  },
  toggleWipers: () => {
    const on = wipers.toggle();
    notifBanner.show('Wipers', on ? 'Wipers ON' : 'Wipers OFF');
  },
  dayNight,
  getTimeScale: () => timeScale,
  setTimeScale: (s) => { timeScale = s; dayNight.setTimeScale(s); },
  refuelVehicle() {
    vehicleState.fuel = 100;
    lowFuelAlerted = false;
    notifBanner.show('Energy Restored', `${vehicleState.spec.isElectric ? 'Battery charged' : 'Fuel tank filled'} to 100%.`);
  },
  openFullMap: () => fullMap.toggle(true),
  getNavProgress: () => navRouter.getProgress(vehicleState, getRoadCenterX),
  setRouteDistanceKm(km) {
    routeArrivedNotified = false;
    const d = navRouter.setDistanceTarget(vehicleState, km, getRoadCenterX);
    notifBanner.show('Route Set', `${d.label} highlighted on minimap.`);
  },
  setRouteDestination(label, x, z, biomeId) {
    routeArrivedNotified = false;
    navRouter.setDestination({ label, x, z, biomeId, targetDistanceM: null });
    notifBanner.show('Route Set', `Navigating to ${label}.`);
  },
  clearRoute() {
    navRouter.clear();
    routeArrivedNotified = false;
  },
  bookmarks,
  addCurrentBookmark: () => bookmarks.add(`${currentBiome.shortName} Spot`, vehicleState.position.x, vehicleState.position.z, currentBiome.id),
  fastTravelTo: (x, z, bId) => {
    executeFastTravel(vehicleState, x, z, (id) => {
      const b = BIOMES.find((item) => item.id === id);
      if (b) switchBiome(b);
    }, bId);
    rebuildWorldAround(vehicleState.position.z, vehicleState.position.x);
  },
  mods,
  applyAllMods,
  refreshApp: (id) => openPhoneApp(id, false),
  rain: rainSystem,
  fog: fogCtrl,
  wind: windSystem,
  audioManager,
  get vehicleState() { return vehicleState; },
  get elapsedSeconds() { return elapsedSeconds; },
  getCameraMode: () => cameraMode,
  setCameraMode: (m) => { cameraMode = m; },
  recoverToRoad: () => {
    const laneSign = drivingSide === 'left' ? 1 : -1;
    vehicleState.position.set(getRoadCenterX(vehicleState.position.z) + laneSign * 2.5, 0, vehicleState.position.z);
    vehicleState.heading = getRoadHeading(vehicleState.position.z);
    vehicleState.speed = 0;
  },
  spawnVehicleById,
};

function openPhoneApp(id, recordHistory = true) {
  const map = {
    call: ['Phone Call', renderCallApp],
    messages: ['Messages', renderMessagesApp],
    contacts: ['Vehicle Fleet', renderContactsApp],
    settings: ['Settings', renderSettingsApp],
    map: ['Map & Route', renderMapApp],
    garage: ['Modification Garage', renderGarageApp],
    weather: ['Weather', renderWeatherApp],
    audio: ['Audio Mixer', renderAudioApp],
    trip: ['Trip Computer', renderTripApp],
    camera: ['Camera Angles', renderCameraApp],
    recover: ['Recover / Tow', renderRecoverApp],
  };
  const entry = map[id];
  if (entry) phone.openApp(entry[0], (c) => entry[1](c, phoneAppCtx), id, recordHistory);
}

const phone = createPhoneFrame(openPhoneApp);
initSwipePages(PAGE2_APPS, (id) => openPhoneApp(id, true));

document.getElementById('btn-phone-toggle')?.addEventListener('click', () => phone.toggle());

// Seamless Water-to-Boat / Land-to-Car transition hook with real approaching boat mesh
const transitions = createWorldTransitions({
  onNotify: (t, msg) => notifBanner.show(t, msg),
  onPrompt: showPrompt,
  onClearPrompt: hidePrompt,
  onBoardShip: () => spawnVehicleByMod(vSpeedboat, true),
  onReturnToCar: () => {
    spawnVehicleByMod(vCar, true);
    vehicleState.position.x = getRoadCenterX(vehicleState.position.z) + (drivingSide === 'left' ? 2.5 : -2.5);
    vehicleState.position.y = 0;
  },
}, scene);

// Cameras & Keyboard Shortcuts
const orbitState = createOrbitCameraState();
const cam360State = createCamera360State();
attachCamera360Controls(renderer.domElement, cam360State, () => cameraMode === '360');

const CAM_ORDER = ['hood', 'chase', 'orbit', '360'];
const AUTO_ORDER = ['off', 'scenic', 'normal', 'sports'];

const kb = createKeyboardControls({
  onIndicatorLeft: () => { vehicleState.indicator = vehicleState.indicator === 'left' ? 'none' : 'left'; },
  onIndicatorRight: () => { vehicleState.indicator = vehicleState.indicator === 'right' ? 'none' : 'right'; },
  onHornStart: () => hornAudio.start(mods.horn),
  onHornStop: () => hornAudio.stop(),
  onCycleCamera: () => { cameraMode = CAM_ORDER[(CAM_ORDER.indexOf(cameraMode) + 1) % CAM_ORDER.length]; },
  onTogglePhone: () => phone.toggle(),
  onToggleMap: () => fullMap.toggle(),
  onToggleLights: () => { vehicleState.lightsOn = !vehicleState.lightsOn; },
  onToggleWipers: () => { wipers.toggle(); },
  onCycleAutoDrive: () => { autoDriveMode = AUTO_ORDER[(AUTO_ORDER.indexOf(autoDriveMode) + 1) % AUTO_ORDER.length]; },
});

// ---------- MENU, SAVE/LOAD, DIAGNOSTICS & LAG MONITOR ----------
function getDiagSnapshot() {
  return {
    state: stateManager?.getState() || 'BOOT',
    biome: currentBiome.id,
    road: currentRoadPreset.id,
    roadMode,
    controlMode,
    steerSide,
    drivingSide,
    vehicle: vehicleState.spec.id,
    plate: mods.plate,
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
    controlMode,
    steerSide,
    drivingSide,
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
  controlMode = 'wheel';
  tiltCtrl.disable();
  steerSide = 'left';
  drivingSide = 'left';
  trafficSpawner.setDrivingSide('left');
  navRouter.clear();
  routeArrivedNotified = false;
  lowFuelAlerted = false;
  elapsedSeconds = 0;

  spawnVehicleByMod(vCar, false);
  vehicleState.position.set(getRoadCenterX(0) + 2.5, 0, 0);
  vehicleState.heading = getRoadHeading(0);
  vehicleState.speed = 0;
  vehicleState.distance = 0;
  vehicleState.fuel = 100;
  dayNight.setHour(9.5);
  rainSystem.setIntensity(currentBiome.rainDefault || 0);
  snowSystem.setActive(false);

  trainA.centerZ = -40;
  trainB.centerZ = 240;
  rebuildWorldAround(0, 0);
  syncControlVisibility();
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
  if (saved.steerSide === 'right' || saved.steerSide === 'left') steerSide = saved.steerSide;
  if (saved.drivingSide === 'right' || saved.drivingSide === 'left') {
    drivingSide = saved.drivingSide;
    trafficSpawner.setDrivingSide(drivingSide);
  }
  controlMode = saved.controlMode && ['wheel', 'swipe', 'arrows', 'keyboard'].includes(saved.controlMode)
    ? saved.controlMode
    : 'wheel';
  tiltCtrl.disable();

  if (saved.mods && typeof saved.mods === 'object') {
    Object.assign(mods, saved.mods);
  }
  mods.plate = applyPlateMod(vehicleMesh, mods.plate);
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
  rebuildWorldAround(vehicleState.position.z, vehicleState.position.x);
  syncControlVisibility();
}

const confirmBox = document.getElementById('start-confirm-box');
const confirmYes = document.getElementById('start-confirm-yes');
const confirmNo = document.getElementById('start-confirm-no');

const minimapContainer = document.getElementById('minimap-container');
const phoneToggleBtn = document.getElementById('btn-phone-toggle');

const stateManager = createStateManager(GAME_STATES.MENU, (next) => {
  const inMenu = next === GAME_STATES.MENU || next === GAME_STATES.ENDED;
  minimapContainer?.classList.toggle('hidden', inMenu);
  phoneToggleBtn?.classList.toggle('hidden', inMenu);
  if (inMenu) {
    phone.toggle(false);
    fullMap.toggle(false);
    sensorDangerPill?.classList.add('hidden');
  }
  syncControlVisibility();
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
    if (stateManager.isPlaying()) stateManager.setState(GAME_STATES.PAUSED);
  },
  onContinue: () => {
    if (stateManager.isPaused() && !pauseMenu.isVisible()) stateManager.setState(GAME_STATES.PLAYING);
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
    `Frame rate dropped to ${lowFps} FPS. Try lowering Traffic Density to Light or Off in Phone → Settings.`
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

window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape') {
    e.preventDefault();
    togglePause();
  }
});

// Initial World Build & Start Screen Presentation
vehicleState.position.set(getRoadCenterX(0) + 2.5, 0, 0);
vehicleState.heading = getRoadHeading(0);
mountControllerForVehicle(vehicleState.spec);
rebuildWorldAround(0, 0);
updateArticulatedTrain(trainA, 0, 0);
updateArticulatedTrain(trainB, 0, 0);
minimapContainer?.classList.add('hidden');
phoneToggleBtn?.classList.add('hidden');
syncControlVisibility();
startScreen.show();

// Main Simulation Loop
let lastTime = performance.now();
let blinkTimer = 0;
let uiAccum = 0;
let sensorAccum = 0;
let chunkAccum = 0;
let saveAccum = 0;
let menuOrbitAngle = 0.35;
let frameId = 0;
let prevMinDist = Infinity;

function gatherChunkRefs() {
  signalZonesScratch.length = 0;
  landmarksScratch.length = 0;
  roadMatsScratch.length = 0;
  pondsScratch.length = 0;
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
    if (c.ponds) {
      for (let j = 0; j < c.ponds.length; j++) pondsScratch.push(c.ponds[j]);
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

  if (stateManager.isPaused()) {
    renderer.clear();
    renderer.render(scene, camera);
    frameId = isSoftwareGl ? afterDraw(tick) : requestAnimationFrame(tick);
    return;
  }

  // MENU: strictly level live orbiting Kerala 3D background
  if (stateManager.isMenu()) {
    menuOrbitAngle += dt * 0.14;
    const vx = vehicleState.position.x;
    const vz = vehicleState.position.z;
    camera.position.set(
      vx + Math.sin(menuOrbitAngle) * 16.5,
      6.4 + Math.sin(menuOrbitAngle * 0.5) * 1.1,
      vz + Math.cos(menuOrbitAngle) * 16.5
    );
    camera.up.set(0, 1, 0);
    camera.lookAt(vx, 1.35, vz + 8);

    const dayState = dayNight.update(dt * 0.15);
    const entries = gatherChunkRefs();
    lighting.update(vehicleState.position, dayState, currentBiome.fogColor, currentBiome.fogDensity);
    updateArticulatedTrain(trainA, vz, dt);
    updateArticulatedTrain(trainB, vz, dt);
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

  const kbIn = kb.getInput();
  const ctrlIn = activeController ? activeController.update(dt) : { throttle: 0, brake: 0, steer: 0 };
  const tiltSteer = controlMode === 'tilt' ? tiltCtrl.update(dt).steer : 0;
  const navProg = navRouter.getProgress(vehicleState, getRoadCenterX);

  const roadCX = getRoadCenterX(vehicleState.position.z);
  const roadH = getRoadHeading(vehicleState.position.z);

  // Branch Physics: Airplane vs Helicopter vs Ground/Train/Boat
  let input = { throttle: 0, brake: 0, steer: 0, handbrake: 0 };
  if (vehicleState.spec.isAirplane) {
    const airIn = ctrlIn.isAirInput
      ? ctrlIn
      : { thrust: Math.max(kbIn.throttle, 0.45), roll: kbIn.steer, yaw: kbIn.steer * 0.5, pitch: -kbIn.brake };
    if (kbIn.throttle > 0.1 && ctrlIn.isAirInput) airIn.thrust = Math.max(airIn.thrust, kbIn.throttle);
    if (kbIn.steer !== 0 && ctrlIn.isAirInput) airIn.roll = kbIn.steer;
    stepAirplanePhysics(vehicleState, airIn, dt);
    input.throttle = airIn.thrust;
  } else if (vehicleState.spec.isHelicopter) {
    const heliIn = ctrlIn.isAirInput
      ? ctrlIn
      : { forward: kbIn.throttle - kbIn.brake, strafe: kbIn.steer, yaw: 0, collective: 0, hoverLock: false };
    stepHelicopterPhysics(vehicleState, heliIn, dt);
    input.throttle = Math.abs(heliIn.forward);
  } else {
    const manualInput = {
      throttle: Math.max(kbIn.throttle, ctrlIn.throttle || 0),
      brake: Math.max(kbIn.brake, ctrlIn.brake || 0),
      steer: kbIn.steer !== 0 ? kbIn.steer : (controlMode === 'tilt' ? tiltSteer : (ctrlIn.steer || 0)),
      handbrake: kbIn.handbrake || 0,
    };

    // Smart Auto-Drive with Brake/Gas/Steering Override, Off-Road Recovery & Navigation Arrow Awareness
    if (autoDriveMode !== 'off' && !vehicleState.spec.isTrain && !vehicleState.spec.isBoat) {
      const autoRoadCX = drivingSide === 'right' ? roadCX - 4.6 : roadCX;
      const baseAuto = autoDriveMode === 'scenic'
        ? computeScenicAutoDrive(vehicleState, autoRoadCX, roadH)
        : autoDriveMode === 'normal'
        ? computeNormalAutoDrive(vehicleState, autoRoadCX, roadH)
        : computeSportsAutoDrive(vehicleState, autoRoadCX, roadH);
      input = mergeAutoDriveWithManual(baseAuto, manualInput, vehicleState, roadCX, roadH, drivingSide, navProg);
    } else {
      input = manualInput;
    }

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

    if (vehicleState.spec.isTrain) {
      const rx = getRailCenterX(vehicleState.position.z, getRoadCenterX);
      const ang = getRailHeading(vehicleState.position.z, getRoadCenterX);
      const targetX = rx + Math.cos(ang) * getTrackLaneOffset(trainTrackIdx, 2);
      vehicleState.position.x += (targetX - vehicleState.position.x) * (1 - Math.exp(-6 * dt));
      vehicleState.heading = ang;
      vehicleState.position.y = 0.34;
    }
  }

  vehicleState.roadOffset = vehicleState.position.x - getRoadCenterX(vehicleState.position.z);

  // Sync 3D Vehicle Mesh & Spinning Wheels / Propellers / Rotors
  vehicleMesh.position.copy(vehicleState.position);
  vehicleMesh.rotation.y = vehicleState.heading;
  if (vehicleMesh.userData.bodyGroup) {
    if (vehicleState.spec.isAir) {
      vehicleMesh.userData.bodyGroup.rotation.z = -(vehicleState.airRoll || 0);
      vehicleMesh.userData.bodyGroup.rotation.x = -(vehicleState.airPitch || 0);
    } else {
      vehicleMesh.userData.bodyGroup.rotation.z = 0;
      vehicleMesh.userData.bodyGroup.rotation.x = 0;
    }
  }
  if (vehicleMesh.userData.propeller) {
    vehicleMesh.userData.propeller.rotation.z += Math.max(8, Math.abs(vehicleState.speed) * 1.4) * dt;
  }
  if (vehicleMesh.userData.mainRotor) {
    vehicleMesh.userData.mainRotor.rotation.y += 22 * dt;
  }
  if (vehicleMesh.userData.tailRotor) {
    vehicleMesh.userData.tailRotor.rotation.x += 30 * dt;
  }
  if (vehicleMesh.userData.wheels) {
    for (let i = 0; i < vehicleMesh.userData.wheels.length; i++) {
      const wh = vehicleMesh.userData.wheels[i];
      wh.rotation.x = vehicleState.wheelSpin;
      if (wh.position.z > 0) wh.rotation.y = vehicleState.steerAngle * 0.85;
    }
  }

  // Headlights & Indicators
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

  // Throttled 2D Radial Chunk Streaming (zero empty void in 360°)
  chunkAccum += dt;
  if (chunkAccum >= 0.25) {
    chunkAccum = 0;
    stream2DChunks(vehicleState.position.x, vehicleState.position.z);
  }
  const entries = gatherChunkRefs();

  // Animate Both Bidirectional 10+ Coach Articulated Trains
  updateArticulatedTrain(trainA, vehicleState.position.z, dt);
  updateArticulatedTrain(trainB, vehicleState.position.z, dt);

  // Smart AI NPC Traffic & Marine Ship Traffic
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

  // Throttled SMART Proximity Sensor Alarm (SILENT unless genuine < 2.5m / closing collision risk)
  sensorAccum += dt;
  if (sensorAccum >= 0.08) {
    sensorAccum = 0;
    const chunkObs = chunkPool.getNearbyObstacles(vehicleState.position.x, vehicleState.position.z, 36);
    const npcObs = trafficSpawner.getObstacles();
    combinedObsScratch.length = 0;
    for (let i = 0; i < chunkObs.length; i++) combinedObsScratch.push(chunkObs[i]);
    for (let i = 0; i < npcObs.length; i++) combinedObsScratch.push(npcObs[i]);

    const frontD = checkFrontProximity(vehicleState, combinedObsScratch);
    const sideD = checkSideProximity(vehicleState, combinedObsScratch, currentRoadPreset.width / 2);
    const rearD = checkRearProximity(vehicleState, combinedObsScratch);
    const minAny = Math.min(frontD, rearD, sideD.leftDist, sideD.rightDist);
    const isClosing = minAny < prevMinDist - 0.05;
    prevMinDist = minAny;

    const beeping = sensorBeep.update(minAny, 0.08, !vehicleState.spec.isAir && !vehicleState.spec.isBoat, isClosing);
    if (sensorDangerPill) {
      sensorDangerPill.classList.toggle('hidden', !beeping);
      if (beeping) sensorDangerPill.textContent = `⚠ ${minAny.toFixed(1)}m`;
    }
  }

  // Navigation Route Arrival Detection
  if (navProg && navProg.arrived && !routeArrivedNotified) {
    routeArrivedNotified = true;
    const destLabel = navProg.destination.label;
    notifBanner.show('Destination Reached', `Arrived at ${destLabel}.`);
    pushMessage('Navigation', `Arrived at ${destLabel}.`);
    if (autoDriveMode !== 'off') {
      autoDriveMode = 'off';
      vehicleState.speed = 0;
    }
  }

  // Seamless Water-to-Boat / Land-to-Car Transitions (checks sea + off-road ponds!)
  transitions.update(vehicleState, currentBiome.id, dt, pondsScratch);

  // Weather, Wind, Night Lights & Flag Sway
  const sway = windSystem.update(dt);
  const rainWet = rainSystem.getIntensity();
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

  let nearCrossing = false;
  for (let i = 0; i < entries.length; i++) {
    const c = entries[i];
    if (c.crossingZ && Math.abs(c.crossingZ - vehicleState.position.z) < 32) {
      nearCrossing = true;
      break;
    }
  }
  bellAudio.update(nearCrossing, dt);

  if (vehicleState.fuel < 18 && !lowFuelAlerted && !vehicleState.spec.isAir) {
    lowFuelAlerted = true;
    const msg = `Low ${vehicleState.spec.isElectric ? 'battery' : 'fuel'} (${Math.round(vehicleState.fuel)}%). Nearest ${vehicleState.spec.isElectric ? 'EV charger' : 'fuel station'} is ahead on the map.`;
    pushMessage('Vehicle Alert', msg);
    notifBanner.show('Low Fuel Alert', msg);
  }

  // Camera Update: strictly level zero-roll default + real smooth rear-facing 3D reverse camera
  const tiltRoll = controlMode === 'tilt' ? tiltCtrl.getCameraRoll() : 0;
  const reversingActive = !vehicleState.spec.isAir && (vehicleState.isReversing || (input.brake > 0 && vehicleState.speed <= 0.6 && !vehicleState.spec.isBoat));
  const usingRealReverseCam = updateRealReverseCamera(camera, vehicleState, reversingActive, dt);

  if (!usingRealReverseCam) {
    if (cameraMode === 'hood') updateHoodCamera(camera, vehicleState, dt, tiltRoll);
    else if (cameraMode === 'orbit') updateOrbitCamera(camera, vehicleState, orbitState, dt);
    else if (cameraMode === '360') updateCamera360(camera, vehicleState, cam360State, dt);
    else updateChaseCamera(camera, vehicleState, dt, tiltRoll);
  }

  // Throttled Phone Widgets, Circular Rotating Minimap & Full Map
  uiAccum += dt;
  if (uiAccum >= 0.08) {
    uiAccum = 0;
    const distEl = document.getElementById('widget-dist');
    const avgEl = document.getElementById('widget-avg');
    if (distEl) distEl.textContent = (vehicleState.distance / 1000).toFixed(1);
    if (avgEl) avgEl.textContent = String(Math.round(speedKmh));

    statusBar.update(dayState, currentBiome, currentRoadPreset, rainWet);
    minimap.render(
      vehicleState,
      currentBiome,
      currentRoadPreset,
      getRoadCenterX,
      getRailCenterXWorld,
      landmarksScratch,
      navProg
    );
    if (fullMap.isOpen()) {
      fullMap.draw(vehicleState, currentBiome, currentRoadPreset, getRoadCenterX, landmarksScratch);
    }
  }

  renderer.clear();
  renderer.render(scene, camera);

  frameId = isSoftwareGl ? afterDraw(tick) : requestAnimationFrame(tick);
}

tick();

window.addEventListener('beforeunload', () => {
  persistSnapshot();
  cancelAnimationFrame(frameId);
  clearTimeout(frameId);
  activeController?.destroy?.();
  trafficSpawner.clearAll();
  shipTraffic.dispose();
  renderer.dispose();
});
