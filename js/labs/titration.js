// Lab Titrasi Asam-Basa — kurva pH real-time ala labsains.online
App.registerLab({
  id: "titration", name: "Titrasi Asam-Basa", emoji: "⚗️",
  desc: "Teteskan NaOH ke HCl, amati perubahan warna indikator & kurva pH real-time.",
  goal: "Menentukan titik ekuivalen titrasi asam kuat-basa kuat dan membaca kurva pH.",
  grade: "SMA K12",
  launch(body, finish) {
    const W = 560, H = 400;
    const cv = App.L.makeCanvas(W, H);
    let vol = 0, indicator = "PP", auto = false, speed = 0.2, stirring = true, drops = [], equivFound = false, history = [];
    const V0 = 25, M_A = 0.1, M_B = 0.1;

    const L = App.L.layout(body, {
      title: "Titrasi HCl 0,1 M + NaOH 0,1 M",
      formula: "Netralisasi: V<sub>A</sub>·M<sub>A</sub>·n<sub>A</sub> = V<sub>B</sub>·M<sub>B</sub>·n<sub>B</sub> · pH = −log[H⁺] · Ekuivalen teoritis: 25,0 mL (pH 7)",
      controls:
        '<div class="lab-ctrl"><label>Indikator</label><button class="lab-chip on" data-i="PP">PP (8,3–10)</button><button class="lab-chip" data-i="BTB">BTB (6–7,6)</button><button class="lab-chip" data-i="MO">MO (3,1–4,4)</button></div>' +
        '<div class="lab-ctrl"><label>Penetesan</label><button class="lab-chip" id="t-drop">💧 +0,1 mL</button><button class="lab-chip" id="t-drop1">💧💧 +1 mL</button><button class="lab-chip" id="t-auto">⚡ Otomatis</button></div>' +
        '<div class="lab-ctrl"><label>Kecepatan</label><input type="range" id="r-speed" min="0.05" max="0.5" step="0.05" value="0.2"></div>' +
        '<div class="lab-ctrl"><label>Pengaduk</label><button class="lab-chip on" id="t-stir">🌀 ON</button></div>' +
        '<div class="lab-ctrl"><button class="btn btn-sm" id="t-reset">🧽 Bersihkan Alat</button></div>',
      visual: cv,
      tasks: [
        "Teteskan NaOH hingga warna indikator berubah permanen",
        "Catat volume titran saat titik akhir (mL)",
        "Amati lompatan pH tajam di sekitar ekuivalen pada kurva",
        "Coba indikator lain — manakah yang paling tepat untuk titrasi ini?"
      ],
      onDone: finish
    });

    body.querySelectorAll("[data-i]").forEach((b) => b.onclick = () => {
      indicator = b.dataset.i;
      body.querySelectorAll("[data-i]").forEach((x) => x.classList.remove("on"));
      b.classList.add("on"); SND.click();
    });
    U.$("#t-drop").onclick = () => { addVol(0.1); SND.splash(); };
    U.$("#t-drop1").onclick = () => { addVol(1); SND.splash(); };
    U.$("#t-auto").onclick = (e) => { auto = !auto; e.target.classList.toggle("on", auto); };
    U.$("#r-speed").oninput = (e) => speed = Number(e.target.value);
    U.$("#t-stir").onclick = (e) => { stirring = !stirring; e.target.classList.toggle("on", stirring); e.target.textContent = stirring ? "🌀 ON" : "🌀 OFF"; };
    U.$("#t-reset").onclick = () => { vol = 0; history = []; equivFound = false; drops = []; U.toast("Alat dibersihkan!", "🧽"); };

    function pH() {
      const dH = (V0 * M_A - vol * M_B) / 1000; // mol
      const Vt = (V0 + vol) / 1000;
      if (dH > 1e-9) return U.clamp(-Math.log10(dH / Vt), 0.5, 13.5);
      if (dH < -1e-9) return U.clamp(14 + Math.log10(-dH / Vt), 0.5, 13.5);
      return 7;
    }
    function addVol(dv) {
      vol = U.clamp(vol + dv, 0, 50);
      const p = pH();
      history.push({ v: vol, p });
      if (vol >= 24.8 && !equivFound) { equivFound = true; U.toast("Titik ekuivalen tercapai! pH=" + p.toFixed(2), "🎯"); SND.unlock(); }
    }
    function colorOf(p) {
      if (indicator === "PP") return p < 8.3 ? "rgba(230,240,255,0.9)" : "rgba(230,60,160,0.92)";
      if (indicator === "BTB") return p < 6 ? "rgba(250,220,80,0.9)" : p < 7.6 ? "rgba(80,200,140,0.9)" : "rgba(60,110,230,0.9)";
      return p < 3.1 ? "rgba(230,60,60,0.9)" : p < 4.4 ? "rgba(240,150,60,0.9)" : "rgba(240,200,80,0.9)";
    }
    function draw() {
      const c = cv.getContext("2d");
      if (auto) addVol(speed);
      c.fillStyle = "#F7FAFF"; c.fillRect(0, 0, W, H);
      // burette
      c.fillStyle = "#eee"; c.fillRect(430, 20, 26, 210);
      const fillH = 210 * (1 - vol / 50);
      c.fillStyle = "#9bd0ff"; c.fillRect(432, 20 + fillH, 22, 210 - fillH);
      c.strokeStyle = "#8a8378"; c.strokeRect(430, 20, 26, 210);
      c.fillStyle = "#333"; c.font = "bold 12px Nunito"; c.textAlign = "center";
      c.fillText("NaOH", 443, 250);
      // drop
      if (auto || drops.length) {
        if (Math.random() < (auto ? 0.5 : 0.2)) drops.push({ y: 236 });
        drops.forEach((d) => d.y += 6);
        drops = drops.filter((d) => d.y < 300);
        c.fillStyle = "#5aa9ff";
        drops.forEach((d) => { c.beginPath(); c.ellipse(443, d.y, 3, 5, 0, 0, 7); c.fill(); });
      }
      // flask
      const p = pH();
      c.beginPath();
      c.moveTo(400, 270); c.lineTo(430, 350); c.lineTo(360, 350); c.closePath();
      c.fillStyle = colorOf(p); c.fill();
      c.strokeStyle = "#8a8378"; c.lineWidth = 3; c.stroke();
      if (stirring) {
        const t = Date.now() / 300;
        c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 2;
        for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(395, 330 - i * 5 + Math.sin(t + i) * 3, 24 - i * 7, 6 - i * 1.6, 0, 0, 7); c.stroke(); }
      }
      c.fillStyle = "#333"; c.fillText("Labu Erlenmeyer", 395, 375);
      // pH curve
      const gx = 20, gy = 20, gw = 350, gh = 220;
      c.fillStyle = "#fff"; c.strokeStyle = "#e8ddc8"; c.fillRect(gx, gy, gw, gh); c.strokeRect(gx, gy, gw, gh);
      c.strokeStyle = "#ddd";
      [7].forEach((v) => { const y = gy + gh - (v / 14) * gh; c.beginPath(); c.setLineDash([4, 4]); c.moveTo(gx, y); c.lineTo(gx + gw, y); c.stroke(); c.setLineDash([]); });
      c.strokeStyle = "#7C5CFC"; c.lineWidth = 2.5;
      c.beginPath();
      history.forEach((h, i) => {
        const x = gx + (h.v / 50) * gw, y = gy + gh - (h.p / 14) * gh;
        i === 0 ? c.moveTo(x, y) : c.lineTo(x, y);
      });
      c.stroke();
      if (history.length) {
        const last = history[history.length - 1];
        c.fillStyle = "#7C5CFC";
        c.beginPath(); c.arc(gx + (last.v / 50) * gw, gy + gh - (last.p / 14) * gh, 4, 0, 7); c.fill();
      }
      c.fillStyle = "#8a8378"; c.font = "11px Nunito"; c.textAlign = "left";
      c.fillText("Kurva pH vs Volume NaOH (mL)", gx + 6, gy + 16);
      c.fillText("0", gx, gy + gh + 12); c.fillText("50 mL", gx + gw - 30, gy + gh + 12);
      c.fillText("pH 14", gx + gw - 36, gy + 12);
      L.setReads([
        "💧 Volume: <b>" + vol.toFixed(1) + " mL</b>",
        "🌡️ pH: <b>" + p.toFixed(2) + "</b>",
        "🧪 Status: <b>" + (p < 6.9 ? "Asam" : p > 7.1 ? "Basa" : "Netral") + (equivFound ? " · 🎯 ekuivalen ~25 mL" : "") + "</b>"
      ]);
      raf = requestAnimationFrame(draw);
    }
    let raf;
    draw();
    const obs = new MutationObserver(() => { if (!document.body.contains(cv)) { cancelAnimationFrame(raf); obs.disconnect(); } });
    obs.observe(document.body, { childList: true, subtree: true });
  }
});
