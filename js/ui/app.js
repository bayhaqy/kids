// App shell — router, onboarding, hub, registri game & lab
window.App = {
  games: {}, labs: {}, jenjangs: [], currentJen: null,

  registerGame(def) { App.games[def.id] = def; },
  registerLab(def) { App.labs[def.id] = def; },

  // ---------- Boot & Router ----------
  boot() {
    App.jenjangs = ["tk", "sd", "smp", "sma"].map((k) => window.KDATA[k]).filter(Boolean);
    const p = ST.profile();
    SND.muted = !!(p && p.muted);
    App.updateTopbar();
    U.$("#tb-home").onclick = () => { SND.click(); App.show("hub"); };
    U.$("#tb-dash").onclick = () => { SND.click(); App.parentGate(() => Dashboard.open()); };
    U.$("#tb-sound").onclick = () => {
      SND.setMuted(!SND.muted);
      U.$("#tb-sound").textContent = SND.muted ? "🔇" : "🔊";
      const pr = ST.profile(); if (pr) { pr.muted = SND.muted; ST.setProfile(pr); }
      if (!SND.muted) SND.correct();
    };
    U.$("#tb-sound").textContent = SND.muted ? "🔇" : "🔊";
    U.$("#tb-avatar").onclick = () => { SND.click(); App.profileMenu(); };
    ST.touchStreak();
    App.show(p && p.jenjang ? "hub" : "onboard");
  },

  show(view, arg) {
    const v = U.$("#view");
    App3D.destroy();
    U.overlay.closeAll();
    v.innerHTML = "";
    document.body.className = "";
    if (view === "onboard") App.renderOnboard(v);
    else if (view === "hub") App.renderHub(v);
    else if (view === "world") WorldView.render(v, arg);
    App.updateTopbar();
  },

  updateTopbar() {
    const tb = U.$("#topbar");
    const d = ST.data();
    if (!ST.profile()) { tb.classList.add("hidden"); return; }
    tb.classList.remove("hidden");
    U.$("#tb-coins").textContent = U.fmt(d.coins);
    U.$("#tb-xp").textContent = U.fmt(d.xp);
    const lp = ST.levelProg();
    U.$("#tb-lv").textContent = "Lv" + lp.lv;
    U.$("#tb-streak").textContent = d.streak.n || 0;
    U.$("#tb-avatar").textContent = ST.profile().avatar || "🦁";
  },

  // ---------- Onboarding ----------
  renderOnboard(root) {
    const state = { step: 0, name: "", avatar: "🦁", jen: null };
    const AVATARS = ["🦁", "🐰", "🐼", "🦊", "🐧", "🦄", "🐸", "🐯", "🐨", "🦖"];
    root.innerHTML = '<div class="onboard">' +
      '<div class="onb-stars">✦ ✦ ✦</div>' +
      U.bibo(110) +
      '<h1 class="onb-logo">Petualangan <span>Pintar</span></h1>' +
      '<p class="onb-tag">Belajar jadi petualangan seru — dari TK sampai SMA!</p>' +
      '<div class="onb-body"></div></div>';
    const body = root.querySelector(".onb-body");

    function render() {
      if (state.step === 0) {
        body.innerHTML = '<h2>Siapa nama panggilanmu?</h2>' +
          '<input id="onb-name" class="onb-input" maxlength="14" placeholder="Tulis namamu di sini..." value="' + U.esc(state.name) + '">' +
          '<button class="btn btn-big" id="onb-next">Lanjut Petualangan →</button>';
        const inp = U.$("#onb-name");
        inp.focus();
        inp.oninput = () => state.name = inp.value;
        U.$("#onb-next").onclick = () => {
          state.name = (state.name || "").trim() || "Petualang";
          state.step = 1; SND.correct(); render();
        };
      } else if (state.step === 1) {
        body.innerHTML = "<h2>Pilih teman avatarmu!</h2><div class='onb-avatars'>" +
          AVATARS.map((a) => '<button class="ava ' + (a === state.avatar ? "sel" : "") + '" data-a="' + a + '">' + a + "</button>").join("") +
          '</div><button class="btn btn-big" id="onb-next">Lanjut →</button>';
        U.$$(".ava", body).forEach((b) => b.onclick = () => { state.avatar = b.dataset.a; SND.pop(); render(); });
        U.$("#onb-next").onclick = () => { state.step = 2; SND.correct(); render(); };
      } else {
        body.innerHTML = "<h2>Kamu kelas berapa?</h2><div class='onb-jen'>" +
          App.jenjangs.map((j) => '<button class="jen-card jc-' + j.id + '" data-j="' + j.id + '">' +
            '<span class="jc-emoji">' + j.emoji + '</span><span class="jc-name">' + U.esc(j.name) + "</span><span class='jc-grades'>" + j.grades + "</span><span class='jc-world'>" + U.esc(j.worldName) + "</span></button>").join("") +
          "</div>";
        U.$$(".jen-card", body).forEach((b) => b.onclick = () => {
          state.jen = b.dataset.j;
          ST.setProfile({ name: state.name, avatar: state.avatar, jenjang: state.jen, muted: SND.muted, createdAt: Date.now() });
          SND.win(); U.confetti(null, null, 120);
          ST.touchStreak();
          App.show("hub");
        });
      }
    }
    render();
  },

  // ---------- Hub ----------
  renderHub(root) {
    const p = ST.profile(), d = ST.data();
    const jen = window.KDATA[p.jenjang] || App.jenjangs[0];
    document.body.className = "hub-body hub-" + jen.id;
    const lp = ST.levelProg();
    const missions = ST.missions();
    const mastery = ST.mastery(jen.id);

    root.innerHTML =
      '<div class="hub">' +
      '<section class="hub-hero">' +
      '<div class="hub-hello"><h1>Hai, ' + U.esc(p.name) + "! " + (p.avatar || "🦁") + '</h1>' +
      '<p>Siap menjelajah <b>' + U.esc(jen.worldName) + "</b> hari ini?</p>" +
      '<div class="lv-bar"><div class="lv-fill" style="width:' + Math.round(lp.cur / lp.need * 100) + '%"></div><span>Lv ' + lp.lv + " — " + U.fmt(lp.cur) + "/" + U.fmt(lp.need) + ' XP</span></div>' +
      "</div>" + U.bibo(96) + "</section>" +
      '<section class="hub-missions"><h3>📋 Misi Hari Ini</h3><div class="mission-row">' +
      missions.map((m, i) => {
        const pct = Math.round(m.prog / m.goal * 100);
        return '<div class="mission ' + (m.claimed ? "done" : "") + '">' +
          "<div class='m-info'><b>" + U.esc(m.label) + "</b><div class='m-bar'><i style='width:" + pct + "%'></i></div><small>" + Math.min(m.prog, m.goal) + "/" + m.goal + "</small></div>" +
          (m.claimed ? '<span class="m-done">✓</span>' : (m.prog >= m.goal ? '<button class="btn btn-sm" data-claim="' + i + '">Klaim 🪙' + m.coins + "</button>" : "<small class='m-coin'>🪙" + m.coins + "</small>")) +
          "</div>";
      }).join("") + "</div></section>" +
      '<section class="hub-world"><div class="hub-world-head"><h3>🗺️ Duniamu: ' + U.esc(jen.worldName) + '</h3><span class="hub-prog">' + mastery.done + "/" + mastery.total + ' materi</span></div>' +
      '<div class="zone-chips">' + mastery.zones.map((z, i) => '<button class="zchip" data-z="' + i + '"><span>' + z.emoji + "</span> " + U.esc(z.name) + ' <b>' + z.done + "/" + z.total + "</b></button>").join("") + "</div>" +
      '<button class="btn btn-big btn-world" id="hub-explore">🚀 Jelajahi Peta 3D</button>' +
      '<p class="hub-hint">Tips: geser/putar peta 3D dengan jari atau mouse, ketuk pulau untuk mulai!</p></section>' +
      '<section class="hub-arcade"><h3>🎮 Arena Game (' + Object.keys(App.games).length + ')</h3><div class="card-grid" id="arcade-grid"></div></section>' +
      '<section class="hub-labs"><h3>🔬 Lab Sains Virtual (' + Object.keys(App.labs).length + ')</h3><div class="card-grid" id="lab-grid"></div></section>' +
      '<footer class="hub-foot">Dibuat dengan ❤️ untuk petualang pintar Indonesia · v3.0</footer></div>';

    // Arcade cards
    const ag = U.$("#arcade-grid");
    Object.values(App.games).forEach((g) => {
      const best = d.bests[g.id] || 0;
      const c = U.el("button", "gcard gc-" + g.id,
        '<span class="gc-emoji">' + g.emoji + "</span><b>" + U.esc(g.name) + "</b>" +
        "<small>" + U.esc(g.desc) + "</small>" +
        (best ? "<span class='gc-best'>🏅 " + best + "</span>" : "<span class='gc-best dim'>main yuk!</span>"));
      c.onclick = () => App.startGame(g.id, g.defaultCfg ? g.defaultCfg(jen.id) : {});
      ag.appendChild(c);
    });
    // Lab cards
    const lg = U.$("#lab-grid");
    Object.values(App.labs).forEach((l) => {
      const done = !!ST.data().labs[l.id];
      const c = U.el("button", "gcard lcard" + (done ? " visited" : ""),
        '<span class="gc-emoji">' + l.emoji + "</span><b>" + U.esc(l.name) + "</b>" +
        "<small>" + U.esc(l.desc) + "</small>" + (done ? "<span class='gc-best'>✓ sudah dicoba</span>" : "<span class='gc-best dim'>baru!</span>"));
      c.onclick = () => App.startLab(l.id);
      lg.appendChild(c);
    });

    U.$("#hub-explore").onclick = () => { SND.click(); App.show("world", jen); };
    U.$$(".zchip").forEach((b) => b.onclick = () => {
      SND.click();
      App.show("world", jen, Number(b.dataset.z));
    });
    U.$$("[data-claim]").forEach((b) => b.onclick = () => {
      if (ST.claimMission(ST.missions()[Number(b.dataset.claim)].id)) { U.toast("Misi diklaim!", "🎉"); App.updateTopbar(); App.renderHub(root); }
    });
  },

  // ---------- Game / Lab launcher shell ----------
  startGame(id, cfg, source) {
    const g = App.games[id]; if (!g) return;
    SND.click();
    U.overlay.open("ov-game", (inner, api) => {
      inner.innerHTML = '<div class="game-shell gs-' + g.id + '">' +
        '<div class="game-head"><button class="btn btn-sm btn-ghost" data-x>✕</button>' +
        '<b>' + g.emoji + " " + U.esc(g.name) + "</b><span class='g-best'>🏅 " + (ST.data().bests[id] || 0) + "</span></div>" +
        '<div class="game-body"></div></div>';
      const body = inner.querySelector(".game-body");
      inner.querySelector("[data-x]").onclick = () => api.close();
      App.gameIntro(body, g, cfg, source, api);
    });
  },

  gameIntro(body, g, cfg, source, api) {
    body.innerHTML = '<div class="game-intro">' +
      '<div class="gi-emoji">' + g.emoji + "</div><h2>" + U.esc(g.name) + "</h2>" +
      "<p>" + U.esc(g.desc) + "</p>" +
      (g.how ? '<div class="gi-how">' + g.how + "</div>" : "") +
      '<button class="btn btn-big">▶️ Mulai!</button></div>';
    body.querySelector(".btn").onclick = () => {
      body.innerHTML = "";
      g.launch(body, cfg, (result) => App.gameEnd(body, g, cfg, result, source, api));
    };
  },

  gameEnd(body, g, cfg, result, source, api) {
    result = result || {};
    const score = result.score || 0;
    const stars = result.stars != null ? result.stars : (score >= (g.star3 || 30) ? 3 : score >= (g.star3 || 30) * 0.6 ? 2 : score > 0 ? 1 : 0);
    ST.recordGame(score, g.id);
    const coins = Math.max(1, Math.round(score / 6) + stars * 3);
    ST.addCoins(coins);
    ST.addXP(stars * 5, true); ST.save();
    ST.missionProgress("games", 1);
    ST.missionProgress("xp", stars * 5);
    ST.touchStreak();
    if (result.correct) ST.missionProgress("correct", result.correct);
    App.updateTopbar();
    if (stars >= 2) U.confetti(null, null, 90);
    SND[stars >= 2 ? "win" : stars === 1 ? "correct" : "lose"]();
    body.innerHTML = '<div class="game-end">' +
      '<div class="ge-stars">' + "⭐".repeat(stars) + '<span class="dim">' + "☆".repeat(3 - stars) + "</span></div>" +
      "<h2>" + (stars >= 3 ? "Luar biasa!" : stars === 2 ? "Keren!" : stars === 1 ? "Bagus!" : "Jangan menyerah!") + "</h2>" +
      (result.title ? "<p class='ge-title'>" + U.esc(result.title) + "</p>" : "") +
      "<div class='ge-score'>Skor: <b>" + score + "</b> · +🪙" + coins + " · +" + stars * 5 + "⭐</div>" +
      (result.msg ? "<p class='ge-msg'>" + result.msg + "</p>" : "") +
      '<div class="ge-btns">' +
      '<button class="btn" data-again>🔁 Main lagi</button>' +
      (source ? '<button class="btn" data-back>📖 Kembali ke materi</button>' : "") +
      '<button class="btn" data-hub>🏠 Beranda</button></div></div>';
    body.querySelector("[data-again]").onclick = () => { body.innerHTML = ""; g.launch(body, cfg, (r) => App.gameEnd(body, g, cfg, r, source, api)); };
    body.querySelector("[data-hub]").onclick = () => { api.close(); App.show("hub"); };
    const back = body.querySelector("[data-back]");
    if (back) back.onclick = () => { api.close(); if (source) WorldView.openLesson(source); };
  },

  startLab(id, source) {
    const l = App.labs[id]; if (!l) return;
    SND.click();
    U.overlay.open("ov-lab", (inner, api) => {
      inner.innerHTML = '<div class="game-shell lab-shell">' +
        '<div class="game-head"><button class="btn btn-sm btn-ghost" data-x>✕</button>' +
        "<b>" + l.emoji + " " + U.esc(l.name) + "</b><span class='g-grade'>" + U.esc(l.grade || "") + "</span></div>" +
        '<div class="lab-body"></div></div>';
      const body = inner.querySelector(".lab-body");
      inner.querySelector("[data-x]").onclick = () => api.close();
      body.innerHTML = '<div class="game-intro">' +
        '<div class="gi-emoji">' + l.emoji + "</div><h2>" + U.esc(l.name) + "</h2>" +
        "<p>" + U.esc(l.desc) + "</p>" +
        '<div class="gi-how"><b>🎯 Tujuan:</b> ' + U.esc(l.goal) + "</div>" +
        '<button class="btn btn-big">🔬 Masuk Lab</button></div>';
      body.querySelector(".btn").onclick = () => {
        body.innerHTML = "";
        l.launch(body, () => {
          const first = ST.recordLab(id);
          ST.addCoins(first ? 15 : 3);
          ST.addXP(10, true); ST.save();
          ST.missionProgress("lab", 1);
          ST.missionProgress("xp", 10);
          ST.touchStreak();
          App.updateTopbar();
          U.toast(first ? "Praktikum selesai! +🪙15" : "Praktikum selesai!", "⚗️");
          body.innerHTML = '<div class="game-end"><div class="ge-stars">⚗️🔬🧪</div><h2>Praktikum selesai!</h2><p class="ge-msg">Kamu mendapat +10⭐' + (first ? " dan lencana progres lab!" : "") + '</p><div class="ge-btns"><button class="btn" data-again>🔁 Ulangi</button><button class="btn" data-home>🏠 Beranda</button></div></div>';
          body.querySelector("[data-again]").onclick = () => {
            body.innerHTML = "";
            l.launch(body, () => { ST.recordLab(id); ST.addCoins(3); ST.touchStreak(); App.updateTopbar(); U.toast("Praktikum selesai!", "⚗️"); });
          };
          body.querySelector("[data-home]").onclick = () => { api.close(); App.show("hub"); };
        });
      };
    });
  },

  // ---------- Profile menu ----------
  profileMenu() {
    const p = ST.profile(); if (!p) return;
    const AVATARS = ["🦁", "🐰", "🐼", "🦊", "🐧", "🦄", "🐸", "🐯", "🐨", "🦖", "🐝", "🦋"];
    U.overlay.open("ov-profile", (inner, api) => {
      const d = ST.data();
      const lv = ST.levelProg();
      inner.innerHTML = '<div class="profile-pop">' +
        "<h2>" + (p.avatar || "🦁") + " Profil " + U.esc(p.name) + "</h2>" +
        '<div class="pp-stats"><span>⭐ ' + U.fmt(d.xp) + " XP</span><span>🪙 " + U.fmt(d.coins) + '</span><span>🔥 ' + (d.streak.n || 0) + " hari</span></div>" +
        '<div class="lv-bar"><div class="lv-fill" style="width:' + Math.round(lv.cur / lv.need * 100) + '%"></div><span>Lv ' + lv.lv + "</span></div>" +
        "<h3>Ganti avatar</h3><div class='onb-avatars'>" +
        AVATARS.map((a) => {
          const owned = a === p.avatar || ST.avatarUnlocked(a) || AVATARS.slice(0, 8).includes(a);
          return '<button class="ava ' + (a === p.avatar ? "sel" : "") + (owned ? "" : " locked") + '" data-a="' + a + '">' + a + (owned ? "" : "🪙40") + "</button>";
        }).join("") + "</div>" +
        '<div class="pp-btns"><button class="btn" data-jen>🔄 Ganti jenjang</button><button class="btn btn-danger" data-reset>🗑️ Hapus progres</button></div>' +
        "</div>";
      U.$$(".ava", inner).forEach((b) => b.onclick = () => {
        const a = b.dataset.a;
        const owned = a === p.avatar || ST.avatarUnlocked(a) || AVATARS.slice(0, 8).includes(a);
        if (!owned) {
          if (!ST.buyAvatar(a, 40)) { U.toast("Koin belum cukup!", "🪙"); return; }
          U.toast("Avatar baru dibeli!", "🎉");
        }
        p.avatar = a; ST.setProfile(p); App.updateTopbar(); api.close(); SND.coin();
      });
      inner.querySelector("[data-jen]").onclick = () => {
        U.overlay.open("ov-profile", (in2, ap2) => {
          in2.innerHTML = "<div class='profile-pop'><h2>Pindah jenjang?</h2><p>Progres tiap jenjang tersimpan terpisah.</p><div class='onb-jen'>" +
            App.jenjangs.map((j) => '<button class="jen-card jc-' + j.id + '" data-j="' + j.id + '"><span class="jc-emoji">' + j.emoji + '</span><span class="jc-name">' + U.esc(j.name) + "</span><span class='jc-grades'>" + j.grades + "</span></button>").join("") +
            "</div><button class='btn' data-c>Batal</button></div>";
          U.$$(".jen-card", in2).forEach((b) => b.onclick = () => { p.jenjang = b.dataset.j; ST.setProfile(p); ap2.close(); api.close(); App.show("hub"); });
          in2.querySelector("[data-c]").onclick = () => ap2.close();
        });
      };
      inner.querySelector("[data-reset]").onclick = () => {
        App.parentGate(() => {
          if (confirm("Hapus semua progres? Tindakan ini tidak bisa dibatalkan.")) {
            localStorage.removeItem("pp_v3");
            location.reload();
          }
        });
      };
    });
  },

  parentGate(cb) {
    const a = U.rand(4, 12), b = U.rand(4, 12);
    U.overlay.open("ov-profile", (inner, api) => {
      inner.innerHTML = '<div class="profile-pop parent-gate">' +
        "<h2>🔒 Mode Orang Tua</h2><p>Buktikan kamu orang dewasa: berapa " + a + " × " + b + "?</p>" +
        '<input type="number" class="onb-input" id="pg-ans" inputmode="numeric">' +
        '<div class="pp-btns"><button class="btn btn-big" id="pg-ok">Jawab</button></div></div>';
      U.$("#pg-ok").onclick = () => {
        if (Number(U.$("#pg-ans").value) === a * b) { api.close(); cb(); }
        else { U.toast("Jawaban salah", "😅"); }
      };
    });
  }
};
