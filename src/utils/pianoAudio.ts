import { PIANO_TRACKS, PianoTrack, getStepDurationSeconds, midiToFreq } from './pianoTracks';

export interface PianoPlayerState {
  isPlaying: boolean;
  isMuted: boolean;
  trackId: string;
  currentStep: number;
  totalSteps: number;
  volume: number;
}

type Listener = (state: PianoPlayerState) => void;

class SoftPianoEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private timerId: number | null = null;
  private nextStepTime = 0;
  private currentStep = 0;
  private isPlaying = false;
  private isMuted = false;
  private volume = 0.65;
  private trackId = PIANO_TRACKS[0].id;
  private listeners = new Set<Listener>();

  private getActiveTrack(): PianoTrack {
    return PIANO_TRACKS.find((t) => t.id === this.trackId) ?? PIANO_TRACKS[0];
  }

  public getState(): PianoPlayerState {
    const track = this.getActiveTrack();
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      trackId: track.id,
      currentStep: this.currentStep,
      totalSteps: track.totalSteps,
      volume: this.volume,
    };
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    const snapshot = this.getState();
    this.listeners.forEach((fn) => fn(snapshot));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') {
      return null;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }
    if (!this.ctx) {
      this.ctx = new AudioCtx();

      const master = this.ctx.createGain();
      master.gain.value = this.isMuted ? 0 : this.volume;
      master.connect(this.ctx.destination);
      this.masterGain = master;

      // Warm stereo echo / studio room tail for felt piano feel
      const delayL = this.ctx.createDelay(1.0);
      delayL.delayTime.value = 0.28;
      const delayR = this.ctx.createDelay(1.0);
      delayR.delayTime.value = 0.42;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1350;

      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.24;

      const wet = this.ctx.createGain();
      wet.gain.value = 0.32;

      wet.connect(delayL);
      delayL.connect(filter);
      filter.connect(delayR);
      delayR.connect(feedback);
      feedback.connect(delayL);
      filter.connect(master);

      this.wetGain = wet;
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {
        // Autoplay restriction before user gesture; handled gracefully
      });
    }
    return this.ctx;
  }

  private triggerFeltPianoNote(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    durationSec: number,
    velocity: number
  ): void {
    if (!this.masterGain || !this.wetGain) {
      return;
    }

    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, startTime);
    filter.frequency.exponentialRampToValueAtTime(780, startTime + Math.max(0.4, durationSec));

    const oscFundamental = ctx.createOscillator();
    oscFundamental.type = 'sine';
    oscFundamental.frequency.setValueAtTime(freq, startTime);

    const oscWarm = ctx.createOscillator();
    oscWarm.type = 'triangle';
    oscWarm.frequency.setValueAtTime(freq, startTime);
    oscWarm.detune.setValueAtTime(2.5, startTime);

    const oscOvertone = ctx.createOscillator();
    oscOvertone.type = 'sine';
    oscOvertone.frequency.setValueAtTime(freq * 2, startTime);

    const warmGain = ctx.createGain();
    warmGain.gain.value = 0.24;

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.08;

    const peak = Math.max(0.03, Math.min(0.26, velocity * 0.22));
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peak, startTime + 0.022);
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.55, startTime + 0.28);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.65);

    oscFundamental.connect(filter);
    oscWarm.connect(warmGain);
    warmGain.connect(filter);
    oscOvertone.connect(overtoneGain);
    overtoneGain.connect(filter);

    filter.connect(noteGain);
    noteGain.connect(this.masterGain);
    noteGain.connect(this.wetGain);

    const stopAt = startTime + durationSec + 0.72;
    oscFundamental.start(startTime);
    oscWarm.start(startTime);
    oscOvertone.start(startTime);
    oscFundamental.stop(stopAt);
    oscWarm.stop(stopAt);
    oscOvertone.stop(stopAt);
  }

  private scheduleLoop = (): void => {
    if (!this.isPlaying || !this.ctx) {
      return;
    }

    const track = this.getActiveTrack();
    const stepDuration = getStepDurationSeconds(track.bpm, track.stepsPerBeat);
    const lookAhead = 0.22;

    while (this.nextStepTime < this.ctx.currentTime + lookAhead) {
      const stepToPlay = this.currentStep % track.totalSteps;
      const notesAtStep = track.notes.filter((n) => n.step === stepToPlay);

      for (const n of notesAtStep) {
        this.triggerFeltPianoNote(
          this.ctx,
          midiToFreq(n.midi),
          this.nextStepTime,
          n.durationSteps * stepDuration,
          n.velocity
        );
      }

      this.currentStep = (stepToPlay + 1) % track.totalSteps;
      this.nextStepTime += stepDuration;
      this.emit();
    }
  };

  public start(): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      this.isPlaying = true;
      this.emit();
      return;
    }

    if (this.isPlaying) {
      return;
    }

    this.isPlaying = true;
    this.nextStepTime = ctx.currentTime + 0.06;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
    }
    this.timerId = window.setInterval(this.scheduleLoop, 80);
    this.scheduleLoop();
    this.emit();
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.timerId !== null && typeof window !== 'undefined') {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.emit();
  }

  public toggle(): void {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.start();
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.04
      );
    }
    this.emit();
  }

  public toggleMute(): void {
    this.setMuted(!this.isMuted);
  }

  public setTrack(trackId: string): void {
    const found = PIANO_TRACKS.find((t) => t.id === trackId);
    if (!found) {
      return;
    }
    this.trackId = found.id;
    this.currentStep = 0;
    if (this.ctx) {
      this.nextStepTime = this.ctx.currentTime + 0.05;
    }
    this.emit();
  }

  private tapCycleIndex = 0;

  private playBellTone(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    durationSec: number,
    gainPeak: number,
    wave: OscillatorType = 'sine'
  ): void {
    if (!this.masterGain || !this.wetGain) {
      return;
    }
    const osc = ctx.createOscillator();
    const oscSparkle = ctx.createOscillator();
    const gain = ctx.createGain();
    const sparkleGain = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);

    oscSparkle.type = 'sine';
    oscSparkle.frequency.setValueAtTime(freq * 2, startTime);
    sparkleGain.gain.value = 0.16;

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    osc.connect(gain);
    oscSparkle.connect(sparkleGain);
    sparkleGain.connect(gain);

    gain.connect(this.masterGain);
    gain.connect(this.wetGain);

    osc.start(startTime);
    oscSparkle.start(startTime);
    osc.stop(startTime + durationSec + 0.03);
    oscSparkle.stop(startTime + durationSec + 0.03);
  }

  private withUnlockedContext(fn: (ctx: AudioContext) => void): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) {
      return;
    }
    if (ctx.state === 'running') {
      fn(ctx);
      return;
    }
    void ctx
      .resume()
      .then(() => {
        if (!this.isMuted && this.masterGain) {
          fn(ctx);
        }
      })
      .catch(() => {
        // Ignore browser audio block
      });
  }

  public playCutePopSound(): void {
    this.withUnlockedContext((ctx) => {
      // Gentle pastel pentatonic chime notes (D5, F#5, A5, B5, D6)
      const pentatonicMidi = [74, 78, 81, 83, 86];
      const midi = pentatonicMidi[this.tapCycleIndex % pentatonicMidi.length];
      this.tapCycleIndex += 1;
      const now = ctx.currentTime + 0.005;
      this.playBellTone(ctx, midiToFreq(midi), now, 0.24, 0.16, 'triangle');
    });
  }

  public playPlayfulDodgeSound(): void {
    this.withUnlockedContext((ctx) => {
      if (!this.masterGain || !this.wetGain) {
        return;
      }
      const now = ctx.currentTime + 0.005;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.085);
      osc.frequency.exponentialRampToValueAtTime(590, now + 0.17);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

      osc.connect(gain);
      gain.connect(this.masterGain);
      gain.connect(this.wetGain);

      osc.start(now);
      osc.stop(now + 0.24);
    });
  }

  public playHeartBurstSound(): void {
    this.withUnlockedContext((ctx) => {
      const now = ctx.currentTime + 0.005;
      // Sparkling ascending D major 9 arpeggio
      const notes = [74, 78, 81, 85, 88, 90];
      notes.forEach((midi, idx) => {
        this.playBellTone(
          ctx,
          midiToFreq(midi),
          now + idx * 0.055,
          0.42,
          0.14,
          idx % 2 === 0 ? 'sine' : 'triangle'
        );
      });
    });
  }

  public playYesCelebrationSound(): void {
    this.withUnlockedContext((ctx) => {
      const now = ctx.currentTime + 0.01;
      // Warm D major 7th chord bloom + sparkle cascade
      [62, 69, 73, 78].forEach((midi) => {
        this.triggerFeltPianoNote(ctx, midiToFreq(midi), now, 0.9, 0.85);
      });
      [74, 78, 81, 85, 90, 93].forEach((midi, idx) => {
        this.playBellTone(ctx, midiToFreq(midi), now + 0.08 + idx * 0.065, 0.5, 0.14, 'sine');
      });
    });
  }

  public playReplaySound(): void {
    this.withUnlockedContext((ctx) => {
      const now = ctx.currentTime + 0.005;
      this.playBellTone(ctx, midiToFreq(81), now, 0.22, 0.14, 'sine');
      this.playBellTone(ctx, midiToFreq(74), now + 0.08, 0.28, 0.14, 'sine');
    });
  }

  public nextTrack(): void {
    const idx = PIANO_TRACKS.findIndex((t) => t.id === this.trackId);
    const next = PIANO_TRACKS[(idx + 1) % PIANO_TRACKS.length];
    this.setTrack(next.id);
  }
}

export const pianoEngine = new SoftPianoEngine();
