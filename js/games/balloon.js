// Balloon Pop — matematika bergaya arcade (generator tanpa batas soal)
App.registerGame({
  id: "balloon", name: "Balloon Pop Matematika", emoji: "🎈",
  desc: "Pecahkan balon yang jawabannya benar sebelum melayang ke atas!",
  how: "Baca soal di atas, lalu ketuk balon dengan jawaban yang tepat. Hati-hati: salah 3 kali, permainan selesai!",
  defaultCfg: (jen) => ({ jen, speed: jen === "tk" ? 1 : jen === "sd" ? 1.2 : 1.5 }),
  star3: 14,
  launch(body, cfg, done) {
    const jen = cfg.jen || "sd";
    const colors = ["#FF6B6B", "#4ECDC4", "#7C5CFC", "#F59E0B", "#2FB46C", "#FF8FA3"];
    body.innerHTML = '<div class="gwrap"><div class="g-question" id="bq">Siap...</div>' +
      '<div class="g-stage" id="bstage" style="min-height:340px"></div><div class="g-feedback"></div></div>';
    const stage = body.querySelector("#bstage");
    const qEl = body.querySelector("#bq");
    const fb = body.querySelector(".g-feedback");
    const hud = App.G.hud(body.querySelector(".gwrap"), { lives: 3 });
    body.querySelector(".gwrap").insertBefore(hud.el, stage);
    let over = false, spawned = 0;

    function newQuestion() {
      const m = App.G.mathGen(jen);
      qEl.textContent = m.q;
      qEl.dataset.a = m.a;
    }
    function spawn() {
      if (over) return;
      spawned++;
      const ans = U.rand(1, 60);
      const correct = Math.random() < 0.45;
      const val = correct ? Number(qEl.dataset.a) : (() => { let v; do { v = Number(qEl.dataset.a) + U.rand(-8, 8); } while (v === Number(qEl.dataset.a) || v < 0); return v; })();
      const b = U.el("div", "balloon", val);
      b.style.background = colors[spawned % colors.length];
      b.style.left = U.rand(4, 78) + "%";
      b.style.top = "100%";
      const speed = (9 + Math.random() * 5) / (cfg.speed || 1);
      b.style.animationDuration = speed + "s";
      b.onclick = () => {
        if (over || b.classList.contains("pop")) return;
        b.classList.add("pop"); SND.pop();
        if (String(val) === String(qEl.dataset.a)) {
          hud.addScore(1); fb.textContent = "✅ Betul!"; fb.style.color = "var(--leaf)";
          SND.correct(); U.confetti(b.offsetLeft + 40, b.offsetTop, 14);
          newQuestion();
        } else {
          hud.addLives(hud.lives - 1); fb.textContent = "❌ Ups!"; fb.style.color = "#D64545"; SND.wrong();
          if (hud.lives <= 0) { over = true; setTimeout(end, 400); }
        }
      };
      stage.appendChild(b);
      setTimeout(() => { if (!b.classList.contains("pop")) { b.style.transition = "top .2s, opacity .2s"; b.style.opacity = "0"; setTimeout(() => b.remove(), 220); } }, speed * 1000 + 100);
      setTimeout(() => b.remove(), (speed + 1) * 1000);
      if (!over) setTimeout(spawn, Math.max(420, 1500 - spawned * 22) / (cfg.speed || 1));
    }
    function end() {
      clearInterval(keepSpawn);
      const score = hud.score;
      done({ score, title: "Kamu meledakkan " + score + " balon!", stars: score >= 14 ? 3 : score >= 8 ? 2 : score > 0 ? 1 : 0 });
    }
    newQuestion();
    const keepSpawn = setTimeout(spawn, 400);
  }
});
