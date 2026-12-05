import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { SCATTERED_FRAME_SLOTS, ScatteredFrameSlot } from '../data/scatteredFrames';
import { SugaSticker } from './LoveYourselfDecor';

export interface FrameOverride {
  imageUrl?: string;
  caption?: string;
  updatedAt?: string;
}

interface ScatteredFramesContextValue {
  overrides: Record<string, FrameOverride>;
  openSlot: (slot: ScatteredFrameSlot) => void;
}

const ScatteredFramesContext = createContext<ScatteredFramesContextValue | null>(null);

function useScatteredFrames() {
  const ctx = useContext(ScatteredFramesContext);
  if (!ctx) {
    throw new Error('useScatteredFrames must be used inside ScatteredGalleryProvider');
  }
  return ctx;
}

interface FrameCardProps {
  slot: ScatteredFrameSlot;
  override?: FrameOverride;
  onSelect: (slot: ScatteredFrameSlot) => void;
  compactMobile?: boolean;
}

function FrameCard({ slot, override, onSelect, compactMobile = false }: FrameCardProps) {
  const activeSrc = override?.imageUrl || slot.src;
  const activeCaption = override?.caption || slot.caption;
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [activeSrc]);

  const showImage = Boolean(activeSrc) && !imgFailed;

  const frameClasses =
    slot.variant === 'film'
      ? 'rounded-xl border-2 border-[#3c2d50]/85 bg-[#2e223d] text-white p-2 pb-3'
      : slot.variant === 'scallop'
        ? 'rounded-[24px] border-2 border-dashed border-pink-300/90 bg-white/95 p-2 pb-3 text-[#2e223d]'
        : slot.variant === 'stamp'
          ? 'rounded-2xl border border-purple-300/90 bg-[#fff9fd] p-2 pb-3 text-[#2e223d]'
          : 'rounded-2xl border border-purple-200/85 bg-white/95 p-2 pb-3 text-[#2e223d]';

  return (
    <div className={compactMobile ? 'w-full' : slot.widthClass}>
      <button
        type="button"
        onClick={() => onSelect(slot)}
        aria-label={`View photo ${slot.slotNumber}: ${activeCaption}`}
        className="group relative block min-h-[44px] w-full cursor-pointer touch-manipulation select-none text-left transition-transform duration-150 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500"
      >
        <div
          style={{ '--sway-delay': slot.animDelay } as React.CSSProperties}
          className={`animate-sway-soft group-hover:[animation-play-state:paused] relative flex w-full flex-col shadow-md shadow-purple-200/35 transition-shadow duration-200 group-hover:shadow-lg ${frameClasses} ${slot.rotateClass}`}
        >
          {/* Washi Tape */}
          <span
            aria-hidden="true"
            className={`pointer-events-none mx-auto -mt-3.5 mb-1.5 h-2.5 w-12 sm:-mt-4 sm:mb-2 sm:h-3 sm:w-14 rounded-xs ${slot.tapeColor} shadow-2xs`}
          />

          {/* Film sprockets for film variant */}
          {slot.variant === 'film' && (
            <div className="pointer-events-none mb-1.5 flex justify-between px-1" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="h-1.5 w-2 rounded-[1px] bg-white/30" />
              ))}
            </div>
          )}

          {/* Photo Area */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-pink-100/90 via-purple-100/80 to-sky-100/90">
            {showImage ? (
              <img
                src={activeSrc}
                alt={slot.alt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-2">
                <SugaSticker kind={slot.sticker} className="h-10 w-10" />
              </div>
            )}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-1.5 bottom-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#241635]/55 text-white opacity-80 backdrop-blur-[2px] transition-opacity group-hover:opacity-100"
            >
              <Maximize2 className="h-3 w-3" />
            </span>
          </div>

          {/* Film bottom sprockets */}
          {slot.variant === 'film' && (
            <div className="pointer-events-none mt-1.5 flex justify-between px-1" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="h-1.5 w-2 rounded-[1px] bg-white/30" />
              ))}
            </div>
          )}

          {/* Suga Sticker */}
          <div className="pointer-events-none absolute -right-2 -bottom-2">
            <SugaSticker
              kind={slot.sticker}
              className="h-7 w-7 sm:h-8 sm:w-8"
              bobDelay={slot.animDelay}
            />
          </div>

          <p
            className={`mt-2 pr-5 font-display text-sm font-semibold leading-tight ${
              slot.variant === 'film' ? 'text-pink-100' : 'text-[#2e223d]'
            }`}
          >
            {activeCaption}
          </p>
          <p
            className={`font-mono-num text-[10px] ${
              slot.variant === 'film' ? 'text-purple-200/80' : 'text-[#7c5e99]'
            }`}
          >
            {override?.imageUrl ? 'CUSTOM' : slot.subject.toUpperCase()} · {slot.slotNumber}
          </p>
        </div>
      </button>
    </div>
  );
}

