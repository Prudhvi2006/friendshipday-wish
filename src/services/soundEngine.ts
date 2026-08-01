// Procedural Web Audio API sound engine for cinematic emotional audio
class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.7;
  private activeMusicInterval: number | null = null;
  private currentSceneMusic: string = 'none';

  private init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public getMuted() {
    return this.isMuted;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  public getVolume() {
    return this.volume;
  }

  // Play a soft piano note
  public playPianoNote(freq: number, duration: number = 2.5, gainMultiplier: number = 0.3) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Sine + lowpass filter gives a warm piano-like tone
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      // Add slight overtone
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, now);
      filter.frequency.exponentialRampToValueAtTime(200, now + duration);

      const masterVol = this.volume * gainMultiplier;

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.4 * masterVol, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      gain2.gain.setValueAtTime(0, now);
      gain2.gain.linearRampToValueAtTime(0.08 * masterVol, now + 0.05);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.8);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + duration);
      osc2.stop(now + duration);
    } catch (e) {
      // Ignore audio errors on unclicked state
    }
  }

  // Heartbeat sound effect
  public playHeartbeat() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const playThump = (time: number, freq: number) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);
        osc.frequency.exponentialRampToValueAtTime(30, time + 0.18);

        gain.gain.setValueAtTime(0.5 * this.volume, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.2);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(time);
        osc.stop(time + 0.25);
      };

      playThump(now, 80);
      playThump(now + 0.15, 65);
    } catch (e) {}
  }

  // Glass click / Keypad sound
  public playClick() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);

      gain.gain.setValueAtTime(0.15 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.06);
    } catch (e) {}
  }

  // Wrong passcode error shake
  public playError() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.setValueAtTime(110, now + 0.1);

      gain.gain.setValueAtTime(0.2 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {}
  }

  // Magic Sparkle / Chime
  public playChime() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5 E5 G5 C6 E6
      notes.forEach((freq, idx) => {
        setTimeout(() => {
          this.playPianoNote(freq, 1.8, 0.2);
        }, idx * 70);
      });
    } catch (e) {}
  }

  // Wax seal cracking sound
  public playWaxSealCrack() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.15;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1500, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.3 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      whiteNoise.start(now);

      // Followed by a warm chime
      setTimeout(() => {
        this.playChime();
      }, 100);
    } catch (e) {}
  }

  // Start continuous ambient piano melody for specific scene
  public startBackgroundMusic(scene: 'opening' | 'journey' | 'questionnaire' | 'certificate') {
    if (this.currentSceneMusic === scene) return;
    this.currentSceneMusic = scene;

    if (this.activeMusicInterval) {
      clearInterval(this.activeMusicInterval);
      this.activeMusicInterval = null;
    }

    // Melodies for different moods
    const pianoFrequencies: Record<string, number[]> = {
      opening: [261.63, 329.63, 392.00, 523.25, 440.00, 349.23, 392.00, 329.63], // C, E, G, C5, A, F, G, E
      journey: [293.66, 349.23, 440.00, 587.33, 523.25, 392.00, 440.00, 349.23], // D, F, A, D5, C5, G, A, F
      questionnaire: [329.63, 392.00, 493.88, 659.25, 587.33, 440.00, 493.88, 392.00], // E, G, B, E5, D5, A, B, G
      certificate: [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 659.25, 523.25], // Glorious C major
    };

    const notes = pianoFrequencies[scene] || pianoFrequencies.opening;
    let noteIdx = 0;

    const playStep = () => {
      if (this.isMuted) return;
      const freq = notes[noteIdx % notes.length];
      this.playPianoNote(freq, 3.5, 0.22);
      
      // Occasionally add a soft secondary harmony note
      if (noteIdx % 3 === 0) {
        setTimeout(() => {
          this.playPianoNote(freq * 1.5, 3.0, 0.12);
        }, 300);
      }
      noteIdx++;
    };

    playStep();
    this.activeMusicInterval = window.setInterval(playStep, 2200);
  }

  public stopMusic() {
    if (this.activeMusicInterval) {
      clearInterval(this.activeMusicInterval);
      this.activeMusicInterval = null;
    }
    this.currentSceneMusic = 'none';
  }
}

export const soundEngine = new SoundEngine();
