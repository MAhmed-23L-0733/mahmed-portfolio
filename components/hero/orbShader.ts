import type { ThemeMode } from "@/types/portfolio";
import { ORB_COUNT } from "./metaballPhysics";

export type RgbTuple = readonly [number, number, number];

export interface OrbPalette {
  colors: readonly RgbTuple[];
}

export const LIGHT_PALETTE: OrbPalette = {
  colors: [
    [0.76, 0.46, 0.39], // Terracotta
    [0.83, 0.59, 0.56], // Dusty Rose
    [0.84, 0.70, 0.49], // Warm Gold
    [0.87, 0.76, 0.66], // Soft Peach-Sand
    [0.83, 0.59, 0.56], // Dusty Rose
    [0.84, 0.70, 0.49], // Cursor Orb — Warm Gold
  ],
};

export const DARK_PALETTE: OrbPalette = {
  colors: [
    [0.44, 0.52, 0.62], // Cool Slate
    [0.72, 0.76, 0.82], // Silver Mist
    [0.34, 0.39, 0.47], // Charcoal Blue
    [0.60, 0.66, 0.74], // Steel Grey
    [0.44, 0.52, 0.62], // Cool Slate
    [0.72, 0.76, 0.82], // Cursor Orb — Silver Mist
  ],
};

export const THEME_TRANSITION_MS = 450;

export function getTargetPalette(theme: ThemeMode): OrbPalette {
  return theme === "dark" ? DARK_PALETTE : LIGHT_PALETTE;
}

export function easeOutCubic(t: number): number {
  const clamped = Math.min(Math.max(t, 0), 1);
  return 1 - Math.pow(1 - clamped, 3);
}

function lerpNumber(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(from: RgbTuple, to: RgbTuple, t: number): RgbTuple {
  return [
    lerpNumber(from[0], to[0], t),
    lerpNumber(from[1], to[1], t),
    lerpNumber(from[2], to[2], t),
  ];
}

export function lerpPalette(
  from: OrbPalette,
  to: OrbPalette,
  progress: number
): OrbPalette {
  const t = Math.min(Math.max(progress, 0), 1);
  return {
    colors: from.colors.map((c, idx) => lerpRgb(c, to.colors[idx], t)),
  };
}

export function flattenOrbColors(colors: readonly RgbTuple[]): Float32Array {
  const out = new Float32Array(ORB_COUNT * 3);
  for (let i = 0; i < ORB_COUNT; i += 1) {
    const rgb = colors[i];
    out[i * 3] = rgb[0];
    out[i * 3 + 1] = rgb[1];
    out[i * 3 + 2] = rgb[2];
  }
  return out;
}

export const VERTEX_SHADER_GL2 = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const VERTEX_SHADER_GL1 = `attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_BODY = `precision highp float;

uniform vec2 uResolution;
uniform vec4 uOrbs[6];   // xyz = position, w = radius
uniform vec3 uColors[6]; // rgb per orb

vec4 sminColor(vec4 a, vec4 b, float k) {
  if (k <= 0.0001) return a;
  float h = clamp(0.5 + 0.5 * (b.w - a.w) / k, 0.0, 1.0);
  float d = mix(b.w, a.w, h) - k * h * (1.0 - h);
  vec3 col = mix(b.rgb, a.rgb, h);
  return vec4(col, d);
}

vec4 map(vec3 p) {
  vec4 res = vec4(uColors[0], length(p - uOrbs[0].xyz) - uOrbs[0].w);
  for (int i = 1; i < 6; i++) {
    float r = uOrbs[i].w;
    if (r > 0.001) {
      float d = length(p - uOrbs[i].xyz) - r;
      float k = 0.38 * smoothstep(0.0, 0.06, r);
      res = sminColor(res, vec4(uColors[i], d), k);
    }
  }
  return res;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.002, 0.0);
  return normalize(vec3(
    map(p + e.xyy).w - map(p - e.xyy).w,
    map(p + e.yxy).w - map(p - e.yxy).w,
    map(p + e.yyx).w - map(p - e.yyx).w
  ));
}

vec4 renderSatinOrbs() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  vec3 ro = vec3(0.0, 0.0, 3.2);
  vec3 rd = normalize(vec3(uv, -1.8));

  float t = 0.0;
  float minD = 1e5;
  float tBest = 0.0;
  bool hit = false;

  for (int i = 0; i < 64; i++) {
    vec3 p = ro + rd * t;
    float d = map(p).w;
    if (d < minD) {
      minD = d;
      tBest = t;
    }
    if (d < 0.001) {
      hit = true;
      tBest = t;
      break;
    }
    t += d;
    if (t > 6.0) break;
  }

  float alpha = hit ? 1.0 : smoothstep(0.004, 0.0005, minD);
  if (alpha < 0.002) {
    return vec4(0.0);
  }

  vec3 p = ro + rd * tBest;
  vec3 baseCol = map(p).rgb;
  vec3 n = calcNormal(p);

  vec3 lightDir = normalize(vec3(-0.6, 0.7, 0.8));
  vec3 viewDir = -rd;
  float halfLambert = dot(n, lightDir) * 0.5 + 0.5;
  float diff = smoothstep(0.05, 1.0, halfLambert);

  vec3 halfVec = normalize(lightDir + viewDir);
  float satinSpec = pow(max(dot(n, halfVec), 0.0), 8.0) * 0.14;
  float rim = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0) * 0.15;

  vec3 col = baseCol * (0.52 + 0.54 * diff)
           + vec3(satinSpec)
           + mix(baseCol, vec3(1.0), 0.35) * rim;

  return vec4(clamp(col, 0.0, 1.0) * alpha, alpha);
}
`;

export const FRAGMENT_SHADER_GL2 = `#version 300 es
${FRAGMENT_BODY}
out vec4 fragColor;
void main() {
  fragColor = renderSatinOrbs();
}
`;

export const FRAGMENT_SHADER_GL1 = `${FRAGMENT_BODY}
void main() {
  gl_FragColor = renderSatinOrbs();
}
`;
