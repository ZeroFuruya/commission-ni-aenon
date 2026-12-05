import React, { useEffect, useState } from 'react';
import { Pause, Play, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { pianoEngine, PianoPlayerState } from '../utils/pianoAudio';
import { PIANO_TRACKS } from '../utils/pianoTracks';

export function MusicPlayerBar() {
  const [playerState, setPlayerState] = useState<PianoPlayerState>(() => pianoEngine.getState());

  useEffect(() => {
    return pianoEngine.subscribe(setPlayerState);
  }, []);

  const currentTrack =
    PIANO_TRACKS.find((t) => t.id === playerState.trackId) ?? PIANO_TRACKS[0];
  const progressPct = Math.round(
    (playerState.currentStep / Math.max(1, playerState.totalSteps)) * 100
  );

  return (
    <aside
      aria-label="Soft piano music player"
      className="fixed right-2.5 bottom-2.5 left-2.5 z-40 rounded-2xl border border-purple-200/90 bg-[#fffdfb]/95 px-3 py-1.5 shadow-lg shadow-purple-200/40 backdrop-blur-md sm:right-5 sm:bottom-5 sm:left-auto sm:w-[328px] sm:px-3.5 sm:py-2.5"
    >
      <div className="flex items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          {/* Cute Animated Piano Equalizer Bars */}
          <div
            className="flex h-5 items-end gap-[2.5px] shrink-0"
            aria-hidden="true"
          >
            {[0, 0.25, 0.12, 0.35].map((delay, i) => (
              <span
                key={i}
                className={`w-[3px] rounded-full bg-gradient-to-t from-purple-600 to-pink-400 ${
                  playerState.isPlaying ? 'animate-eq-bar h-4' : 'h-1.5 opacity-50'
                }`}
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-[#2e223d]">{currentTrack.title}</p>
            <p className="truncate text-[11px] text-[#7c5e99]">
              {currentTrack.subtitle} · {playerState.isPlaying ? 'Looping' : 'Paused'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <button
            type="button"
            onClick={() => pianoEngine.toggle()}
            aria-label={playerState.isPlaying ? 'Pause soft piano' : 'Play soft piano'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-[#4a2b6b] text-white transition-colors active:scale-95 hover:bg-[#3a1f56] sm:h-9 sm:w-9 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
          >
            {playerState.isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => pianoEngine.nextTrack()}
            aria-label="Next piano arrangement"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-[#4a2b6b] transition-colors active:scale-95 hover:bg-purple-100/70 sm:h-9 sm:w-9 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
          >
            <SkipForward className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => pianoEngine.toggleMute()}
            aria-label={playerState.isMuted ? 'Unmute piano' : 'Mute piano'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-[#4a2b6b] transition-colors active:scale-95 hover:bg-purple-100/70 sm:h-9 sm:w-9 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
          >
            {playerState.isMuted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Loop Progress Bar */}
      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-purple-100 sm:mt-2" aria-hidden="true">
        <div
          className="h-full rounded-full bg-gradient-to-r from-pink-400 via-purple-500 to-sky-400 transition-all duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </aside>
  );
}
