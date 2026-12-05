import React, { useEffect, useState } from 'react';
import {
  ConfessionConfig,
  encodeConfessionToSearch,
  getBoardIdFromSearch,
  loadInitialConfessionConfig,
} from './utils/confession';
import { emitCuteEffect, getElementOrPointerCoords } from './utils/cuteEffects';
import { pianoEngine } from './utils/pianoAudio';
import { ClickEffectsLayer } from './components/ClickEffectsLayer';
import { FloatingPetals } from './components/LoveYourselfDecor';
import { HeartfeltLetter } from './components/HeartfeltLetter';
import {
  MiddleScatteredFrames,
  MobileBottomScatteredFrames,
  MobileTopScatteredFrames,
  ScatteredGalleryProvider,
} from './components/ScatteredFrames';
import { ConfessionPrompt } from './components/ConfessionPrompt';
import { MusicPlayerBar } from './components/MusicPlayerBar';

export default function App() {
  const initialSearch = typeof window !== 'undefined' ? window.location.search : '';
  const [boardId] = useState<string>(() => getBoardIdFromSearch(initialSearch));
  const [config] = useState<ConfessionConfig>(() =>
    loadInitialConfessionConfig(initialSearch)
  );
  const [accepted, setAccepted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    pianoEngine.start();

    const unlockAudioOnFirstGesture = () => {
      pianoEngine.start();
    };
    window.addEventListener('pointerdown', unlockAudioOnFirstGesture, { once: true });
    window.addEventListener('keydown', unlockAudioOnFirstGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAudioOnFirstGesture);
      window.removeEventListener('keydown', unlockAudioOnFirstGesture);
    };
  }, []);

  useEffect(() => {
    const handleGlobalButtonClick = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) {
        return;
      }
      const button = target.closest('button');
      if (!button || button.hasAttribute('data-custom-cute-sfx')) {
        return;
      }
      const { x, y } = getElementOrPointerCoords(button, e.clientX, e.clientY);
      emitCuteEffect({ x, y, variant: 'tap' });
      pianoEngine.playCutePopSound();
    };

    document.addEventListener('click', handleGlobalButtonClick);
    return () => document.removeEventListener('click', handleGlobalButtonClick);
  }, []);

  const handleCopyShareLink = async (targetConfig: ConfessionConfig = config) => {
    if (typeof window === 'undefined') {
      return;
    }
    const search = encodeConfessionToSearch(targetConfig, boardId);
    const shareUrl = `${window.location.origin}${window.location.pathname}${search}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // Clipboard may be restricted in headless contexts; URL is still updated in address bar
    }
    window.history.replaceState(null, '', `${window.location.pathname}${search}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <ScatteredGalleryProvider boardId={boardId}>
      <div className="relative min-h-screen overflow-x-hidden text-[#2e223d]">
        <FloatingPetals />
        <ClickEffectsLayer />

        <main className="relative pt-4 pb-28 sm:pt-10 sm:pb-24">
          <MobileTopScatteredFrames />

          <HeartfeltLetter
            config={config}
            onShareLink={() => void handleCopyShareLink(config)}
            copied={copied}
          />

          <MiddleScatteredFrames />

          <ConfessionPrompt
            config={config}
            accepted={accepted}
            onAccept={() => setAccepted(true)}
            onReset={() => setAccepted(false)}
          />

          <MobileBottomScatteredFrames />
        </main>

        <MusicPlayerBar />
      </div>
    </ScatteredGalleryProvider>
  );
}
