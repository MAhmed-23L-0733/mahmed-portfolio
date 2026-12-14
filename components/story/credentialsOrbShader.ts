import type { ThemeMode } from "@/types/portfolio";
import { CREDENTIALS_ORB_COUNT } from "./credentialsOrbPhysics";

export type CredentialsRgb = readonly [number, number, number];

export interface CredentialsOrbPalette {
  colors: readonly CredentialsRgb[];
}

export const CREDENTIALS_LIGHT_PALETTE: CredentialsOrbPalette = {
  colors: [
    [0.63, 0.74, 0.67], // Soft Sage
    [0.78, 0.65, 0.72], // Dusty Mauve
    [0.64, 0.75, 0.83], // Mineral Mist Blue
    [0.86, 0.81, 0.72], // Warm Ivory Sand
    [0.63, 0.74, 0.67], // Soft Sage
    [0.66, 0.77, 0.85], // Cursor Orb — Pale Mineral Blue
  ],
};

export const CREDENTIALS_DARK_PALETTE: CredentialsOrbPalette = {
  colors: [
    [0.29, 0.42, 0.39], // Deep Eucalyptus
    [0.44, 0.35, 0.49], // Smoked Plum
    [0.27, 0.41, 0.50], // Deep Fjord Teal
    [0.54, 0.53, 0.50], // Warm Pewter
    [0.29, 0.42, 0.39], // Deep Eucalyptus
    [0.58, 0.68, 0.76], // Cursor Orb — Soft Fjord Silver
  ],
};

export const CREDENTIALS_THEME_TRANSITION_MS = 450;

export function getCredentialsTargetPalette(
  theme: ThemeMode
): CredentialsOrbPalette {
  return theme === "dark" ? CREDENTIALS_DARK_PALETTE : CREDENTIALS_LIGHT_PALETTE;
}

export function easeOutCubic(t: number): number {
  const clamped = Math.min(Math.max(t, 0), 1);
  return 1 - Math.pow(1 - clamped, 3);
}

function lerpNumber(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(
  from: CredentialsRgb,
  to: CredentialsRgb,
  t: number
): CredentialsRgb {
  return [
    lerpNumber(from[0], to[0], t),
    lerpNumber(from[1], to[1], t),
    lerpNumber(from[2], to[2], t),
  ];
}

export function lerpCredentialsPalette(
  from: CredentialsOrbPalette,
  to: CredentialsOrbPalette,
  progress: number
): CredentialsOrbPalette {
  const t = Math.min(Math.max(progress, 0), 1);
  return {
    colors: from.colors.map((c, idx) => lerpRgb(c, to.colors[idx], t)),
  };
}

export function flattenCredentialsOrbColors(
  colors: readonly CredentialsRgb[]
): Float32Array {
  const out = new Float32Array(CREDENTIALS_ORB_COUNT * 3);
  for (let i = 0; i < CREDENTIALS_ORB_COUNT; i += 1) {
    const rgb = colors[i];
    out[i * 3] = rgb[0];
    out[i * 3 + 1] = rgb[1];
    out[i * 3 + 2] = rgb[2];
  }
  return out;
}

export const CREDENTIALS_VERTEX_GL2 = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const CREDENTIALS_VERTEX_GL1 = `attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_BODY = `precision highp float;

uniform vec2 uResolution;
uniform vec4 uOrbs[6];
uniform vec3 uColors[6];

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

export const CREDENTIALS_FRAGMENT_GL2 = `#version 300 es
${FRAGMENT_BODY}
out vec4 fragColor;
void main() {
  fragColor = renderSatinOrbs();
}
`;

export const CREDENTIALS_FRAGMENT_GL1 = `${FRAGMENT_BODY}
void main() {
  gl_FragColor = renderSatinOrbs();
}
`;
