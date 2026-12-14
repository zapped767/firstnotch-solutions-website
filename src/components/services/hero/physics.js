// ======================================================
// Shard physics: compound-sphere rigid bodies
// ------------------------------------------------------
// Independent implementation for the FirstNotch prototype.
// Each body is a cluster of spheres (from shards.js). Per step:
//   1. forces: pull toward the pile centre, or springs toward a
//      choreographed target (grid / logo / orbit), pointer push
//   2. contacts: sphere-sphere between bodies, merged per body pair,
//      resolved with a restitution + friction impulse and a soft
//      positional correction (so bodies tumble realistically)
//   3. integration with exponential damping
// ======================================================
import * as THREE from 'three';

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _n = new THREE.Vector3();
const _ra = new THREE.Vector3();
const _rb = new THREE.Vector3();
const _vrel = new THREE.Vector3();
const _t = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _m3 = new THREE.Matrix3();
const _m4 = new THREE.Matrix4();

export class Body {
  constructor(type, scale, mass) {
    this.type = type;
    this.scale = scale;
    this.baseScale = scale;
    this.position = new THREE.Vector3();
    this.velocity = new THREE.Vector3();
    this.quaternion = new THREE.Quaternion();
    this.angular = new THREE.Vector3();
    this.mass = mass;
    this.invMass = 1 / mass;
    // local diagonal inertia (solid box approximation)
    const d = type.dims.clone().multiplyScalar(scale);
    this.invInertiaLocal = new THREE.Vector3(
      12 / (mass * (d.y * d.y + d.z * d.z)),
      12 / (mass * (d.x * d.x + d.z * d.z)),
      12 / (mass * (d.x * d.x + d.y * d.y)),
    );
    this.invInertiaWorld = new THREE.Matrix3();
    this.worldSpheres = type.spheres.map(() => ({ x: 0, y: 0, z: 0, r: 0 }));
    this.boundRadius = type.radius * scale;
    // choreography
    this.target = new THREE.Vector3();
    this.targetQuat = new THREE.Quaternion();
    this.targetWeight = 0;
    this.targetScale = scale;
  }

  updateDerived() {
    const s = this.scale;
    this.boundRadius = this.type.radius * s;
    _m4.makeRotationFromQuaternion(this.quaternion);
    const e = _m4.elements;
    const sp = this.type.spheres;
    for (let i = 0; i < sp.length; i++) {
      const l = sp[i];
      const w = this.worldSpheres[i];
      const lx = l.x * s;
      const ly = l.y * s;
      const lz = l.z * s;
      w.x = this.position.x + e[0] * lx + e[4] * ly + e[8] * lz;
      w.y = this.position.y + e[1] * lx + e[5] * ly + e[9] * lz;
      w.z = this.position.z + e[2] * lx + e[6] * ly + e[10] * lz;
      w.r = l.r * s;
    }
    // I^-1 world = R diag(I^-1) R^T  (scaled for current size)
    const k = (this.baseScale / s) ** 2;
    const il = this.invInertiaLocal;
    _m3.setFromMatrix4(_m4);
    const r = _m3.elements; // column-major
    const out = this.invInertiaWorld.elements;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        out[j * 3 + i] = k * (r[i] * il.x * r[j] + r[3 + i] * il.y * r[3 + j] + r[6 + i] * il.z * r[6 + j]);
      }
    }
  }

  applyImpulse(impulse, rel) {
    this.velocity.addScaledVector(impulse, this.invMass);
    _t.crossVectors(rel, impulse).applyMatrix3(this.invInertiaWorld);
    this.angular.add(_t);
  }
}

export class ShardPhysics {
  constructor() {
    this.bodies = [];
    this.gravityAxes = new THREE.Vector3(0.36, 1.45, 5.0); // pull toward the pile centre (1/s^2)
    this.gravityMax = 26;
    this.center = new THREE.Vector3();
    this.restitution = 0.25;
    this.friction = 0.35;
    this.linearDamping = 2.2;
    this.angularDamping = 1.8;
    this.pointer = {
      active: false,
      origin: new THREE.Vector3(),
      dir: new THREE.Vector3(0, 0, -1),
      velocity: new THREE.Vector3(),
      radius: 1.0,
      strength: 11,
    };
    this.time = 0;
    this.collisions = true;
  }

