import { ORB_COUNT } from "./metaballPhysics";
import {
  FRAGMENT_SHADER_GL1,
  FRAGMENT_SHADER_GL2,
  VERTEX_SHADER_GL1,
  VERTEX_SHADER_GL2,
  flattenOrbColors,
  type OrbPalette,
} from "./orbShader";

export type GlContext = WebGL2RenderingContext | WebGLRenderingContext;

// Perspective camera at z=3.2 with rd=normalize(vec3(uv, -1.8)) projects
// world z=0 coordinates by 1.8 / 3.2; scaling physics UVs by 3.2 / 1.8
// preserves exact screen-space orb sizes and pixel-accurate cursor tracking.
const PERSPECTIVE_WORLD_SCALE = 3.2 / 1.8;
const scaledOrbBuffer = new Float32Array(ORB_COUNT * 4);

export interface MetaballUniforms {
  resolution: WebGLUniformLocation | null;
  orbs: WebGLUniformLocation | null;
  colors: WebGLUniformLocation | null;
}

export interface MetaballGlResources {
  gl: GlContext;
  program: WebGLProgram;
  buffer: WebGLBuffer;
  vertexShader: WebGLShader;
  fragmentShader: WebGLShader;
  uniforms: MetaballUniforms;
}

function compileShader(
  gl: GlContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

function acquireGlContext(canvas: HTMLCanvasElement): {
  gl: GlContext;
  isWebGl2: boolean;
} | null {
  const attrs: WebGLContextAttributes = {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  };

  const gl2 = canvas.getContext("webgl2", attrs);
  if (gl2 && !gl2.isContextLost()) {
    return { gl: gl2, isWebGl2: true };
  }

  const gl1 = canvas.getContext("webgl", attrs);
  if (gl1 && !gl1.isContextLost()) {
    return { gl: gl1, isWebGl2: false };
  }

  return null;
}

export function initMetaballGl(
  canvas: HTMLCanvasElement
): MetaballGlResources | null {
  const acquired = acquireGlContext(canvas);
  if (!acquired) return null;

  const { gl, isWebGl2 } = acquired;
  const vsSource = isWebGl2 ? VERTEX_SHADER_GL2 : VERTEX_SHADER_GL1;
  const fsSource = isWebGl2 ? FRAGMENT_SHADER_GL2 : FRAGMENT_SHADER_GL1;

  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!vertexShader || !fragmentShader) {
    if (vertexShader) gl.deleteShader(vertexShader);
    if (fragmentShader) gl.deleteShader(fragmentShader);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  const buffer = gl.createBuffer();
  if (!buffer) {
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  const positionLoc = gl.getAttribLocation(program, "a_position");
  if (positionLoc < 0) {
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );
  gl.enableVertexAttribArray(positionLoc);
  gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

  return {
    gl,
    program,
    buffer,
    vertexShader,
    fragmentShader,
    uniforms: {
      resolution: gl.getUniformLocation(program, "uResolution"),
      orbs:
        gl.getUniformLocation(program, "uOrbs[0]") ??
        gl.getUniformLocation(program, "uOrbs"),
      colors:
        gl.getUniformLocation(program, "uColors[0]") ??
        gl.getUniformLocation(program, "uColors"),
    },
  };
}

export function uploadMetaballFrame(
  resources: MetaballGlResources,
  width: number,
  height: number,
  spheres: Float32Array,
  palette: OrbPalette
): void {
  const { gl, program, uniforms } = resources;
  if (gl.isContextLost()) return;

  for (let i = 0; i < spheres.length; i += 1) {
    scaledOrbBuffer[i] = spheres[i] * PERSPECTIVE_WORLD_SCALE;
  }

  gl.viewport(0, 0, width, height);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(program);

  if (uniforms.resolution) gl.uniform2f(uniforms.resolution, width, height);
  if (uniforms.orbs) gl.uniform4fv(uniforms.orbs, scaledOrbBuffer);
  if (uniforms.colors) {
    gl.uniform3fv(uniforms.colors, flattenOrbColors(palette.colors));
  }

  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

export function disposeMetaballGl(
  resources: MetaballGlResources,
  canvas: HTMLCanvasElement
): void {
  const { gl, buffer, program, vertexShader, fragmentShader } = resources;
  gl.deleteBuffer(buffer);
  gl.deleteProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  // Only force-lose the GPU context on real unmount, preserving StrictMode remounts.
  if (!canvas.isConnected) {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
