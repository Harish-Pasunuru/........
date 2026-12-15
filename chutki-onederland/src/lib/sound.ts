/* =============================================================================
 * lib/sound.ts — quiet ORIGINAL synthesized chimes (Web Audio API).
 * No audio files, no copyrighted music, no autoplay.
 * Sound is OFF by default and only plays after an explicit adult interaction.
 * ========================================================================== */

export type SoundName =
  | 'chime'
  | 'sparkle'
  | 'pop'
  | 'bell'
  | 'celebrate'
  | 'whoosh'
  | 'pluck'
  | 'heart'
  | 'characterTap'
  | 'buttonPress'
  | 'transition'
  | 'balloonPop'
  | 'bubblePop'
  | 'rainbow'
  | 'ropePull'
  | 'giftOpen'
  | 'butterfly'
  | 'teddy'
  | 'cakeDecor'
  | 'candle'
  | 'finale'
  | 'twinkle'
  | 'flutter'
  | 'bloom'
  | 'boing'
  | 'ding'
  | 'swoosh';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private musicTimer: number | null = null;
  private musicStep = 0;
  private musicEnabled = false;
  private activeSources = new Set<AudioScheduledSourceNode>();
  private musicSources = new Set<AudioScheduledSourceNode>();
  enabled = false;
  volume = 0.22;
  musicVolume = 0.22;

  /** Must be called from a user gesture. Safe to call repeatedly. */
  private ensure(): AudioContext | null {
    try {
      if (!this.ctx) {
        const Ctor: typeof AudioContext | undefined =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return null;
        this.ctx = new Ctor();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.volume;
        this.master.connect(this.ctx.destination);
        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = 0.0001;
        this.musicGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return this.ctx;
    } catch {
      return null;
    }
  }

  setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.master) this.master.gain.value = this.volume;
  }

  setMusicVolume(v: number): void {
    this.musicVolume = Math.max(0, Math.min(0.32, v));
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
    this.musicGain.gain.linearRampToValueAtTime(this.musicVolume, now + 0.12);
  }

  /** Enable after an explicit user gesture. Plays a tiny confirmation chime. */
  enable(): void {
    this.enabled = true;
    this.play('chime');
  }

  disable(): void {
    this.enabled = false;
    this.stopMusic();
    this.stopAll();
  }

  stopAll(): void {
    const now = this.ctx?.currentTime ?? 0;
    this.activeSources.forEach((source) => {
      try {
        source.stop(now);
      } catch {
        /* source may already have ended */
      }
    });
    this.activeSources.clear();
  }

  startMusic(): void {
    if (this.musicEnabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.musicGain) return;
    this.musicEnabled = true;
    const begin = () => {
      if (!this.musicEnabled || !this.ctx || !this.musicGain) return;
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setValueAtTime(Math.max(0.0001, this.musicGain.gain.value), now);
      this.musicGain.gain.linearRampToValueAtTime(this.musicVolume, now + 1.2);
      const tick = () => {
        if (!this.musicEnabled || !this.ctx || !this.musicGain) return;
        const index = this.musicStep % melody.length;
        const at = this.ctx.currentTime;
        this.musicNote(this.ctx, at, melody[index], durations[index], 0.12, 'triangle');
        if (index % 6 === 0) {
          this.musicNote(this.ctx, at, bass[Math.floor(index / 6) % bass.length], 1.45, 0.07, 'sine');
          this.musicBell(this.ctx, at + 0.08, melody[index] * 2);
        }
        if (index === 0 || index === 12) {
          this.musicNote(this.ctx, at, melody[index] / 2, 1.7, 0.045, 'sine');
        }
        this.musicStep += 1;
      };
      tick();
      this.musicTimer = window.setInterval(tick, 410);
    };
    const melody = [
      392, 392, 440, 392, 523.25, 493.88,
      392, 392, 440, 392, 587.33, 523.25,
      392, 392, 783.99, 659.25, 523.25, 493.88, 440,
      698.46, 698.46, 659.25, 523.25, 587.33, 523.25,
    ];
    const durations = [
      0.34, 0.34, 0.68, 0.68, 0.68, 1.36,
      0.34, 0.34, 0.68, 0.68, 0.68, 1.36,
      0.34, 0.34, 0.68, 0.68, 0.68, 0.68, 1.36,
      0.34, 0.34, 0.68, 0.68, 0.68, 1.36,
    ];
    const bass = [130.81, 130.81, 146.83, 146.83, 164.81, 164.81, 146.83, 146.83];
    if (ctx.state === 'suspended') void ctx.resume().then(begin).catch(() => undefined);
    else begin();
  }

  stopMusic(reset = false): void {
    this.musicEnabled = false;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    const now = this.ctx?.currentTime ?? 0;
    this.musicSources.forEach((source) => {
      try {
        source.stop(now);
      } catch {
        /* source may already have ended */
      }
    });
    this.musicSources.clear();
    if (reset) this.musicStep = 0;
    if (!this.ctx || !this.musicGain) return;
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setValueAtTime(Math.max(0.0001, this.musicGain.gain.value), now);
    this.musicGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
  }

  play(name: SoundName): void {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const now = ctx.currentTime;
    switch (name) {
      case 'chime':
        this.note(ctx, now, 523.25, 'triangle', 0.5, 0.35);
        this.note(ctx, now + 0.12, 659.25, 'triangle', 0.45, 0.3);
        this.note(ctx, now + 0.24, 783.99, 'triangle', 0.4, 0.45);
        break;
      case 'sparkle': {
        const n = ctx.createOscillator();
        const g = ctx.createGain();
        n.type = 'sine';
        n.frequency.setValueAtTime(900, now);
        n.frequency.exponentialRampToValueAtTime(1700, now + 0.18);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        n.connect(g).connect(this.master);
        this.activeSources.add(n);
        n.addEventListener('ended', () => this.activeSources.delete(n), { once: true });
        n.start(now);
        n.stop(now + 0.25);
        this.noise(ctx, now, 0.18, 2400, 0.06);
        break;
      }
      case 'pop': {
        const n = ctx.createOscillator();
        const g = ctx.createGain();
        n.type = 'sine';
        n.frequency.setValueAtTime(420, now);
        n.frequency.exponentialRampToValueAtTime(160, now + 0.07);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        n.connect(g).connect(this.master);
        this.activeSources.add(n);
        n.addEventListener('ended', () => this.activeSources.delete(n), { once: true });
        n.start(now);
        n.stop(now + 0.1);
        break;
      }
      case 'bell': {
        this.note(ctx, now, 880, 'sine', 0.3, 1.1);
        this.note(ctx, now, 1318.5, 'sine', 0.12, 1.0);
        this.note(ctx, now + 0.02, 659.25, 'sine', 0.12, 1.2);
        break;
      }
      case 'celebrate': {
        const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
        notes.forEach((f, i) => this.note(ctx, now + i * 0.13, f, 'triangle', 0.32, 0.4));
        break;
      }
      case 'whoosh': {
        this.noise(ctx, now, 0.35, 900, 0.1);
        break;
      }
      case 'pluck': {
        this.note(ctx, now, 392, 'triangle', 0.3, 0.35);
        this.note(ctx, now + 0.06, 523.25, 'triangle', 0.22, 0.3);
        break;
      }
      case 'heart': {
        this.note(ctx, now, 659.25, 'sine', 0.28, 0.5);
        this.note(ctx, now + 0.12, 880, 'sine', 0.2, 0.5);
        break;
      }
      case 'characterTap':
        this.note(ctx, now, 523.25, 'triangle', 0.18, 0.34);
        this.note(ctx, now + 0.08, 783.99, 'sine', 0.14, 0.42);
        break;
      case 'buttonPress':
        this.note(ctx, now, 392, 'sine', 0.12, 0.16);
        break;
      case 'transition':
        this.note(ctx, now, 329.63, 'triangle', 0.16, 0.32);
        this.note(ctx, now + 0.12, 523.25, 'triangle', 0.13, 0.38);
        break;
      case 'balloonPop':
        this.note(ctx, now, 620, 'sine', 0.24, 0.09);
        this.note(ctx, now + 0.03, 260, 'triangle', 0.16, 0.12);
        break;
      case 'bubblePop':
        this.note(ctx, now, 880, 'sine', 0.14, 0.12);
        this.note(ctx, now + 0.04, 1320, 'sine', 0.1, 0.16);
        break;
      case 'rainbow':
        [392, 523.25, 659.25, 783.99].forEach((f, i) => this.note(ctx, now + i * 0.09, f, 'triangle', 0.16, 0.34));
        break;
      case 'ropePull':
        this.noise(ctx, now, 0.28, 540, 0.07);
        this.note(ctx, now, 196, 'triangle', 0.11, 0.28);
        break;
      case 'giftOpen':
        this.note(ctx, now, 523.25, 'triangle', 0.18, 0.28);
        this.note(ctx, now + 0.1, 659.25, 'triangle', 0.17, 0.3);
        this.note(ctx, now + 0.2, 1046.5, 'sine', 0.15, 0.42);
        break;
      case 'butterfly':
        this.note(ctx, now, 740, 'sine', 0.09, 0.16);
        this.note(ctx, now + 0.08, 980, 'sine', 0.08, 0.18);
        break;
      case 'teddy':
        this.note(ctx, now, 440, 'triangle', 0.16, 0.28);
        this.note(ctx, now + 0.11, 554.37, 'triangle', 0.14, 0.32);
        break;
      case 'cakeDecor':
        this.note(ctx, now, 587.33, 'sine', 0.13, 0.23);
        break;
      case 'candle':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.note(ctx, now + i * 0.11, f, 'triangle', 0.17, 0.45));
        break;
      case 'finale':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
          this.note(ctx, now + i * 0.14, f, 'triangle', 0.18, 0.55),
        );
        break;
      case 'twinkle':
        this.note(ctx, now, 1046.5, 'sine', 0.18, 0.16);
        this.note(ctx, now + 0.09, 1318.5, 'sine', 0.16, 0.16);
        this.note(ctx, now + 0.18, 1568, 'sine', 0.14, 0.28);
        break;
      case 'flutter':
        this.note(ctx, now, 1200, 'sine', 0.09, 0.07);
        this.note(ctx, now + 0.1, 1500, 'sine', 0.08, 0.07);
        this.note(ctx, now + 0.2, 1250, 'sine', 0.07, 0.07);
        this.noise(ctx, now, 0.24, 3200, 0.03);
        break;
      case 'bloom':
        this.note(ctx, now, 440, 'triangle', 0.17, 0.46);
        this.note(ctx, now + 0.14, 554.37, 'triangle', 0.15, 0.48);
        this.note(ctx, now + 0.28, 659.25, 'triangle', 0.15, 0.56);
        break;
      case 'boing': {
        const n = ctx.createOscillator();
        const g = ctx.createGain();
        n.type = 'sine';
        n.frequency.setValueAtTime(300, now);
        n.frequency.linearRampToValueAtTime(220, now + 0.09);
        n.frequency.linearRampToValueAtTime(360, now + 0.2);
        g.gain.setValueAtTime(0.19, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
        n.connect(g).connect(this.master);
        this.activeSources.add(n);
        n.addEventListener('ended', () => this.activeSources.delete(n), { once: true });
        n.start(now);
        n.stop(now + 0.28);
        break;
      }
      case 'ding':
        this.note(ctx, now, 1046.5, 'sine', 0.17, 0.42);
        this.note(ctx, now, 1568, 'sine', 0.06, 0.32);
        break;
      case 'swoosh': {
        const n = ctx.createOscillator();
        const g = ctx.createGain();
        n.type = 'triangle';
        n.frequency.setValueAtTime(330, now);
        n.frequency.exponentialRampToValueAtTime(523, now + 0.28);
        g.gain.setValueAtTime(0.14, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
        n.connect(g).connect(this.master);
        this.activeSources.add(n);
        n.addEventListener('ended', () => this.activeSources.delete(n), { once: true });
        n.start(now);
        n.stop(now + 0.34);
        this.noise(ctx, now, 0.3, 1400, 0.04);
        break;
      }
    }
  }

  private musicNote(
    ctx: AudioContext,
    at: number,
    freq: number,
    dur: number,
    gain: number,
    type: OscillatorType = 'sine',
  ): void {
    if (!this.musicGain) return;
    const n = ctx.createOscillator();
    const g = ctx.createGain();
    n.type = type;
    n.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    n.connect(g).connect(this.musicGain);
    this.musicSources.add(n);
    n.addEventListener('ended', () => this.musicSources.delete(n), { once: true });
    n.start(at);
    n.stop(at + dur + 0.05);
  }

  private musicBell(ctx: AudioContext, at: number, freq: number): void {
    this.musicNote(ctx, at, freq, 0.72, 0.04, 'sine');
    this.musicNote(ctx, at, freq * 1.5, 0.58, 0.025, 'sine');
  }

  private note(
    ctx: AudioContext,
    at: number,
    freq: number,
    type: OscillatorType,
    gain: number,
    dur: number,
  ): void {
    if (!this.master) return;
    const n = ctx.createOscillator();
    const g = ctx.createGain();
    n.type = type;
    n.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    n.connect(g).connect(this.master);
    this.activeSources.add(n);
    n.addEventListener('ended', () => this.activeSources.delete(n), { once: true });
    n.start(at);
    n.stop(at + dur + 0.05);
  }

  private noise(ctx: AudioContext, at: number, dur: number, freq: number, gain: number): void {
    if (!this.master) return;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    src.connect(filter).connect(g).connect(this.master);
    this.activeSources.add(src);
    src.addEventListener('ended', () => this.activeSources.delete(src), { once: true });
    src.start(at);
    src.stop(at + dur + 0.02);
  }
}

export const soundEngine = new SoundEngine();
