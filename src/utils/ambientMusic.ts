import { WEDDING_CONFIG } from '../data/weddingConfig';

/**
 * Romantic Javanese Pelog-inspired procedural ambient harp/chime synthesizer
 * with optional HTML5 <audio> fallback when WEDDING_CONFIG.audioUrl is provided.
 */
class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private timerId: number | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private playing = false;
  private step = 0;

  // Warm Javanese Pelog-inspired scale in D major/pentatonic color (Hz)
  private readonly melodyNotes = [
    293.66, // D4
    329.63, // E4
    440.0, // A4
    493.88, // B4
    587.33, // D5
    523.25, // C5 (gentle pelog inflection)
    440.0, // A4
    392.0, // G4
    329.63, // E4
    293.66, // D4
    440.0, // A4
    587.33, // D5
    659.25, // E5
    587.33, // D5
    493.88, // B4
    440.0, // A4
  ];

  private readonly bassNotes = [146.83, 196.0, 220.0, 146.83];

  public isPlaying(): boolean {
    return this.playing;
  }

  public start(): void {
    if (this.playing) return;

    if (WEDDING_CONFIG.audioUrl) {
      if (!this.htmlAudio) {
        this.htmlAudio = new Audio(WEDDING_CONFIG.audioUrl);
        this.htmlAudio.loop = true;
        this.htmlAudio.volume = 0.55;
      }
      this.htmlAudio
        .play()
        .then(() => {
          this.playing = true;
        })
        .catch(() => {
          this.startSynth();
        });
      return;
    }

    this.startSynth();
  }

  private startSynth(): void {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);

        this.delayNode = this.ctx.createDelay(1.0);
        this.delayNode.delayTime.setValueAtTime(0.42, this.ctx.currentTime);

        const feedback = this.ctx.createGain();
        feedback.gain.setValueAtTime(0.32, this.ctx.currentTime);

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1600, this.ctx.currentTime);

        this.delayNode.connect(feedback);
        feedback.connect(filter);
        filter.connect(this.delayNode);
        this.delayNode.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      const now = this.ctx.currentTime;
      this.masterGain?.gain.cancelScheduledValues(now);
      this.masterGain?.gain.linearRampToValueAtTime(0.16, now + 1.2);

      this.playing = true;
      this.playNextNote();
      this.timerId = window.setInterval(() => {
        this.playNextNote();
      }, 950);
    } catch {
      this.playing = false;
    }
  }

  private playNextNote(): void {
    if (!this.ctx || !this.masterGain || !this.delayNode || !this.playing) return;

    const now = this.ctx.currentTime;
    const freq = this.melodyNotes[this.step % this.melodyNotes.length];

    // Harp / soft celesta chime
    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle warm harmonic overtone
    const overtone = this.ctx.createOscillator();
    const overtoneGain = this.ctx.createGain();
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(0.06, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.26, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);

    noteGain.connect(this.masterGain);
    noteGain.connect(this.delayNode);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 2.5);
    overtone.stop(now + 2.5);

    // Gentle warm bass pad every 4 notes
    if (this.step % 4 === 0) {
      const bassFreq = this.bassNotes[Math.floor(this.step / 4) % this.bassNotes.length];
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bassOsc.type = 'sine';
      bassOsc.frequency.setValueAtTime(bassFreq, now);

      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.linearRampToValueAtTime(0.18, now + 0.4);
      bassGain.gain.exponentialRampToValueAtTime(0.0008, now + 3.6);

      bassOsc.connect(bassGain);
      bassGain.connect(this.masterGain);
      bassOsc.start(now);
      bassOsc.stop(now + 3.7);
    }

    this.step += 1;
  }

  public pause(): void {
    this.playing = false;

    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }

    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
    }
  }

  public toggle(): boolean {
    if (this.playing) {
      this.pause();
    } else {
      this.start();
    }
    return this.playing;
  }
}

export const ambientMusic = new AmbientMusicEngine();
