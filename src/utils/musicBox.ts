// Gentle Web Audio API music-box synthesizer for "Selamat Ulang Tahun"

const MELODY_NOTES: Array<{ freq: number; duration: number }> = [
  // "Ha-ppy Birth-day to you" (G4 G4 A4 G4 C5 B4)
  { freq: 392.0, duration: 0.34 },
  { freq: 392.0, duration: 0.24 },
  { freq: 440.0, duration: 0.52 },
  { freq: 392.0, duration: 0.52 },
  { freq: 523.25, duration: 0.52 },
  { freq: 493.88, duration: 0.92 },
  // "Ha-ppy Birth-day to you" (G4 G4 A4 G4 D5 C5)
  { freq: 392.0, duration: 0.34 },
  { freq: 392.0, duration: 0.24 },
  { freq: 440.0, duration: 0.52 },
  { freq: 392.0, duration: 0.52 },
  { freq: 587.33, duration: 0.52 },
  { freq: 523.25, duration: 0.92 },
  // "Ha-ppy Birth-day dear Pu-tri" (G4 G4 G5 E5 C5 B4 A4)
  { freq: 392.0, duration: 0.34 },
  { freq: 392.0, duration: 0.24 },
  { freq: 783.99, duration: 0.52 },
  { freq: 659.25, duration: 0.52 },
  { freq: 523.25, duration: 0.52 },
  { freq: 493.88, duration: 0.52 },
  { freq: 440.0, duration: 0.92 },
  // "Ha-ppy Birth-day to you" (F5 F5 E5 C5 D5 C5)
  { freq: 698.46, duration: 0.34 },
  { freq: 698.46, duration: 0.24 },
  { freq: 659.25, duration: 0.52 },
  { freq: 523.25, duration: 0.52 },
  { freq: 587.33, duration: 0.52 },
  { freq: 523.25, duration: 1.15 },
];

class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private noteIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, volume = 0.08, decay = 1.15) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    overtoneGain.gain.setValueAtTime(0.0005, now);
    overtoneGain.gain.linearRampToValueAtTime(volume * 0.16, now + 0.015);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + decay * 0.45);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + decay + 0.05);
    overtone.stop(now + decay + 0.05);
  }

  public playSealChime() {
    this.playTone(523.25, 0.06, 0.9);
    window.setTimeout(() => this.playTone(659.25, 0.05, 1.0), 110);
    window.setTimeout(() => this.playTone(783.99, 0.05, 1.25), 220);
  }

  public playWishChime() {
    this.playTone(587.33, 0.06, 1.0);
    window.setTimeout(() => this.playTone(783.99, 0.055, 1.15), 140);
    window.setTimeout(() => this.playTone(1046.5, 0.05, 1.45), 280);
  }

  public start(onStop?: () => void) {
    if (this.isPlaying) return;
    this.ensureContext();
    this.isPlaying = true;
    this.noteIndex = 0;

    const scheduleNext = () => {
      if (!this.isPlaying) return;
      const note = MELODY_NOTES[this.noteIndex];
      this.playTone(note.freq, 0.075, Math.max(0.8, note.duration * 1.4));

      this.noteIndex = (this.noteIndex + 1) % MELODY_NOTES.length;
      if (this.noteIndex === 0) {
        // Pause softly before looping
        this.timerId = window.setTimeout(() => {
          if (this.isPlaying) scheduleNext();
        }, 1600);
        return;
      }

      this.timerId = window.setTimeout(scheduleNext, note.duration * 1000);
    };

    scheduleNext();

    // Ensure callback stays valid if caller unmounts
    if (onStop && !this.isPlaying) {
      onStop();
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public getPlaying() {
    return this.isPlaying;
  }
}

export const musicBox = new MusicBoxPlayer();
