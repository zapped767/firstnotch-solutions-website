// ======================================================
// Post-processing
// ------------------------------------------------------
// RenderPass (MSAA) -> GTAO (contact shading in the pile)
// -> Bloom -> pointer-paint distortion + stage ripple
// -> Output (tone map, sRGB) -> grade (vignette, grain, fringe)
//
// The pointer "paint" is a small ping-pong render target: each frame
// it fades, and a soft brush stamps the pointer's velocity into it.
// The distortion pass offsets the image by that velocity field.
// ======================================================
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// ---------- pointer paint ----------
export class PointerPaint {
  constructor(renderer, size = 256) {
    this.renderer = renderer;
    const opts = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    this.a = new THREE.WebGLRenderTarget(size, size, opts);
    this.b = new THREE.WebGLRenderTarget(size, size, opts);
    this.uniforms = {
      tPrev: { value: null },
      uPointer: { value: new THREE.Vector2(-10, -10) },
      uPrevPointer: { value: new THREE.Vector2(-10, -10) },
      uVelocity: { value: new THREE.Vector2() },
      uAspect: { value: 1 },
      uRadius: { value: 0.07 },
      uFade: { value: 0.955 },
      uStrength: { value: 0 },
    };
    this.quad = new FullScreenQuad(
      new THREE.ShaderMaterial({
        uniforms: this.uniforms,
        vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
        fragmentShader: /* glsl */ `
          uniform sampler2D tPrev;
          uniform vec2 uPointer, uPrevPointer, uVelocity;
          uniform float uAspect, uRadius, uFade, uStrength;
          varying vec2 vUv;
          float segDist(vec2 p, vec2 a, vec2 b) {
            vec2 pa = p - a, ba = b - a;
            float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
            return length(pa - ba * h);
          }
          void main() {
            vec4 prev = texture2D(tPrev, vUv);
            // slow drift so the trail swirls a little as it fades
            vec2 drift = prev.xy * 0.004;
            prev = texture2D(tPrev, vUv - drift) * uFade;
            vec2 asp = vec2(uAspect, 1.0);
            float d = segDist(vUv * asp, uPrevPointer * asp, uPointer * asp);
            float brush = smoothstep(uRadius, 0.0, d) * uStrength;
            vec2 vel = mix(prev.xy, uVelocity, brush);
            float amount = max(prev.z, brush);
            gl_FragColor = vec4(vel, amount, 1.0);
          }
        `,
      }),
    );
    this.texture = this.a.texture;
  }

  update(pointer, prevPointer, velocity, aspect, strength) {
    const u = this.uniforms;
    u.tPrev.value = this.a.texture;
    u.uPointer.value.copy(pointer);
    u.uPrevPointer.value.copy(prevPointer);
    u.uVelocity.value.copy(velocity);
    u.uAspect.value = aspect;
    u.uStrength.value = strength;
    const prevTarget = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(this.b);
    this.quad.render(this.renderer);
    this.renderer.setRenderTarget(prevTarget);
    const t = this.a;
    this.a = this.b;
    this.b = t;
    this.texture = this.a.texture;
  }
}

const DistortionShader = {
  uniforms: {
    tDiffuse: { value: null },
    tPaint: { value: null },
    uStrength: { value: 0.035 },
    uRipple: { value: 0 },
    uRippleCenter: { value: new THREE.Vector2(0.5, 0.5) },
    uAspect: { value: 1 },
  },
  vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse, tPaint;
    uniform float uStrength, uRipple, uAspect;
    uniform vec2 uRippleCenter;
    varying vec2 vUv;
    void main() {
      vec4 paint = texture2D(tPaint, vUv);
      vec2 offset = -paint.xy * uStrength * paint.z;
      // stage-change ripple: an expanding ring of refraction
      vec2 rc = (vUv - uRippleCenter) * vec2(uAspect, 1.0);
      float r = length(rc);
      float ring = uRipple > 0.0 ? smoothstep(0.16, 0.0, abs(r - uRipple * 1.4)) * (1.0 - uRipple) : 0.0;
      offset += normalize(rc + 1e-5) * ring * 0.03 / vec2(uAspect, 1.0);
      float split = length(offset) * 0.6 + ring * 0.004;
      vec2 dir = normalize(offset + 1e-6);
      float rr = texture2D(tDiffuse, vUv + offset + dir * split).r;
      vec4 g = texture2D(tDiffuse, vUv + offset);
      float bb = texture2D(tDiffuse, vUv + offset - dir * split).b;
      gl_FragColor = vec4(rr, g.g, bb, g.a);
    }
  `,
};

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.28 },
    uGrain: { value: 0.026 },
    uResolution: { value: new THREE.Vector2(1, 1) },
  },
  vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime, uVignette, uGrain;
    uniform vec2 uResolution;
    varying vec2 vUv;
    float hash(vec2 p) { p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      vec2 q = vUv - 0.5;
      float v = 1.0 - dot(q * vec2(1.1, 1.25), q * vec2(1.1, 1.25)) * uVignette * 2.2;
      col *= clamp(v, 0.0, 1.0);
      float g = hash(vUv * uResolution + fract(uTime * 13.7) * 100.0) - 0.5;
      col += g * uGrain;
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export function buildComposer(renderer, scene, camera, { ao = true, samples = 4 } = {}) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples });
  const composer = new EffectComposer(renderer, rt);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  let aoPass = null;
  if (ao) {
    aoPass = new GTAOPass(scene, camera, size.x, size.y);
    aoPass.blendIntensity = 1.0;
    aoPass.updateGtaoMaterial({ radius: 0.8, distanceExponent: 1.4, thickness: 1.5, scale: 1.0, samples: 12 });
    aoPass.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
    composer.addPass(aoPass);
  }

  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.2, 0.32, 1.55);
  composer.addPass(bloom);

  const distortion = new ShaderPass(DistortionShader);
  composer.addPass(distortion);

  composer.addPass(new OutputPass());

  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);

  return { composer, renderPass, aoPass, bloom, distortion, grade };
}
