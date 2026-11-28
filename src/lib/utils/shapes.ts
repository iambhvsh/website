import { getMorph, type ShapeName } from './morpher';

export {
  createInterruptibleMorph,
  getShapePath,
  type InterruptibleMorphController,
  type ShapeName,
  type SpringPreset,
} from './morpher';

export const HERO_SHAPE_CYCLE: readonly ShapeName[] = [
  'Cookie9Sided',
  'Cookie12Sided',
  'SoftBurst',
  'Cookie6Sided',
  'Flower',
  'Sunny',
];

export const LOADING_SHAPES: readonly ShapeName[] = [
  'SoftBurst',
  'Cookie9Sided',
  'Pentagon',
  'Pill',
  'VerySunny',
  'Cookie4Sided',
  'Oval',
];

export const BADGE_REST_SHAPES: readonly ShapeName[] = [
  'Cookie6Sided',
  'Clover4Leaf',
  'Flower',
  'Cookie9Sided',
  'SoftBurst',
];

export const BADGE_HOVER_SHAPES: readonly ShapeName[] = [
  'Sunny',
  'VerySunny',
  'Cookie12Sided',
  'Circle',
  'SoftBurst',
  'Flower',
];

export const ARTWORK_SHAPES: readonly ShapeName[] = [
  'Cookie9Sided',
  'SoftBurst',
  'Cookie12Sided',
  'Flower',
];

export function getBadgeShape(
  index: number,
  hoveredIndex: number | null,
  hoverCount: number,
  restOffset = 0
): ShapeName {
  if (hoveredIndex === index) {
    return BADGE_HOVER_SHAPES[(index + hoverCount) % BADGE_HOVER_SHAPES.length];
  }
  return BADGE_REST_SHAPES[(index + restOffset) % BADGE_REST_SHAPES.length];
}

const TONES = ['primary', 'secondary', 'tertiary'] as const;

export function getTone(index: number): 'primary' | 'secondary' | 'tertiary' {
  return TONES[index % TONES.length];
}

export function prewarmMorphCycle(shapes: readonly ShapeName[]): () => void {
  if (typeof window === 'undefined' || shapes.length < 2) return () => {};

  let cancelled = false;
  let index = 0;

  const schedule = (cb: () => void) => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(cb, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(cb, 60);
    return () => clearTimeout(id);
  };

  let cancelPending = () => {};

  function step() {
    if (cancelled || index >= shapes.length) return;
    getMorph(shapes[index], shapes[(index + 1) % shapes.length]);
    index += 1;
    if (index < shapes.length) {
      cancelPending = schedule(step);
    }
  }

  cancelPending = schedule(step);
  return () => {
    cancelled = true;
    cancelPending();
  };
}