  add(body) {
    this.bodies.push(body);
    body.updateDerived();
    return body;
  }

  step(dt) {
    this.time += dt;
    const bodies = this.bodies;
    const n = bodies.length;
    const P = this.pointer;

    // ---------- forces ----------
    for (let i = 0; i < n; i++) {
      const b = bodies[i];
      const w = b.targetWeight;

      // gravity well toward centre (fades out while a target drives the body).
      // Per-axis stiffness shapes the pile: wide, a little shorter, shallow.
      if (w < 1) {
        _v1.subVectors(this.center, b.position).multiply(this.gravityAxes);
        const len = _v1.length();
        if (len > this.gravityMax) _v1.multiplyScalar(this.gravityMax / len);
        b.velocity.addScaledVector(_v1, (1 - w) * dt);
      }

      // spring toward choreographed target (critically damped-ish)
      if (w > 0) {
        _v1.subVectors(b.target, b.position);
        b.velocity.addScaledVector(_v1, 38 * w * dt);
        b.velocity.multiplyScalar(Math.exp(-6 * w * dt));
        // orientation spring: rotate toward targetQuat
        _q.copy(b.quaternion).invert().premultiply(b.targetQuat); // q_err = target * q^-1
        if (_q.w < 0) {
          _q.x = -_q.x; _q.y = -_q.y; _q.z = -_q.z; _q.w = -_q.w;
        }
        _v2.set(_q.x, _q.y, _q.z).multiplyScalar(2);
        b.angular.addScaledVector(_v2, 30 * w * dt);
        b.angular.multiplyScalar(Math.exp(-6 * w * dt));
      }

      // scale easing (used when shards become the big logo)
      b.scale += (b.targetScale - b.scale) * (1 - Math.exp(-4 * dt));

      // pointer: push bodies away from the pointer ray
      if (P.active) {
        _v1.subVectors(b.position, P.origin);
        const along = _v1.dot(P.dir);
        _v2.copy(P.dir).multiplyScalar(along);
        _v3.subVectors(_v1, _v2); // perpendicular offset from ray
        const perp = _v3.length();
        const reach = P.radius + b.boundRadius * 0.55;
        if (perp < reach) {
          const f = 1 - perp / reach;
          const push = P.strength * f * f;
          if (perp > 1e-4) _v3.multiplyScalar(1 / perp);
          else _v3.set(Math.random() - 0.5, Math.random() - 0.5, 0).normalize();
          b.velocity.addScaledVector(_v3, push * dt);
          // shove along the view direction a little, plus some of the pointer's motion
          b.velocity.addScaledVector(P.dir, push * 0.3 * dt);
          b.velocity.addScaledVector(P.velocity, 2.2 * f * dt);
          // cap what the pointer alone can do, so a fast swipe parts the pile instead of blowing it away
          const sp = b.velocity.length();
          if (sp > 7) b.velocity.multiplyScalar(7 / sp);
          // tumble
          _t.crossVectors(_v3, P.dir).multiplyScalar(push * 0.55 * dt);
          b.angular.add(_t);
        }
      }
    }

    // ---------- contacts ----------
    if (this.collisions) {
      for (let i = 0; i < n; i++) bodies[i].updateDerived();
      for (let i = 0; i < n; i++) {
        const A = bodies[i];
        for (let j = i + 1; j < n; j++) {
          const B = bodies[j];
          const dx = A.position.x - B.position.x;
          const dy = A.position.y - B.position.y;
          const dz = A.position.z - B.position.z;
          const rr = A.boundRadius + B.boundRadius;
          if (dx * dx + dy * dy + dz * dz > rr * rr) continue;
          this.resolvePair(A, B);
        }
      }
    }

    // ---------- integrate ----------
    const ld = Math.exp(-this.linearDamping * dt);
    const ad = Math.exp(-this.angularDamping * dt);
    for (let i = 0; i < n; i++) {
      const b = bodies[i];
      b.velocity.multiplyScalar(ld);
      b.angular.multiplyScalar(ad);
      // clamp extreme speeds (keeps it stable on frame hitches)
      const vl = b.velocity.length();
      if (vl > 30) b.velocity.multiplyScalar(30 / vl);
      const al = b.angular.length();
      if (al > 14) b.angular.multiplyScalar(14 / al);
      b.position.addScaledVector(b.velocity, dt);
      // quaternion integration: q += 0.5 * w * q * dt
      const w = b.angular;
      const q = b.quaternion;
      const hx = w.x * dt * 0.5;
      const hy = w.y * dt * 0.5;
      const hz = w.z * dt * 0.5;
      const qx = q.x, qy = q.y, qz = q.z, qw = q.w;
      q.x += hx * qw + hy * qz - hz * qy;
      q.y += hy * qw + hz * qx - hx * qz;
      q.z += hz * qw + hx * qy - hy * qx;
      q.w += -hx * qx - hy * qy - hz * qz;
      q.normalize();
    }
  }

