// Web Audio API pure synthesizer sound effects (zero external files required)

class SoundFX {
  private ctx: AudioContext | null = null;
  public soundEnabled: boolean = true;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playBeep(frequency = 440, duration = 0.08, type: OscillatorType = 'sine') {
    if (!this.soundEnabled) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Audio context might be restricted before user interaction
    }
  }

  playLike() {
    this.playBeep(587.33, 0.06, 'triangle'); // D5
    setTimeout(() => this.playBeep(880, 0.12, 'sine'), 50); // A5
  }

  playSave() {
    this.playBeep(523.25, 0.08, 'sine'); // C5
    setTimeout(() => this.playBeep(659.25, 0.14, 'triangle'), 60); // E5
  }

  playWatch() {
    this.playBeep(440, 0.05, 'sine');
    setTimeout(() => this.playBeep(660, 0.08, 'sine'), 60);
    setTimeout(() => this.playBeep(880, 0.15, 'triangle'), 120);
  }

  playTrapTriggered() {
    this.playBeep(330, 0.1, 'sawtooth');
    setTimeout(() => this.playBeep(440, 0.1, 'triangle'), 80);
    setTimeout(() => this.playBeep(660, 0.15, 'sine'), 160);
    setTimeout(() => this.playBeep(990, 0.25, 'sine'), 240);
  }
}

export const soundEffects = new SoundFX();
