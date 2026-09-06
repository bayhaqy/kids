// Game registry helpers
App.G = {
  hud(container, opts) {
    opts = opts || {};
    const hud = U.el("div", "g-hud");
    hud.innerHTML = '<span class="pill">🏆 <b class="h-score">0</b></span>' +
      (opts.timer ? '<span class="pill timer h-time">⏱ ' + opts.timer + '</span>' : "") +
      (opts.lives ? '<span class="pill h-lives">' + "❤️".repeat(opts.lives) + "</span>" : "") +
      (opts.extra || "");
    container.appendChild(hud);
    return {
      el: hud,
      score: 0,
      setScore(n) { this.score = n; hud.querySelector(".h-score").textContent = n; },
      addScore(n) { this.setScore(this.score + n); },
      timeLeft: opts.timer || 0,
      setTime(t) {
        this.timeLeft = t;
        const e = hud.querySelector(".h-time");
        if (e) { e.textContent = "⏱ " + Math.ceil(t); e.classList.toggle("low", t <= 10); if (t <= 10 && Math.ceil(t) !== this._last) SND.tick(); this._last = Math.ceil(t); }
      },
      lives: opts.lives || 0,
      setLives(n) { this.lives = n; const e = hud.querySelector(".h-lives"); if (e) e.textContent = "❤️".repeat(Math.max(0, n)); },
      addLives(n) { this.setLives(this.lives + n); }
    };
  },
  countdown(hud, onEnd) {
    const iv = setInterval(() => {
      hud.setTime(hud.timeLeft - 1);
      if (hud.timeLeft <= 0) { clearInterval(iv); onEnd(); }
    }, 1000);
    return () => clearInterval(iv);
  },
  bar(container) {
    const b = U.el("div", "g-bar"); b.innerHTML = "<i style='width:0%'></i>";
    container.appendChild(b);
    return { set(p) { b.querySelector("i").style.width = U.clamp(p, 0, 100) + "%"; } };
  },
  mathGen(jen) {
    // returns {q, a:number}
    const r = (a, b) => U.rand(a, b);
    if (jen === "tk") { const n = r(1, 9); return { q: "🍎".repeat(n) + " ada berapa?", a: n }; }
    if (jen === "sd") {
      const t = r(1, 4);
      if (t === 1) { const a = r(2, 20), b = r(2, 20); return { q: a + " + " + b + " = ?", a: a + b }; }
      if (t === 2) { const a = r(5, 20), b = r(1, a - 1); return { q: a + " − " + b + " = ?", a: a - b }; }
      if (t === 3) { const a = r(2, 12), b = r(2, 12); return { q: a + " × " + b + " = ?", a: a * b }; }
      const b = r(2, 10), q = r(2, 10); return { q: (b * q) + " ÷ " + b + " = ?", a: q };
    }
    if (jen === "smp") {
      const t = r(1, 3);
      if (t === 1) { const a = r(-15, -2), b = r(2, 20); return { q: "(" + a + ") + " + b + " = ?", a: a + b }; }
      if (t === 2) { const x = r(2, 9), a = r(2, 6), b = r(1, 15); return { q: a + "x = " + (a * x + b) + " − " + b + ", x = ?", a: x }; }
      const a = r(3, 9); return { q: a + "² = ?", a: a * a };
    }
    const t = r(1, 3);
    if (t === 1) { const a = r(2, 12); return { q: a + "³ = ?", a: a ** 3 }; }
    if (t === 2) { const a = r(2, 9), b = r(2, 9); return { q: a + " × " + b + " − " + a + " = ?", a: a * b - a }; }
    const a = r(2, 6); return { q: a + "^4 = ?", a: a ** 4 };
  },
  optionsFor(ans, gen) {
    const set = new Set([ans]);
    while (set.size < 4) {
      const d = gen ? gen() : ans + U.rand(-6, 6);
      if (d !== ans && !set.has(d)) set.add(d);
    }
    return U.shuffle(Array.from(set));
  }
};

// Default game config per jenjang (dipakai saat start dari hub)
App.G.defaultCfg = function (id, jen) {
  const map = {
    memory: { jen, pairs: jen === "tk" ? 6 : 8 },
    balloon: { jen, speed: jen === "tk" ? 1 : jen === "sd" ? 1.2 : 1.5 },
    trace: { jen },
    catch: { jen },
    words: { jen },
    whack: { jen },
    board: { jen },
    blocks: { jen },
    race: { jen },
    sort: { jen },
    balance: { jen },
    utbk: { jen }
  };
  return map[id] || { jen };
};
