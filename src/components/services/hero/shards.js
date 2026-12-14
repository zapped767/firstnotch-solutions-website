// ======================================================
// FirstNotch mark -> 3D shards
// ------------------------------------------------------
// The three pieces of the official FirstNotch mark are read from the
// logo SVG at runtime (the first three <path> elements), so the 3D
// pieces always match the brand file. Each piece is turned into:
//   - a rounded, bevelled extrusion (soft corners catch highlights)
//   - a cluster of spheres used by the physics solver
// ======================================================
import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

// Logo units -> world units for a piece at scale 1.
export const LOGO_UNIT = 1 / 100;

// Parse "M0 0-41.258 28.976 ..." (absolute polygon, implicit lineto) and a
// matrix(1,0,0,-1,tx,ty) transform into y-up world-space points.
function parsePiece(d, transform) {
  const nums = (d.match(/-?\d*\.?\d+(?:e-?\d+)?/gi) || []).map(Number);
  const m = transform.match(/matrix\(([^)]+)\)/);
  const [a, b, c, dd, tx, ty] = m[1].split(/[ ,]+/).map(Number);
  const pts = [];
  for (let i = 0; i + 1 < nums.length; i += 2) {
    const x = nums[i];
    const y = nums[i + 1];
    // SVG space (y down) after the path transform
    const sx = a * x + c * y + tx;
    const sy = b * x + dd * y + ty;
    // world space: y up
    pts.push(new THREE.Vector2(sx, -sy));
  }
  // drop a closing duplicate if present
  const f = pts[0];
  const l = pts[pts.length - 1];
  if (f.distanceTo(l) < 1e-6) pts.pop();
  return pts;
}

export async function loadMarkPieces(url) {
  const text = await (await fetch(url)).text();
  const re = /<(?:\w+:)?path\b[^>]*?transform="(matrix\([^"]+\))"[^>]*?\sd="([^"]+)"|<(?:\w+:)?path\b[^>]*?\sd="([^"]+)"[^>]*?transform="(matrix\([^"]+\))"/g;
  const pieces = [];
  let m;
  while ((m = re.exec(text)) && pieces.length < 4) {
    const transform = m[1] || m[4];
    const d = m[2] || m[3];
    // skip the clip-path rectangle (the 1920x1080 artboard)
    if (/1920/.test(d)) continue;
    pieces.push(parsePiece(d, transform));
  }
  pieces.length = 3;
  // mark centre (bounding box of all three pieces)
  const box = new THREE.Box2();
  pieces.flat().forEach((p) => box.expandByPoint(p));
  const markCenter = box.getCenter(new THREE.Vector2());
  const markSize = box.getSize(new THREE.Vector2());
  return { pieces, markCenter, markSize };
}

function polygonArea(pts) {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % pts.length];
    a += p.x * q.y - q.x * p.y;
  }
  return a / 2;
}

function polygonCentroid(pts) {
  let cx = 0;
  let cy = 0;
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % pts.length];
    const cr = p.x * q.y - q.x * p.y;
    a += cr;
    cx += (p.x + q.x) * cr;
    cy += (p.y + q.y) * cr;
  }
  a /= 2;
  return new THREE.Vector2(cx / (6 * a), cy / (6 * a));
}

// Shape with rounded corners (radius in world units, clamped per corner).
function roundedShape(pts, radius) {
  const shape = new THREE.Shape();
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const cur = pts[i];
    const next = pts[(i + 1) % n];
    const toPrev = prev.clone().sub(cur);
    const toNext = next.clone().sub(cur);
    const r = Math.min(radius, toPrev.length() * 0.45, toNext.length() * 0.45);
    const a = cur.clone().add(toPrev.normalize().multiplyScalar(r));
    const b = cur.clone().add(toNext.normalize().multiplyScalar(r));
    if (i === 0) shape.moveTo(a.x, a.y);
    else shape.lineTo(a.x, a.y);
    shape.quadraticCurveTo(cur.x, cur.y, b.x, b.y);
  }
  shape.closePath();
  return shape;
}

function pointInPolygon(p, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i];
    const b = pts[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

function distToSegment(p, a, b) {
  const abx = b.x - a.x;
  const aby = b.y - a.y;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * abx + (p.y - a.y) * aby) / (abx * abx + aby * aby)));
  const dx = a.x + abx * t - p.x;
  const dy = a.y + aby * t - p.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function distToBoundary(p, pts) {
  let d = Infinity;
  for (let i = 0; i < pts.length; i++) d = Math.min(d, distToSegment(p, pts[i], pts[(i + 1) % pts.length]));
  return d;
}

// Approximate the extruded piece with spheres along its medial area.
function buildSphereCluster(pts, halfDepth) {
  const box = new THREE.Box2().setFromPoints(pts);
  const size = box.getSize(new THREE.Vector2());
  const h = Math.min(size.x, size.y) / 10;
  const samples = [];
  for (let x = box.min.x + h / 2; x < box.max.x; x += h) {
    for (let y = box.min.y + h / 2; y < box.max.y; y += h) {
      const p = new THREE.Vector2(x, y);
      if (!pointInPolygon(p, pts)) continue;
      samples.push({ p, d: distToBoundary(p, pts) });
    }
  }
  samples.sort((s, t) => t.d - s.d);
  const maxR = halfDepth * 1.15;
  const spheres = [];
  for (const s of samples) {
    if (s.d < h * 0.6) continue;
    const covered = spheres.some((sp) => sp.p.distanceTo(s.p) < sp.r * 0.85);
    if (covered) continue;
    spheres.push({ p: s.p, r: Math.min(s.d * 1.05, maxR) });
    if (spheres.length >= 18) break;
  }
  return spheres.map((s) => ({ x: s.p.x, y: s.p.y, z: 0, r: Math.max(s.r, halfDepth * 0.7) }));
}

// Build geometry + collision proxy for each piece, centred on its centroid.
export function buildShardTypes(mark, opts = {}) {
  const depth = opts.depth ?? 0.4;
  const bevel = opts.bevel ?? 0.07;
  const cornerRadius = opts.cornerRadius ?? 0.06;
  return mark.pieces.map((raw, index) => {
    // logo units -> world units
    const ptsWorld = raw.map((p) => p.clone().multiplyScalar(LOGO_UNIT));
    if (polygonArea(ptsWorld) < 0) ptsWorld.reverse();
    const centroid = polygonCentroid(ptsWorld);
    const pts = ptsWorld.map((p) => p.clone().sub(centroid));

    const shape = roundedShape(pts, cornerRadius);
    let geo = new THREE.ExtrudeGeometry(shape, {
      depth: depth - bevel * 2,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel * 0.9,
      bevelOffset: -bevel * 0.9,
      bevelSegments: 7,
      curveSegments: 6,
      steps: 1,
    });
    geo.translate(0, 0, -(depth - bevel * 2) / 2);
    geo = toCreasedNormals(geo, Math.PI / 4.5);
    geo.computeBoundingSphere();
    geo.computeBoundingBox();

    const bb = geo.boundingBox;
    const dims = new THREE.Vector3().subVectors(bb.max, bb.min);
    const area = Math.abs(polygonArea(pts));
    const spheres = buildSphereCluster(pts, depth / 2);

    // where this piece sits inside the assembled mark (world units, mark centred)
    const markOffset = new THREE.Vector2(
      centroid.x - mark.markCenter.x * LOGO_UNIT,
      centroid.y - mark.markCenter.y * LOGO_UNIT,
    );

    return {
      index,
      geometry: geo,
      dims,
      area,
      depth,
      spheres,
      radius: geo.boundingSphere.radius,
      markOffset,
    };
  });
}
