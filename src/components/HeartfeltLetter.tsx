import React, { useEffect, useState } from 'react';
import { Check, ExternalLink, Share2, X } from 'lucide-react';
import { SugaStickerKind } from '../data/gallery';
import { ConfessionConfig, getActiveQuote, splitLetterParagraphs } from '../utils/confession';
import { LoveYourselfFlowerSvg, LoveYourselfHeartLineSvg, SugaSticker } from './LoveYourselfDecor';

interface HeartfeltLetterProps {
  config: ConfessionConfig;
  onShareLink: () => void;
  copied: boolean;
}

interface MiniPolaroid {
  id: string;
  src: string;
  alt: string;
  caption: string;
  era: string;
  sticker: SugaStickerKind;
  tapeClass: string;
  tiltClass: string;
  credit?: {
    artist: string;
    license: string;
    sourceUrl: string;
  };
}

const LETTER_POLAROIDS: MiniPolaroid[] = [
  {
    id: 'suga-piano',
    src: './frames/letter-suga-01.jpg',
    alt: 'Suga smiling in warm sunlight during the BTS 5th Anniversary photoshoot in Los Angeles',
    caption: 'Min Yoongi · Sunshine',
    era: 'Suga · 03.09',
    sticker: 'piano',
    tapeClass: 'bg-pink-200/80',
    tiltClass: '-rotate-2',
    credit: {
      artist: 'Dispatch',
      license: 'CC BY 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Suga_for_BTS_5th_anniversary_party_in_LA_photoshoot_by_Dispatch,_May_2018_07.jpg',
    },
  },
  {
    id: 'suga-cat-tangerine',
    src: './src/assets/images/suga_tangerine_cat_1796483004766.jpg',
    alt: 'Sleepy white cream cat curled beside fresh tangerines and sheet music',
    caption: 'Tangerines & Lil Meow',
    era: 'Yoongi Mood',
    sticker: 'tangerine',
    tapeClass: 'bg-amber-200/80',
    tiltClass: 'rotate-1',
  },
  {
    id: 'ly-peonies',
    src: './src/assets/images/ly_pastel_bouquet_1796483006726.jpg',
    alt: 'Blush peonies, lavender flowers, iridescent paper, and cream stationery',
    caption: 'Love Yourself · Answer',
    era: 'BTS · 08.24',
    sticker: 'cat',
    tapeClass: 'bg-purple-200/80',
    tiltClass: 'rotate-2',
  },
];

