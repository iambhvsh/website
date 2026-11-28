export const WAVE_HEIGHT = 16;
export const WAVE_CENTER_Y = WAVE_HEIGHT / 2;
export const WAVE_STROKE_W = 3.5;
export const WAVE_PAD_X = WAVE_STROKE_W / 2;
export const WAVE_WAVELENGTH = 24;
export const WAVE_MAX_AMPLITUDE = 3.2;

export function buildWavePath(endX: number, amp: number, ph: number): string {
  if (endX <= WAVE_PAD_X + 0.5) return '';
  if (amp < 0.08) {
    return `M${WAVE_PAD_X.toFixed(1)} ${WAVE_CENTER_Y}L${endX.toFixed(1)} ${WAVE_CENTER_Y}`;
  }

  const k = (Math.PI * 2) / WAVE_WAVELENGTH;
  const step = 2.5;
  let d = '';
  for (let x = WAVE_PAD_X; x < endX; x += step) {
    const y = WAVE_CENTER_Y + Math.sin(x * k - ph) * amp;
    d += d ? `L${x.toFixed(1)} ${y.toFixed(2)}` : `M${x.toFixed(1)} ${y.toFixed(2)}`;
  }
  const endY = WAVE_CENTER_Y + Math.sin(endX * k - ph) * amp;
  return `${d}L${endX.toFixed(1)} ${endY.toFixed(2)}`;
}
