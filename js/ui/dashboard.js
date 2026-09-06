// Dashboard Orang Tua & Guru — statistik, penguasaan, lencana, sertifikat
window.Dashboard = {
  open() {
    const p = ST.profile(); if (!p) return;
    const d = ST.data();
    const jen = window.KDATA[p.jenjang] || App.jenjangs[0];
    const m = ST.mastery(jen.id);
    const lv = ST.levelProg();
    const accuracy = d.stats.correct + d.stats.wrong ? Math.round(d.stats.correct / (d.stats.correct + d.stats.wrong) * 100) : 0;

    U.overlay.open("ov-dash", (inner, api) => {
      inner.innerHTML = '<div class="dash">' +
        '<div class="dash-head"><h2>📊 Dashboard Orang Tua</h2><button class="btn btn-sm btn-ghost" data-x>✕</button></div>' +
        '<div class="dash-kid">' + (p.avatar || "🦁") + " <b>" + U.esc(p.name) + "</b> — " + U.esc(jen.name) + " (" + jen.grades + ") · Level " + lv.lv + " · " + U.fmt(d.xp) + " XP</div>" +
        '<div class="dash-stats">' +
        "<div><b>" + m.done + "/" + m.total + "</b><span>Materi selesai</span></div>" +
        "<div><b>" + d.stats.games + "</b><span>Sesi game</span></div>" +
        "<div><b>" + ST.labCount() + "/6</b><span>Lab dicoba</span></div>" +
        "<div><b>" + accuracy + "%</b><span>Akurasi jawaban</span></div>" +
        "<div><b>" + (d.streak.n || 0) + "</b><span>Hari beruntun</span></div>" +
        "<div><b>" + U.fmt(d.coins) + "</b><span>Koin</span></div></div>" +
        '<div class="dash-zones"><h3>Penguasaan per zona — ' + U.esc(jen.worldName) + "</h3>" +
        m.zones.map((z) => '<div class="dz-row"><span class="dz-name">' + z.emoji + " " + U.esc(z.name) + '</span><div class="dz-bar"><i style="width:' + Math.round(z.done / z.total * 100) + '%"></i></div><b>' + z.done + "/" + z.total + "</b></div>").join("") +
        "</div>" +
        '<div class="dash-badges"><h3>Lencana (' + d.badges.length + "/" + ST.badges.length + ')</h3><div class="badge-grid">' +
        ST.badges.map((b) => { const got = d.badges.includes(b.id); return '<div class="badge ' + (got ? "got" : "") + '" title="' + U.esc(b.desc) + '"><span>' + b.emoji + "</span><b>" + U.esc(b.name) + "</b><small>" + (got ? "Terbuka!" : b.desc) + "</small></div>"; }).join("") +
        "</div></div>" +
        '<div class="dash-actions"><button class="btn btn-big" data-cert>🎓 Unduh Sertifikat</button><button class="btn" data-mute>' + (SND.muted ? "🔇 Suara: mati (nyalakan)" : "🔊 Suara: nyala (matikan)") + "</button></div>" +
        "</div>";
      inner.querySelector("[data-x]").onclick = () => api.close();
      inner.querySelector("[data-mute]").onclick = (e) => {
        SND.setMuted(!SND.muted);
        e.target.textContent = SND.muted ? "🔇 Suara: mati (nyalakan)" : "🔊 Suara: nyala (matikan)";
        const pr = ST.profile(); if (pr) { pr.muted = SND.muted; ST.setProfile(pr); }
        U.$("#tb-sound").textContent = SND.muted ? "🔇" : "🔊";
      };
      inner.querySelector("[data-cert]").onclick = () => Dashboard.certificate(p, jen, d, m, lv);
    });
  },

  certificate(p, jen, d, m, lv) {
    const cv = document.createElement("canvas");
    cv.width = 1400; cv.height = 990;
    const ctx = cv.getContext("2d");
    // bg
    const g = ctx.createLinearGradient(0, 0, 1400, 990);
    g.addColorStop(0, "#FFF9EF"); g.addColorStop(1, "#FFEFD6");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1400, 990);
    // border
    ctx.strokeStyle = jen.color || "#2FB46C"; ctx.lineWidth = 14;
    ctx.strokeRect(40, 40, 1320, 910);
    ctx.strokeStyle = "#FFD93D"; ctx.lineWidth = 5;
    ctx.strokeRect(64, 64, 1272, 862);
    // confetti dots
    const cols = ["#FF6B6B", "#FFD93D", "#4ECDC4", "#7C5CFC"];
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = cols[i % 4]; ctx.globalAlpha = 0.5;
      ctx.save(); ctx.translate(80 + Math.random() * 1240, 80 + Math.random() * 830); ctx.rotate(Math.random() * 6);
      ctx.fillRect(-7, -4, 14, 8); ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = "center";
    ctx.fillStyle = "#33302E";
    ctx.font = "700 44px Fredoka, sans-serif";
    ctx.fillText("SERTIFIKAT PETUALANG PINTAR", 700, 170);
    ctx.font = "600 26px Nunito, sans-serif";
    ctx.fillStyle = "#8a8378";
    ctx.fillText("Diberikan dengan bangga kepada", 700, 235);
    ctx.fillStyle = jen.color || "#2FB46C";
    ctx.font = "700 78px Fredoka, sans-serif";
    ctx.fillText(p.name, 700, 330);
    ctx.fillStyle = "#8a8378"; ctx.font = "600 26px Nunito, sans-serif";
    ctx.fillText("yang telah berjuang menjelajah " + jen.worldName + " (" + jen.name + ")", 700, 395);
    // stats row
    const stats = [
      [m.done + "/" + m.total, "Materi"], [d.stats.games, "Sesi Game"], [ST.labCount() + "/6", "Lab"], [U.fmt(d.xp), "Total XP"], ["Lv " + lv.lv, "Level"]
    ];
    stats.forEach((s, i) => {
      const x = 700 + (i - 2) * 240;
      ctx.fillStyle = "#fff"; ctx.strokeStyle = "#eee0c8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(x - 100, 440, 200, 150, 22); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#33302E"; ctx.font = "700 44px Fredoka, sans-serif";
      ctx.fillText(s[0], x, 512);
      ctx.fillStyle = "#8a8378"; ctx.font = "600 22px Nunito, sans-serif";
      ctx.fillText(s[1], x, 556);
    });
    ctx.fillStyle = "#33302E"; ctx.font = "700 34px Fredoka, sans-serif";
    ctx.fillText("🔥 Runtun belajar: " + (d.streak.n || 0) + " hari", 700, 680);
    // badge emojis
    const got = ST.badges.filter((b) => d.badges.includes(b.id));
    ctx.font = "40px serif";
    got.slice(0, 10).forEach((b, i) => ctx.fillText(b.emoji, 700 + (i - (Math.min(10, got.length) - 1) / 2) * 70, 750));
    const tgl = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    ctx.fillStyle = "#8a8378"; ctx.font = "600 24px Nunito, sans-serif";
    ctx.fillText("Diterbitkan pada " + tgl + " · Petualangan Pintar v3 · bayhaqy.my.id/kids", 700, 860);
    ctx.strokeStyle = "#33302E"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(560, 830); ctx.lineTo(840, 830); ctx.stroke();

    const url = cv.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url; a.download = "Sertifikat-" + p.name.replace(/\s+/g, "-") + ".png";
    a.click();
    U.toast("Sertifikat diunduh!", "🎓");
  }
};
