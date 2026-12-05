import React from 'react';
import type { SugaStickerKind } from '../data/gallery';

export function LoveYourselfFlowerSvg({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`animate-sticker-bob ${className}`}
    >
      <defs>
        <linearGradient id="ly-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#db2777" stopOpacity="0.72" />
          <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.72" />
        </linearGradient>
      </defs>
      <path
        d="M60 98 C60 80, 60 66, 60 54 C60 39, 44 33, 44 45 C44 55, 58 58, 66 50 C76 40, 70 24, 57 25 C43 26, 36 42, 46 54 C54 64, 72 62, 79 50 C85 38, 76 18, 56 18 C36 18, 28 38, 37 54 C46 70, 62 72, 60 98 M60 76 C50 74, 42 68, 38 62 M60 82 C70 80, 77 73, 81 67"
        stroke="url(#ly-line-grad)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LoveYourselfHeartLineSvg({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 90"
      fill="none"
      aria-hidden="true"
      className={`animate-sticker-bob ${className}`}
    >
      <defs>
        <linearGradient id="ly-heart-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ec4899" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <path
        d="M50 76 C50 76, 16 54, 16 32 C16 20, 26 14, 36 18 C44 21, 48 28, 50 32 C52 28, 56 21, 64 18 C74 14, 84 20, 84 32 C84 54, 50 76, 50 76 Z M30 34 C34 26, 44 26, 48 34"
        stroke="url(#ly-heart-grad)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SugaSticker({
  kind,
  className = 'w-11 h-11',
  bobDelay = '0s',
}: {
  kind: SugaStickerKind;
  className?: string;
  bobDelay?: string;
}) {
  return (
    <span
      className={`animate-sticker-bob inline-flex items-center justify-center rounded-2xl bg-white/95 p-1.5 shadow-sm ring-1 ring-purple-200/70 transition-transform duration-200 hover:scale-110 hover:rotate-6 ${className}`}
      style={{ '--bob-delay': bobDelay } as React.CSSProperties}
      aria-hidden="true"
    >
      {kind === 'tangerine' && (
        <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
          <circle cx="24" cy="27" r="15" fill="#FB923C" />
          <circle cx="20" cy="22" r="4" fill="#FDBA74" opacity="0.65" />
          <path
            d="M24 12 C24 8, 28 6, 33 8 C30 12, 27 13, 24 12 Z"
            fill="#4ADE80"
          />
          <path d="M24 12 L24 9" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
          <circle cx="19" cy="27" r="1.4" fill="#431407" />
          <circle cx="29" cy="27" r="1.4" fill="#431407" />
          <path
            d="M21.5 30.5 Q24 32.5 26.5 30.5"
            stroke="#431407"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )}

      {kind === 'cat' && (
        <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
          <path
            d="M11 19 L14 9 L21 15 H27 L34 9 L37 19 C40 23, 40 35, 24 37 C8 35, 8 23, 11 19 Z"
            fill="#FDF4FF"
            stroke="#4A3B5C"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M14.5 16 L15.5 12 L19 15" fill="#FBCFE8" />
          <path d="M33.5 16 L32.5 12 L29 15" fill="#FBCFE8" />
          <path d="M17 25 Q19 23 21 25" stroke="#4A3B5C" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M27 25 Q29 23 31 25" stroke="#4A3B5C" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="15.5" cy="28" r="2" fill="#F9A8D4" opacity="0.8" />
          <circle cx="32.5" cy="28" r="2" fill="#F9A8D4" opacity="0.8" />
          <path d="M22.5 28.5 Q24 30.5 25.5 28.5" stroke="#4A3B5C" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}

      {kind === 'piano' && (
        <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
          <rect
            x="7"
            y="12"
            width="34"
            height="24"
            rx="4"
            fill="#FFFFFF"
            stroke="#4A3B5C"
            strokeWidth="2"
          />
          <line x1="15.5" y1="12" x2="15.5" y2="36" stroke="#E9D5FF" strokeWidth="1.5" />
          <line x1="24" y1="12" x2="24" y2="36" stroke="#E9D5FF" strokeWidth="1.5" />
          <line x1="32.5" y1="12" x2="32.5" y2="36" stroke="#E9D5FF" strokeWidth="1.5" />
          <rect x="13" y="12" width="5" height="14" rx="1.5" fill="#4A3B5C" />
          <rect x="21.5" y="12" width="5" height="14" rx="1.5" fill="#4A3B5C" />
          <rect x="30" y="12" width="5" height="14" rx="1.5" fill="#4A3B5C" />
        </svg>
      )}

      {kind === 'coffee' && (
        <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
          <path
            d="M15 17 H33 L30.5 39 H17.5 L15 17 Z"
            fill="#D6B48F"
            stroke="#4A3B5C"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M13 17 H35" stroke="#4A3B5C" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M26 17 L29 8 L33 8" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
          <rect x="19" y="21" width="4" height="4" rx="1" fill="#F0F9FF" opacity="0.85" />
          <rect x="25" y="22" width="4" height="4" rx="1" fill="#F0F9FF" opacity="0.85" />
        </svg>
      )}

      {kind === 'purple-heart' && (
        <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
          <path
            d="M24 39 C24 39, 9 29, 9 18.5 C9 13, 13.5 9.5, 18.2 10.5 C21.2 11.2, 23 13.4, 24 15.2 C25 13.4, 26.8 11.2, 29.8 10.5 C34.5 9.5, 39 13, 39 18.5 C39 29, 24 39, 24 39 Z"
            fill="#A855F7"
          />
          <path
            d="M15 17 C16 14.5, 18.5 14, 20 15"
            stroke="#F5D0FE"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}

      {kind === 'guitar' && (
        <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
          <path
            d="M32 10 L37 15 L25 27 C27 31, 25 36, 20 38 C15 40, 10 36, 10 31 C10 26, 15 24, 19 25 L32 10 Z"
            fill="#DDD6FE"
            stroke="#4A3B5C"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="31.5" r="3" fill="#4A3B5C" />
        </svg>
      )}
    </span>
  );
}

const PETAL_POSITIONS = [
  { left: '5%', duration: '15s', delay: '0s', color: '#fbcfe8', size: 12 },
  { left: '16%', duration: '19s', delay: '3s', color: '#ddd6fe', size: 10 },
  { left: '28%', duration: '17s', delay: '6s', color: '#bae6fd', size: 11 },
  { left: '44%', duration: '21s', delay: '1.5s', color: '#fbcfe8', size: 13 },
  { left: '58%', duration: '16s', delay: '4.5s', color: '#e9d5ff', size: 10 },
  { left: '74%', duration: '18s', delay: '2s', color: '#fbcfe8', size: 12 },
  { left: '89%', duration: '20s', delay: '7s', color: '#ddd6fe', size: 11 },
  { left: '95%', duration: '14s', delay: '5s', color: '#fed7aa', size: 10 },
];

const SKY_NOTES = [
  { left: '10%', duration: '17s', delay: '1s', symbol: '♪', color: '#a855f7' },
  { left: '24%', duration: '21s', delay: '6s', symbol: '♡', color: '#ec4899' },
  { left: '79%', duration: '18s', delay: '3s', symbol: '♫', color: '#8b5cf6' },
  { left: '90%', duration: '22s', delay: '8s', symbol: '♡', color: '#c084fc' },
];

const TWINKLE_STARS = [
  { left: '8%', top: '18%', duration: '3.4s', delay: '0.2s', color: '#f472b6' },
  { left: '21%', top: '42%', duration: '4.2s', delay: '1.1s', color: '#a855f7' },
  { left: '13%', top: '76%', duration: '3.9s', delay: '2.0s', color: '#38bdf8' },
  { left: '84%', top: '22%', duration: '3.6s', delay: '0.7s', color: '#a855f7' },
  { left: '92%', top: '54%', duration: '4.4s', delay: '1.8s', color: '#f472b6' },
  { left: '86%', top: '82%', duration: '3.5s', delay: '0.5s', color: '#fb923c' },
];

export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {PETAL_POSITIONS.map((petal, idx) => (
        <span
          key={`petal-${idx}`}
          className="animate-petal absolute -top-8 block rounded-full"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 0.72}px`,
              backgroundColor: petal.color,
              borderRadius: '65% 35% 60% 40% / 50% 60% 40% 50%',
              '--petal-duration': petal.duration,
              '--petal-delay': petal.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {SKY_NOTES.map((note, idx) => (
        <span
          key={`note-${idx}`}
          className="animate-sky-note absolute text-base font-medium select-none"
          style={
            {
              left: note.left,
              color: note.color,
              '--note-duration': note.duration,
              '--note-delay': note.delay,
            } as React.CSSProperties
          }
        >
          {note.symbol}
        </span>
      ))}

      {TWINKLE_STARS.map((star, idx) => (
        <svg
          key={`star-${idx}`}
          viewBox="0 0 24 24"
          className="animate-twinkle absolute h-4 w-4"
          style={
            {
              left: star.left,
              top: star.top,
              color: star.color,
              '--twinkle-duration': star.duration,
              '--twinkle-delay': star.delay,
            } as React.CSSProperties
          }
          fill="currentColor"
        >
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
      ))}
    </div>
  );
}
