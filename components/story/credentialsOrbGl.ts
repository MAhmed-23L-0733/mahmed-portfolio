import { CREDENTIALS_ORB_COUNT } from "./credentialsOrbPhysics";
import {
  CREDENTIALS_FRAGMENT_GL1,
  CREDENTIALS_FRAGMENT_GL2,
  CREDENTIALS_VERTEX_GL1,
  CREDENTIALS_VERTEX_GL2,
  flattenCredentialsOrbColors,
  type CredentialsOrbPalette,
} from "./credentialsOrbShader";

export type CredentialsGlContext = WebGL2RenderingContext | WebGLRenderingContext;

const PERSPECTIVE_WORLD_SCALE = 3.2 / 1.8;
const scaledOrbBuffer = new Float32Array(CREDENTIALS_ORB_COUNT * 4);

export interface CredentialsGlResources {
  gl: CredentialsGlContext;
  program: WebGLProgram;
  buffer: WebGLBuffer;
  vertexShader: WebGLShader;
  fragmentShader: WebGLShader;
  resolutionLoc: WebGLUniformLocation | null;
  orbsLoc: WebGLUniformLocation | null;
  colorsLoc: WebGLUniformLocation | null;
}

function compileShader(
  gl: CredentialsGlContext,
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

function acquireContext(canvas: HTMLCanvasElement): {
  gl: CredentialsGlContext;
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
  if (gl2 && !gl2.isContextLost()) return { gl: gl2, isWebGl2: true };
  const gl1 = canvas.getContext("webgl", attrs);
  if (gl1 && !gl1.isContextLost()) return { gl: gl1, isWebGl2: false };
  return null;
}

export function initCredentialsGl(
  canvas: HTMLCanvasElement
): CredentialsGlResources | null {
  const acquired = acquireContext(canvas);
  if (!acquired) return null;
  const { gl, isWebGl2 } = acquired;

  const vs = compileShader(
    gl,
    gl.VERTEX_SHADER,
    isWebGl2 ? CREDENTIALS_VERTEX_GL2 : CREDENTIALS_VERTEX_GL1
  );
  const fs = compileShader(
    gl,
    gl.FRAGMENT_SHADER,
    isWebGl2 ? CREDENTIALS_FRAGMENT_GL2 : CREDENTIALS_FRAGMENT_GL1
  );
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  const buffer = gl.createBuffer();
  const posLoc = gl.getAttribLocation(program, "a_position");
  if (!buffer || posLoc < 0) {
    if (buffer) gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  return {
    gl,
    program,
    buffer,
    vertexShader: vs,
    fragmentShader: fs,
    resolutionLoc: gl.getUniformLocation(program, "uResolution"),
    orbsLoc:
      gl.getUniformLocation(program, "uOrbs[0]") ??
      gl.getUniformLocation(program, "uOrbs"),
    colorsLoc:
      gl.getUniformLocation(program, "uColors[0]") ??
      gl.getUniformLocation(program, "uColors"),
  };
}

export function uploadCredentialsOrbFrame(
  res: CredentialsGlResources,
  width: number,
  height: number,
  spheres: Float32Array,
  palette: CredentialsOrbPalette
): void {
  const { gl, program, resolutionLoc, orbsLoc, colorsLoc } = res;
  if (gl.isContextLost()) return;

  for (let i = 0; i < spheres.length; i += 1) {
    scaledOrbBuffer[i] = spheres[i] * PERSPECTIVE_WORLD_SCALE;
  }

  gl.viewport(0, 0, width, height);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(program);

  if (resolutionLoc) gl.uniform2f(resolutionLoc, width, height);
  if (orbsLoc) gl.uniform4fv(orbsLoc, scaledOrbBuffer);
  if (colorsLoc) gl.uniform3fv(colorsLoc, flattenCredentialsOrbColors(palette.colors));

  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

export function disposeCredentialsGl(
  res: CredentialsGlResources,
  canvas: HTMLCanvasElement
): void {
  res.gl.deleteBuffer(res.buffer);
  res.gl.deleteProgram(res.program);
  res.gl.deleteShader(res.vertexShader);
  res.gl.deleteShader(res.fragmentShader);
  if (!canvas.isConnected) {
    res.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
