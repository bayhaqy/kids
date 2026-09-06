// Sound engine — WebAudio sintetis (tanpa file eksternal)
(function () {
  let ctx = null;
  function ac() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, vol, when, slideTo) {
    const c = ac(); if (!c) return;
    const t0 = c.currentTime + (when || 0);
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.18, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  const S = {
    muted: false,
    setMuted(m) { S.muted = m; },
    click() { if (!S.muted) tone(660, 0.06, "sine", 0.1); },
    pop() { if (!S.muted) tone(520, 0.09, "triangle", 0.2, 0, 900); },
    correct() { if (!S.muted) { tone(523, 0.12, "sine", 0.16); tone(659, 0.12, "sine", 0.16, 0.1); tone(784, 0.2, "sine", 0.16, 0.2); } },
    wrong() { if (!S.muted) { tone(220, 0.18, "sawtooth", 0.12); tone(160, 0.25, "sawtooth", 0.12, 0.12); } },
    coin() { if (!S.muted) { tone(988, 0.07, "square", 0.08); tone(1319, 0.18, "square", 0.08, 0.07); } },
    win() { if (!S.muted) [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16, "triangle", 0.18, i * 0.13)); },
    lose() { if (!S.muted) [392, 330, 262].forEach((f, i) => tone(f, 0.2, "triangle", 0.14, i * 0.16)); },
    tick() { if (!S.muted) tone(880, 0.04, "sine", 0.06); },
    unlock() { if (!S.muted) [440, 554, 659, 880].forEach((f, i) => tone(f, 0.14, "sine", 0.15, i * 0.09)); },
    splash() { if (!S.muted) tone(300, 0.3, "sine", 0.14, 0, 80); }
  };
  window.SND = S;
})();
