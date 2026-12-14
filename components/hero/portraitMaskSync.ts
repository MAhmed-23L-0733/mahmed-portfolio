export interface PortraitOverlapMetrics {
  offsetX: number;
  offsetY: number;
  webglWidth: number;
  webglHeight: number;
  overlayWidth: number;
  overlayHeight: number;
}

/**
 * Clears the black-and-white overlap mask canvas.
 */
export function clearBwOverlapMask(overlayCanvas: HTMLCanvasElement): void {
  const ctx = overlayCanvas.getContext("2d");
  if (!ctx) return;
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
}

/**
 * Composites the B&W portrait clipped strictly to the WebGL metaball alpha
 * inside the portrait's exact relative bounding box (60fps synchronous pass).
 */
export function drawBwOverlapMask(
  webglCanvas: HTMLCanvasElement,
  overlayCanvas: HTMLCanvasElement,
  bwImage: HTMLImageElement,
  metrics: PortraitOverlapMetrics
): void {
  if (!bwImage.complete || bwImage.naturalWidth <= 0 || bwImage.naturalHeight <= 0) {
    return;
  }

  const {
    offsetX,
    offsetY,
    webglWidth,
    webglHeight,
    overlayWidth,
    overlayHeight,
  } = metrics;

  if (
    webglWidth <= 0 ||
    webglHeight <= 0 ||
    overlayWidth <= 0 ||
    overlayHeight <= 0
  ) {
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pw = Math.max(Math.round(overlayWidth * dpr), 1);
  const ph = Math.max(Math.round(overlayHeight * dpr), 1);

  if (overlayCanvas.width !== pw || overlayCanvas.height !== ph) {
    overlayCanvas.width = pw;
    overlayCanvas.height = ph;
  }

  const ctx = overlayCanvas.getContext("2d");
  if (!ctx) return;

  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, pw, ph);

  const scaleX = webglCanvas.width / webglWidth;
  const scaleY = webglCanvas.height / webglHeight;
  const sx = offsetX * scaleX;
  const sy = offsetY * scaleY;
  const sw = overlayWidth * scaleX;
  const sh = overlayHeight * scaleY;

  const srcLeft = Math.max(0, sx);
  const srcTop = Math.max(0, sy);
  const srcRight = Math.min(webglCanvas.width, sx + sw);
  const srcBottom = Math.min(webglCanvas.height, sy + sh);
  const clippedW = srcRight - srcLeft;
  const clippedH = srcBottom - srcTop;

  if (clippedW <= 0 || clippedH <= 0 || sw <= 0 || sh <= 0) {
    return;
  }

  const dx = ((srcLeft - sx) / sw) * pw;
  const dy = ((srcTop - sy) / sh) * ph;
  const dw = (clippedW / sw) * pw;
  const dh = (clippedH / sh) * ph;

  ctx.drawImage(webglCanvas, srcLeft, srcTop, clippedW, clippedH, dx, dy, dw, dh);

  ctx.globalCompositeOperation = "source-in";

  // Match CSS `object-cover object-bottom` alignment pixel-for-pixel
  const coverScale = Math.max(pw / bwImage.naturalWidth, ph / bwImage.naturalHeight);
  const drawW = bwImage.naturalWidth * coverScale;
  const drawH = bwImage.naturalHeight * coverScale;
  const drawX = (pw - drawW) * 0.5;
  const drawY = ph - drawH;

  ctx.drawImage(bwImage, drawX, drawY, drawW, drawH);
  ctx.globalCompositeOperation = "source-over";
}
