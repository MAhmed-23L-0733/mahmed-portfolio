export const ORB_COUNT = 6;
export const CURSOR_ORB_INDEX = 5;

export interface OrbBody {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  phase: number;
  freqX: number;
  freqY: number;
}

export interface PointerSample {
  x: number;
  y: number;
  active: boolean;
}

export interface OrbSimulationState {
  orbs: OrbBody[];
  time: number;
  prevPointerX: number;
  prevPointerY: number;
}

interface InitialOrbSeed {
  rx: number;
  ry: number;
  z: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  freqX: number;
  freqY: number;
}

// Normalized placements spanning edges & center (matches reference composition)
const AUTONOMOUS_SEEDS: readonly InitialOrbSeed[] = [
  { rx: -0.44, ry: -0.02, z: 0.02, vx: 0.14, vy: 0.11, radius: 0.155, phase: 0.4, freqX: 0.55, freqY: 0.43 },
  { rx: -0.05, ry: 0.12, z: -0.04, vx: -0.11, vy: -0.14, radius: 0.165, phase: 1.9, freqX: 0.47, freqY: 0.61 },
  { rx: 0.24, ry: 0.04, z: 0.05, vx: 0.12, vy: -0.13, radius: 0.138, phase: 3.1, freqX: 0.52, freqY: 0.49 },
  { rx: 0.38, ry: -0.34, z: -0.02, vx: -0.15, vy: 0.12, radius: 0.148, phase: 4.5, freqX: 0.44, freqY: 0.58 },
  { rx: -0.26, ry: 0.36, z: 0.03, vx: 0.13, vy: -0.11, radius: 0.118, phase: 5.4, freqX: 0.63, freqY: 0.39 },
];

export function createOrbSimulation(aspect: number): OrbSimulationState {
  const safeAspect = Math.max(aspect, 0.5);
  const orbs: OrbBody[] = AUTONOMOUS_SEEDS.map((seed) => ({
    x: seed.rx * safeAspect,
    y: seed.ry,
    z: seed.z,
    vx: seed.vx,
    vy: seed.vy,
    radius: seed.radius,
    baseRadius: seed.radius,
    phase: seed.phase,
    freqX: seed.freqX,
    freqY: seed.freqY,
  }));

  orbs.push({
    x: 0,
    y: 0,
    z: 0.06,
    vx: 0,
    vy: 0,
    radius: 0,
    baseRadius: 0.092,
    phase: 0,
    freqX: 0,
    freqY: 0,
  });

  return {
    orbs,
    time: 0,
    prevPointerX: 0,
    prevPointerY: 0,
  };
}

