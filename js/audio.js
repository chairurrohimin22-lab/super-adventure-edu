window.GB = window.GB || {};

GB.SoundEngine = {
  ctx: null,
  bgmOn: true,
  sfxOn: true,
  bgmInterval: null,
  step: 0,
  currentTrack: 0,
  tracks: [
    // 0: Lembah Zamrud
    { tempo: 210, notes: [523, 659, 784, 659, 880, 784, 659, 587, 523, 587, 659, 784, 659, 587, 523, 0], bass: [130, 130, 196, 196, 174, 174, 196, 196] },
    // 1: Ngarai Senja
    { tempo: 220, notes: [440, 523, 587, 523, 659, 587, 523, 493, 440, 0, 523, 587, 659, 587, 493, 440], bass: [110, 110, 146, 146, 130, 130, 164, 164] },
    // 2: Puncak Kristal Es
    { tempo: 235, notes: [659, 784, 987, 784, 880, 784, 659, 587, 659, 987, 880, 784, 659, 587, 523, 0], bass: [164, 196, 146, 196, 130, 196, 146, 164] },
    // 3: Kawah Vulkanik
    { tempo: 185, notes: [330, 392, 440, 392, 466, 440, 392, 330, 330, 440, 493, 440, 392, 349, 330, 0], bass: [82, 82, 98, 98, 110, 110, 98, 82] },
    // 4: Benteng Obsidian
    { tempo: 195, notes: [293, 349, 440, 415, 440, 523, 440, 349, 293, 440, 587, 523, 440, 392, 349, 330], bass: [73, 73, 87, 87, 110, 110, 98, 82] },
    // 5: Rawa Beracun
    { tempo: 215, notes: [349, 415, 466, 415, 523, 466, 415, 349, 311, 349, 415, 466, 415, 349, 311, 0], bass: [87, 87, 103, 103, 116, 116, 87, 77] },
    // 6: Gurun Piramida Emas
    { tempo: 205, notes: [440, 466, 554, 587, 554, 466, 440, 0, 587, 659, 587, 554, 466, 440, 370, 440], bass: [110, 110, 116, 116, 146, 146, 110, 110] },
    // 7: Kota Langit Awan
    { tempo: 210, notes: [587, 740, 880, 987, 880, 740, 659, 740, 587, 880, 1174, 987, 880, 740, 659, 0], bass: [146, 146, 220, 220, 196, 196, 164, 146] },
    // 8: Lab Siber Neon
    { tempo: 170, notes: [392, 466, 587, 523, 466, 587, 698, 587, 392, 523, 622, 587, 523, 466, 392, 0], bass: [98, 98, 116, 116, 130, 130, 146, 98] },
    // 9: Singgasana Kosmik
    { tempo: 175, notes: [330, 440, 493, 523, 659, 587, 523, 493, 440, 523, 659, 784, 659, 587, 523, 493], bass: [82, 110, 123, 130, 164, 146, 130, 123] },
    // 10: BOSS BATTLE!
    { tempo: 140, notes: [440, 466, 440, 392, 440, 523, 587, 523, 466, 440, 392, 349, 330, 392, 440, 523], bass: [110, 110, 116, 116, 98, 98, 82, 110] },
    // 11: SUPER STAR (Efek Bintang Mario)
    { tempo: 115, notes: [523, 523, 523, 0, 523, 587, 659, 523, 493, 493, 493, 0, 493, 523, 587, 493], bass: [196, 261, 196, 261, 174, 246, 174, 246] }
  ],
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  tone(f, d, type = 'sine', v = 0.09, endF = null) {
    if (!this.ctx || f <= 0) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, now);
    if (endF) o.frequency.exponentialRampToValueAtTime(endF, now + d);
    g.gain.setValueAtTime(v, now); g.gain.exponentialRampToValueAtTime(0.001, now + d);
    o.connect(g); g.connect(this.ctx.destination);
    o.start(now); o.stop(now + d);
  },
  sfx(f, d, type = 'sine', v = 0.1, endF = null) {
    if (!this.sfxOn) return;
    this.init();
    this.tone(f, d, type, v, endF);
  },
  startBgm(trackIdx) {
    this.currentTrack = trackIdx;
    this.stopBgm();
    const tr = this.tracks[trackIdx] || this.tracks[0];
    this.step = 0;
    this.bgmInterval = setInterval(() => {
      if (!this.bgmOn || !GB.gameState || !GB.gameState.running || GB.gameState.paused) return;
      this.init();
      const n = tr.notes[this.step % tr.notes.length];
      const b = tr.bass[Math.floor(this.step / 2) % tr.bass.length];
      const wave = (trackIdx === 10 || trackIdx === 11 || trackIdx === 8) ? 'square' : 'triangle';
      if (n > 0) this.tone(n, (tr.tempo / 1000) * 0.78, wave, 0.032);
      if (this.step % 2 === 0 && b > 0) this.tone(b, (tr.tempo / 1000) * 1.35, 'sawtooth', 0.02);
      this.step++;
    }, tr.tempo);
  },
  stopBgm() {
    if (this.bgmInterval) { clearInterval(this.bgmInterval); this.bgmInterval = null; }
  },
  jump() { this.sfx(280, 0.14, 'triangle', 0.11, 580); },
  doubleJump() { this.sfx(420, 0.15, 'sine', 0.12, 860); },
  dash() { this.sfx(520, 0.12, 'sawtooth', 0.08, 160); },
  spring() { this.sfx(240, 0.25, 'sine', 0.14, 980); },
  bump() { this.sfx(190, 0.1, 'square', 0.11, 110); },
  brick() { this.sfx(150, 0.15, 'sawtooth', 0.12, 65); },
  coin() { this.sfx(987, 0.08, 'sine', 0.1); setTimeout(() => this.sfx(1318, 0.14, 'sine', 0.1), 65); },
  star() { [659, 880, 1046, 1318].forEach((f, i) => setTimeout(() => this.sfx(f, 0.15, 'triangle', 0.12), i * 65)); },
  stomp() { this.sfx(360, 0.12, 'square', 0.12, 720); },
  shoot() { this.sfx(760, 0.09, 'sawtooth', 0.07, 250); },
  laser() { this.sfx(1120, 0.2, 'sawtooth', 0.1, 220); },
  hit() { this.sfx(200, 0.1, 'square', 0.09, 80); },
  hurt() { this.sfx(160, 0.24, 'sawtooth', 0.14, 55); },
  powerup() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.sfx(f, 0.12, 'triangle', 0.11), i * 60)); },
  superPowerup() { [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => setTimeout(() => this.sfx(f, 0.16, 'triangle', 0.13), i * 60)); },
  checkpoint() { [440, 554, 659, 880].forEach((f, i) => setTimeout(() => this.sfx(f, 0.18, 'sine', 0.12), i * 80)); },
  correct() { this.sfx(523, 0.1, 'sine', 0.12); setTimeout(() => this.sfx(659, 0.1, 'sine', 0.12), 85); setTimeout(() => this.sfx(784, 0.2, 'sine', 0.13), 170); },
  wrong() { this.sfx(220, 0.16, 'sawtooth', 0.1, 160); setTimeout(() => this.sfx(150, 0.22, 'sawtooth', 0.1, 100), 140); },
  fanfare() { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => setTimeout(() => this.sfx(f, 0.22, 'triangle', 0.14), i * 110)); },
  grandVictoryFanfare() {
    const seq = [523, 659, 784, 1046, 0, 784, 880, 1046, 1318, 0, 1046, 1318, 1568];
    seq.forEach((f, i) => { if (f > 0) setTimeout(() => this.sfx(f, 0.26, 'triangle', 0.15), i * 115); });
  }
};
