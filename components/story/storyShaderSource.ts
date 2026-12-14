export type RGBTuple = [number, number, number];

export interface StoryShaderPalette {
  base: RGBTuple;
  stone: RGBTuple;
  pearl: RGBTuple;
  highlight: RGBTuple;
}

export const STORY_LIGHT_PALETTE: StoryShaderPalette = {
  base: [1.0, 1.0, 1.0],
  stone: [0.921, 0.914, 0.89],
  pearl: [0.871, 0.859, 0.824],
  highlight: [0.969, 0.965, 0.949],
};

export const STORY_DARK_PALETTE: StoryShaderPalette = {
  base: [0.0, 0.0, 0.0],
  stone: [0.102, 0.102, 0.125],
  pearl: [0.149, 0.149, 0.18],
  highlight: [0.188, 0.188, 0.224],
};

export const STORY_VERTEX_SHADER = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

export const STORY_FRAGMENT_SHADER = `precision highp float;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform vec3 u_base;
uniform vec3 u_stone;
uniform vec3 u_pearl;
uniform vec3 u_highlight;

varying vec2 v_texCoord;

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

void main() {
  float minDim = max(min(u_resolution.x, u_resolution.y), 1.0);
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / minDim;
  vec2 mouse = (u_mouse - 0.5 * u_resolution.xy) / minDim;

  float t = u_time * 0.28;
  vec2 p1 = vec2(sin(t * 0.9) * 0.45, cos(t * 0.7) * 0.28);
  vec2 p2 = vec2(cos(t * 0.6 + 1.4) * 0.52, sin(t * 0.8 + 0.9) * 0.32);
  vec2 p3 = vec2(sin(t * 0.5 + 2.7) * 0.35, cos(t * 1.1 + 1.8) * 0.25);
  vec2 p4 = mouse * 0.35;

  float d = smin(length(uv - p1) - 0.24, length(uv - p2) - 0.20, 0.28);
  d = smin(d, length(uv - p3) - 0.17, 0.26);
  d = smin(d, length(uv - p4) - 0.14, 0.22);

  float mask = smoothstep(0.08, -0.14, d);
  float rim = smoothstep(0.05, -0.02, d) - smoothstep(-0.02, -0.12, d);

  vec3 blobColor = mix(u_stone, u_pearl, clamp(uv.y * 0.5 + 0.5, 0.0, 1.0));
  blobColor = mix(blobColor, u_highlight, rim * 0.75);

  vec3 finalColor = mix(u_base, blobColor, mask * 0.65);
  gl_FragColor = vec4(finalColor, 1.0);
}`;

/**
 * Linearly interpolates between two RGB color tuples.
 */
export function lerpTuple(a: RGBTuple, b: RGBTuple, t: number): RGBTuple {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

/**
 * Smoothly blends one story backdrop palette toward another.
 */
export function lerpPalette(
  current: StoryShaderPalette,
  target: StoryShaderPalette,
  t: number
): StoryShaderPalette {
  return {
    base: lerpTuple(current.base, target.base, t),
    stone: lerpTuple(current.stone, target.stone, t),
    pearl: lerpTuple(current.pearl, target.pearl, t),
    highlight: lerpTuple(current.highlight, target.highlight, t),
  };
}
