import type { TierNumber } from '../data/belts';

class GameShowSoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private loopTimer: number | null = null;
  private currentTier: TierNumber = 1;
  private noteIndex: number = 0;
  private customRumbleAudio: HTMLAudioElement | null = null;

  private getContext(): AudioContext | null {
    if (this.isMuted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stopConveyorLoop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setCustomRumbleUrl(url: string | null) {
    if (url) {
      this.customRumbleAudio = new Audio(url);
    } else {
      this.customRumbleAudio = null;
    }
  }

  /**
   * Plays "LET'S GET READY TO RUMBLE!" with boxing ring bell, stadium organ chord, and announcer voice
   */
  public playLetsGetReadyToRumble(customPhrase?: string) {
    if (this.isMuted) return;

    if (this.customRumbleAudio) {
      this.customRumbleAudio.currentTime = 0;
      this.customRumbleAudio.play().catch(() => {});
      return;
    }

    const ctx = this.getContext();
    if (ctx) {
      const now = ctx.currentTime;

      // 1. Triple Boxing Ring Bell ("DING-DING-DING!")
      [0, 0.18, 0.36].forEach((offset) => {
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        overtone.type = 'sine';
        osc.frequency.setValueAtTime(1320, now + offset);
        overtone.frequency.setValueAtTime(2640, now + offset);

        gain.gain.setValueAtTime(0.32, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.45);

        osc.connect(gain);
        overtone.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + offset);
        overtone.start(now + offset);
        osc.stop(now + offset + 0.46);
        overtone.stop(now + offset + 0.46);
      });

      // 2. Dramatic Arena Brass Power Chord
      const chordFreqs = [220, 277.18, 329.63, 440, 554.37, 659.25];
      chordFreqs.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + 0.55);

        gain.gain.setValueAtTime(0.001, now + 0.55);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.65);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + 0.55);
        osc.stop(now + 2.45);
      });
    }

    // 3. Web Speech API Announcer Voice
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = customPhrase || "Let's get ready to rumble!";
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.88;
      utterance.pitch = 0.72;
      utterance.volume = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(
        (v) =>
          v.lang.startsWith('en') &&
          (v.name.toLowerCase().includes('male') ||
            v.name.toLowerCase().includes('david') ||
            v.name.toLowerCase().includes('daniel') ||
            v.name.toLowerCase().includes('george') ||
            v.name.toLowerCase().includes('guy'))
      );
      if (preferred) {
        utterance.voice = preferred;
      }

      setTimeout(() => {
        if (!this.isMuted) {
          window.speechSynthesis.speak(utterance);
        }
      }, 450);
    }
  }

  /**
   * Plays a cheerful retro TV Game Show conveyor belt melody that speeds up with each Tier
   */
  public startConveyorLoop(initialTier: TierNumber = 1) {
    this.stopConveyorLoop();
    this.currentTier = initialTier;
    this.noteIndex = 0;
    this.scheduleNextConveyorNote();
  }

  public setConveyorTier(tier: TierNumber) {
    if (this.currentTier !== tier) {
      this.currentTier = tier;
      this.playTierUpFanfare(tier);
    }
  }

  public stopConveyorLoop() {
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  private scheduleNextConveyorNote() {
    if (this.isMuted) return;

    // Bouncy 1970s game show conveyor melody
    const melody = [
      261.63, 329.63, 392.0, 523.25, 392.0, 329.63,
      293.66, 369.99, 440.0, 587.33, 440.0, 369.99,
      329.63, 392.0, 493.88, 659.25, 587.33, 493.88,
      523.25, 392.0, 329.63, 261.63, 392.0, 523.25,
    ];

    const pitchMultiplier =
      this.currentTier === 1 ? 1.0 : this.currentTier === 2 ? 1.06 : this.currentTier === 3 ? 1.12 : 1.2;

    const stepMs =
      this.currentTier === 1 ? 230 : this.currentTier === 2 ? 185 : this.currentTier === 3 ? 145 : 112;

    const ctx = this.getContext();
    if (ctx) {
      const freq = melody[this.noteIndex % melody.length] * pitchMultiplier;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = this.noteIndex % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + stepMs / 1000);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + stepMs / 1000 + 0.01);
    }

    this.noteIndex++;
    this.loopTimer = window.setTimeout(() => this.scheduleNextConveyorNote(), stepMs);
  }

  public playTierUpFanfare(tier: TierNumber) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const base = tier === 2 ? 440 : tier === 3 ? 523.25 : 659.25;
    [0, 0.09, 0.18].forEach((offset, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(base * (1 + i * 0.25), now + offset);
      gain.gain.setValueAtTime(0.12, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.24);
    });
  }

  public playCorrectDing() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.18, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.36);
    });
  }

  public playWrongBuzzer() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    [110, 116.54].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.56);
    });
  }

  public playVictoryFanfare() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const notes = [
      { f: 523.25, t: 0, d: 0.15 },
      { f: 523.25, t: 0.16, d: 0.15 },
      { f: 523.25, t: 0.32, d: 0.15 },
      { f: 659.25, t: 0.48, d: 0.4 },
      { f: 587.33, t: 0.9, d: 0.25 },
      { f: 659.25, t: 1.18, d: 0.25 },
      { f: 783.99, t: 1.45, d: 0.8 },
    ];

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.22, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.02);
    });
  }
}

export const soundEngine = new GameShowSoundEngine();
