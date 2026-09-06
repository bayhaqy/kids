// Whack-a-Answer — pukul si marmut yang jawabannya benar!
App.registerGame({
  id: "whack", name: "Whack-a-Answer", emoji: "🔨",
  desc: "Marmut matematika muncul dari lubang — pukul yang jawabannya benar!",
  how: "Baca soal di atas. Ketuk marmut yang membawa jawaban benar sebelum ia menghilang!",
  defaultCfg: (jen) => ({ jen }),
  star3: 12,
  launch(body, cfg, done) {
    const jen = cfg.jen || "sd";
    body.innerHTML = '<div class="gwrap"><div class="g-question" id="wh-q">Siap...</div>' +
      '<div class="g-stage" style="min-height:300px"><div class="whack-grid" id="wh-g"></div></div><div class="g-feedback"></div></div>';
    const qEl = body.querySelector("#wh-q"), grid = body.querySelector("#wh-g"), fb = body.querySelector(".g-feedback");
    const hud = App.G.hud(body.querySelector(".gwrap"), { timer: 60 });
    body.querySelector(".gwrap").insertBefore(hud.el, qEl);
    let over = false;

    const holes = [];
    for (let i = 0; i < 9; i++) {
      const h = U.el("div", "hole");
      grid.appendChild(h);
      holes.push(h);
    }
    function newQ() {
      const m = App.G.mathGen(jen);
      qEl.textContent = m.q;
      qEl.dataset.a = String(m.a);
    }
    function popMole() {
      if (over) return;
      const h = U.pick(holes.filter((x) => !x.querySelector(".mole.up")));
      if (!h) { setTimeout(popMole, 300); return; }
      const correct = Math.random() < 0.5;
      const a = Number(qEl.dataset.a);
      let val = correct ? a : a + U.rand(-7, 7);
      if (val === a) val += 3;
      const m = U.el("div", "mole" + (correct ? "" : " bad"), val);
      h.appendChild(m);
      requestAnimationFrame(() => m.classList.add("up"));
      const life = U.rand(900, 1500);
      const outT = setTimeout(() => { m.classList.remove("up"); setTimeout(() => m.remove(), 200); }, life);
      m.onclick = () => {
        clearTimeout(outT);
        m.classList.remove("up"); setTimeout(() => m.remove(), 200);
        if (String(val) === qEl.dataset.a) {
          hud.addScore(1); SND.coin(); fb.textContent = "✅ Bruk! Benar!"; fb.style.color = "var(--leaf)";
          U.confetti(m.getBoundingClientRect().left, m.getBoundingClientRect().top, 12);
        } else {
          SND.wrong(); fb.textContent = "❌ Marmutnya salah sasaran!"; fb.style.color = "#D64545";
          hud.addScore(Math.max(0, hud.score - 1));
        }
      };
      setTimeout(popMole, U.rand(320, 700));
    }
    function finish() { over = true; done({ score: hud.score, title: "Skor pukulanmu: " + hud.score }); }
    newQ();
    setTimeout(popMole, 500);
    App.G.countdown(hud, finish);
  }
});
