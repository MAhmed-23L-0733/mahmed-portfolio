export const CREDENTIALS_ORB_COUNT = 6;
export const CREDENTIALS_CURSOR_ORB_INDEX = 5;

export interface CredentialsOrbBody {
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

export interface CredentialsPointerSample {
  x: number;
  y: number;
  active: boolean;
}

export interface CredentialsOrbSimState {
  orbs: CredentialsOrbBody[];
  time: number;
  prevPointerX: number;
  prevPointerY: number;
}

interface CredentialsOrbSeed {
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

// Distinct sizes & calm buoyant orbital seeds across the credentials spread
const CREDENTIALS_SEEDS: readonly CredentialsOrbSeed[] = [
  { rx: -0.40, ry: 0.28, z: 0.03, vx: 0.10, vy: -0.08, radius: 0.175, phase: 0.6, freqX: 0.34, freqY: 0.46 },
  { rx: -0.18, ry: -0.34, z: -0.03, vx: 0.12, vy: 0.09, radius: 0.115, phase: 1.7, freqX: 0.48, freqY: 0.31 },
  { rx: 0.14, ry: 0.34, z: 0.04, vx: -0.09, vy: -0.11, radius: 0.145, phase: 2.9, freqX: 0.39, freqY: 0.52 },
  { rx: 0.42, ry: -0.24, z: -0.02, vx: -0.13, vy: 0.09, radius: 0.098, phase: 4.1, freqX: 0.54, freqY: 0.37 },
  { rx: 0.02, ry: -0.06, z: 0.02, vx: 0.08, vy: 0.11, radius: 0.132, phase: 5.2, freqX: 0.42, freqY: 0.44 },
];

export function createCredentialsOrbSim(aspect: number): CredentialsOrbSimState {
  const safeAspect = Math.max(aspect, 0.5);
  const orbs: CredentialsOrbBody[] = CREDENTIALS_SEEDS.map((seed) => ({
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
    baseRadius: 0.082,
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

export function stepCredentialsOrbSim(
  state: CredentialsOrbSimState,
  dt: number,
  aspect: number,
  pointer: CredentialsPointerSample
): void {
  const safeDt = Math.min(Math.max(dt, 0.001), 0.05);
  const safeAspect = Math.max(aspect, 0.5);
  state.time += safeDt;

  const cursorOrb = state.orbs[CREDENTIALS_CURSOR_ORB_INDEX];
  if (pointer.active) {
    const followRate = 1 - Math.exp(-16 * safeDt);
    const dx = pointer.x - cursorOrb.x;
    const dy = pointer.y - cursorOrb.y;
    cursorOrb.vx = (pointer.x - state.prevPointerX) / safeDt;
    cursorOrb.vy = (pointer.y - state.prevPointerY) / safeDt;
    cursorOrb.x += dx * followRate;
    cursorOrb.y += dy * followRate;

    const speed = Math.min(Math.hypot(dx, dy) * 7, 1.0);
    const targetRadius = cursorOrb.baseRadius + speed * 0.014;
    cursorOrb.radius +=
      (targetRadius - cursorOrb.radius) * (1 - Math.exp(-14 * safeDt));
  } else {
    cursorOrb.vx *= 0.85;
    cursorOrb.vy *= 0.85;
    cursorOrb.radius += (0 - cursorOrb.radius) * (1 - Math.exp(-10 * safeDt));
    if (cursorOrb.radius < 0.0005) cursorOrb.radius = 0;
  }
  state.prevPointerX = pointer.x;
  state.prevPointerY = pointer.y;

  const boundX = 0.5 * safeAspect + 0.02;
  const boundY = 0.52;

  for (let i = 0; i < CREDENTIALS_CURSOR_ORB_INDEX; i += 1) {
    const orb = state.orbs[i];

    // Calm buoyant figure-8 / Lissajous currents
    const ax = Math.sin(state.time * orb.freqX + orb.phase) * 0.08;
    const ay = Math.sin(state.time * orb.freqY * 1.4 + orb.phase * 1.1) * 0.09;
    orb.vx += ax * safeDt;
    orb.vy += ay * safeDt;

    if (orb.x > boundX) orb.vx -= (orb.x - boundX) * 2.0 * safeDt;
    if (orb.x < -boundX) orb.vx -= (orb.x + boundX) * 2.0 * safeDt;
    if (orb.y > boundY) orb.vy -= (orb.y - boundY) * 2.0 * safeDt;
    if (orb.y < -boundY) orb.vy -= (orb.y + boundY) * 2.0 * safeDt;

    if (cursorOrb.radius > 0.02) {
      const cdx = cursorOrb.x - orb.x;
      const cdy = cursorOrb.y - orb.y;
      const dist = Math.hypot(cdx, cdy);
      if (dist > 0.05 && dist < 0.38) {
        const pull = (1 - dist / 0.38) * 0.28 * safeDt;
        orb.vx += (cdx / dist) * pull;
        orb.vy += (cdy / dist) * pull;
      }
    }
  }

  for (let i = 0; i < CREDENTIALS_CURSOR_ORB_INDEX; i += 1) {
    for (let j = i + 1; j < CREDENTIALS_CURSOR_ORB_INDEX; j += 1) {
      const a = state.orbs[i];
      const b = state.orbs[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      const minSep = (a.radius + b.radius) * 0.88;
      if (dist > 0.001 && dist < minSep) {
        const push = ((minSep - dist) / minSep) * 0.20 * safeDt;
        const nx = dx / dist;
        const ny = dy / dist;
        a.vx -= nx * push;
        a.vy -= ny * push;
        b.vx += nx * push;
        b.vy += ny * push;
      }
    }
  }

  for (let i = 0; i < CREDENTIALS_CURSOR_ORB_INDEX; i += 1) {
    const orb = state.orbs[i];
    orb.vx *= Math.exp(-0.24 * safeDt);
    orb.vy *= Math.exp(-0.24 * safeDt);

    const speed = Math.hypot(orb.vx, orb.vy);
    const maxSpeed = 0.19;
    const minSpeed = 0.08;
    if (speed > maxSpeed) {
      orb.vx = (orb.vx / speed) * maxSpeed;
      orb.vy = (orb.vy / speed) * maxSpeed;
    } else if (speed > 0.001 && speed < minSpeed) {
      orb.vx = (orb.vx / speed) * minSpeed;
      orb.vy = (orb.vy / speed) * minSpeed;
    }

    orb.x += orb.vx * safeDt;
    orb.y += orb.vy * safeDt;
    orb.z = Math.cos(state.time * 0.38 + orb.phase) * 0.04;
  }
}

export function packCredentialsOrbs(
  state: CredentialsOrbSimState,
  target: Float32Array
): Float32Array {
  for (let i = 0; i < CREDENTIALS_ORB_COUNT; i += 1) {
    const orb = state.orbs[i];
    const offset = i * 4;
    target[offset] = orb.x;
    target[offset + 1] = orb.y;
    target[offset + 2] = orb.z;
    target[offset + 3] = orb.radius;
  }
  return target;
}

export function getReducedMotionCredentialsOrbs(aspect: number): Float32Array {
  const safeAspect = Math.max(aspect, 0.5);
  const out = new Float32Array(CREDENTIALS_ORB_COUNT * 4);
  for (let i = 0; i < CREDENTIALS_SEEDS.length; i += 1) {
    const seed = CREDENTIALS_SEEDS[i];
    const offset = i * 4;
    out[offset] = seed.rx * safeAspect;
    out[offset + 1] = seed.ry;
    out[offset + 2] = seed.z;
    out[offset + 3] = seed.radius;
  }
  return out;
}
