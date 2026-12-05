import React, { useEffect, useRef, useState } from 'react';
import { CalendarHeart, Heart, RotateCcw, Sparkles, X } from 'lucide-react';
import { SugaStickerKind } from '../data/gallery';
import {
  ConfessionConfig,
  DATE_VIBE_OPTIONS,
  getAcceptedOutcome,
  getNoButtonState,
} from '../utils/confession';
import { emitCuteEffect, getElementOrPointerCoords } from '../utils/cuteEffects';
import { pianoEngine } from '../utils/pianoAudio';
import { LoveYourselfHeartLineSvg, SugaSticker } from './LoveYourselfDecor';

interface ConfessionPromptProps {
  config: ConfessionConfig;
  accepted: boolean;
  onAccept: () => void;
  onReset: () => void;
}

const CELEBRATION_HEARTS = [
  { x: '-125px', y: '-38px', delay: 0, color: '#ec4899', size: 18 },
  { x: '-90px', y: '-68px', delay: 0.04, color: '#a855f7', size: 15 },
  { x: '-48px', y: '-76px', delay: 0.08, color: '#fb923c', size: 16 },
  { x: '-12px', y: '-82px', delay: 0.02, color: '#f472b6', size: 20 },
  { x: '34px', y: '-74px', delay: 0.06, color: '#c084fc', size: 16 },
  { x: '78px', y: '-62px', delay: 0.03, color: '#38bdf8', size: 17 },
  { x: '118px', y: '-34px', delay: 0.09, color: '#ec4899', size: 18 },
  { x: '132px', y: '28px', delay: 0.05, color: '#a855f7', size: 15 },
  { x: '-132px', y: '34px', delay: 0.1, color: '#fb923c', size: 15 },
  { x: '-58px', y: '56px', delay: 0.12, color: '#f472b6', size: 17 },
  { x: '64px', y: '52px', delay: 0.11, color: '#c084fc', size: 16 },
  { x: '0px', y: '66px', delay: 0.07, color: '#ec4899', size: 19 },
];

const REACTION_STICKERS: SugaStickerKind[] = [
  'tangerine',
  'coffee',
  'piano',
  'cat',
  'guitar',
  'purple-heart',
];

