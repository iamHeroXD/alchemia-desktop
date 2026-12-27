class LabAudio {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
    this.waterSource = null;
    this.waterGain = null;
    this.hums = {};
    this.muted = false;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted && this.waterGain && this.ctx) {
      this.waterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.05);
    }
    if (this.muted && this.ctx) {
      for (const h of Object.values(this.hums)) {
        h.gain?.gain?.setTargetAtTime(0.0001, this.ctx.currentTime, 0.05);
      }
    }
    return this.muted;
  }

  setHumLoop(key, active, freq = 220, filterType = 'lowpass', gainVal = 0.03) {
    if (this.muted) active = false;
    if (active) {
      const ctx = this.ensure();
      if (!ctx || !this.noiseBuffer) return;
      if (!this.hums[key]) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;
        const flt = ctx.createBiquadFilter();
        flt.type = filterType;
        flt.frequency.value = freq;
        if (filterType === 'bandpass') flt.Q.value = 1.4;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, ctx.currentTime);
        src.connect(flt);
        flt.connect(g);
        g.connect(ctx.destination);
        src.start();
        this.hums[key] = { src, gain: g };
      }
      this.hums[key].gain.gain.setTargetAtTime(gainVal, ctx.currentTime, 0.12);
    } else if (this.hums[key] && this.ctx) {
      const entry = this.hums[key];
      delete this.hums[key];
      entry.gain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.1);
      setTimeout(() => {
        try { entry.src?.stop(); } catch {}
        try { entry.gain?.disconnect(); } catch {}
      }, 280);
    }
  }

  ensure() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      const length = this.ctx.sampleRate * 1.5;
      const buf = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  playGlassClink(pitch = 1.0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(2100 * pitch, now);
    osc2.frequency.setValueAtTime(3680 * pitch, now);
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.14);
    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 0.15);
    osc2.stop(now + 0.15);
  }

  playPour() {
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(1280, now + 0.36);
    filter.Q.value = 3.5;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.4);
  }

  playIgnite() {
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.35);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.38);
  }

  playExplosion(power = 1.0) {
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    // Sub-bass punch
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.45);
    oscGain.gain.setValueAtTime(0.28 * power, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.52);

    // Crackle noise burst
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(2400, now);
    lp.frequency.exponentialRampToValueAtTime(280, now + 0.65);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.22 * power, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
    src.connect(lp);
    lp.connect(nGain);
    nGain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.7);
  }

  playFizz() {
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 2800;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    src.connect(hp);
    hp.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.52);
  }

  playVisorBoot() {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [520, 780, 1180, 1560];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.06);
      gain.gain.setValueAtTime(0.045, now + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.15);
    });
  }

  playBeep(freq = 1280) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playScanLock() {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    [940, 1420].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.045);
      gain.gain.setValueAtTime(0.032, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.045 + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.09);
    });
  }

  setWaterRunning(active, volumeScale = 1.0) {
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuffer) return;
    if (active) {
      if (!this.waterSource) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;

        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1150;
        bp.Q.value = 0.7;

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 3400;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        src.connect(bp);
        bp.connect(lp);
        lp.connect(gain);
        gain.connect(ctx.destination);
        src.start();
        this.waterSource = src;
        this.waterGain = gain;
      }
      const target = Math.max(0.001, Math.min(0.11, 0.085 * volumeScale));
      this.waterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.08);
    } else if (this.waterGain) {
      this.waterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      const src = this.waterSource;
      const g = this.waterGain;
      this.waterSource = null;
      this.waterGain = null;
      setTimeout(() => {
        try { src?.stop(); } catch {}
        try { g?.disconnect(); } catch {}
      }, 250);
    }
  }
}

export const labAudio = new LabAudio();
