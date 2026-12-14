// ======================================================
// Look development: studio environment + brand materials
// ------------------------------------------------------
// The reflections come from a procedural studio (softboxes and strip
// lights in a dark room) baked into a PMREM environment map. No HDRI
// files are used, so nothing here needs a third-party licence.
// ======================================================
import * as THREE from 'three';

export const BRAND = {
  red: '#B12025',
  charcoal: '#17191C',
  white: '#FFFFFF',
};

function emissive(color, intensity) {
  const m = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
  m.color.multiplyScalar(intensity);
  return m;
}

export function buildStudioEnvironment(renderer) {
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x0a0b0d);

  // dark room
  const room = new THREE.Mesh(
    new THREE.BoxGeometry(30, 18, 30),
    new THREE.MeshBasicMaterial({ color: 0x101114, side: THREE.BackSide }),
  );
  env.add(room);

  const add = (w, h, mat, pos, look) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.copy(pos);
    m.lookAt(look ?? new THREE.Vector3());
    env.add(m);
    return m;
  };

  // big overhead softbox (main sheen on top faces)
  add(16, 8, emissive(0xffffff, 1.7), new THREE.Vector3(0, 8.5, 2));
  // broad, dim side panels: soft gradients that let black lacquer read
  add(10, 14, emissive(0xc9ccd3, 0.38), new THREE.Vector3(-13, 0, 2));
  add(10, 14, emissive(0xc9ccd3, 0.28), new THREE.Vector3(13, 0, 2));
  // tall key strip, front-left: crisp vertical highlight on lacquer
  add(1.8, 14, emissive(0xffffff, 4.2), new THREE.Vector3(-9, 1, 7));
  // thinner fill strip, right
  add(0.7, 10, emissive(0xfff7f2, 3.2), new THREE.Vector3(10, 0, 5));
  // low front bounce
  add(16, 2.2, emissive(0xd9dbe0, 0.9), new THREE.Vector3(0, -6, 9));
  // FirstNotch red rim panel behind the pile (brand-coloured edge light)
  add(10, 6, emissive(BRAND.red, 2.4), new THREE.Vector3(3, 1, -12));
  // small accent kicker, back-left
  add(2.5, 2.5, emissive(0xffffff, 4), new THREE.Vector3(-8, 5, -8));

  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(env, 0.025);
  pmrem.dispose();
  env.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) o.material.dispose();
  });
  return rt.texture;
}

// Fresnel rim light injected into the physical shader: a thin brand-red
// edge that follows the camera and the pointer light. Custom shader work,
// kept small so the material stays fully PBR otherwise.
function withRim(material, rimColor, rimStrength) {
  material.userData.rim = { value: rimStrength };
  material.userData.rimColor = { value: new THREE.Color(rimColor) };
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uRim = material.userData.rim;
    shader.uniforms.uRimColor = material.userData.rimColor;
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nuniform float uRim;\nuniform vec3 uRimColor;',
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        {
          float fres = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
          totalEmissiveRadiance += uRimColor * pow(fres, 3.5) * uRim;
        }`,
      );
  };
  material.customProgramCacheKey = () => `rim-${rimStrength > 0 ? 1 : 0}`;
  return material;
}

export function buildMaterials(envMap) {
  const common = { envMap, envMapIntensity: 1 };
  const red = new THREE.Color(BRAND.red);
  const charcoal = new THREE.Color(BRAND.charcoal);

  const mats = {
    redGloss: withRim(
      new THREE.MeshPhysicalMaterial({
        ...common,
        color: red,
        roughness: 0.14,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.07,
        envMapIntensity: 1.1,
      }),
      '#ff5a5f',
      0.18,
    ),
    redSatin: withRim(
      new THREE.MeshPhysicalMaterial({
        ...common,
        color: red,
        roughness: 0.48,
        metalness: 0,
        sheen: 0.35,
        sheenRoughness: 0.6,
        sheenColor: new THREE.Color('#e0353b'),
        envMapIntensity: 0.6,
      }),
      '#ff4b50',
      0.1,
    ),
    charcoalGloss: withRim(
      new THREE.MeshPhysicalMaterial({
        ...common,
        color: charcoal,
        roughness: 0.12,
        metalness: 0.0,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        envMapIntensity: 2.2,
      }),
      BRAND.red,
      0.55,
    ),
    charcoalMatte: withRim(
      new THREE.MeshPhysicalMaterial({
        ...common,
        color: new THREE.Color('#202328'),
        roughness: 0.78,
        metalness: 0,
        envMapIntensity: 0.8,
      }),
      BRAND.red,
      0.35,
    ),
    whiteCeramic: withRim(
      new THREE.MeshPhysicalMaterial({
        ...common,
        color: new THREE.Color('#fbfbfb'),
        roughness: 0.3,
        metalness: 0,
        clearcoat: 0.5,
        clearcoatRoughness: 0.14,
        envMapIntensity: 0.55,
      }),
      '#ffffff',
      0.0,
    ),
    whiteMatte: withRim(
      new THREE.MeshPhysicalMaterial({
        ...common,
        color: new THREE.Color('#d9dadd'),
        roughness: 0.66,
        metalness: 0,
        envMapIntensity: 0.5,
      }),
      '#ffffff',
      0.0,
    ),
  };
  return mats;
}

// Backdrop: a large camera-facing plane with a shader gradient
// (charcoal, a soft brand-red glow behind the pile, slow noise).
export function buildBackdrop() {
  const uniforms = {
    uTime: { value: 0 },
    uGlow: { value: 1 },
    uPointer: { value: new THREE.Vector2(0.5, 0.5) },
    uBase: { value: new THREE.Color(BRAND.charcoal) },
    uRed: { value: new THREE.Color(BRAND.red) },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uGlow;
      uniform vec2 uPointer;
      uniform vec3 uBase;
      uniform vec3 uRed;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
      }
      void main() {
        vec2 uv = vUv;
        vec3 col = uBase * 0.78;
        // soft glow behind the pile, drifting slightly toward the pointer
        vec2 c = vec2(0.5, 0.5) + (uPointer - 0.5) * 0.08;
        float d = distance(uv * vec2(1.6, 1.0), c * vec2(1.6, 1.0));
        float glow = smoothstep(0.75, 0.0, d);
        float n = noise(uv * 3.0 + uTime * 0.04) * 0.5 + noise(uv * 7.0 - uTime * 0.03) * 0.25;
        col = mix(col, uRed * 0.4, glow * glow * glow * 0.12 * uGlow * (0.75 + n * 0.5));
        col += vec3(0.022) * smoothstep(0.9, 0.0, distance(uv, vec2(0.45, 0.95)));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}