export function HeartfeltLetter({
  config,
  onShareLink,
  copied,
}: HeartfeltLetterProps) {
  const paragraphs = splitLetterParagraphs(config.letterBody);
  const activeQuote = getActiveQuote(config);
  const [previewPhoto, setPreviewPhoto] = useState<MiniPolaroid | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!previewPhoto) {
      return;
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewPhoto(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [previewPhoto]);

  return (
    <section id="letter" className="relative z-10 mx-auto max-w-3xl px-3.5 py-4 sm:px-6 sm:py-10">
      <div className="relative overflow-hidden rounded-3xl border border-purple-200/85 ly-stationery-paper shadow-md shadow-purple-200/25">
        {/* Pearlescent Love Yourself Top Spine */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-pink-300 via-purple-300 to-sky-300"
        />

        <div className="relative p-5 sm:p-11">
          {/* Header row */}
          <div className="flex flex-col gap-3.5 border-b border-purple-200/60 pb-5 sm:flex-row sm:items-start sm:justify-between sm:pb-6">
            <div className="flex items-start gap-3 min-w-0">
              <LoveYourselfFlowerSvg className="mt-0.5 h-10 w-10 sm:h-12 sm:w-12 shrink-0" />
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#7c5e99]">
                  <span>To {config.crushName}</span>
                  <span aria-hidden="true">·</span>
                  <span>Suga Bias Edition</span>
                  <span aria-hidden="true">·</span>
                  <span>Love Yourself: Answer</span>
                </div>
                <h1 className="mt-1.5 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#2e223d] [text-wrap:balance]">
                  {config.headline}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onShareLink}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#4a2b6b] px-4 py-2.5 text-xs font-semibold text-white transition-colors active:scale-[0.98] hover:bg-[#3a1f56] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Share Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Suga & BTS Mini Polaroid Scrapbook Strip */}
          <div
            aria-label="Suga and Love Yourself polaroid accents"
            className="mt-6 grid grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-3 sm:gap-5"
          >
            {LETTER_POLAROIDS.map((item, idx) => {
              const failed = failedImages[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPreviewPhoto(item)}
                  aria-label={`View photo: ${item.caption}`}
                  className={`group relative flex cursor-pointer touch-manipulation flex-col rounded-2xl border border-purple-200/80 bg-white p-2.5 pb-3.5 text-left shadow-xs transition-transform duration-200 active:scale-[0.98] hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 ${item.tiltClass}`}
                >
                  <span
                    aria-hidden="true"
                    className={`mx-auto -mt-4 mb-2 h-3 w-16 rounded-xs ${item.tapeClass}`}
                  />
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-pink-100 via-purple-100 to-sky-100">
                    {!failed ? (
                      <img
                        src={item.src}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className={`h-full w-full object-cover ${
                          idx === 0 ? 'object-top' : ''
                        } transition-transform duration-300 group-hover:scale-[1.04]`}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <SugaSticker kind={item.sticker} className="h-10 w-10" />
                      </div>
                    )}
                  </div>
                  <div className="pointer-events-none absolute -right-2 -bottom-2 transition-transform duration-200 group-hover:rotate-6">
                    <SugaSticker kind={item.sticker} className="h-9 w-9" />
                  </div>
                  <p className="mt-2.5 pr-6 font-display text-lg font-semibold text-[#2e223d] leading-tight">
                    {item.caption}
                  </p>
                  <p className="text-[11px] text-[#7c5e99]">{item.era}</p>
                </button>
              );
            })}
          </div>

          {/* Dedicated Suga Quote Spotlight */}
          <blockquote className="mt-7 rounded-2xl border border-pink-200/80 ly-iridescent-surface p-4.5 sm:mt-8 sm:p-6">
            <p className="font-display text-xl sm:text-2xl italic leading-snug text-[#3c2852]">
              {activeQuote.quote}
            </p>
            <footer className="mt-2.5 text-xs font-medium text-[#7c5e99]">
              — {activeQuote.source}
            </footer>
          </blockquote>

          {/* Salutation & Letter Body */}
          <div className="mt-6 sm:mt-7">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2e223d]">
              Dear {config.crushName},
            </h2>

            <div className="mt-3.5 space-y-4 text-[15px] sm:mt-4 sm:space-y-5 sm:text-[17px] leading-[1.78] sm:leading-[1.82] text-[#3f3152]">
              {paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Signature with Suga stickers */}
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-purple-200/60 pt-5 sm:mt-9 sm:pt-6">
            <div>
              <p className="text-xs text-[#7c5e99]">Always cheering for your smile,</p>
              <p className="mt-1 font-display text-3xl italic font-semibold text-[#4a2b6b]">
                {config.senderName}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <SugaSticker kind="purple-heart" className="h-10 w-10" />
              <SugaSticker kind="coffee" className="h-10 w-10" />
              <LoveYourselfHeartLineSvg className="h-12 w-12 shrink-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile-First Bottom Sheet / Lightbox Modal for Mini Polaroid */}
      {previewPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewPhoto.caption}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#1f132b]/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setPreviewPhoto(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-t-3xl border border-purple-200 bg-[#fffdfb] p-5 pb-7 shadow-2xl sm:rounded-3xl sm:pb-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-purple-200 sm:hidden"
            />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#7c5e99]">{previewPhoto.era}</p>
                <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#2e223d]">
                  {previewPhoto.caption}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewPhoto(null)}
                aria-label="Close photo preview"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-purple-200 bg-white text-[#4a2b6b] hover:bg-purple-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-pink-100 via-purple-100 to-sky-100">
              {!failedImages[previewPhoto.id] ? (
                <img
                  src={previewPhoto.src}
                  alt={previewPhoto.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <SugaSticker kind={previewPhoto.sticker} className="h-16 w-16" />
                </div>
              )}
            </div>
            {previewPhoto.credit && (
              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6a5283]">
                <span>Photo by {previewPhoto.credit.artist}</span>
                <span aria-hidden="true">·</span>
                <span>{previewPhoto.credit.license}</span>
                <span aria-hidden="true">·</span>
                <a
                  href={previewPhoto.credit.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#4a2b6b] underline decoration-purple-300 underline-offset-2 hover:text-purple-700"
                >
                  <span>Wikimedia Commons</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
