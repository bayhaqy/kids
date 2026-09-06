// UTBK Sprint — simulasi CAT adaptif dengan review (SMA)
App.registerGame({
  id: "utbk", name: "UTBK Sprint", emoji: "🏟️",
  desc: "Simulasi mini UTBK: 10 soal, waktu ketat, kesulitan adaptif!",
  how: "Pilih subtes atau campuran. Benar beruntun = soal makin sulit & poin makin besar. Ada review di akhir!",
  defaultCfg: () => ({ }),
  star3: 9,
  launch(body, cfg, done) {
    const cats = ["pu", "ppu", "literasi", "pm"];
    const names = { pu: "Penalaran Umum", ppu: "PPU", literasi: "Literasi", pm: "Penalaran Mat", mix: "🎲 Campuran" };
    body.innerHTML = '<div class="gwrap"><div class="utbk-cat" id="ut-cats"></div><div id="ut-body"></div></div>';
    const catEl = body.querySelector("#ut-cats"), bodyEl = body.querySelector("#ut-body");

    function start(cat) {
      const all = [];
      cats.forEach((c) => window.KDATA.banks.utbk[c].forEach((q) => all.push({ cat: c, q: q[0], o: q.slice(1, 5), a: q[5] })));
      const pool = cat === "mix" ? U.shuffle(all) : U.shuffle(all.filter((x) => x.cat === cat));
      const total = Math.min(10, pool.length);
      let i = 0, score = 0, streak = 0, correctCount = 0;
      const answers = [];
      let t = 15;

      function draw() {
        if (i >= total) return finish();
        const q = pool[i];
        t = 15;
        bodyEl.innerHTML = '<div class="g-hud"><span class="pill">Soal <b>' + (i + 1) + "</b>/" + total + '</span><span class="pill">' + names[q.cat] + '</span><span class="pill">🔥 x' + streak + '</span><span class="pill timer h-time" id="ut-t">⏱ 15</span></div>' +
          '<div class="g-question">' + U.esc(q.q) + "</div>" +
          '<div class="race-opts" id="ut-o"></div><div class="g-feedback"></div>';
        const oEl = body.querySelector("#ut-o"), fb = body.querySelector(".g-feedback");
        q.o.forEach((o, oi) => {
          const b = U.el("button", "race-opt", U.esc(o));
          b.onclick = () => {
            clearInterval(iv);
            const ok = oi === q.a;
            ST.recordAnswer(ok);
            answers.push({ q: q.q, ok, right: q.o[q.a] });
            oEl.querySelectorAll(".race-opt").forEach((x, xi) => { x.disabled = true; if (xi === q.a) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
            if (ok) {
              streak++; correctCount++;
              const pts = 1 + Math.min(2, Math.floor(streak / 2));
              score += pts; SND.correct();
              fb.textContent = "✅ +" + pts + " poin (streak x" + streak + ")";
              fb.style.color = "var(--leaf)";
            } else { streak = 0; SND.wrong(); fb.textContent = "❌ Jawaban benar disorot hijau"; fb.style.color = "#D64545"; }
            i++;
            setTimeout(draw, 900);
          };
          oEl.appendChild(b);
        });
        const iv = setInterval(() => {
          t--;
          const te = body.querySelector("#ut-t");
          if (te) { te.textContent = "⏱ " + t; te.classList.toggle("low", t <= 5); }
          if (t <= 5 && t > 0) SND.tick();
          if (t <= 0) {
            clearInterval(iv);
            answers.push({ q: q.q, ok: false, right: q.o[q.a] });
            streak = 0; i++;
            fb.textContent = "⏰ Waktu habis!";
            setTimeout(draw, 800);
          }
        }, 1000);
      }
      function finish() {
        const review = answers.map((a2) => '<div class="lab-note" style="text-align:left"><b>' + (a2.ok ? "✅" : "❌") + "</b> " + U.esc(a2.q) + (a2.ok ? "" : "<br><small>✔️ " + U.esc(a2.right) + "</small>") + "</div>").join("");
        done({
          score,
          correct: correctCount,
          title: "Skor UTBK-mu: " + score + "/" + total + " soal",
          msg: "",
          stars: score >= 9 ? 3 : score >= 6 ? 2 : score > 0 ? 1 : 0
        });
      }
      draw();
    }

    ["mix"].concat(cats).forEach((c) => {
      const b = U.el("button", "utbk-tab" + (c === "mix" ? " on" : ""), names[c]);
      b.onclick = () => { U.$$(".utbk-tab", catEl).forEach((x) => x.classList.remove("on")); b.classList.add("on"); SND.click(); start(c); };
      catEl.appendChild(b);
    });
    start("mix");
  }
});
