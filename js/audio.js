// Dual-Mode Wedding Audio Engine:
// 1) Plays user-uploaded MP3/M4A/WAV track from IndexedDB if present
// 2) Falls back to gentle Web Audio Indian pentatonic chime synthesizer
import { loadCustomMusic } from './music-storage.js';

class PatrikaAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timerId = null;
    this.step = 0;
    this.scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
    this.melodyPattern = [0, 2, 4, 5, 4, 2, 3, 1, 0, 4, 6, 5, 4, 2, 1, 0];

    this.audioEl = null;
    this.customObjectUrl = null;
    this.customFileName = '';
  }

  async syncCustomTrack() {
    const record = await loadCustomMusic();
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
      this.customObjectUrl = null;
    }
    if (record && record.buffer) {
      const blob = new Blob([record.buffer], { type: record.type || 'audio/mpeg' });
      this.customObjectUrl = URL.createObjectURL(blob);
      this.customFileName = record.name || 'Custom Wedding Music';
      if (!this.audioEl) {
        this.audioEl = new Audio();
        this.audioEl.loop = true;
        this.audioEl.volume = 0.65;
      }
      this.audioEl.src = this.customObjectUrl;
    } else {
      this.customFileName = '';
      if (this.audioEl) {
        this.audioEl.pause();
        this.audioEl.src = '';
      }
    }
    return this.customFileName;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playNote(freq, duration = 1.6, volume = 0.045) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.18;

    osc.connect(gain);
    osc2.connect(subGain);
    subGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  async start() {
    if (this.isPlaying) return;
    await this.syncCustomTrack();
    this.isPlaying = true;

    if (this.audioEl && this.customObjectUrl) {
      try {
        await this.audioEl.play();
        return;
      } catch {
        // Fallback to synth if browser blocks autoplay
      }
    }

    this.ensureContext();
    if (!this.ctx) return;
    this.playDrone();
    this.tick();
    this.timerId = setInterval(() => this.tick(), 920);
  }

  playDrone() {
    if (!this.ctx) return;
    this.playNote(130.81, 3.6, 0.03);
    setTimeout(() => {
      if (this.isPlaying) this.playNote(196.00, 3.2, 0.022);
    }, 320);
  }

  tick() {
    if (!this.isPlaying) return;
    const idx = this.melodyPattern[this.step % this.melodyPattern.length];
    const freq = this.scale[idx];
    this.playNote(freq, 1.8, 0.038);
    if (this.step % 8 === 0) {
      this.playDrone();
    }
    this.step += 1;
  }

  stop() {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  async toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      await this.start();
    }
    return this.isPlaying;
  }
}

export const patrikaAudio = new PatrikaAudioEngine();
