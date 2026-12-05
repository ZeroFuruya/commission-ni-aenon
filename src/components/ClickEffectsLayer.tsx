import React, { useEffect, useState } from 'react';
import { CuteBurstParticle, subscribeCuteEffects } from '../utils/cuteEffects';

export function ClickEffectsLayer() {
  const [particles, setParticles] = useState<CuteBurstParticle[]>([]);

  useEffect(() => {
    const timers: number[] = [];
    const unsubscribe = subscribeCuteEffects((incoming) => {
      setParticles((prev) => [...prev.slice(-90), ...incoming]);
      const maxDuration = incoming.reduce(
        (acc, p) => Math.max(acc, p.durationMs + p.delayMs),
        900
      );
      const idSet = new Set(incoming.map((p) => p.id));
      const timer = window.setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !idSet.has(p.id)));
      }, maxDuration + 120);
      timers.push(timer);
    });

    return () => {
      unsubscribe();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  if (particles.length === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          data-cute-particle="true"
          className="animate-click-particle absolute block"
          style={
            {
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              color: p.color,
              '--tx': `${p.tx}px`,
              '--ty': `${p.ty}px`,
              '--rot': `${p.rotate}deg`,
              '--delay': `${p.delayMs}ms`,
              '--dur': `${p.durationMs}ms`,
            } as React.CSSProperties
          }
        >
          {p.shape === 'heart' && (
            <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {p.shape === 'sparkle' && (
            <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor">
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          )}
          {p.shape === 'note' && (
            <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor">
              <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z" />
            </svg>
          )}
          {p.shape === 'petal' && (
            <span
              className="block h-full w-full"
              style={{
                backgroundColor: p.color,
                borderRadius: '65% 35% 60% 40% / 50% 60% 40% 50%',
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
}
