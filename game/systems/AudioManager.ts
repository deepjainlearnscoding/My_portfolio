class RetroAudioManager {
  private ctx: AudioContext | null = null;
  private muted = true;
  private musicTimer: number | null = null;
  private noteIndex = 0;

  // Gentle pentatonic retro progression (C major / A minor earthy vibe)
  private readonly melody = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 392.0];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (!muted) {
      this.ensureContext();
      this.startMusic();
    } else {
      this.stopMusic();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = "square",
    volume = 0.06,
    slideTo?: number
  ) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playStep() {
    this.playTone(130 + Math.random() * 25, 0.045, "triangle", 0.035, 95);
  }

  public playJump() {
    this.playTone(220, 0.14, "square", 0.045, 440);
  }

  public playLand() {
    this.playTone(120, 0.07, "triangle", 0.045, 70);
  }

  public playInteract() {
    this.playTone(440, 0.08, "square", 0.05, 587);
  }

  public playCollectible() {
    if (this.muted) return;
    this.playTone(523.25, 0.08, "square", 0.05);
    setTimeout(() => this.playTone(659.25, 0.09, "square", 0.05), 65);
    setTimeout(() => this.playTone(783.99, 0.15, "square", 0.05), 130);
  }

  public playCheckpoint() {
    if (this.muted) return;
    this.playTone(392.0, 0.09, "triangle", 0.055);
    setTimeout(() => this.playTone(523.25, 0.16, "triangle", 0.055), 90);
  }

  public playAchievement() {
    if (this.muted) return;
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.14, "square", 0.045), idx * 80);
    });
  }

  private startMusic() {
    if (typeof window === "undefined" || this.musicTimer !== null) return;
    this.musicTimer = window.setInterval(() => {
      if (this.muted) return;
      const freq = this.melody[this.noteIndex % this.melody.length];
      this.noteIndex++;
      this.playTone(freq * 0.5, 0.34, "triangle", 0.022);
    }, 520);
  }

  public stopMusic() {
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const audioManager = new RetroAudioManager();
