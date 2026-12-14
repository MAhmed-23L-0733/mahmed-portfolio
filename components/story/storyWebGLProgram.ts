import {
  STORY_FRAGMENT_SHADER,
  STORY_VERTEX_SHADER,
} from "@/components/story/storyShaderSource";

export interface StoryGLResources {
  gl: WebGLRenderingContext;
  program: WebGLProgram;
  buffer: WebGLBuffer;
  uTime: WebGLUniformLocation | null;
  uRes: WebGLUniformLocation | null;
  uMouse: WebGLUniformLocation | null;
  uBase: WebGLUniformLocation | null;
  uStone: WebGLUniformLocation | null;
  uPearl: WebGLUniformLocation | null;
  uHighlight: WebGLUniformLocation | null;
}

function compileShader(
  gl: WebGLRenderingContext,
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

/**
 * Initializes a WebGL2 (with WebGL1 fallback) program for the story backdrop.
 */
export function initStoryWebGL(
  canvas: HTMLCanvasElement
): StoryGLResources | null {
  const attrs: WebGLContextAttributes = {
    antialias: false,
    alpha: false,
    powerPreference: "low-power",
  };
  const gl =
    (canvas.getContext("webgl2", attrs) as WebGLRenderingContext | null) ??
    canvas.getContext("webgl", attrs);
  if (!gl) return null;

  const vert = compileShader(gl, gl.VERTEX_SHADER, STORY_VERTEX_SHADER);
  const frag = compileShader(gl, gl.FRAGMENT_SHADER, STORY_FRAGMENT_SHADER);
  if (!vert || !frag) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  gl.deleteShader(vert);
  gl.deleteShader(frag);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const buffer = gl.createBuffer();
  if (!buffer) {
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );
  const posLoc = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  return {
    gl,
    program,
    buffer,
    uTime: gl.getUniformLocation(program, "u_time"),
    uRes: gl.getUniformLocation(program, "u_resolution"),
    uMouse: gl.getUniformLocation(program, "u_mouse"),
    uBase: gl.getUniformLocation(program, "u_base"),
    uStone: gl.getUniformLocation(program, "u_stone"),
    uPearl: gl.getUniformLocation(program, "u_pearl"),
    uHighlight: gl.getUniformLocation(program, "u_highlight"),
  };
}
