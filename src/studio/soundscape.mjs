/**
 * Zero-dependency Web Audio reading-room soundscape synthesizer.
 * Generates gentle rain on eaves, subtle pen/paper foley, and warm reed chimes.
 */

export class ReadingRoomAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.rainGain = null;
    this.rainSource = null;
    this.rainTimer = null;
    this.isRainOn = false;
    this.volume = 0.45;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, Number(val)));
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  toggleRain(forceState) {
    const target = typeof forceState === 'boolean' ? forceState : !this.isRainOn;
    if (target) {
      this.startRain();
    } else {
      this.stopRain();
    }
    return this.isRainOn;
  }

  startRain() {
    const ctx = this.ensureContext();
    if (!ctx || this.isRainOn) return;

    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Filtered brown/pink rain bed
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.03 * white) / 1.03;
      data[i] = lastOut * 2.4;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 950;
    bandpass.Q.value = 0.55;

    const gain = ctx.createGain();
    gain.gain.value = 0.001;
    gain.gain.setTargetAtTime(0.18, ctx.currentTime, 0.6);

    src.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(this.master);
    src.start();

    this.rainSource = src;
    this.rainGain = gain;
    this.isRainOn = true;

    // Occasional soft droplet ping on eaves
    this.rainTimer = window.setInterval(() => {
      if (this.isRainOn && Math.random() < 0.55) {
        this.playDroplet();
      }
    }, 650);
  }

  stopRain() {
    if (!this.isRainOn || !this.ctx) return;
    if (this.rainTimer) {
      clearInterval(this.rainTimer);
      this.rainTimer = null;
    }
    const now = this.ctx.currentTime;
    if (this.rainGain) {
      this.rainGain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
    const src = this.rainSource;
    setTimeout(() => {
      try {
        src?.stop();
      } catch {
        // Ignore already stopped source
      }
    }, 400);
    this.rainSource = null;
    this.rainGain = null;
    this.isRainOn = false;
  }

  playDroplet() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const freq = 900 + Math.random() * 1400;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.45, now + 0.06);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.025, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  playPenStroke() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.18);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      const env = Math.sin((i / len) * Math.PI);
      ch[i] = (Math.random() * 2 - 1) * env * 0.35;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2400;
    filter.Q.value = 1.8;

    const gain = ctx.createGain();
    gain.gain.value = 0.22;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start(now);
  }

  playSealChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.0, 523.25]; // Warm C major pentatonic-ish bloom

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
      gain.gain.linearRampToValueAtTime(0.075 / (idx + 1), now + idx * 0.045 + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now + idx * 0.045);
      osc.stop(now + 1.7);
    });
  }
}
