// Memory Match — pasangan kartu 3D flip
App.registerGame({
  id: "memory", name: "Memory Match", emoji: "🃏",
  desc: "Balik kartu dan temukan pasangan yang sama. Latih ingatanmu!",
  how: "Ketuk dua kartu. Kalau isinya sama, kartu tetap terbuka. Temukan semua pasangan dengan langkah sesedikit mungkin!",
  defaultCfg: (jen) => ({ jen, pairs: jen === "tk" ? 6 : 8 }),
  star3: 26,
  launch(body, cfg, done) {
    const jen = cfg.jen || "sd";
    const bank = window.KDATA.banks.memory[jen] || window.KDATA.banks.memory.sd;
    const pairs = Math.min(cfg.pairs || 8, bank.length);
    const picks = U.shuffle(bank).slice(0, pairs);
    let cards = [];
    picks.forEach((p, i) => { cards.push({ v: p[0], m: p[1], id: i }); cards.push({ v: p[1], m: p[0], id: i }); });
    cards = U.shuffle(cards);
    let opened = [], found = 0, moves = 0, lock = false;

    body.innerHTML = '<div class="gwrap"><div class="g-hud"><span class="pill">👣 Langkah: <b class="h-moves">0</b></span><span class="pill">🎯 <b class="h-found">0</b>/' + pairs + '</span></div><div class="g-stage" style="display:flex;align-items:center;justify-content:center;min-height:340px"><div class="mem-grid" style="grid-template-columns:repeat(4,74px)"></div></div><div class="g-feedback"></div></div>';
    const grid = body.querySelector(".mem-grid");
    const fb = body.querySelector(".g-feedback");

    cards.forEach((c, i) => {
      const el = U.el("div", "mem-card", '<div class="mem-inner"><div class="mem-face mem-front">🌟</div><div class="mem-face mem-back">' + U.esc(c.v) + "</div></div>");
      el.onclick = () => {
        if (lock || el.classList.contains("flip")) return;
        SND.pop();
        el.classList.add("flip");
        opened.push({ c, el });
        if (opened.length === 2) {
          moves++; body.querySelector(".h-moves").textContent = moves;
          lock = true;
          const [a, b] = opened;
          if (a.c.id === b.c.id && a.el !== b.el) {
            found++; body.querySelector(".h-found").textContent = found;
            a.el.classList.add("done"); b.el.classList.add("done");
            opened = []; lock = false;
            SND.coin();
            if (found === pairs) {
              SND.win(); U.confetti(null, null, 110);
              const score = Math.max(1, pairs * 3 - Math.round(moves / 2));
              setTimeout(() => done({ score, title: "Semua pasangan ketemu dalam " + moves + " langkah!" }), 600);
            }
          } else {
            a.el.classList.add("shake"); b.el.classList.add("shake");
            SND.wrong();
            setTimeout(() => { a.el.classList.remove("flip", "shake"); b.el.classList.remove("flip", "shake"); opened = []; lock = false; }, 700);
          }
        }
      };
      grid.appendChild(el);
    });
  }
});
