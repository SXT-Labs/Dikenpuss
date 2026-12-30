// Som ambiente e efeitos, gerados na hora pelo navegador (Web Audio API), sem arquivos de áudio.

export const GothicAudio = {
  ctx: null,
  masterGain: null,
  reverbNode: null,
  enabled: false,
  volume: 0.48,
  noteTimer: null,

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;
    this.masterGain.connect(this.ctx.destination);

    // Reverb de catedral
    const rate = this.ctx.sampleRate;
    const len = rate * 3.2;
    const impulse = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5);
      }
    }
    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = impulse;
    const revGain = this.ctx.createGain();
    revGain.gain.value = 0.55;
    this.reverbNode.connect(revGain);
    revGain.connect(this.masterGain);

    // Vento suave
    const wLen = rate * 4;
    const wBuf = this.ctx.createBuffer(1, wLen, rate);
    const wData = wBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < wLen; i++) {
      const white = Math.random() * 2 - 1;
      wData[i] = (last + 0.02 * white) / 1.02;
      last = wData[i];
      wData[i] *= 2.4;
    }
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = wBuf;
    windSrc.loop = true;

    const windFilter = this.ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 260;
    windFilter.Q.value = 1.5;

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 110;
    lfo.connect(lfoGain);
    lfoGain.connect(windFilter.frequency);

    const windGain = this.ctx.createGain();
    windGain.gain.value = 0.28;
    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(this.reverbNode);
    windGain.connect(this.masterGain);
    windSrc.start();
    lfo.start();

    // Drone em Ré menor (D2, A2, F3)
    const dFilter = this.ctx.createBiquadFilter();
    dFilter.type = 'lowpass';
    dFilter.frequency.value = 320;
    const dGain = this.ctx.createGain();
    dGain.gain.value = 0.08;
    dFilter.connect(dGain);
    dGain.connect(this.reverbNode);

    [73.42, 110.0, 174.61].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.value = freq;
      osc.connect(dFilter);
      osc.start();
    });
  },

  scheduleNote() {
    if (!this.enabled || !this.ctx) return;
    const delay = 6500 + Math.random() * 5500;
    this.noteTimer = setTimeout(() => {
      if (!this.enabled) return;
      const freqs = [293.66, 311.13, 349.23, 440.0, 466.16, 587.33];
      const f = freqs[Math.floor(Math.random() * freqs.length)];
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.055, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);
      osc.connect(g);
      g.connect(this.reverbNode);
      osc.start(now);
      osc.stop(now + 4.2);
      this.scheduleNote();
    }, delay);
  },

  toggle() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    const btn = document.getElementById('audio-toggle-btn');
    const label = document.getElementById('audio-label');

    if (this.enabled) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 1.6);
      btn.classList.add('playing');
      btn.setAttribute('aria-pressed', 'true');
      label.textContent = 'Som Ligado';
      this.scheduleNote();
    } else {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
      btn.classList.remove('playing');
      btn.setAttribute('aria-pressed', 'false');
      label.textContent = 'Som Ambiente';
      clearTimeout(this.noteTimer);
    }
  },

  playPageSwoosh(isForward = true) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const size = Math.floor(this.ctx.sampleRate * 0.24);
    const buf = this.ctx.createBuffer(1, size, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < size; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / size) * Math.PI);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isForward ? 520 : 1200, now);
    filter.frequency.exponentialRampToValueAtTime(isForward ? 1550 : 380, now + 0.22);
    const g = this.ctx.createGain();
    g.gain.value = 0.14;
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  },

  playSealStamp() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.2);
    g.gain.setValueAtTime(0.38, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.26);
  },

  playDiceTick() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 720 + Math.random() * 480;
    g.gain.setValueAtTime(0.045, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.04);
  },

  playDiceOutcome(isCrit, isFail) {
    if (!this.enabled || !this.ctx || (!isCrit && !isFail)) return;
    const now = this.ctx.currentTime;
    if (isCrit) {
      [440, 554.37, 659.25].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.0001, now + idx * 0.055);
        g.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.055 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
        osc.connect(g);
        g.connect(this.reverbNode);
        osc.start(now + idx * 0.055);
        osc.stop(now + 1.9);
      });
    } else {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(112, now);
      osc.frequency.exponentialRampToValueAtTime(78, now + 1.2);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
      osc.connect(g);
      g.connect(this.reverbNode);
      osc.start(now);
      osc.stop(now + 1.5);
    }
  },

  playFilterClick() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.045);
    g.gain.setValueAtTime(0.055, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.055);
  },
};
