// World view — peta 3D per jenjang + drawer zona + pemutar materi & kuis latihan
window.WorldView = {
  jen: null, freeMode: false,

  render(root, jen, focusZone) {
    WorldView.jen = jen;
    document.body.className = "world-body wb-" + jen.id;
    root.innerHTML = '<div class="world">' +
      '<div class="world-hud">' +
      '<button class="btn btn-sm btn-ghost" id="w-back">← Beranda</button>' +
      '<div class="w-title">' + jen.emoji + " <b>" + U.esc(jen.worldName) + "</b><small>" + jen.grades + " · " + U.esc(jen.tagline) + "</small></div>" +
      '<label class="free-toggle"><input type="checkbox" id="w-free"> 🕹️ Mode Bebas</label>' +
      "</div>" +
      '<div class="world-canvas" id="w-canvas"></div>' +
      '<div class="world-hint">👆 Ketuk pulau untuk membuka zona · seret untuk memutar peta · scroll untuk zoom</div>' +
      "</div>";
    U.$("#w-back").onclick = () => { SND.click(); App.show("hub"); };
    const cb = U.$("#w-free");
    cb.checked = WorldView.freeMode;
    cb.onchange = () => { WorldView.freeMode = cb.checked; SND.click(); };
    App3D.build(U.$("#w-canvas"), jen, (zone, idx) => WorldView.openZone(zone, idx));
    if (focusZone != null) setTimeout(() => WorldView.openZone(jen.zones[focusZone], focusZone), 600);
  },

  openZone(zone, idx) {
    const jen = WorldView.jen;
    const m = ST.mastery(jen.id).zones[idx] || { done: 0, total: zone.nodes.length };
    U.overlay.open("ov-zone", (inner, api) => {
      inner.innerHTML = '<div class="zone-drawer zd-' + zone.id + '">' +
        '<div class="zd-head" style="--zc:' + (zone.color || "#FFB020") + '">' +
        '<span class="zd-emoji">' + zone.emoji + "</span>" +
        '<div><h2>' + U.esc(zone.name) + "</h2><p>" + U.esc(zone.desc || "") + " · " + m.done + "/" + m.total + " selesai</p></div>" +
        '<button class="btn btn-sm btn-ghost" data-x>✕</button></div>' +
        '<div class="zd-nodes"></div></div>';
      inner.querySelector("[data-x]").onclick = () => api.close();
      const list = inner.querySelector(".zd-nodes");
      zone.nodes.forEach((node, i) => {
        const done = ST.data().done[node.id];
        const prevDone = i === 0 || !!ST.data().done[zone.nodes[i - 1].id];
        const unlocked = WorldView.freeMode || prevDone || !!done;
        const item = U.el("button", "node-item " + (done ? "done" : "") + (unlocked ? "" : " locked"),
          '<span class="ni-emoji">' + (unlocked ? node.emoji : "🔒") + "</span>" +
          '<span class="ni-body"><b>' + U.esc(node.title) + "</b><small>" + node.grade + " · " + node.xp + " XP" + (node.link ? " · " + (node.link.type === "lab" ? "🔬 ada lab" : "🎮 ada game") : "") + "</small></span>" +
          (done ? '<span class="ni-stars">' + "⭐".repeat(done.stars) + "</span>" : unlocked ? '<span class="ni-go">▶</span>' : ""));
        if (unlocked) item.onclick = () => { api.close(); WorldView.openLesson(node); };
        else item.onclick = () => U.toast("Selesaikan materi sebelumnya dulu ya! (atau aktifkan Mode Bebas)", "🔒");
        list.appendChild(item);
      });
      if (zone.nodes.length > 6) list.insertAdjacentHTML("beforeend", "");
    });
  },

  // ---------- Lesson player ----------
  openLesson(node) {
    SND.click();
    U.overlay.open("ov-lesson", (inner, api) => {
      let page = 0;
      const pages = node.pages;
      function draw() {
        const pg = pages[page];
        const isFun = !!pg.fun;
        inner.innerHTML = '<div class="lesson"><div class="ls-top">' +
          '<button class="btn btn-sm btn-ghost" data-x>✕</button>' +
          '<b>' + node.emoji + " " + U.esc(node.title) + '</b><span class="ls-count">' + (page + 1) + "/" + pages.length + "</span></div>" +
          '<div class="ls-dots">' + pages.map((_, i) => '<i class="' + (i <= page ? "on" : "") + '"></i>').join("") + "</div>" +
          '<div class="ls-card' + (isFun ? " fun" : "") + '">' +
          (isFun ? '<div class="ls-fun">💡</div><p>' + U.esc(pg.fun) + "</p>" :
            "<h3>" + U.esc(pg.h) + "</h3><p>" + U.esc(pg.p) + "</p>") +
          "</div>" +
          '<div class="ls-btns">' +
          (page > 0 ? '<button class="btn" data-p>← Balik</button>' : "") +
          '<button class="btn btn-big" data-n>' + (page < pages.length - 1 ? "Lanjut →" : "Latihan Soal 🎯") + "</button></div></div>";
        inner.querySelector("[data-x]").onclick = () => api.close();
        const pn = inner.querySelector("[data-p]");
        if (pn) pn.onclick = () => { page--; draw(); };
        inner.querySelector("[data-n]").onclick = () => {
          SND.click();
          if (page < pages.length - 1) { page++; draw(); }
          else WorldView.practice(inner, node, api);
        };
      }
      draw();
    });
  },

  practice(inner, node, api) {
    const qs = U.shuffle(node.quiz).slice(0, Math.min(4, node.quiz.length));
    let i = 0, correct = 0, streak = 0;
    function draw() {
      const q = qs[i];
      inner.innerHTML = '<div class="lesson quiz"><div class="ls-top">' +
        '<b>🎯 Latihan: ' + U.esc(node.title) + '</b><span class="ls-count">' + (i + 1) + "/" + qs.length + "</span></div>" +
        '<div class="q-card"><h3>' + U.esc(q.q) + "</h3>" +
        '<div class="q-opts">' + q.o.map((o, oi) => '<button class="q-opt" data-o="' + oi + '"><span class="q-letter">' + "ABCD"[oi] + "</span> " + U.esc(o) + "</button>").join("") + "</div>" +
        '<div class="q-fb"></div></div>' +
        '<div class="ls-btns"><button class="btn btn-big hidden" data-next>Lanjut →</button></div></div>';
      U.$$(".q-opt", inner).forEach((b) => b.onclick = () => {
        const oi = Number(b.dataset.o);
        const ok = oi === q.a;
        U.$$(".q-opt", inner).forEach((x, xi) => {
          x.disabled = true;
          if (xi === q.a) x.classList.add("right");
          else if (xi === oi) x.classList.add("wrong");
        });
        if (ok) { correct++; streak++; SND.correct(); if (streak >= 2) U.toast("Combo " + streak + "x!", "🔥"); }
        else { streak = 0; SND.wrong(); }
        ST.recordAnswer(ok);
        const fb = inner.querySelector(".q-fb");
        fb.innerHTML = (ok ? "<b>✅ Benar!</b> " : "<b>❌ Belum tepat.</b> ") + U.esc(q.e);
        fb.classList.add("show");
        inner.querySelector("[data-next]").classList.remove("hidden");
      });
      inner.querySelector("[data-next]").onclick = () => {
        i++;
        if (i < qs.length) draw();
        else WorldView.finish(inner, node, api, correct, qs.length);
      };
    }
    draw();
  },

  finish(inner, node, api, correct, total) {
    const stars = correct >= total ? 3 : correct >= total - 1 ? 2 : correct > 0 ? 1 : 0;
    const first = ST.completeNode(node, stars);
    ST.missionProgress("lesson", first ? 1 : 0);
    ST.missionProgress("correct", correct);
    ST.missionProgress("xp", correct * 3);
    ST.touchStreak();
    App.updateTopbar();
    if (stars >= 2) U.confetti(null, null, 100);
    SND[stars >= 2 ? "win" : "correct"]();
    const linkLabel = node.link ? (node.link.type === "lab" ? App.labs[node.link.id] : App.games[node.link.id]) : null;
    inner.innerHTML = '<div class="lesson done">' +
      '<div class="ge-stars">' + "⭐".repeat(stars) + '<span class="dim">' + "☆".repeat(3 - stars) + "</span></div>" +
      "<h2>Materi selesai!</h2>" +
      "<p class='ge-score'>" + correct + "/" + total + " benar · " + (first ? "+" + node.xp + "⭐ +🪙" + 10 * stars : "materi sudah pernah diselesaikan") + "</p>" +
      (linkLabel ? '<div class="ls-link">Ehh, ada kegiatan seru terkait materi ini! <b>' + linkLabel.emoji + " " + U.esc(linkLabel.name) + "</b></div>" : "") +
      '<div class="ge-btns">' +
      (node.link ? '<button class="btn btn-big" data-link>' + (node.link.type === "lab" ? "🔬" : "🎮") + " Coba " + U.esc(linkLabel.name) + "</button>" : "") +
      '<button class="btn" data-close>Kembali ke peta</button></div></div>';
    if (node.link) inner.querySelector("[data-link]").onclick = () => {
      api.close();
      node.link.type === "lab" ? App.startLab(node.link.id) : App.startGame(node.link.id, App.games[node.link.id].defaultCfg ? App.games[node.link.id].defaultCfg(WorldView.jen.id) : {});
    };
    inner.querySelector("[data-close]").onclick = () => { api.close(); };
  }
};
