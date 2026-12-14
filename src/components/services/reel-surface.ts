import * as THREE from 'three';

// Original deformable video surface. No reference-site shaders or assets.
export type ReelDeformation = { bend: number; tint: number };

const vertex = /* glsl */ `
  varying vec2 vUv;
  uniform float uBend;
  void main() {
    vUv = uv;
    float x = uv.x;
    float y = uv.y;
    float b = uBend;
    // The top edge opens first; the lower right corner trails behind.
    // Curvature is distributed across the actual textured mesh.
    vec2 p = uv - .5;
    p.x += b * (.065 * (1.0-x)*y - .225*x*pow(1.0-y,1.3)
               + .018*sin(x*3.14159265)*sin(y*3.14159265));
    p.y += b * (-.115*sin(x*3.14159265)*y - .14*x*(1.0-y)
               + .018*sin(x*6.2831853)*(1.0-y));
    gl_Position = vec4(p * (2.0/1.32), 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uVideo;
  uniform vec2 uSize;
  uniform float uVideoAspect;
  uniform float uRadius;
  uniform float uBend;
  uniform float uTint;
  void main() {
    // Equivalent to object-fit: cover, but the image follows the mesh.
    float frameAspect = uSize.x / max(uSize.y,1.0);
    vec2 crop = vec2(min(1.0,frameAspect/uVideoAspect),min(1.0,uVideoAspect/frameAspect));
    vec2 texUV = (vUv-.5)*crop+.5;
    vec3 c = texture2D(uVideo, texUV).rgb;
    float luma = dot(c, vec3(.2126,.7152,.0722));
    vec3 graded = mix(vec3(.13,.014,.021),vec3(1.0,.69,.67),pow(luma,.83));
    c = mix(c,graded,uTint);
    float fold = sin(vUv.x*3.14159265)*(.65+.35*vUv.y);
    c *= 1.0 - .13*uBend*fold;
    c += .04*uBend*pow(vUv.x,3.0);
    // Rounded corners in the original surface coordinates, before bending.
    vec2 halfSize = uSize*.5;
    float r = min(uRadius,min(halfSize.x,halfSize.y));
    vec2 q = abs((vUv-.5)*uSize)-(halfSize-vec2(r));
    float d = length(max(q,0.0))+min(max(q.x,q.y),0.0)-r;
    float aa = max(fwidth(d),.65);
    float alpha = 1.0-smoothstep(-aa,aa,d);
    gl_FragColor = vec4(clamp(c,0.0,1.0),alpha);
  }
`;

export function attachReelSurface(
  media: HTMLDivElement,
  stage: HTMLDivElement,
  video: HTMLVideoElement,
  deformation: ReelDeformation,
): () => void {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true, powerPreference:'high-performance' });
  } catch {
    // The original HTML video remains usable on machines without WebGL2.
    return () => {};
  }
  renderer.setClearColor(0x000000,0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,1.35));
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText = 'position:absolute;left:-16%;top:-16%;width:132%;height:132%;display:block;pointer-events:none;z-index:2;';
  canvas.hidden = true;
  canvas.style.visibility = 'hidden';
  media.appendChild(canvas);
  const texture = new THREE.VideoTexture(video);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  const geometry = new THREE.PlaneGeometry(2,2,64,36);
  const material = new THREE.ShaderMaterial({
    vertexShader:vertex,fragmentShader:fragment,transparent:true,
    depthTest:false,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,
    uniforms:{
      uVideo:{value:texture},uSize:{value:new THREE.Vector2(1,1)},
      uVideoAspect:{value:16/9},uRadius:{value:18},
      uBend:{value:0},uTint:{value:0},
    },
  });
  const scene = new THREE.Scene();
  const camera = new THREE.Camera();
  const mesh = new THREE.Mesh(geometry,material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  let raf = 0;
  let disposed = false;
  let failed = false;
  let visible = true;
  let active = false;
  let last = '';
  let canvasWidth = 0;
  let canvasHeight = 0;
  const fallback = () => {
    failed = true;
    media.removeAttribute('data-reel-webgl');
    canvas.style.visibility = 'hidden';
    canvas.hidden = true;
  };
  const onLoss = (event: Event) => { event.preventDefault(); fallback(); };
  canvas.addEventListener('webglcontextlost',onLoss);
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, {rootMargin:'150px'});
  observer.observe(stage);
  const tick = () => {
    if (disposed || failed) return;
    raf = window.requestAnimationFrame(tick);
    if (!visible || video.readyState < 2 || !video.videoWidth) return;
    const w = media.clientWidth;
    const h = media.clientHeight;
    if (w < 2 || h < 2) return;
    const cw = Math.max(2,Math.round(stage.clientWidth*1.32));
    const ch = Math.max(2,Math.round(stage.clientHeight*1.32));
    if (cw !== canvasWidth || ch !== canvasHeight) {
      renderer.setSize(cw,ch,false);
      canvasWidth=cw; canvasHeight=ch;
      last='';
    }
    const key = [w,h,deformation.bend.toFixed(4),deformation.tint.toFixed(4),video.currentTime].join(':');
    if (key === last) return;
    last=key;
    material.uniforms.uSize.value.set(w,h);
    material.uniforms.uVideoAspect.value=video.videoWidth/video.videoHeight;
    material.uniforms.uRadius.value=parseFloat(getComputedStyle(media).borderTopLeftRadius)||18;
    material.uniforms.uBend.value=deformation.bend;
    material.uniforms.uTint.value=deformation.tint;
    try {
      renderer.render(scene,camera);
      if (!active) {
        // In particular, a cross-origin video may play in HTML but be
        // unavailable as a GPU texture. Keep the native fallback then.
        if (renderer.getContext().getError() !== 0) { fallback(); return; }
        active=true;
        canvas.hidden=false;
        canvas.style.visibility='visible';
        media.setAttribute('data-reel-webgl','true');
      }
    } catch { fallback(); }
  };
  raf=window.requestAnimationFrame(tick);
  return () => {
    disposed=true;
    window.cancelAnimationFrame(raf);
    observer.disconnect();
    canvas.removeEventListener('webglcontextlost',onLoss);
    media.removeAttribute('data-reel-webgl');
    texture.dispose(); geometry.dispose(); material.dispose(); renderer.dispose();
    canvas.remove();
  };
}
