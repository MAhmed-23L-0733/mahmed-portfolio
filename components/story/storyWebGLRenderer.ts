import type { StoryShaderPalette } from "@/components/story/storyShaderSource";
import type { StoryGLResources } from "@/components/story/storyWebGLProgram";

/**
 * Draws a single pearlescent metaball frame with current palette uniforms.
 */
export function drawStoryFrame(
  res: StoryGLResources,
  timeSec: number,
  width: number,
  height: number,
  mouseX: number,
  mouseY: number,
  palette: StoryShaderPalette
): void {
  const { gl } = res;
  gl.viewport(0, 0, width, height);
  if (res.uTime) gl.uniform1f(res.uTime, timeSec);
  if (res.uRes) gl.uniform2f(res.uRes, width, height);
  if (res.uMouse) gl.uniform2f(res.uMouse, mouseX, mouseY);
  if (res.uBase) gl.uniform3fv(res.uBase, palette.base);
  if (res.uStone) gl.uniform3fv(res.uStone, palette.stone);
  if (res.uPearl) gl.uniform3fv(res.uPearl, palette.pearl);
  if (res.uHighlight) gl.uniform3fv(res.uHighlight, palette.highlight);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

/**
 * Releases WebGL buffers, program, and context cleanly on unmount.
 */
export function disposeStoryWebGL(res: StoryGLResources): void {
  res.gl.deleteBuffer(res.buffer);
  res.gl.deleteProgram(res.program);
  res.gl.getExtension("WEBGL_lose_context")?.loseContext();
}
