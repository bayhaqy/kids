// Tracing Fun — menulis huruf, angka, & bentuk dengan jari
App.registerGame({
  id: "trace", name: "Tracing Fun", emoji: "✏️",
  desc: "Telusuri huruf, angka, dan bentuk dengan jari atau mouse!",
  how: "Ikuti garis titik-titik dari mulai sampai selesai. Rangkai rapi untuk dapat bintang!",
  defaultCfg: (jen) => ({ jen }),
  star3: 10,
  launch(body, cfg, done) {
    const jen = cfg.jen || "tk";
    const items = jen === "tk"
      ? ["A", "B", "C", "D", "E", "F", "G", "H", "1", "2", "3", "4", "5", "⭐", "🔺", "🟦", "⚪", "❤️"]
      : ["K", "L", "M", "N", "P", "R", "S", "T", "6", "7", "8", "9", "0", "◆", "▲", "⬛"];
    let idx = 0, drawing = false, points = [], score = 0;

    body.innerHTML = '<div class="gwrap">' +
      '<div class="g-question" id="tr-hint">Telusuri hurufnya!</div>' +
      '<canvas class="g-canvas" id="tr-cv" width="640" height="520"></canvas>' +
      '<div class="g-btns" style="display:flex;gap:8px;justify-content:center"><button class="btn btn-sm" id="tr-clear">🧽 Hapus</button><button class="btn btn-sm" id="tr-skip">⏭ Lewati</button></div>' +
      "</div>";
    const cv = body.querySelector("#tr-cv"), ctx = cv.getContext("2d");
    const hint = body.querySelector("#tr-hint");

    function setup() {
      const it = items[idx % items.length];
      hint.textContent = "Telusuri: " + it;
      points = [];
      drawBase(it);
    }
    function drawBase(it, overlay) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "#FFFCF4"; ctx.fillRect(0, 0, cv.width, cv.height);
      // guide lines
      ctx.strokeStyle = "#F0E4D0"; ctx.lineWidth = 2; ctx.setLineDash([8, 8]);
      [cv.height * 0.2, cv.height * 0.8].forEach((y) => { ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(cv.width - 40, y); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.font = "340px Fredoka, Nunito, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      if (/[A-Z0-9]/.test(it)) {
        // dotted outline glyph
        ctx.save();
        ctx.strokeStyle = "#c9b89a"; ctx.lineWidth = 3; ctx.setLineDash([6, 10]);
        ctx.strokeText(it, cv.width / 2, cv.height / 2 + 12);
        ctx.restore();
        ctx.globalAlpha = 0.08; ctx.fillStyle = "#333"; ctx.fillText(it, cv.width / 2, cv.height / 2 + 12); ctx.globalAlpha = 1;
        if (overlay) drawOverlay();
      } else {
        ctx.font = "220px serif"; ctx.globalAlpha = 0.25; ctx.fillText(it, cv.width / 2, cv.height / 2 + 10); ctx.globalAlpha = 1;
        if (overlay) drawOverlay();
      }
    }
    function drawOverlay() {
      if (points.length < 2) return;
      ctx.strokeStyle = "#FF6B6B"; ctx.lineWidth = 26; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.moveTo(points[0].x, points[0].y);
      for (const p of points) ctx.lineTo(p.x, p.y);
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    function redraw() { drawBase(items[idx % items.length], true); }
    function pos(e) {
      const r = cv.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      return { x: (t.clientX - r.left) * (cv.width / r.width), y: (t.clientY - r.top) * (cv.height / r.height) };
    }
    function start(e) { drawing = true; points.push(pos(e)); redraw(); e.preventDefault(); }
    function move(e) { if (!drawing) return; const p = pos(e); const l = points[points.length - 1]; if (Math.hypot(p.x - l.x, p.y - l.y) > 3) { points.push(p); redraw(); } e.preventDefault(); }
    function end() {
      if (!drawing) return;
      drawing = false;
      // estimate coverage: sample glyph area coverage
      const cov = coverage();
      if (cov > 0.28) {
        score++; SND.win(); U.confetti(cv.width / 2 + cv.getBoundingClientRect().left, 200, 60);
        U.toast("Keren! " + items[idx % items.length] + " selesai! 🎉", "✏️");
        idx++;
        if (score >= 10) { done({ score, title: "Sepuluh karya selesai — tanganmu makin lihai!" }); return; }
        setup();
      } else {
        SND.wrong(); hint.textContent = "Ayo telusuri lagi lebih penuh! (baru " + Math.round(cov * 100) + "%)";
      }
    }
    function coverage() {
      // approximate: fraction of glyph bounding box covered by strokes
      const it = items[idx % items.length];
      ctx.font = /[A-Z0-9]/.test(it) ? "340px Fredoka, Nunito, sans-serif" : "220px serif";
      const w = ctx.measureText(it).width;
      const bx = cv.width / 2 - w / 2, by = cv.height / 2 - 160, bw = Math.max(80, w), bh = 320;
      const grid = 14; let hit = 0;
      for (let gx = 0; gx < grid; gx++) for (let gy = 0; gy < grid; gy++) {
        const x = bx + (gx + 0.5) * bw / grid, y = by + (gy + 0.5) * bh / grid;
        if (points.some((p) => Math.hypot(p.x - x, p.y - y) < 34)) hit++;
      }
      return hit / (grid * grid);
    }
    cv.addEventListener("mousedown", start); cv.addEventListener("mousemove", move); window.addEventListener("mouseup", end);
    cv.addEventListener("touchstart", start, { passive: false }); cv.addEventListener("touchmove", move, { passive: false }); cv.addEventListener("touchend", end);
    body.querySelector("#tr-clear").onclick = () => { points = []; redraw(); SND.click(); };
    body.querySelector("#tr-skip").onclick = () => { idx++; setup(); SND.click(); };
    setup();
    return () => { window.removeEventListener("mouseup", end); };
  }
});
