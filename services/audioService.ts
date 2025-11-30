import { getFrequency } from '../constants';

class AudioService {
  private ctx: AudioContext | null = null;
  private gainNode: GainNode | null = null;

  constructor() {
    // Initialize on first user interaction to handle autoplay policies
  }

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.gainNode = this.ctx.createGain();
      this.gainNode.connect(this.ctx.destination);
      this.gainNode.gain.value = 0.3; // Master volume
    }
  }

  public playNote(note: string, duration: number = 0.5) {
    this.init();
    if (!this.ctx || !this.gainNode) return;

    const freq = getFrequency(note);
    if (freq <= 0) return;

    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'triangle'; // Softer than square/sawtooth
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    noteGain.connect(this.gainNode);
    osc.connect(noteGain);

    // Envelope
    const now = this.ctx.currentTime;
    noteGain.gain.setValueAtTime(0, now);
    noteGain.gain.linearRampToValueAtTime(1, now + 0.02); // Attack
    noteGain.gain.exponentialRampToValueAtTime(0.01, now + duration); // Decay/Release

    osc.start(now);
    osc.stop(now + duration + 0.1);
  }
}

export const audioService = new AudioService();