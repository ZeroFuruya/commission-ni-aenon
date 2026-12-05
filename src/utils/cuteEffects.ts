export type CuteEffectVariant = 'tap' | 'dodge' | 'heart-burst' | 'celebrate';

export type CuteParticleShape = 'heart' | 'sparkle' | 'note' | 'petal';

export interface CuteBurstParticle {
  id: string;
  x: number;
  y: number;
  tx: number;
  ty: number;
  size: number;
  rotate: number;
  delayMs: number;
  durationMs: number;
  color: string;
  shape: CuteParticleShape;
}

export interface CuteEffectEventDetail {
  x: number;
  y: number;
  variant: CuteEffectVariant;
}

type CuteEffectListener = (particles: CuteBurstParticle[]) => void;

const PASTEL_PALETTE = [
  '#ec4899', // pink-500
  '#a855f7', // purple-500
  '#f472b6', // pink-400
  '#c084fc', // purple-400
  '#fb923c', // tangerine-400
  '#38bdf8', // sky-400
];

const VARIANT_CONFIG: Record<
  CuteEffectVariant,
  { count: number; minDist: number; maxDist: number; liftY: number; durationMs: number }
> = {
  tap: { count: 7, minDist: 28, maxDist: 64, liftY: -22, durationMs: 680 },
  dodge: { count: 9, minDist: 34, maxDist: 78, liftY: -26, durationMs: 740 },
  'heart-burst': { count: 24, minDist: 56, maxDist: 175, liftY: -72, durationMs: 1250 },
  celebrate: { count: 28, minDist: 65, maxDist: 195, liftY: -86, durationMs: 1350 },
};

const SHAPES_BY_VARIANT: Record<CuteEffectVariant, CuteParticleShape[]> = {
  tap: ['heart', 'sparkle', 'petal'],
  dodge: ['sparkle', 'note', 'heart'],
  'heart-burst': ['heart', 'heart', 'sparkle', 'note'],
  celebrate: ['heart', 'heart', 'sparkle', 'petal', 'note'],
};

export function createBurstParticles(
  x: number,
  y: number,
  variant: CuteEffectVariant,
  seed: number = Date.now()
): CuteBurstParticle[] {
  const cfg = VARIANT_CONFIG[variant];
  const shapes = SHAPES_BY_VARIANT[variant];
  const particles: CuteBurstParticle[] = [];

  for (let i = 0; i < cfg.count; i += 1) {
    // Deterministic golden-ratio-like spread combined with seed so bursts feel organic and testable
    const angleBase = (Math.PI * 2 * i) / cfg.count;
    const jitter = (((seed * 31 + i * 17) % 100) / 100 - 0.5) * 0.48;
    const angle = angleBase + jitter;

    const ratio = ((seed * 13 + i * 29) % 100) / 100;
    const distance = cfg.minDist + ratio * (cfg.maxDist - cfg.minDist);

    const tx = Math.round(Math.cos(angle) * distance);
    const ty = Math.round(Math.sin(angle) * distance + cfg.liftY);
    const size =
      variant === 'heart-burst' || variant === 'celebrate'
        ? 14 + ((i * 5 + seed) % 10)
        : 11 + ((i * 3 + seed) % 6);

    particles.push({
      id: `${seed}-${i}`,
      x: Math.round(x),
      y: Math.round(y),
      tx,
      ty,
      size,
      rotate: (((i * 47 + seed) % 160) - 80),
      delayMs: (i % 6) * 28,
      durationMs: cfg.durationMs + (i % 4) * 90,
      color: PASTEL_PALETTE[(i + seed) % PASTEL_PALETTE.length],
      shape: shapes[i % shapes.length],
    });
  }

  return particles;
}

export function getElementOrPointerCoords(
  el: Element | null,
  clientX?: number,
  clientY?: number
): { x: number; y: number } {
  if (typeof clientX === 'number' && typeof clientY === 'number' && (clientX > 0 || clientY > 0)) {
    return { x: clientX, y: clientY };
  }
  if (el && typeof el.getBoundingClientRect === 'function') {
    const rect = el.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }
  if (typeof window !== 'undefined') {
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  }
  return { x: 180, y: 320 };
}

const listeners = new Set<CuteEffectListener>();
let burstCounter = 1;

export function subscribeCuteEffects(listener: CuteEffectListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function emitCuteEffect(detail: CuteEffectEventDetail): void {
  burstCounter += 1;
  const particles = createBurstParticles(detail.x, detail.y, detail.variant, burstCounter);
  listeners.forEach((fn) => fn(particles));
}
