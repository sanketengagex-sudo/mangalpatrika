// Dual-Mode Wedding Audio Engine:
// 1) Plays user-uploaded MP3/M4A/WAV track from IndexedDB if present (with smooth fade)
// 2) Built-in Raga Yaman Instrumental Synthesizer with Continuous Tanpura Drone & Warm Temple Delay
import { loadCustomMusic } from './music-storage.js';

class PatrikaAudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.isPlaying = false;
    this.timerId = null;
    this.idx = 0;
    this.nextT = 0;

    // Raga Yaman Ratios (Sa, Re, Ga, Tivra Ma, Pa, Dha, Ni, Sa')
    this.R = [1, 9 / 8, 5 / 4, 45 / 32, 3 / 2, 27 / 16, 15 / 8, 2];
    this.STEP = 0.62;
    this.P = [0, 2, 4, 2, 3, 4, 5, 4, 2, null, 0, 2, 4, 7, 5, 4, 3, 2, 4, null, 3, 4, 5, 7, 5, 4, 3, 2, 1, 0, null, null];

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
        this.audioEl.volume = 0.68;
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

  buildSynth() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;

    // Warm Temple Echo Delay + Feedback
    const delay = this.ctx.createDelay();
    const fb = this.ctx.createGain();
    delay.delayTime.value = 0.4;
    fb.gain.value = 0.38;
    this.master.connect(this.ctx.destination);
    this.master.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(this.ctx.destination);

    // Continuous Soft Tanpura Drone (Sa 132Hz & Pa 198Hz)
    [132, 198].forEach((fr) => {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.value = fr;
      g.gain.value = 0.065;
      o.connect(g);
      g.connect(this.master);
      o.start();
    });
    this.nextT = this.ctx.currentTime + 0.1;
  }

  playNote(fr, t, d) {
    if (!this.ctx || !this.master) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const f = this.ctx.createBiquadFilter();
    o.type = 'triangle';
    o.frequency.value = fr;
    f.type = 'lowpass';
    f.frequency.value = 2400;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.22, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(f);
    f.connect(g);
    g.connect(this.master);
    o.start(t);
    o.stop(t + d + 0.05);
  }

  sched() {
    if (!this.ctx) return;
    while (this.nextT < this.ctx.currentTime + 0.4) {
      const k = this.P[this.idx++ % this.P.length];
      if (k != null) {
        this.playNote(264 * this.R[k], this.nextT, 1.85);
      }
      this.nextT += this.STEP;
    }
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
        // Fallback to Raga Yaman synth if custom playback blocked
      }
    }

    if (!this.ctx) this.buildSynth();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume().catch(() => {});
    }
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0.58, this.ctx.currentTime + 1.8);
    this.nextT = Math.max(this.nextT, this.ctx.currentTime + 0.1);
    clearInterval(this.timerId);
    this.timerId = setInterval(() => this.sched(), 150);
    this.sched();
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
    if (this.ctx && this.master) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.45);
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