  resolvePair(A, B) {
    // merge all sphere overlaps of this pair into one contact
    let count = 0;
    let depthSum = 0;
    let maxDepth = 0;
    _n.set(0, 0, 0);
    _v3.set(0, 0, 0); // contact point accumulator
    const sa = A.worldSpheres;
    const sb = B.worldSpheres;
    for (let i = 0; i < sa.length; i++) {
      const a = sa[i];
      for (let j = 0; j < sb.length; j++) {
        const b = sb[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dz = a.z - b.z;
        const r = a.r + b.r;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 >= r * r || d2 < 1e-10) continue;
        const d = Math.sqrt(d2);
        const pen = r - d;
        const inv = pen / d;
        _n.x += dx * inv;
        _n.y += dy * inv;
        _n.z += dz * inv;
        // contact point on the surface between the two spheres
        const t = a.r / r;
        _v3.x += (a.x - dx * t) * pen;
        _v3.y += (a.y - dy * t) * pen;
        _v3.z += (a.z - dz * t) * pen;
        depthSum += pen;
        if (pen > maxDepth) maxDepth = pen;
        count++;
      }
    }
    if (!count) return;
    const nl = _n.length();
    if (nl < 1e-8) return;
    _n.multiplyScalar(1 / nl); // normal from B to A
    _v3.multiplyScalar(1 / depthSum); // weighted contact point

    // soft positional correction (linear only)
    const totalInv = A.invMass + B.invMass;
    const corr = Math.max(0, maxDepth - 0.005) * 0.55 / totalInv;
    A.position.addScaledVector(_n, corr * A.invMass);
    B.position.addScaledVector(_n, -corr * B.invMass);

    // relative velocity at contact
    _ra.subVectors(_v3, A.position);
    _rb.subVectors(_v3, B.position);
    _v1.crossVectors(A.angular, _ra).add(A.velocity);
    _v2.crossVectors(B.angular, _rb).add(B.velocity);
    _vrel.subVectors(_v1, _v2);
    const vn = _vrel.dot(_n);
    if (vn > 0) return; // separating

    // effective mass along the normal
    _t.crossVectors(_ra, _n).applyMatrix3(A.invInertiaWorld).cross(_ra);
    let k = totalInv + _t.dot(_n);
    _t.crossVectors(_rb, _n).applyMatrix3(B.invInertiaWorld).cross(_rb);
    k += _t.dot(_n);
    const jn = (-(1 + this.restitution) * vn) / k;
    _v1.copy(_n).multiplyScalar(jn);
    A.applyImpulse(_v1, _ra);
    _v1.negate();
    B.applyImpulse(_v1, _rb);

    // friction
    _v2.copy(_vrel).addScaledVector(_n, -vn);
    const vt = _v2.length();
    if (vt > 1e-5) {
      _v2.multiplyScalar(1 / vt);
      const jt = Math.min(this.friction * jn, (vt / k) * 0.5);
      _v1.copy(_v2).multiplyScalar(-jt);
      A.applyImpulse(_v1, _ra);
      _v1.negate();
      B.applyImpulse(_v1, _rb);
    }
  }
}