interface ScatteredGalleryProviderProps {
  boardId: string;
  children: React.ReactNode;
}

export function ScatteredGalleryProvider({
  boardId,
  children,
}: ScatteredGalleryProviderProps) {
  const [overrides, setOverrides] = useState<Record<string, FrameOverride>>({});
  const [viewingSlot, setViewingSlot] = useState<ScatteredFrameSlot | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io')) {
      return;
    }
    let cancelled = false;
    fetch(`./api/frames?board=${encodeURIComponent(boardId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { frames?: Record<string, FrameOverride> } | null) => {
        if (!cancelled && data && typeof data.frames === 'object' && data.frames !== null) {
          setOverrides(data.frames);
        }
      })
      .catch(() => {
        // Fallback silently to default Wikimedia Commons assets if offline
      });
    return () => {
      cancelled = true;
    };
  }, [boardId]);

  useEffect(() => {
    if (!viewingSlot) {
      return;
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setViewingSlot(null);
      } else if (e.key === 'ArrowRight') {
        const idx = SCATTERED_FRAME_SLOTS.findIndex((s) => s.id === viewingSlot.id);
        setViewingSlot(SCATTERED_FRAME_SLOTS[(idx + 1) % SCATTERED_FRAME_SLOTS.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = SCATTERED_FRAME_SLOTS.findIndex((s) => s.id === viewingSlot.id);
        setViewingSlot(
          SCATTERED_FRAME_SLOTS[
            (idx - 1 + SCATTERED_FRAME_SLOTS.length) % SCATTERED_FRAME_SLOTS.length
          ]
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [viewingSlot]);

  const handleOpenSlot = (slot: ScatteredFrameSlot) => {
    setViewingSlot(slot);
  };

  const handleStepSlot = (delta: number) => {
    if (!viewingSlot) {
      return;
    }
    const idx = SCATTERED_FRAME_SLOTS.findIndex((s) => s.id === viewingSlot.id);
    const nextIdx =
      (idx + delta + SCATTERED_FRAME_SLOTS.length) % SCATTERED_FRAME_SLOTS.length;
    setViewingSlot(SCATTERED_FRAME_SLOTS[nextIdx]);
  };

  const activeOverride = viewingSlot ? overrides[viewingSlot.id] : undefined;
  const activePreviewSrc = viewingSlot
    ? activeOverride?.imageUrl || viewingSlot.src
    : '';

  return (
    <ScatteredFramesContext.Provider value={{ overrides, openSlot: handleOpenSlot }}>
      {children}

      {/* Mobile-First Bottom Sheet Photo Lightbox */}
      {viewingSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo frame ${viewingSlot.slotNumber}: ${viewingSlot.caption}`}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#1f132b]/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setViewingSlot(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-purple-200 bg-[#fffdfb] p-5 pb-7 shadow-2xl sm:rounded-3xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Sheet Drag Handle */}
            <div
              aria-hidden="true"
              className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-purple-200 sm:hidden"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-num text-xs text-[#7c5e99]">
                  FRAME {viewingSlot.slotNumber} / 14 · {viewingSlot.subject}
                </p>
                <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#2e223d]">
                  {activeOverride?.caption || viewingSlot.caption}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingSlot(null)}
                aria-label="Close frame viewer"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-purple-200 text-[#4a2b6b] hover:bg-purple-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Large Photo Preview with Prev / Next Navigation */}
            <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-purple-200/70 bg-gradient-to-br from-pink-100 via-purple-100 to-sky-100">
              <img
                src={activePreviewSrc}
                alt={viewingSlot.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />

              <button
                type="button"
                onClick={() => handleStepSlot(-1)}
                aria-label="Previous photo"
                className="absolute top-1/2 left-2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#241635]/60 text-white backdrop-blur-xs transition-colors active:scale-95 hover:bg-[#241635]/80"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleStepSlot(1)}
                aria-label="Next photo"
                className="absolute top-1/2 right-2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#241635]/60 text-white backdrop-blur-xs transition-colors active:scale-95 hover:bg-[#241635]/80"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Attribution Row */}
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6a5283]">
              {activeOverride?.imageUrl ? (
                <span>Special memory photo</span>
              ) : (
                <>
                  <span>Photo by {viewingSlot.credit.artist}</span>
                  <span aria-hidden="true">·</span>
                  <span>{viewingSlot.credit.license}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={viewingSlot.credit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#4a2b6b] underline decoration-purple-300 underline-offset-2 hover:text-purple-700"
                  >
                    <span>Wikimedia Commons</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </ScatteredFramesContext.Provider>
  );
}

/** Mobile & Tablet (< xl) scattered cluster peeking above the letter */
export function MobileTopScatteredFrames() {
  const { overrides, openSlot } = useScatteredFrames();
  const topSlots = SCATTERED_FRAME_SLOTS.slice(0, 4);

  return (
    <section
      aria-label="Scattered Suga and BTS top scrapbook frames"
      className="relative z-10 mx-auto max-w-3xl px-3.5 pt-2 pb-2 sm:px-6 xl:hidden"
    >
      <div className="grid grid-cols-2 items-center gap-3.5 sm:grid-cols-4 sm:gap-4">
        {topSlots.map((slot, idx) => (
          <div
            key={slot.id}
            className={idx % 2 === 1 ? 'translate-y-2' : '-translate-y-0.5'}
          >
            <FrameCard
              slot={slot}
              override={overrides[slot.id]}
              onSelect={openSlot}
              compactMobile
            />
          </div>
        ))}
      </div>
    </section>
  );
}

/** Middle scattered ribbon (6 frames on < xl, 4 ribbon frames + 10 desktop margin frames on xl:) */
export function MiddleScatteredFrames() {
  const { overrides, openSlot } = useScatteredFrames();
  const marginSlots = SCATTERED_FRAME_SLOTS.filter((s) => s.side !== 'ribbon');
  const mobileExtraSlots = SCATTERED_FRAME_SLOTS.slice(4, 6);
  const ribbonSlots = SCATTERED_FRAME_SLOTS.filter((s) => s.side === 'ribbon');

  return (
    <>
      {/* Desktop Outer-Margin Artistic Scattered Wall */}
      <div
        aria-label="Scattered photo frames around the page"
        className="pointer-events-none hidden xl:block"
      >
        {marginSlots.map((slot) => (
          <div
            key={slot.id}
            className={`pointer-events-auto absolute z-20 ${slot.topOffset} ${slot.horizontalOffset}`}
          >
            <FrameCard
              slot={slot}
              override={overrides[slot.id]}
              onSelect={openSlot}
            />
          </div>
        ))}
      </div>

      {/* Center Scattered Scrapbook Cluster (between Letter & Confession on all viewports) */}
      <section
        aria-label="Scattered Suga and BTS memory frames"
        className="relative z-10 mx-auto max-w-3xl px-3.5 py-4 sm:px-6"
      >
        <div className="grid grid-cols-2 items-center gap-3.5 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4 xl:gap-5">
          {mobileExtraSlots.map((slot, idx) => (
            <div
              key={slot.id}
              className={`xl:hidden ${idx % 2 === 1 ? 'translate-y-2' : '-translate-y-1'}`}
            >
              <FrameCard
                slot={slot}
                override={overrides[slot.id]}
                onSelect={openSlot}
                compactMobile
              />
            </div>
          ))}

          {ribbonSlots.map((slot, idx) => (
            <div
              key={slot.id}
              className={idx % 2 === 1 ? 'translate-y-2' : '-translate-y-1'}
            >
              <FrameCard
                slot={slot}
                override={overrides[slot.id]}
                onSelect={openSlot}
                compactMobile
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/** Mobile & Tablet (< xl) scattered cluster closing below the confession */
export function MobileBottomScatteredFrames() {
  const { overrides, openSlot } = useScatteredFrames();
  const bottomSlots = SCATTERED_FRAME_SLOTS.slice(6, 10);

  return (
    <section
      aria-label="More scattered Suga memory frames"
      className="relative z-10 mx-auto max-w-3xl px-3.5 pt-2 pb-8 sm:px-6 xl:hidden"
    >
      <div className="grid grid-cols-2 items-center gap-3.5 sm:grid-cols-4 sm:gap-4">
        {bottomSlots.map((slot, idx) => (
          <div
            key={slot.id}
            className={idx % 2 === 1 ? 'translate-y-2' : '-translate-y-0.5'}
          >
            <FrameCard
              slot={slot}
              override={overrides[slot.id]}
              onSelect={openSlot}
              compactMobile
            />
          </div>
        ))}
      </div>
    </section>
  );
}
