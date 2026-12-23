/**
 * Studio — a self-contained three.js scene used by <PersonViewer>.
 *
 * Responsibilities: renderer, camera, orbit controls, studio lighting,
 * floor + shadows, theme colours, render loop control and full disposal.
 * The subject (portrait object or GLB model) is supplied separately via
 * setSubject(), so a scanned model can replace the interim object without
 * touching this file.
 */
import {
  Color, NeutralToneMapping, DirectionalLight, Fog, HemisphereLight, MathUtils,
  Mesh, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry,
  PMREMGenerator, Scene, SpotLight, SRGBColorSpace, Timer, Vector3, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { THEME_SURFACES } from '../../theme/palette.js';

// Soft, even studio light: low contrast between key and fill, a neutral
// rim, little reflection. Backgrounds come from the brand palette.
const THEMES = {
  dark: {
    background: THEME_SURFACES.dark.stage, floor: THEME_SURFACES.dark.floor, fogNear: 7, fogFar: 15,
    key: 34, rim: 0.9, fill: 0.75, env: 0.22, exposure: 1.0,
    keyColor: 0xfff8ee, rimColor: 0xf4f1ec, hemiSky: 0xffffff, hemiGround: 0x1a2030,
  },
  light: {
    background: THEME_SURFACES.light.stage, floor: THEME_SURFACES.light.floor, fogNear: 7, fogFar: 16,
    key: 30, rim: 0.7, fill: 0.95, env: 0.25, exposure: 0.95,
    keyColor: 0xfffaf2, rimColor: 0xffffff, hemiSky: 0xffffff, hemiGround: 0xb9b3a8,
  },
};

export const SUBJECT_TARGET_Y = 0.72; // look-at height: below mid-figure so the feet clear the controls

export function detectLowPower() {
  const mobile = matchMedia('(pointer: coarse)').matches || window.innerWidth < 760;
  const cores = navigator.hardwareConcurrency || 8;
  const memory = navigator.deviceMemory || 8;
  return { mobile, lowPower: mobile || cores <= 4 || memory <= 4 };
}

export function createStudio(canvas, { theme = 'dark', reducedMotion = false } = {}) {
  const { mobile, lowPower } = detectLowPower();

  /* ---------- Renderer ---------- */
  const renderer = new WebGLRenderer({ canvas, antialias: !lowPower, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  /* ---------- Scene & environment ---------- */
  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTexture = pmrem.fromScene(room, 0.04).texture;
  room.dispose?.();
  scene.environment = envTexture;
  scene.fog = new Fog(0x000000, 7, 15);

  /* ---------- Camera & controls ---------- */
  const camera = new PerspectiveCamera(30, 1, 0.1, 60);
  const home = new Vector3(0.0, 1.3, 4.4);
  const homeDir = new Vector3(0, 0.08, 1).normalize(); // near eye level
  const ORBIT_POLAR = Math.acos(homeDir.y); // rotation stays around the vertical axis
  const target = new Vector3(0, SUBJECT_TARGET_Y, 0);
  camera.position.copy(reducedMotion ? home : home.clone().multiplyScalar(1.55));
  camera.lookAt(target);

  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.rotateSpeed = 0.7;
  controls.zoomSpeed = 0.8;
  controls.minDistance = 1.6;
  controls.maxDistance = 9;
  controls.minPolarAngle = ORBIT_POLAR;
  controls.maxPolarAngle = ORBIT_POLAR;
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 1.6; // ≈ one revolution every ~37 s
  if (mobile) canvas.style.touchAction = 'pan-y'; // vertical swipes still scroll the page

  /* ---------- Floor ---------- */
  const floorMat = new MeshStandardMaterial({ roughness: 0.92, metalness: 0 });
  const floor = new Mesh(new PlaneGeometry(60, 60), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  /* ---------- Lights ---------- */
  const key = new SpotLight(0xffffff, 60, 18, MathUtils.degToRad(32), 1, 1.4);
  key.position.set(-3.2, 6.4, 4.2);
  key.target.position.copy(target);
  key.castShadow = true;
  key.shadow.mapSize.set(lowPower ? 512 : 1024, lowPower ? 512 : 1024);
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 8;
  scene.add(key, key.target);

  const rim = new DirectionalLight(0xffffff, 2);
  rim.position.set(3.5, 3.4, -4.5);
  scene.add(rim);

  const hemi = new HemisphereLight(0xffffff, 0x222222, 0.4);
  scene.add(hemi);

  /* ---------- Theme ---------- */
  let current = THEMES[theme] || THEMES.dark;
  let themeName = theme;
  function setTheme(name) {
    themeName = name;
    current = THEMES[name] || THEMES.dark;
    scene.background = new Color(current.background);
    scene.fog.color.set(current.background);
    scene.fog.near = current.fogNear;
    scene.fog.far = current.fogFar;
    floorMat.color.set(current.floor);
    key.intensity = current.key;
    key.color.set(current.keyColor);
    rim.intensity = current.rim;
    rim.color.set(current.rimColor);
    hemi.intensity = current.fill;
    hemi.color.set(current.hemiSky);
    hemi.groundColor.set(current.hemiGround);
    scene.environmentIntensity = current.env;
    renderer.toneMappingExposure = current.exposure;
    subject?.userData.setTheme?.(name);
    requestRender();
  }

  /* ---------- Subject ---------- */
  let subject = null;
  let disposed = false;
  /** Adds the subject after compiling its shaders off the main thread where supported. */
  async function setSubject(object) {
    if (subject) { scene.remove(subject); disposeObject(subject); }
    subject = object;
    if (!subject) return requestRender();
    subject.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    subject.userData.setTheme?.(themeName);
    if (renderer.extensions.has('KHR_parallel_shader_compile')) {
      try { await renderer.compileAsync(subject, camera, scene); } catch { /* compiles on first render instead */ }
    }
    if (disposed || subject !== object) return undefined;
    scene.add(subject);
    return requestRender();
  }

  /* ---------- Camera helpers (smoothed) ---------- */
  let desiredDistance = null;
  let resetFrom = null;
  let resetT = 0;
  const offset = new Vector3();

  function zoom(factor) {
    const dist = camera.position.distanceTo(controls.target);
    desiredDistance = MathUtils.clamp((desiredDistance ?? dist) * factor, controls.minDistance, controls.maxDistance);
    requestRender();
  }
  function reset() {
    resetFrom = camera.position.clone();
    resetT = 0;
    desiredDistance = null;
    requestRender();
  }

  /* ---------- Loop ---------- */
  const timer = new Timer();
  let running = false;
  let introT = reducedMotion ? 1 : 0;
  let idleFrames = 0;
  let resumeTimer = null;
  let userAutoRotate = controls.autoRotate;

  let interacted = false;
  controls.addEventListener('start', () => {
    interacted = true;
    clearTimeout(resumeTimer);
    controls.autoRotate = false;
    desiredDistance = null;
    resetFrom = null;
    introT = 1;
  });
  controls.addEventListener('end', () => {
    clearTimeout(resumeTimer);
    if (userAutoRotate) resumeTimer = setTimeout(() => { controls.autoRotate = true; requestRender(); }, 2800);
  });
  controls.addEventListener('change', () => { idleFrames = 0; });

  function tick(time) {
    timer.update(time);
    const dt = Math.min(timer.getDelta(), 0.1);

    if (introT < 1) {
      introT = Math.min(1, introT + dt / 1.8);
      const e = 1 - Math.pow(1 - introT, 3);
      camera.position.lerpVectors(home.clone().multiplyScalar(1.55), home, e);
    } else if (resetFrom) {
      resetT = Math.min(1, resetT + dt / 0.9);
      const e = 1 - Math.pow(1 - resetT, 3);
      camera.position.lerpVectors(resetFrom, home, e);
      if (resetT >= 1) resetFrom = null;
    } else if (desiredDistance != null) {
      offset.copy(camera.position).sub(controls.target);
      const d = MathUtils.lerp(offset.length(), desiredDistance, 1 - Math.pow(0.0015, dt));
      offset.setLength(d);
      camera.position.copy(controls.target).add(offset);
      if (Math.abs(d - desiredDistance) < 0.005) desiredDistance = null;
    }

    controls.update(dt);
    subject?.userData.update?.(dt);
    renderer.render(scene, camera);

    // Idle detection: stop drawing when nothing moves (saves battery).
    const animating = controls.autoRotate || introT < 1 || resetFrom || desiredDistance != null;
    idleFrames = animating ? 0 : idleFrames + 1;
    if (idleFrames > 90) pause();
  }

  function start() {
    if (running) return;
    running = true;
    idleFrames = 0;
    timer.reset?.();
    renderer.setAnimationLoop(tick);
  }
  function pause() {
    if (!running) return;
    running = false;
    renderer.setAnimationLoop(null);
  }
  let visible = true;
  function requestRender() { if (visible) start(); }
  function setVisible(v) { visible = v; if (v) start(); else pause(); }

  controls.addEventListener('start', requestRender);
  controls.addEventListener('change', requestRender);

  function setAutoRotate(on) {
    userAutoRotate = on;
    controls.autoRotate = on;
    clearTimeout(resumeTimer);
    requestRender();
  }

  function resize(width, height) {
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Fit the subject (2.2 high, ≤1.9 wide) with room for the overlaid controls.
    const tanHalf = Math.tan(MathUtils.degToRad(camera.fov / 2));
    // Frame a ~1.9 m standing figure head to feet, with a little air.
    const dist = Math.max(1.38 / tanHalf, 0.62 / (tanHalf * camera.aspect));
    home.copy(homeDir).multiplyScalar(dist).add(target);
    controls.maxDistance = Math.max(9, dist * 1.8);
    if (!interacted && introT >= 1 && !resetFrom) camera.position.copy(home);
    requestRender();
  }

  function dispose() {
    disposed = true;
    pause();
    clearTimeout(resumeTimer);
    controls.dispose();
    scene.traverse((o) => disposeMesh(o));
    if (subject && !subject.parent) disposeObject(subject);
    envTexture.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }

  setTheme(theme);

  return {
    renderer, scene, camera, controls, mobile, lowPower,
    setSubject, setTheme, setAutoRotate, zoom, reset, resize, setVisible, start, pause, dispose,
    get autoRotate() { return userAutoRotate; },
  };
}

/* ---------- Disposal helpers ---------- */
function disposeMaterial(m) {
  for (const value of Object.values(m)) if (value && value.isTexture) value.dispose();
  m.dispose();
}
function disposeMesh(o) {
  if (!o.isMesh) return;
  o.geometry?.dispose();
  const mats = Array.isArray(o.material) ? o.material : [o.material];
  mats.forEach((m) => m && disposeMaterial(m));
}
export function disposeObject(root) {
  root.traverse(disposeMesh);
}
