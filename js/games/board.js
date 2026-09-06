// Ular Tangga Cerdas — papan ular tangga dengan kuis (vs bot!)
App.registerGame({
  id: "board", name: "Ular Tangga Cerdas", emoji: "🎲",
  desc: "Board game klasik + kuis! Kalahkan bot dan capai bintang terakhir.",
  how: "Lempar dadu, maju sesuai angka. Di petak kuning kamu harus jawab kuis — benar maju 1 lagi, salah mundur 2. Tangga naikkan, ular turunkan!",
  defaultCfg: (jen) => ({ jen }),
  star3: 1,
  launch(body, cfg, done) {
    const jen = cfg.jen || "sd";
    const qs = U.shuffle((window.KDATA.banks.raceTopics[jen] || window.KDATA.banks.raceTopics.sd).slice());
    let qi = 0;
    const N = 30;
    // map: tangga & ular
    const jumps = { 3: 11, 8: 14, 15: 23, 21: 27, 12: 5, 19: 9, 25: 17, 28: 22 };
    const qCells = new Set([4, 7, 10, 13, 16, 18, 20, 24, 26, 29]);
    const players = [
      { name: "Kamu", emoji: ST.profile().avatar || "🦁", pos: 0, bot: false },
      { name: "Bot Zed", emoji: "🤖", pos: 0, bot: true },
      { name: "Bot Bibo", emoji: "🐤", pos: 0, bot: true }
    ];
    let turn = 0, rolling = false, over = false;

    body.innerHTML = '<div class="gwrap">' +
      '<div class="snl-players" id="snl-p"></div>' +
      '<div class="snl" id="snl-b"></div>' +
      '<div style="display:flex;gap:12px;align-items:center;justify-content:center">' +
      '<div class="snl-dice" id="snl-d">🎲</div><button class="btn" id="snl-roll">Lempar Dadu!</button></div>' +
      '<div class="g-feedback"></div><div id="snl-qwrap"></div></div>';
    const board = body.querySelector("#snl-b"), dice = body.querySelector("#snl-d"), rollBtn = body.querySelector("#snl-roll"), fb = body.querySelector(".g-feedback"), qw = body.querySelector("#snl-qwrap"), pEl = body.querySelector("#snl-p");

    function cellRC(n) { // 1..30 -> row/col serpentine
      const r = Math.floor((n - 1) / 6); // 0-based row from top
      let c = (n - 1) % 6;
      if (r % 2 === 1) c = 5 - c;
      return { r, c };
    }
    function build() {
      board.innerHTML = "";
      for (let n = 30; n >= 1; n--) {
        const { r, c } = cellRC(n);
        const cell = U.el("div", "snl-cell" + (qCells.has(n) ? " q" : "") + (n === 30 ? " goal" : ""), n);
        cell.dataset.n = n;
        board.appendChild(cell);
      }
      players.forEach((p, i) => {
        const pw = U.el("span", "pawn", p.emoji);
        p.pw = pw;
        place(p);
      });
      renderP();
    }
    function place(p) {
      const n = Math.max(1, p.pos || 1);
      const cell = board.querySelector('[data-n="' + n + '"]');
      if (cell && p.pw) cell.appendChild(p.pw);
    }
    function renderP() {
      pEl.innerHTML = players.map((p) => '<span class="pill" style="' + (p.pos >= 30 ? "background:#E8FAEF;border-color:#7FDCA0" : "") + '">' + p.emoji + " " + p.name + ": petak " + Math.max(0, p.pos) + "</span>").join("");
    }
    function nextTurn() {
      if (over) return;
      turn = (turn + 1) % players.length;
      rollBtn.disabled = players[turn].bot;
      if (players[turn].bot) setTimeout(botTurn, 900);
      else fb.textContent = "Giliranmu! 🎲";
    }
    function botTurn() {
      if (over) return;
      rollBtn.disabled = true;
      moveBy(U.rand(1, 6), players[turn]);
    }
    rollBtn.onclick = () => {
      if (rolling || over || players[turn].bot) return;
      moveBy(U.rand(1, 6), players[turn]);
    };

    function moveBy(steps, p) {
      rolling = true; rollBtn.disabled = true;
      dice.textContent = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][steps - 1];
      SND.tick();
      let target = Math.min(30, p.pos + steps);
      const iv = setInterval(() => {
        p.pos++;
        place(p); renderP(); SND.click();
        if (p.pos >= target) {
          clearInterval(iv);
          setTimeout(() => afterStep(p, steps), 350);
        }
        if (p.pos >= 30) { clearInterval(iv); setTimeout(() => win(p), 300); }
      }, 160);
    }
    function afterStep(p, steps) {
      const jump = jumps[p.pos];
      if (jump) {
        const up = jump > p.pos;
        SND[up ? "unlock" : "splash"]();
        U.toast(up ? "🎯 Tangga! Naik ke " + jump : "🐍 Ular! Turun ke " + jump, up ? "🪜" : "🐍");
        p.pos = jump; place(p); renderP();
      }
      setTimeout(() => {
        if (qCells.has(p.pos) && p.pos < 30) askQuiz(p, () => { rolling = false; if (!over) nextTurn(); });
        else { rolling = false; if (!over) nextTurn(); }
      }, 550);
    }
    function askQuiz(p, cb) {
      const q = qs[qi++ % qs.length];
      qw.innerHTML = '<div class="snl-quiz"><h4>' + (p.bot ? p.emoji + " " + p.name + " menjawab kuis..." : "🧠 Kuis untukmu!") + "</h4><b>" + U.esc(q[0]) + "</b>" +
        (p.bot ? "" : '<div class="race-opts">' + q.slice(1, 5).map((o, i) => '<button class="race-opt" data-i="' + i + '">' + U.esc(o) + "</button>").join("") + "</div>") +
        '<div class="g-feedback"></div></div>';
      const qfb = qw.querySelector(".g-feedback");
      if (p.bot) {
        const ok = Math.random() < 0.6;
        setTimeout(() => {
          qfb.textContent = ok ? "✅ Bot benar!" : "❌ Bot salah, mundur 2";
          SND[ok ? "correct" : "wrong"];
          applyQuiz(p, ok, cb);
        }, 900);
      } else {
        qw.querySelectorAll(".race-opt").forEach((b) => b.onclick = () => {
          const ok = Number(b.dataset.i) === q[5];
          ST.recordAnswer(ok);
          if (ok) SND.correct(); else SND.wrong();
          qw.querySelectorAll(".race-opt").forEach((x, xi) => { x.disabled = true; if (xi === q[5]) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
          qfb.textContent = ok ? "✅ Benar! Maju 1" : "❌ Salah! Mundur 2";
          applyQuiz(p, ok, cb);
        });
      }
    }
    function applyQuiz(p, ok, cb) {
      setTimeout(() => {
        if (ok) { p.pos = Math.min(30, p.pos + 1); }
        else { p.pos = Math.max(1, p.pos - 2); }
        place(p); renderP(); qw.innerHTML = "";
        if (p.pos >= 30) win(p); else cb();
      }, 700);
    }
    function win(p) {
      over = true;
      SND[p.bot ? "lose" : "win"]();
      if (!p.bot) U.confetti(null, null, 140);
      setTimeout(() => done({
        score: p.bot ? 10 : 50,
        title: p.bot ? p.name + " lebih dulu sampai. Coba lagi!" : "Kamu juaranya! Sampai bintang lebih dulu! 🌟",
        stars: p.bot ? 0 : 3
      }), 900);
    }
    build();
    fb.textContent = "Giliranmu! 🎲";
  }
});