export function ConfessionPrompt({
  config,
  accepted,
  onAccept,
  onReset,
}: ConfessionPromptProps) {
  const [noAttempts, setNoAttempts] = useState(0);
  const [selectedVibeId, setSelectedVibeId] = useState<string>(DATE_VIBE_OPTIONS[0].id);
  const [burstSeed, setBurstSeed] = useState(0);
  const [cafeFailed, setCafeFailed] = useState(false);
  const [oceanFailed, setOceanFailed] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);
  const lastDodgeAtRef = useRef(0);

  useEffect(() => {
    if (!lightboxImage) {
      return;
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [lightboxImage]);

  const noState = getNoButtonState(noAttempts);
  const reactionSticker =
    REACTION_STICKERS[noAttempts % REACTION_STICKERS.length];
  const outcome = getAcceptedOutcome({
    vibeId: selectedVibeId,
    crushName: config.crushName,
    noAttempts,
  });

  useEffect(() => {
    setOceanFailed(false);
  }, [outcome.bannerSrc]);

  // Clamp horizontal dodge distance on narrow mobile viewports so button stays cleanly on screen
  const mobileSafeOffsetX = Math.max(-52, Math.min(52, noState.offsetX));

  const handleDodge = (e: React.SyntheticEvent<HTMLButtonElement>) => {
    const now = Date.now();
    if (now - lastDodgeAtRef.current < 140) {
      return;
    }
    lastDodgeAtRef.current = now;
    const pointerEvt = e.nativeEvent as MouseEvent;
    const { x, y } = getElementOrPointerCoords(
      e.currentTarget,
      pointerEvt?.clientX,
      pointerEvt?.clientY
    );
    emitCuteEffect({ x, y, variant: 'dodge' });
    pianoEngine.playPlayfulDodgeSound();
    setNoAttempts((prev) => prev + 1);
  };

  const handleAcceptClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { x, y } = getElementOrPointerCoords(e.currentTarget, e.clientX, e.clientY);
    emitCuteEffect({ x, y, variant: 'celebrate' });
    pianoEngine.playYesCelebrationSound();
    setBurstSeed((s) => s + 1);
    onAccept();
  };

  const handleHeartBurstClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { x, y } = getElementOrPointerCoords(e.currentTarget, e.clientX, e.clientY);
    emitCuteEffect({ x, y, variant: 'heart-burst' });
    pianoEngine.playHeartBurstSound();
    setBurstSeed((s) => s + 1);
  };

  const handleReplay = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { x, y } = getElementOrPointerCoords(e.currentTarget, e.clientX, e.clientY);
    emitCuteEffect({ x, y, variant: 'tap' });
    pianoEngine.playReplaySound();
    setNoAttempts(0);
    onReset();
  };

  return (
    <section
      id="confession"
      className="relative z-10 mx-auto max-w-3xl px-3.5 pt-3 pb-10 sm:px-6 sm:pt-6 sm:pb-24"
    >
      <div className="relative overflow-hidden rounded-3xl border border-purple-200/85 ly-iridescent-surface shadow-md shadow-purple-200/25">
        {/* Pearlescent Love Yourself Top Hairline */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-pink-300 via-purple-300 to-sky-300"
        />

        <div className="relative p-5 sm:p-12 text-center">
          {/* Corner stickers */}
          <div className="hidden sm:block absolute top-5 left-6 -rotate-6">
            <SugaSticker
              kind={accepted ? outcome.stickers[0] : 'tangerine'}
              className="h-11 w-11"
              bobDelay="0.2s"
            />
          </div>
          <div className="hidden sm:block absolute top-5 right-6 rotate-6">
            <SugaSticker
              kind={accepted ? outcome.stickers[2] : 'cat'}
              className="h-11 w-11"
              bobDelay="0.9s"
            />
          </div>

          {!accepted ? (
            <div>
              {/* Clickable Playful Suga Mood Polaroid */}
              <div className="mx-auto flex max-w-xs flex-col items-center">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: './src/assets/images/suga_polaroid_cafe_1796483005786.jpg',
                      alt: 'Seoul rooftop terrace with iced americano and black acoustic guitar',
                      caption: noState.moodCaption,
                    })
                  }
                  aria-label="View date mood photo"
                  className="cursor-pointer touch-manipulation active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500"
                >
                  <div
                    key={noAttempts}
                    className={`${noAttempts > 0 ? 'animate-cute-wiggle' : 'animate-sway-soft'} relative w-44 rounded-2xl border border-purple-200/80 bg-white p-2 pb-3 shadow-xs transition-transform duration-300 ${
                      noAttempts % 2 === 0 ? 'rotate-2' : '-rotate-2'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="mx-auto -mt-3.5 mb-1.5 block h-2.5 w-14 rounded-xs bg-sky-200/80"
                    />
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-pink-100 via-purple-100 to-sky-100">
                      {!cafeFailed ? (
                        <img
                          src="./src/assets/images/suga_polaroid_cafe_1796483005786.jpg"
                          alt="Seoul rooftop terrace with iced americano and black acoustic guitar"
                          referrerPolicy="no-referrer"
                          onError={() => setCafeFailed(true)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <SugaSticker kind="guitar" className="h-10 w-10" />
                        </div>
                      )}
                    </div>
                    <div className="pointer-events-none absolute -right-2.5 -bottom-2.5">
                      <SugaSticker kind={reactionSticker} className="h-10 w-10" />
                    </div>
                    <p className="mt-2 pr-4 font-display text-sm italic font-semibold text-[#4a2b6b]">
                      {noState.moodCaption}
                    </p>
                  </div>
                </button>
              </div>

              <p className="mt-5 text-xs font-medium text-[#7c5e99]">
                One Question · For {config.crushName}
              </p>

              <h2 className="mt-1.5 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#2e223d] [text-wrap:balance]">
                {config.askQuestion}
              </h2>

              <p
                aria-live="polite"
                className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[#5c4b70]"
              >
                {noState.pleaMessage}
              </p>

              {/* Playful Interactive Date Vibe Picker */}
              <div className="mx-auto mt-5 max-w-lg sm:mt-6">
                <p className="text-xs font-medium text-[#7c5e99]">
                  Pick our first date vibe:
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {DATE_VIBE_OPTIONS.map((option) => {
                    const isSelected = option.id === selectedVibeId;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        data-custom-cute-sfx="true"
                        onClick={(e) => {
                          const { x, y } = getElementOrPointerCoords(
                            e.currentTarget,
                            e.clientX,
                            e.clientY
                          );
                          emitCuteEffect({ x, y, variant: 'tap' });
                          pianoEngine.playCutePopSound();
                          setSelectedVibeId(option.id);
                        }}
                        aria-pressed={isSelected}
                        className={`flex min-h-[48px] cursor-pointer touch-manipulation items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 ${
                          isSelected
                            ? 'border-purple-400 bg-white shadow-sm ring-1 ring-purple-300/70'
                            : 'border-purple-200/70 bg-white/60 hover:bg-white/90'
                        }`}
                      >
                        <SugaSticker
                          kind={option.sticker}
                          className="h-8 w-8 shrink-0"
                        />
                        <span className="text-xs font-semibold leading-snug text-[#2e223d]">
                          {option.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bounded Interactive Stage */}
              <div
                style={{ '--mobile-ox': `${mobileSafeOffsetX}px` } as React.CSSProperties}
                className="relative mx-auto mt-5 flex min-h-[188px] max-w-lg flex-col items-center justify-start gap-7 overflow-hidden px-3 pt-5 pb-8 sm:mt-6 sm:px-4"
              >
                <button
                  type="button"
                  data-custom-cute-sfx="true"
                  onClick={handleAcceptClick}
                  style={{ transform: `scale(${noState.yesScale})` }}
                  className="animate-yes-glow relative z-10 inline-flex min-h-[48px] cursor-pointer touch-manipulation items-center gap-2 rounded-xl bg-[#4a2b6b] px-7 py-3.5 text-sm sm:text-base font-semibold text-white transition-transform duration-200 active:scale-95 hover:bg-[#3a1f56] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
                >
                  <Heart className="h-4 w-4 fill-pink-300 text-pink-300" aria-hidden="true" />
                  <span>Yes, I’d love to</span>
                </button>

                {!noState.hideNoButton && (
                  <button
                    type="button"
                    data-custom-cute-sfx="true"
                    onMouseEnter={handleDodge}
                    onClick={handleDodge}
                    style={{
                      transform: `translate3d(var(--dodge-x), ${noState.offsetY}px, 0) scale(${noState.noScale})`,
                    }}
                    className="[--dodge-x:var(--mobile-ox)] sm:[--dodge-x:var(--desktop-ox)] inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center rounded-xl border border-purple-300/80 bg-white/90 px-5 py-2.5 text-sm font-medium text-[#5c4b70] transition-transform duration-200 hover:bg-pink-50 active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
                    ref={(el) => {
                      if (el) {
                        el.style.setProperty('--desktop-ox', `${noState.offsetX}px`);
                      }
                    }}
                  >
                    {noState.noLabel}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="animate-fade-up relative py-2">
              {/* Pastel celebration burst anchored at stickers/headline */}
              <div
                key={burstSeed}
                className="pointer-events-none relative mx-auto top-12 h-0 w-0"
                aria-hidden="true"
              >
                {CELEBRATION_HEARTS.map((item, idx) => (
                  <svg
                    key={idx}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="animate-burst-heart absolute -left-2 -top-2 inline-block"
                    style={
                      {
                        width: `${item.size}px`,
                        height: `${item.size}px`,
                        color: item.color,
                        '--tx': item.x,
                        '--ty': item.y,
                        '--delay': `${item.delay}s`,
                      } as React.CSSProperties
                    }
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                ))}
              </div>

              <div className="mx-auto flex justify-center gap-3">
                <SugaSticker kind={outcome.stickers[0]} className="h-12 w-12" bobDelay="0s" />
                <SugaSticker kind={outcome.stickers[1]} className="h-12 w-12" bobDelay="0.4s" />
                <SugaSticker kind={outcome.stickers[2]} className="h-12 w-12" bobDelay="0.8s" />
              </div>

              <h2 className="mt-5 font-display text-3xl sm:text-5xl font-semibold text-[#2e223d] [text-wrap:balance]">
                {outcome.headline}
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-[#5c4b70]">
                {outcome.subtitle}
              </p>

              {outcome.dodgeNote && (
                <p className="mx-auto mt-2 max-w-md text-xs font-medium text-[#7c5e99]">
                  {outcome.dodgeNote}
                </p>
              )}

              {/* Keepsake Date Ticket reflecting the user's chosen Date Vibe */}
              <div className="relative mx-auto mt-7 max-w-md overflow-hidden rounded-2xl border border-purple-200 bg-white text-left shadow-sm sm:mt-8">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: outcome.bannerSrc,
                      alt: outcome.bannerAlt,
                      caption: outcome.bannerCaption,
                    })
                  }
                  aria-label={`View ${outcome.bannerCaption} photo`}
                  className="relative block h-36 w-full cursor-pointer overflow-hidden bg-gradient-to-br from-pink-100 via-purple-200 to-sky-100 text-left"
                >
                  {!oceanFailed ? (
                    <img
                      src={outcome.bannerSrc}
                      alt={outcome.bannerAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setOceanFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <LoveYourselfHeartLineSvg className="h-14 w-14" />
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#241635]/85 to-transparent px-4 py-2.5 text-white">
                    <p className="text-[11px] font-medium text-pink-200">
                      {outcome.bannerCaption}
                    </p>
                    <span className="animate-stamp-pop rounded-md border border-pink-300/80 bg-purple-900/75 px-2 py-0.5 font-mono-num text-[10px] font-semibold tracking-wider text-pink-100">
                      ACCEPTED
                    </span>
                  </div>
                </button>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 border-b border-dashed border-purple-200 pb-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#4a2b6b]">
                      <CalendarHeart className="h-4 w-4 text-pink-500" aria-hidden="true" />
                      <span>{outcome.ticketTitle}</span>
                    </span>
                    <span className="font-mono-num text-xs text-[#7c5e99]">{outcome.ticketCode}</span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-[#4a3b5c]">
                    <p>
                      <span className="text-xs text-[#7c5e99]">With: </span>
                      <strong className="text-[#2e223d]">
                        {config.crushName} & {config.senderName}
                      </strong>
                    </p>
                    <p>
                      <span className="text-xs text-[#7c5e99]">Chosen Vibe: </span>
                      <strong className="text-[#4a2b6b]">{outcome.vibe.label}</strong>
                    </p>
                    <p>
                      <span className="text-xs text-[#7c5e99]">Date Plan: </span>
                      <span>{outcome.datePlan}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  data-custom-cute-sfx="true"
                  onClick={handleHeartBurstClick}
                  className="inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-2 rounded-xl bg-[#4a2b6b] px-5 py-2.5 text-xs font-semibold text-white transition-transform duration-150 active:scale-95 hover:bg-[#3a1f56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
                >
                  <Sparkles className="h-3.5 w-3.5 text-pink-300" aria-hidden="true" />
                  <span>Send Heart Burst</span>
                </button>

                <button
                  type="button"
                  data-custom-cute-sfx="true"
                  onClick={handleReplay}
                  className="inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-2 rounded-xl border border-purple-200 bg-white px-5 py-2.5 text-xs font-semibold text-[#4a2b6b] transition-transform duration-150 active:scale-95 hover:bg-purple-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Replay Question</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Sheet Lightbox for Confession Polaroids */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.caption}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#1f132b]/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="w-full max-w-lg rounded-t-3xl border border-purple-200 bg-[#fffdfb] p-5 pb-7 shadow-2xl sm:rounded-3xl sm:pb-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-purple-200 sm:hidden"
            />
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl font-semibold text-[#2e223d]">
                {lightboxImage.caption}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close photo preview"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-purple-200 text-[#4a2b6b] hover:bg-purple-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-pink-100 via-purple-100 to-sky-100">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
