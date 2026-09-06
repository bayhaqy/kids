// Mikroskop Virtual — 4 sampel biologis dengan perbesaran & fokus
App.registerLab({
  id: "microscope", name: "Mikroskop Virtual", emoji: "🔬",
  desc: "Amati sel bawang, daun, darah, dan kolam lewat lensa maya.",
  goal: "Mengenali bentuk sel hewan & tumbuhan serta bagian-bagiannya (dinding sel, inti, kloroplas).",
  grade: "SMP K7",
  launch(body, finish) {
    const W = 560, H = 400;
    const cv = App.L.makeCanvas(W, H);
    let slide = 0, mag = 100, focus = 50, ox = 0, oy = 0, foundNucleus = false;
    const SLIDES = [
      { name: "Epidermis Bawang 🧅", kind: "onion" },
      { name: "Daun Hydrilla 🍃", kind: "leaf" },
      { name: "Sumber Darah 🩸", kind: "blood" },
      { name: "Air Kolam 💧", kind: "pond" }
    ];
    let nuclei = [];

    const L = App.L.layout(body, {
      title: "Pengamatan Sel",
      formula: "Sel = unit terkecil kehidupan · Perbesaran total = okuler × objektif",
      controls:
        '<div class="lab-ctrl"><label>Sampel</label><div class="slide-btns" id="mc-slides"></div></div>' +
        '<div class="lab-ctrl"><label>Perbesaran</label><button class="lab-chip" data-m="40">40×</button><button class="lab-chip on" data-m="100">100×</button><button class="lab-chip" data-m="400">400×</button></div>' +
        "<div class='lab-ctrl'><label>Fokus</label><input type='range' id='r-focus' min='0' max='100' value='50'></div>" +
        '<div class="lab-note">Geser kanvas untuk memindahkan bidang pandang. Pada 400×, cari & ketuk inti sel bawang!</div>',
      visual: cv,
      tasks: [
        "Amati minimal 2 sampel berbeda",
        "Ubah perbesaran 3 kali (40×, 100×, 400×)",
        "Temukan inti sel pada epidermis bawang (ketuk!)",
        "Tulis beda bentuk sel tumbuhan vs sel darah"
      ],
      onDone: finish
    });

    const slideBtns = U.$("#mc-slides");
    SLIDES.forEach((s, i) => {
      const b = U.el("button", "lab-chip" + (i === 0 ? " on" : ""), s.name);
      b.onclick = () => { slide = i; U.$$(".slide-btns .lab-chip", body).forEach((x) => x.classList.remove("on")); b.classList.add("on"); SND.click(); };
      slideBtns.appendChild(b);
    });
    body.querySelectorAll("[data-m]").forEach((b) => b.onclick = () => {
      mag = Number(b.dataset.m);
      body.querySelectorAll("[data-m]").forEach((x) => x.classList.remove("on"));
      b.classList.add("on"); SND.click();
    });
    U.$("#r-focus").oninput = (e) => focus = Number(e.target.value);

    // drag stage
    let drag = null;
    cv.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, ox, oy }; });
    window.addEventListener("pointermove", (e) => {
      if (!drag) return;
      ox = U.clamp(drag.ox + (e.clientX - drag.x), -120, 120);
      oy = U.clamp(drag.oy + (e.clientY - drag.y), -90, 90);
    });
    window.addEventListener("pointerup", () => drag = null);
    cv.addEventListener("click", (e) => {
      const r = cv.getBoundingClientRect();
      const x = (e.clientX - r.left) * (W / r.width), y = (e.clientY - r.top) * (H / r.height);
      nuclei.forEach((n) => {
        if (Math.hypot(n.x - x, n.y - y) < 26) {
          foundNucleus = true;
          U.toast("🎯 Inti sel (nukleus) ditemukan!", "🔬"); SND.unlock();
        }
      });
    });

    function genNuclei(seedCount) {
      nuclei = [];
      for (let i = 0; i < seedCount; i++) nuclei.push({ x: (i % 5) * 100 + 60 + ((i * 37) % 40), y: Math.floor(i / 5) * 90 + 60 + ((i * 53) % 30) });
    }
    genNuclei(8);

    function blurDraw(fn, passes) {
      const blur = Math.abs(focus - 50) / 50 * 6;
      for (let i = 0; i < passes; i++) fn(blur * (1 + i * 0.4), i === 0 ? 1 : 0.25);
    }
    function draw() {
      const c = cv.getContext("2d");
      c.fillStyle = "#dff5e4"; c.fillRect(0, 0, W, H);
      c.save();
      c.translate(W / 2 + ox, H / 2 + oy);
      const zoom = mag / 100;
      c.scale(zoom, zoom);
      const kind = SLIDES[slide].kind;
      const drawCells = (blurPx, alpha) => {
        c.globalAlpha = alpha;
        if (kind === "onion") {
          for (let r = -2; r <= 2; r++) for (let q = -4; q <= 4; q++) {
            c.strokeStyle = "rgba(120,160,90,1)"; c.lineWidth = 3;
            c.strokeRect(q * 90 + 4 + blurPx * 0.3, r * 62 + 4 + blurPx * 0.2, 82, 54);
          }
          c.fillStyle = "rgba(160,90,120,0.85)";
          nuclei.forEach((n) => { c.beginPath(); c.arc(n.x / zoom, n.y / zoom, 12, 0, 7); c.fill(); });
        } else if (kind === "leaf") {
          for (let i = 0; i < 40; i++) {
            const x = ((i * 97) % 460) - 230, y = ((i * 61) % 280) - 140;
            c.fillStyle = "rgba(40,140,70,0.5)";
            c.beginPath(); c.ellipse(x + blurPx, y, 26, 14, i, 0, 7); c.fill();
            c.fillStyle = "rgba(120,220,120,0.7)";
            for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(x - 10 + k * 7, y - 4 + (k % 2) * 8, 5, 3, i, 0, 7); c.fill(); }
          }
        } else if (kind === "blood") {
          for (let i = 0; i < 70; i++) {
            const x = ((i * 83) % 500) - 250, y = ((i * 47) % 320) - 160;
            c.fillStyle = i % 9 === 0 ? "rgba(250,250,255,0.95)" : "rgba(210,50,60,0.85)";
            c.beginPath(); c.arc(x + blurPx, y, i % 9 === 0 ? 13 : 9, 0, 7); c.fill();
            if (i % 9 !== 0) { c.fillStyle = "rgba(150,20,30,0.7)"; c.beginPath(); c.arc(x + 2, y - 2, 4, 0, 7); c.fill(); }
          }
        } else {
          for (let i = 0; i < 12; i++) {
            const x = ((i * 131) % 460) - 230, y = ((i * 79) % 300) - 150;
            c.strokeStyle = "rgba(80,120,200,0.9)"; c.lineWidth = 2.5;
            c.beginPath();
            c.ellipse(x + blurPx, y, 30, 12, (i * 37) % 6.28, 0, 7);
            c.stroke();
            c.fillStyle = "rgba(60,90,180,0.5)";
            c.beginPath(); c.arc(x + 18, y, 5, 0, 7); c.fill();
          }
          c.fillStyle = "rgba(150,190,90,0.6)";
          for (let i = 0; i < 24; i++) { c.beginPath(); c.arc(((i * 57) % 480) - 240, ((i * 91) % 320) - 160, 2.5, 0, 7); c.fill(); }
        }
        c.globalAlpha = 1;
      };
      blurDraw(drawCells, 3);
      c.restore();
      // round lens vignette
      const grad = c.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.85);
      grad.addColorStop(0, "rgba(0,0,0,0)"); grad.addColorStop(1, "rgba(20,30,25,0.55)");
      c.fillStyle = grad; c.fillRect(0, 0, W, H);
      c.fillStyle = "#333"; c.font = "bold 13px Nunito"; c.textAlign = "left";
      c.fillText("🔍 " + mag + "× · fokus " + focus + "% · " + SLIDES[slide].name, 12, 22);
      if (foundNucleus) { c.fillStyle = "#2FB46C"; c.font = "bold 15px Nunito"; c.fillText("✔ inti sel ditemukan", 12, 44); }
      raf = requestAnimationFrame(draw);
    }
    let raf;
    draw();
    const obs = new MutationObserver(() => { if (!document.body.contains(cv)) { cancelAnimationFrame(raf); obs.disconnect(); } });
    obs.observe(document.body, { childList: true, subtree: true });
  }
});
