// ======================================================
// FirstNotch Web Development — immersive hero scene
// ------------------------------------------------------
// Three hero stages (original content from WebCosmosHero.tsx):
//   0  WEB DEVELOPMENT   a physics pile of FirstNotch mark shards
//   1  BUILT TO PERFORM  the shards align into a rippling build grid
//   2  READY TO LAUNCH   three shards assemble the FirstNotch mark,
//                        the rest orbit it
// Scroll drives the choreography; the pointer pushes shards, lights
// them with a red glow and paints a distortion trail.
// ======================================================
import * as THREE from 'three';
import { loadMarkPieces, buildShardTypes } from './shards.js';
import { Body, ShardPhysics } from './physics.js';
import { buildStudioEnvironment, buildMaterials, buildBackdrop, BRAND } from './look.js';
import { buildComposer, PointerPaint } from './post.js';

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));

// seeded random so the pile composition is stable between visits
function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class HeroScene {
  constructor(canvas, { mobile = false, reducedMotion = false, quality = {} } = {}) {
    this.canvas = canvas;
    this.mobile = mobile;
    this.reducedMotion = reducedMotion;
    this.quality = {
      ao: !mobile,
      shadows: true,
      dprCap: mobile ? 1.5 : 1.75,
      bodies: mobile ? 26 : 52,
      ...quality,
    };
    this.progress = 0; // hero scroll progress 0..1
    this.bleed = 0; // 0 framed panel .. 1 full screen
    this.panel = { top: 0, right: 0, bottom: 0, left: 0 };
    this.pointerNdc = new THREE.Vector2(0, 0);
    this.pointerUv = new THREE.Vector2(0.5, 0.5);
    this.prevPointerUv = new THREE.Vector2(0.5, 0.5);
    this.pointerUvVel = new THREE.Vector2();
    this.pointerWorld = new THREE.Vector3();
    this.prevPointerWorld = new THREE.Vector3();
    this.pointerInside = false;
    this.pointerEnergy = 0;
    this.parallax = new THREE.Vector2();
    this.time = 0;
    this.stage = 0;
    this.ripple = -1;
    this.visible = true;
    this.ready = false;
    this.introT = 0;
  }

  async init(logoUrl) {
    const r = (this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    }));
    r.setClearColor(BRAND.charcoal, 1);
    r.toneMapping = THREE.NeutralToneMapping;
    r.toneMappingExposure = 1.0;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.shadowMap.enabled = this.quality.shadows;
    r.shadowMap.type = THREE.PCFShadowMap;

    const scene = (this.scene = new THREE.Scene());
    scene.fog = new THREE.Fog(new THREE.Color(BRAND.charcoal).multiplyScalar(0.82), 17, 34);

    const cam = (this.camera = new THREE.PerspectiveCamera(34, 1, 0.5, 80));
    cam.position.set(0, 0, 16);
    scene.add(cam);

    // environment and materials
    const env = buildStudioEnvironment(r);
    scene.environment = env;
    this.materials = buildMaterials(env);

    // backdrop follows the camera
    this.backdrop = buildBackdrop();
    this.backdrop.mesh.position.set(0, 0, -45);
    cam.add(this.backdrop.mesh);

    // lights
    const key = (this.key = new THREE.DirectionalLight(0xffffff, 1.5));
    key.position.set(-5, 9, 7);
    key.castShadow = this.quality.shadows;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -9;
    key.shadow.camera.right = 9;
    key.shadow.camera.top = 9;
    key.shadow.camera.bottom = -9;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 30;
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.03;
    key.shadow.radius = 5;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xffe9ea, 0.7);
    rim.position.set(2, 4, -9);
    scene.add(rim);

    const pointerLight = (this.pointerLight = new THREE.PointLight(0xff2e36, 0, 5.5, 2));
    pointerLight.position.set(0, 0, 3);
    scene.add(pointerLight);

    // shards
    const mark = await loadMarkPieces(logoUrl);
    this.types = buildShardTypes(mark, { depth: 0.42, bevel: 0.075, cornerRadius: 0.07 });
    this.buildBodies();

    // post
    this.paint = new PointerPaint(r, this.mobile ? 128 : 256);
    this.post = buildComposer(r, scene, cam, { ao: this.quality.ao, samples: this.mobile ? 0 : 4 });
    this.post.distortion.uniforms.tPaint.value = this.paint.texture;

    this.raycaster = new THREE.Raycaster();
    this.ready = true;
  }

  buildBodies() {
    const rand = mulberry32(20251211);
    const physics = (this.physics = new ShardPhysics());
    const mats = this.materials;
    // material mix (hero shards 0..2 are always red gloss)
    const palette = [
      'redGloss', 'charcoalGloss', 'whiteCeramic', 'redSatin', 'charcoalGloss', 'redGloss',
      'charcoalMatte', 'redSatin', 'charcoalGloss', 'whiteMatte', 'redGloss', 'charcoalGloss',
    ];
    this.meshes = [];
    const N = this.quality.bodies;
    for (let i = 0; i < N; i++) {
      const typeIndex = i < 3 ? i : rand() < 0.42 ? 0 : rand() < 0.5 ? 1 : 2;
      const type = this.types[typeIndex];
      const scale = (i < 3 ? 1.45 : 1.08 + rand() * 0.5) * (this.mobile ? 0.85 : 1);
      const mass = type.area * type.depth * scale ** 3 * 3 + 0.4;
      const body = new Body(type, scale, mass);
      body.id = i;
      body.phase = rand() * Math.PI * 2;
      // intro: start scattered on a wide shell, falling in toward the pile
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      const rad = this.reducedMotion ? 2.5 * rand() : 8 + rand() * 6;
      body.position.set(Math.sin(ph) * Math.cos(th) * rad * 1.5, Math.sin(ph) * Math.sin(th) * rad, Math.cos(ph) * rad * 0.6 - 2);
      body.quaternion.setFromEuler(new THREE.Euler(rand() * 6.28, rand() * 6.28, rand() * 6.28));
      body.angular.set(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(4);
      body.velocity.copy(body.position).multiplyScalar(-1.3);
      physics.add(body);

      const matKey = i < 3 ? 'redGloss' : palette[i % palette.length];
      const mesh = new THREE.Mesh(type.geometry, mats[matKey]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      this.scene.add(mesh);
      this.meshes.push(mesh);
    }
    this.gridSlots = null;
  }

  // ---------- inputs ----------
  setPanel(rect, bleed) {
    this.panel = rect;
    this.bleed = bleed;
  }

  setProgress(p) {
    this.progress = p;
  }

  setPointer(clientX, clientY, inside) {
    const w = this.width || 1;
    const h = this.height || 1;
    this.pointerNdc.set((clientX / w) * 2 - 1, -(clientY / h) * 2 + 1);
    this.pointerUv.set(clientX / w, 1 - clientY / h);
    this.pointerInside = inside;
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
    const dpr = Math.min(window.devicePixelRatio || 1, this.quality.dprCap);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    if (this.post) {
      this.post.composer.setPixelRatio(dpr);
      this.post.composer.setSize(width, height);
      this.post.grade.uniforms.uResolution.value.set(width * dpr, height * dpr);
      this.post.distortion.uniforms.uAspect.value = width / height;
    }
    // backdrop covers the frustum at its distance (with margin for parallax)
    const dist = 45;
    const hh = 2 * dist * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    this.backdrop.mesh.scale.set(hh * this.camera.aspect * 1.4, hh * 1.4, 1);
  }

  // ---------- choreography ----------
  layoutGrid() {
    const bodies = this.physics.bodies;
    const N = bodies.length;
    // kinetic wall: a wide, shallow grid that sits above the stage title
    const cols = this.mobile ? 7 : 18;
    const rows = Math.ceil(N / cols);
    const cw = this.mobile ? 0.92 : 1.08;
    const ch = this.mobile ? 1.45 : 1.6;
    const slots = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (slots.length >= N) break;
        // stagger alternate rows by half a cell: reads as engineered, not a spreadsheet
        const off = r % 2 ? cw * 0.5 : 0;
        const v = new THREE.Vector3((c - (cols - 1) / 2) * cw + off, ((rows - 1) / 2 - r) * ch, 0);
        v.userData = { c, r };
        slots.push(v);
      }
    }
    // assign slots to bodies by screen position (less crossing traffic)
    const byX = [...bodies].sort((a, b) => a.position.x - b.position.x);
    const slotsByX = [...slots].sort((a, b) => a.x - b.x || b.y - a.y);
    const chunk = rows;
    for (let i = 0; i < byX.length; i += chunk) {
      const bs = byX.slice(i, i + chunk).sort((a, b) => b.position.y - a.position.y);
      const ss = slotsByX.slice(i, i + chunk).sort((a, b) => b.y - a.y);
      bs.forEach((b, k) => (b.gridSlot = ss[k] || ss[ss.length - 1]));
    }
    this.gridLayout = { cols, rows, cw, ch };
  }

  updateTargets(dt) {
    const p = this.progress;
    const bodies = this.physics.bodies;
    const N = bodies.length;
    const t = this.time;

    // stage weights
    const gridW = smoothstep(0.26, 0.42, p) * (1 - smoothstep(0.6, 0.74, p));
    const logoW = smoothstep(0.62, 0.78, p);
    this.weights = { gridW, logoW };

    if (gridW > 0.001 && !this.gridAssigned) {
      this.layoutGrid();
      this.gridAssigned = true;
    }
    if (gridW <= 0.001 && logoW <= 0.001) this.gridAssigned = false;

    const gridCenter = new THREE.Vector3(this.mobile ? 0 : 0.6, this.mobile ? 1.9 : 1.75, -1.0);
    const gridTilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.1, this.mobile ? 0 : -0.16, 0));
    const logoCenter = new THREE.Vector3(this.mobile ? 0 : 2.9, this.mobile ? 1.9 : 0.9, 0.4);
    const logoScale = this.mobile ? 1.15 : 1.62;
    const gridScale = this.mobile ? 0.44 : 0.58;
    const flipQ = new THREE.Quaternion();
    const yAxis = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < N; i++) {
      const b = bodies[i];
      let w = 0;
      const tgt = b.target.set(0, 0, 0);
      const tq = b.targetQuat.identity();
      let scale = b.baseScale;

      if (gridW > 0.001 && b.gridSlot) {
        const s = b.gridSlot;
        const { c, r } = s.userData;
        // travelling wave: each tile flips half a turn as the wave passes (kinetic facade)
        const phase = t * 0.85 - c * 0.42 - r * 0.3;
        const flip = smoothstep(-0.35, 0.35, Math.sin(phase));
        const bulge = Math.cos(phase);
        tgt.copy(s);
        tgt.z += bulge * 0.22;
        tgt.applyQuaternion(gridTilt).add(gridCenter);
        flipQ.setFromAxisAngle(yAxis, flip * Math.PI);
        tq.copy(gridTilt).multiply(flipQ);
        w = gridW;
        scale = lerp(scale, gridScale, gridW);
      }

      if (logoW > 0.001) {
        const ql = new THREE.Quaternion();
        const pl = new THREE.Vector3();
        let sl;
        if (i < 3) {
          // the three hero shards build the FirstNotch mark
          const off = b.type.markOffset;
          pl.set(off.x * logoScale, off.y * logoScale, 0);
          const sway = Math.sin(t * 0.5) * 0.16 + this.parallax.x * 0.3;
          ql.setFromEuler(new THREE.Euler(-this.parallax.y * 0.14, sway - 0.12, 0));
          // rotate offsets with the sway so the mark turns as one object
          pl.applyQuaternion(ql).add(logoCenter);
          sl = logoScale;
        } else {
          // the rest orbit the mark like a tilted ring: behind it at the top,
          // in front of it below the mark
          const k = (i - 3) / (N - 3);
          const ang = k * Math.PI * 2 + t * 0.16;
          const R = (this.mobile ? 3.4 : 5.2) + Math.sin(k * 23.0) * 0.4;
          pl.set(Math.cos(ang) * R, Math.sin(k * 41.0) * 0.18, Math.sin(ang) * R * 0.8);
          pl.applyEuler(new THREE.Euler(-0.3, 0, 0.12));
          pl.add(logoCenter);
          ql.setFromEuler(new THREE.Euler(ang * 1.3 + b.phase, ang * 0.7 + t * 0.2, b.phase));
          sl = b.baseScale * 0.46;
        }
        if (w > 0) {
          tgt.lerp(pl, logoW);
          tq.slerp(ql, logoW);
        } else {
          tgt.copy(pl);
          tq.copy(ql);
        }
        w = Math.max(w, logoW);
        scale = lerp(scale, sl, logoW);
      }
      b.targetWeight = w;
      b.targetScale = scale;
    }
  }

  updateCamera(dt) {
    const cam = this.camera;
    const { gridW = 0, logoW = 0 } = this.weights || {};
    const p = this.progress;
    // pile framing -> angled build view -> frontal launch view
    const pos = new THREE.Vector3(0, 0, this.mobile ? 13.2 : 9.7);
    const look = new THREE.Vector3(0, 0, 0);
    const posGrid = new THREE.Vector3(this.mobile ? 0 : -1.6, this.mobile ? 0.6 : 0.2, this.mobile ? 17.5 : 14.6);
    const lookGrid = new THREE.Vector3(this.mobile ? 0 : 0.4, this.mobile ? 0.6 : 0.55, 0);
    const posLogo = new THREE.Vector3(this.mobile ? 0 : 0.6, this.mobile ? 0.4 : 0.1, this.mobile ? 18.5 : 15.6);
    const lookLogo = new THREE.Vector3(this.mobile ? 0 : 1.4, this.mobile ? 0.6 : 0.45, 0);
    const gw = smoothstep(0.24, 0.45, p) * (1 - smoothstep(0.6, 0.76, p));
    pos.lerp(posGrid, gw);
    look.lerp(lookGrid, gw);
    pos.lerp(posLogo, logoW);
    look.lerp(lookLogo, logoW);
    // dolly in a touch as the panel opens, and a slow push at the end
    pos.z -= this.bleed * 0.8 * (1 - gw);
    pos.z += smoothstep(0.9, 1.0, p) * 3.0;

    // pointer parallax (smoothed)
    const px = this.pointerInside ? this.pointerNdc.x : 0;
    const py = this.pointerInside ? this.pointerNdc.y : 0;
    this.parallax.x = damp(this.parallax.x, px, 2.5, dt);
    this.parallax.y = damp(this.parallax.y, py, 2.5, dt);
    pos.x += this.parallax.x * 0.7;
    pos.y += this.parallax.y * 0.45;

    // intro: start further back and drift in
    const intro = 1 - smoothstep(0, 2.4, this.introT);
    pos.z += intro * intro * 6;

    if (!this.camPos) {
      this.camPos = pos.clone();
      this.camLook = look.clone();
    }
    const k = 1 - Math.exp(-4.5 * dt);
    this.camPos.lerp(pos, k);
    this.camLook.lerp(look, k);
    cam.position.copy(this.camPos);
    cam.lookAt(this.camLook);

    // lens shift: keep the pile centred inside the framed panel
    const w = this.width;
    const h = this.height;
    const pr = this.panel;
    const cx = (pr.left - pr.right) / 2;
    const cy = (pr.top - pr.bottom) / 2;
    cam.setViewOffset(w, h, -cx, -cy, w, h);
  }

  updatePointer(dt) {
    const P = this.physics.pointer;
    const cam = this.camera;
    this.raycaster.setFromCamera(this.pointerNdc, cam);
    const ray = this.raycaster.ray;
    // pointer world point on the z = 0 plane
    const tHit = -ray.origin.z / ray.direction.z;
    this.prevPointerWorld.copy(this.pointerWorld);
    this.pointerWorld.copy(ray.origin).addScaledVector(ray.direction, tHit);

    const insidePanel = this.pointerInside && this.isInsidePanel();
    P.active = insidePanel && this.introT > 0.8;
    P.origin.copy(ray.origin);
    P.dir.copy(ray.direction);
    P.velocity
      .subVectors(this.pointerWorld, this.prevPointerWorld)
      .multiplyScalar(1 / Math.max(dt, 1e-3))
      .clampLength(0, 25);
    const speed = P.velocity.length();
    this.pointerEnergy = damp(this.pointerEnergy, insidePanel ? Math.min(1, 0.35 + speed * 0.06) : 0, 6, dt);

    // red pointer light hovers just in front of the shards
    this.pointerLight.position.copy(ray.origin).addScaledVector(ray.direction, tHit - 2.6);
    this.pointerLight.intensity = this.pointerEnergy * 9;

    // paint trail (screen space)
    this.pointerUvVel.subVectors(this.pointerUv, this.prevPointerUv).multiplyScalar(1 / Math.max(dt, 1e-3));
    const vel = this.pointerUvVel.clone().clampLength(0, 4);
    const strength = insidePanel ? Math.min(1, vel.length() * 0.9) : 0;
    this.paint.update(this.pointerUv, this.prevPointerUv, vel, this.width / this.height, strength);
    this.post.distortion.uniforms.tPaint.value = this.paint.texture;
    this.prevPointerUv.copy(this.pointerUv);
  }

  isInsidePanel() {
    const x = ((this.pointerNdc.x + 1) / 2) * this.width;
    const y = ((1 - this.pointerNdc.y) / 2) * this.height;
    const pr = this.panel;
    return x > pr.left && x < this.width - pr.right && y > pr.top && y < this.height - pr.bottom;
  }

  triggerRipple(stage) {
    if (this.reducedMotion) return;
    this.ripple = 0;
    const c = this.post.distortion.uniforms.uRippleCenter.value;
    c.set(stage === 2 ? 0.62 : 0.5, 0.5);
  }

  update(dtRaw) {
    if (!this.ready) return;
    const dt = Math.min(dtRaw, 1 / 30);
    this.time += dt;
    this.introT += dt;

    // stage index from scroll (used for the ripple accent)
    const p = this.progress;
    const stage = p < 0.36 ? 0 : p < 0.7 ? 1 : 2;
    if (stage !== this.stage) {
      if (stage > 0 || this.stage > 0) this.triggerRipple(stage);
      this.stage = stage;
    }

    this.updateTargets(dt);

    // gravity well: wide, shallow slab that fills the framed panel
    const ph = this.physics;
    ph.center.set(0, this.mobile ? 0.2 : -0.15, -0.6);
    // ambient life: tiny drifting forces so the pile never looks frozen
    for (const b of ph.bodies) {
      const s = 0.55 * (1 - b.targetWeight);
      b.velocity.x += Math.sin(this.time * 0.7 + b.phase) * s * dt;
      b.velocity.y += Math.cos(this.time * 0.6 + b.phase * 1.7) * s * dt;
    }
    if (this.mobile) ph.gravityAxes.set(1.8, 0.75, 4.2);

    this.updateCamera(dt);
    this.updatePointer(dt);

    // fixed-step physics
    const sub = 2;
    const h = dt / sub;
    for (let s = 0; s < sub; s++) ph.step(h);

    // sync meshes
    const tmp = new THREE.Vector3();
    for (let i = 0; i < ph.bodies.length; i++) {
      const b = ph.bodies[i];
      const m = this.meshes[i];
      tmp.setScalar(b.scale);
      m.matrix.compose(b.position, b.quaternion, tmp);
      m.matrixWorldNeedsUpdate = true;
    }

    // look uniforms
    const bu = this.backdrop.uniforms;
    bu.uTime.value = this.time;
    bu.uPointer.value.lerp(this.pointerUv, 1 - Math.exp(-2 * dt));
    bu.uGlow.value = 1 + (this.weights?.logoW || 0) * 0.8;
    const rimBoost = 1 + (this.weights?.logoW || 0) * 0.6;
    for (const key of ['charcoalGloss', 'charcoalMatte']) {
      const base = key === 'charcoalGloss' ? 0.55 : 0.35;
      this.materials[key].userData.rim.value = base * rimBoost;
    }

    if (this.ripple >= 0) {
      this.ripple += dt * 0.75;
      if (this.ripple > 1) this.ripple = -1;
    }
    const post = this.post;
    post.distortion.uniforms.uRipple.value = Math.max(0, this.ripple);
    post.distortion.uniforms.uStrength.value = this.reducedMotion ? 0 : 0.028;
    post.grade.uniforms.uTime.value = this.time;
    post.bloom.strength = 0.2 + (this.weights?.logoW || 0) * 0.1;

    if (this.visible) post.composer.render(dt);
  }
}
