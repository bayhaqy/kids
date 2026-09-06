// Quiz Race 60s — kuis kilat dengan combo & powerup
App.registerGame({
  id: "race", name: "Quiz Race 60 Detik", emoji: "⚡",
  desc: "Jawab sebanyak mungkin dalam 60 detik. Combo & powerup menanti!",
  how: "Jawab benar = +1 dan combo naik (nilai makin besar). Salah = combo reset. Pakai powerup ❄️ beku waktu dan 🎯 50:50!",
  defaultCfg: (jen) => ({ jen }),
  star3: 18,
  launch(body, cfg, done) {
    const jen = cfg.jen || "sd";
    const bank = (window.KDATA.banks.raceTopics[jen] || window.KDATA.banks.raceTopics.sd).map((q) => ({ q: q[0], o: q.slice(1, 5), a: q[5] }));
    const pool = U.shuffle(bank);
    let qi = 0, combo = 0, bestCombo = 0, frozen = false, fifty = 1, freeze = 1, over = false, correctCount = 0;

    body.innerHTML = '<div class="gwrap"><div class="g-stage" style="min-height:330px;display:flex;flex-direction:column;gap:12px;justify-content:center;padding:14px">' +
      '<div class="g-question" id="rc-q"></div>' +
      '<div class="race-opts" id="rc-o"></div>' +
      '<div class="powerup"><button class="pw" id="pw-f">❄️ Beku waktu (' + freeze + ")</button><button class=\"pw\" id=\"pw-5\">🎯 50:50 (" + fifty + ")</button></div>" +
      '<div class="g-feedback"></div><div class="race-combo" id="rc-c"></div></div></div>';
    const qEl = body.querySelector("#rc-q"), oEl = body.querySelector("#rc-o"), fb = body.querySelector(".g-feedback"), cEl = body.querySelector("#rc-c");
    const hud = App.G.hud(body.querySelector(".gwrap"), { timer: 60 });
    body.querySelector(".gwrap").insertBefore(hud.el, body.querySelector(".g-stage"));

    function draw() {
      if (over) return;
      const q = pool[qi % pool.length];
      qEl.textContent = q.q;
      cEl.textContent = combo >= 2 ? "🔥 COMBO x" + combo : "";
      oEl.innerHTML = "";
      q.o.forEach((o, i) => {
        const b = U.el("button", "race-opt", U.esc(o));
        b.onclick = () => {
          if (over) return;
          const ok = i === q.a;
          ST.recordAnswer(ok);
          oEl.querySelectorAll(".race-opt").forEach((x, xi) => { x.disabled = true; if (xi === q.a) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
          if (ok) {
            combo++; bestCombo = Math.max(bestCombo, combo); correctCount++;
            hud.addScore(1 + Math.floor(combo / 3));
            SND.correct(); fb.textContent = "✅ Benar! +" + (1 + Math.floor(combo / 3)); fb.style.color = "var(--leaf)";
            if (combo >= 3) ST.missionProgress("correct", 1);
          } else {
            combo = 0; SND.wrong(); fb.textContent = "❌ Salah! Combo hangus"; fb.style.color = "#D64545";
          }
          qi++;
          setTimeout(draw, ok ? 350 : 800);
        };
        oEl.appendChild(b);
      });
    }
    body.querySelector("#pw-f").onclick = (e) => {
      if (!freeze || over) return;
      freeze--; e.target.textContent = "❄️ Beku waktu (" + freeze + ")";
      frozen = true; e.target.disabled = true;
      U.toast("Waktu dibekukan 8 detik!", "❄️");
      setTimeout(() => { frozen = false; }, 8000);
    };
    body.querySelector("#pw-5").onclick = (e) => {
      if (!fifty || over) return;
      fifty--; e.target.textContent = "🎯 50:50 (" + fifty + ")";
      e.target.disabled = true;
      const q = pool[qi % pool.length];
      const wrongs = U.shuffle(q.o.map((_, i) => i).filter((i) => i !== q.a)).slice(0, 2);
      oEl.querySelectorAll(".race-opt").forEach((b, i) => { if (wrongs.includes(i)) { b.disabled = true; b.style.opacity = .25; } });
      SND.pop();
    };
    function finish() {
      over = true;
      done({
        score: hud.score,
        correct: correctCount,
        title: "Skor " + hud.score + " · combo terbaik x" + bestCombo,
        msg: bestCombo >= 5 ? "Combo monster! 🔥" : "",
        stars: hud.score >= 18 ? 3 : hud.score >= 10 ? 2 : hud.score > 0 ? 1 : 0
      });
    }
    draw();
    const iv = setInterval(() => {
      if (over || frozen) return;
      hud.setTime(hud.timeLeft - 1);
      if (hud.timeLeft <= 10 && hud.timeLeft > 0) SND.tick();
      if (hud.timeLeft <= 0) { clearInterval(iv); finish(); }
    }, 1000);
  }
});
