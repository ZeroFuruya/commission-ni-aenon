export interface PianoNoteEvent {
  step: number;
  midi: number;
  durationSteps: number;
  velocity: number;
}

export interface PianoTrack {
  id: string;
  title: string;
  subtitle: string;
  bpm: number;
  stepsPerBeat: number;
  totalSteps: number;
  notes: PianoNoteEvent[];
}

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function getStepDurationSeconds(bpm: number, stepsPerBeat: number): number {
  return 60 / bpm / stepsPerBeat;
}

export function getTrackLoopSeconds(track: PianoTrack): number {
  return track.totalSteps * getStepDurationSeconds(track.bpm, track.stepsPerBeat);
}

export const PIANO_TRACKS: PianoTrack[] = [
  {
    id: 'first-love-piano',
    title: 'First Love · Felt Piano',
    subtitle: 'Suga Piano Studio Loop',
    bpm: 68,
    stepsPerBeat: 2, // eighth notes
    totalSteps: 32, // 4 bars of 4/4
    notes: [
      // Bar 1: Fmaj7 (F3, C4, E4, A4) + tender melody
      { step: 0, midi: 53, durationSteps: 8, velocity: 0.42 },
      { step: 1, midi: 60, durationSteps: 6, velocity: 0.32 },
      { step: 2, midi: 64, durationSteps: 5, velocity: 0.34 },
      { step: 3, midi: 69, durationSteps: 4, velocity: 0.48 },
      { step: 4, midi: 72, durationSteps: 4, velocity: 0.54 },
      { step: 6, midi: 71, durationSteps: 3, velocity: 0.46 },

      // Bar 2: G6 (G3, D4, E4, B4)
      { step: 8, midi: 55, durationSteps: 8, velocity: 0.42 },
      { step: 9, midi: 62, durationSteps: 6, velocity: 0.32 },
      { step: 10, midi: 64, durationSteps: 5, velocity: 0.32 },
      { step: 11, midi: 71, durationSteps: 4, velocity: 0.48 },
      { step: 12, midi: 69, durationSteps: 3, velocity: 0.44 },
      { step: 14, midi: 67, durationSteps: 3, velocity: 0.46 },

      // Bar 3: Em7 (E3, B3, D4, G4)
      { step: 16, midi: 52, durationSteps: 8, velocity: 0.40 },
      { step: 17, midi: 59, durationSteps: 6, velocity: 0.30 },
      { step: 18, midi: 62, durationSteps: 5, velocity: 0.32 },
      { step: 19, midi: 67, durationSteps: 4, velocity: 0.45 },
      { step: 20, midi: 76, durationSteps: 4, velocity: 0.52 },
      { step: 22, midi: 74, durationSteps: 3, velocity: 0.45 },

      // Bar 4: Am7 (A3, E4, G4, C5)
      { step: 24, midi: 57, durationSteps: 8, velocity: 0.42 },
      { step: 25, midi: 64, durationSteps: 6, velocity: 0.32 },
      { step: 26, midi: 67, durationSteps: 5, velocity: 0.34 },
      { step: 27, midi: 72, durationSteps: 5, velocity: 0.50 },
      { step: 29, midi: 71, durationSteps: 2, velocity: 0.40 },
      { step: 30, midi: 69, durationSteps: 3, velocity: 0.44 },
    ],
  },
  {
    id: 'seesaw-waltz',
    title: 'Seesaw · Pastel Keys',
    subtitle: 'Love Yourself: Answer',
    bpm: 74,
    stepsPerBeat: 2,
    totalSteps: 32,
    notes: [
      // Bar 1: Cmaj7
      { step: 0, midi: 48, durationSteps: 8, velocity: 0.40 },
      { step: 1, midi: 60, durationSteps: 6, velocity: 0.32 },
      { step: 2, midi: 64, durationSteps: 6, velocity: 0.34 },
      { step: 3, midi: 67, durationSteps: 4, velocity: 0.42 },
      { step: 4, midi: 71, durationSteps: 4, velocity: 0.50 },
      { step: 6, midi: 72, durationSteps: 3, velocity: 0.48 },

      // Bar 2: Bm7
      { step: 8, midi: 47, durationSteps: 8, velocity: 0.38 },
      { step: 9, midi: 59, durationSteps: 6, velocity: 0.30 },
      { step: 10, midi: 62, durationSteps: 5, velocity: 0.32 },
      { step: 12, midi: 66, durationSteps: 4, velocity: 0.46 },
      { step: 14, midi: 69, durationSteps: 3, velocity: 0.44 },

      // Bar 3: Am7
      { step: 16, midi: 45, durationSteps: 8, velocity: 0.40 },
      { step: 17, midi: 57, durationSteps: 6, velocity: 0.32 },
      { step: 18, midi: 60, durationSteps: 5, velocity: 0.34 },
      { step: 20, midi: 64, durationSteps: 4, velocity: 0.46 },
      { step: 21, midi: 67, durationSteps: 3, velocity: 0.44 },
      { step: 22, midi: 72, durationSteps: 3, velocity: 0.50 },

      // Bar 4: Gmaj7
      { step: 24, midi: 43, durationSteps: 8, velocity: 0.40 },
      { step: 25, midi: 59, durationSteps: 6, velocity: 0.30 },
      { step: 26, midi: 62, durationSteps: 5, velocity: 0.32 },
      { step: 28, midi: 66, durationSteps: 4, velocity: 0.44 },
      { step: 30, midi: 67, durationSteps: 3, velocity: 0.42 },
    ],
  },
  {
    id: 'midnight-lullaby',
    title: 'Answer · Midnight Lullaby',
    subtitle: 'Soft Acoustic Ballad',
    bpm: 62,
    stepsPerBeat: 2,
    totalSteps: 32,
    notes: [
      // Bar 1: Bbmaj7
      { step: 0, midi: 46, durationSteps: 8, velocity: 0.42 },
      { step: 1, midi: 58, durationSteps: 6, velocity: 0.30 },
      { step: 2, midi: 62, durationSteps: 5, velocity: 0.34 },
      { step: 4, midi: 69, durationSteps: 4, velocity: 0.50 },
      { step: 6, midi: 67, durationSteps: 3, velocity: 0.44 },

      // Bar 2: C6
      { step: 8, midi: 48, durationSteps: 8, velocity: 0.42 },
      { step: 9, midi: 60, durationSteps: 6, velocity: 0.30 },
      { step: 10, midi: 64, durationSteps: 5, velocity: 0.34 },
      { step: 12, midi: 69, durationSteps: 4, velocity: 0.48 },
      { step: 14, midi: 72, durationSteps: 3, velocity: 0.52 },

      // Bar 3: Am7
      { step: 16, midi: 45, durationSteps: 8, velocity: 0.40 },
      { step: 17, midi: 57, durationSteps: 6, velocity: 0.30 },
      { step: 18, midi: 64, durationSteps: 5, velocity: 0.34 },
      { step: 20, midi: 67, durationSteps: 4, velocity: 0.48 },
      { step: 22, midi: 65, durationSteps: 3, velocity: 0.44 },

      // Bar 4: Dm9
      { step: 24, midi: 50, durationSteps: 8, velocity: 0.42 },
      { step: 25, midi: 57, durationSteps: 6, velocity: 0.30 },
      { step: 26, midi: 64, durationSteps: 5, velocity: 0.34 },
      { step: 28, midi: 65, durationSteps: 4, velocity: 0.46 },
      { step: 30, midi: 69, durationSteps: 3, velocity: 0.44 },
    ],
  },
];
