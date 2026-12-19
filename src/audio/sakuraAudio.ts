export type SoundMood = 'koto' | 'furin';

class SakuraSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private isPlaying = false;
  private volume = 0.42;
  private mood: SoundMood = 'koto';
  private stepTimer: number | null = null;
  private stepIndex = 0;

  // Hirajoshi pentatonic frequencies across calm octaves (D4, E4, F4, A4, Bb4, D5, E5, F5, A5)
  private readonly kotoScale = [293.66, 329.63, 349.23, 440.0, 466.16, 587.33, 659.25, 698.46, 880.0];
  private readonly kotoPattern = [0, 3, 4, 5, 3, 1, 2, 5, 6, 4, 3, 0, 2, 4, 7, 5];

  // Insen/Miyako-bushi twilight chime pitches
  private readonly furinScale = [523.25, 587.33, 698.46, 783.99, 932.33, 1046.5, 1174.66];
  private readonly furinPattern = [0, 2, 4, 1, 3, 5, 2, 4, 6, 3, 1, 2];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.45;

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = 2200;
      this.filterNode.Q.value = 0.7;

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.scheduleNextNote();
    return true;
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.start();
  }

  public setVolume(nextVol: number): void {
    this.volume = Math.max(0, Math.min(1, nextVol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.45, this.ctx.currentTime, 0.08);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public setMood(mood: SoundMood): void {
    this.mood = mood;
    this.stepIndex = 0;
  }

  public getMood(): SoundMood {
    return this.mood;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  private scheduleNextNote(): void {
    if (!this.isPlaying || !this.ctx || !this.filterNode) return;

    if (this.mood === 'koto') {
      const idx = this.kotoPattern[this.stepIndex % this.kotoPattern.length];
      const freq = this.kotoScale[idx];
      this.playKotoPluck(freq, 0.24);

      // Occasional quiet octave bass drone every 4 notes
      if (this.stepIndex % 4 === 0) {
        this.playWarmDrone(146.83, 2.8, 0.09);
      }
      this.stepIndex++;
      const jitter = Math.random() * 140;
      this.stepTimer = window.setTimeout(() => this.scheduleNextNote(), 780 + jitter);
    } else {
      const idx = this.furinPattern[this.stepIndex % this.furinPattern.length];
      const freq = this.furinScale[idx];
      this.playFurinChime(freq, 0.16);
      if (this.stepIndex % 5 === 0) {
        this.playWarmDrone(196.0, 3.4, 0.07);
      }
      this.stepIndex++;
      const jitter = Math.random() * 340;
      this.stepTimer = window.setTimeout(() => this.scheduleNextNote(), 1050 + jitter);
    }
  }

  private playKotoPluck(freq: number, peakGain: number): void {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const pluckGain = this.ctx.createGain();
    const stringFilter = this.ctx.createBiquadFilter();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    // Subtle koto pitch-bend settle on attack
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2.002, now);
    osc2.frequency.exponentialRampToValueAtTime(freq * 2, now + 0.12);

    stringFilter.type = 'lowpass';
    stringFilter.frequency.setValueAtTime(3400, now);
    stringFilter.frequency.exponentialRampToValueAtTime(620, now + 2.2);

    pluckGain.gain.setValueAtTime(0.0001, now);
    pluckGain.gain.linearRampToValueAtTime(peakGain, now + 0.014);
    pluckGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.25;

    osc1.connect(stringFilter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(stringFilter);
    stringFilter.connect(pluckGain);
    pluckGain.connect(this.filterNode);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.8);
    osc2.stop(now + 2.8);
  }

  private playFurinChime(freq: number, peakGain: number): void {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;

    const fundamental = this.ctx.createOscillator();
    const shimmer = this.ctx.createOscillator();
    const chimeGain = this.ctx.createGain();
    const shimmerGain = this.ctx.createGain();

    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(freq, now);

    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(freq * 2.756, now); // glass chime partial
    shimmerGain.gain.value = 0.14;

    chimeGain.gain.setValueAtTime(0.0001, now);
    chimeGain.gain.linearRampToValueAtTime(peakGain, now + 0.018);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

    fundamental.connect(chimeGain);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(chimeGain);
    chimeGain.connect(this.filterNode);

    fundamental.start(now);
    shimmer.start(now);
    fundamental.stop(now + 3.5);
    shimmer.stop(now + 3.5);
  }

  private playWarmDrone(freq: number, duration: number, peakGain: number): void {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.9);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.filterNode);
    osc.start(now);
    osc.stop(now + duration + 0.1);
  }
}

export const sakuraAudio = new SakuraSoundEngine();