export function stepOrbSimulation(
  state: OrbSimulationState,
  dt: number,
  aspect: number,
  pointer: PointerSample
): void {
  const safeDt = Math.min(Math.max(dt, 0.001), 0.05);
  const safeAspect = Math.max(aspect, 0.5);
  state.time += safeDt;

  const cursorOrb = state.orbs[CURSOR_ORB_INDEX];
  if (pointer.active) {
    const followRate = 1 - Math.exp(-18 * safeDt);
    const dx = pointer.x - cursorOrb.x;
    const dy = pointer.y - cursorOrb.y;
    cursorOrb.vx = (pointer.x - state.prevPointerX) / safeDt;
    cursorOrb.vy = (pointer.y - state.prevPointerY) / safeDt;
    cursorOrb.x += dx * followRate;
    cursorOrb.y += dy * followRate;

    const speed = Math.min(Math.hypot(dx, dy) * 8, 1.0);
    const targetRadius = cursorOrb.baseRadius + speed * 0.016;
    cursorOrb.radius += (targetRadius - cursorOrb.radius) * (1 - Math.exp(-14 * safeDt));
  } else {
    cursorOrb.vx *= 0.85;
    cursorOrb.vy *= 0.85;
    cursorOrb.radius += (0 - cursorOrb.radius) * (1 - Math.exp(-10 * safeDt));
    if (cursorOrb.radius < 0.0005) cursorOrb.radius = 0;
  }
  state.prevPointerX = pointer.x;
  state.prevPointerY = pointer.y;

  const boundX = 0.5 * safeAspect + 0.03;
  const boundY = 0.53;

  for (let i = 0; i < CURSOR_ORB_INDEX; i += 1) {
    const orb = state.orbs[i];

    // Smooth continuous harmonic currents across full viewport
    const ax = Math.sin(state.time * orb.freqX + orb.phase) * 0.11;
    const ay = Math.cos(state.time * orb.freqY + orb.phase * 1.3) * 0.11;
    orb.vx += ax * safeDt;
    orb.vy += ay * safeDt;

    // Soft containment inside viewport edges
    if (orb.x > boundX) orb.vx -= (orb.x - boundX) * 2.2 * safeDt;
    if (orb.x < -boundX) orb.vx -= (orb.x + boundX) * 2.2 * safeDt;
    if (orb.y > boundY) orb.vy -= (orb.y - boundY) * 2.2 * safeDt;
    if (orb.y < -boundY) orb.vy -= (orb.y + boundY) * 2.2 * safeDt;

    // Cursor magnetic pull when cursor orb passes nearby
    if (cursorOrb.radius > 0.02) {
      const cdx = cursorOrb.x - orb.x;
      const cdy = cursorOrb.y - orb.y;
      const dist = Math.hypot(cdx, cdy);
      if (dist > 0.05 && dist < 0.42) {
        const pull = (1 - dist / 0.42) * 0.34 * safeDt;
        orb.vx += (cdx / dist) * pull;
        orb.vy += (cdy / dist) * pull;
      }
    }
  }

  // Pairwise soft separation & elastic drift so orbs collide, merge, and release
  for (let i = 0; i < CURSOR_ORB_INDEX; i += 1) {
    for (let j = i + 1; j < CURSOR_ORB_INDEX; j += 1) {
      const a = state.orbs[i];
      const b = state.orbs[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      const minSep = (a.radius + b.radius) * 0.85;
      if (dist > 0.001 && dist < minSep) {
        const push = ((minSep - dist) / minSep) * 0.24 * safeDt;
        const nx = dx / dist;
        const ny = dy / dist;
        a.vx -= nx * push;
        a.vy -= ny * push;
        b.vx += nx * push;
        b.vy += ny * push;
      }
    }
  }

  // Clamp velocity to keep motion lively yet serene (~0.14 - 0.27 u/s)
  for (let i = 0; i < CURSOR_ORB_INDEX; i += 1) {
    const orb = state.orbs[i];
    orb.vx *= Math.exp(-0.22 * safeDt);
    orb.vy *= Math.exp(-0.22 * safeDt);

    const speed = Math.hypot(orb.vx, orb.vy);
    const maxSpeed = 0.26;
    const minSpeed = 0.11;
    if (speed > maxSpeed) {
      orb.vx = (orb.vx / speed) * maxSpeed;
      orb.vy = (orb.vy / speed) * maxSpeed;
    } else if (speed > 0.001 && speed < minSpeed) {
      orb.vx = (orb.vx / speed) * minSpeed;
      orb.vy = (orb.vy / speed) * minSpeed;
    }

    orb.x += orb.vx * safeDt;
    orb.y += orb.vy * safeDt;
    orb.z = Math.sin(state.time * 0.45 + orb.phase) * 0.04;
  }
}

export function packOrbUniforms(
  state: OrbSimulationState,
  target: Float32Array
): Float32Array {
  for (let i = 0; i < ORB_COUNT; i += 1) {
    const orb = state.orbs[i];
    const offset = i * 4;
    target[offset] = orb.x;
    target[offset + 1] = orb.y;
    target[offset + 2] = orb.z;
    target[offset + 3] = orb.radius;
  }
  return target;
}

export function getReducedMotionOrbArray(aspect: number): Float32Array {
  const safeAspect = Math.max(aspect, 0.5);
  const out = new Float32Array(ORB_COUNT * 4);
  for (let i = 0; i < AUTONOMOUS_SEEDS.length; i += 1) {
    const seed = AUTONOMOUS_SEEDS[i];
    const offset = i * 4;
    out[offset] = seed.rx * safeAspect;
    out[offset + 1] = seed.ry;
    out[offset + 2] = seed.z;
    out[offset + 3] = seed.radius;
  }
  return out;
}
