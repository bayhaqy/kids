// Count & Catch — tangkap jawaban yang benar dengan keranjang
App.registerGame({
  id: "catch", name: "Count & Catch", emoji: "🧺",
  desc: "Gesaner keranjang, tangkap jawaban yang benar dari langit!",
  how: "Gerakkan keranjang dengan jari/mouse. Tangkap benda dengan angka yang benar, hindari yang salah!",
  defaultCfg: (jen) => ({ jen }),
  star3: 12,
  launch(body, cfg, done) {
    const jen = cfg.jen || "tk";
    body.innerHTML = '<div class="gwrap"><div class="g-question" id="ct-q">Siap...</div>' +
      '<div class="g-stage" id="ct-stage" style="min-height:330px;cursor:none"><div class="basket" style="left:45%">🧺</div></div><div class="g-feedback"></div></div>';
    const stage = body.querySelector("#ct-stage");
    const qEl = body.querySelector("#ct-q");
    const fb = body.querySelector(".g-feedback");
    const basket = stage.querySelector(".basket");
    const hud = App.G.hud(body.querySelector(".gwrap"), { lives: 3 });
    body.querySelector(".gwrap").insertBefore(hud.el, stage);
    let over = false, bx = 45, items = [];

    function setX(clientX) {
      const r = stage.getBoundingClientRect();
      bx = U.clamp((clientX - r.left) / r.width * 100, 5, 92);
      basket.style.left = bx + "%";
    }
    stage.addEventListener("mousemove", (e) => setX(e.clientX));
    stage.addEventListener("touchmove", (e) => { setX(e.touches[0].clientX); e.preventDefault(); }, { passive: false });

    function newQ() {
      const m = App.G.mathGen(jen);
      qEl.textContent = m.q;
      qEl.dataset.a = m.a;
    }
    function drop() {
      if (over) return;
      const correct = Math.random() < 0.5;
      let val = correct ? Number(qEl.dataset.a) : Number(qEl.dataset.a) + U.rand(-7, 7) || 1;
      if (val < 0) val = Math.abs(val);
      const it = U.el("div", "faller", (Math.random() < 0.5 ? "🍎" : "🌟") + '<span class="f-num">' + val + "</span>");
      it.style.left = U.rand(5, 85) + "%";
      it.style.top = "-40px";
      stage.appendChild(it);
      items.push(it);
      let y = -40;
      const fall = setInterval(() => {
        if (over) { clearInterval(fall); it.remove(); return; }
        y += 3.4 + Math.random();
        it.style.top = y + "px";
        const stR = stage.getBoundingClientRect(), r = it.getBoundingClientRect(), bR = basket.getBoundingClientRect();
        if (r.bottom > stR.height - 8) { clearInterval(fall); it.remove(); items = items.filter((x) => x !== it); return; }
        if (r.bottom >= bR.top + 8 && r.bottom <= bR.top + 42 && Math.abs((r.left + r.width / 2) - (bR.left + bR.width / 2)) < 52) {
          clearInterval(fall); it.remove(); items = items.filter((x) => x !== it);
          if (String(val) === String(qEl.dataset.a)) {
            hud.addScore(1); SND.coin(); fb.textContent = "✅ Ditangkap!"; fb.style.color = "var(--leaf)";
            newQ();
          } else {
            hud.addLives(hud.lives - 1); SND.wrong(); fb.textContent = "❌ Bukan yang itu!"; fb.style.color = "#D64545";
            stage.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 250 });
            if (hud.lives <= 0) { over = true; finish(); }
          }
        }
      }, 30);
      setTimeout(drop, 1100);
    }
    function finish() {
      done({ score: hud.score, title: "Kamu menangkap " + hud.score + " jawaban benar!" });
    }
    newQ();
    setTimeout(drop, 500);
  }
});
