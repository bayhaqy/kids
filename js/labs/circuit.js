// Lab Rangkaian Listrik — seri vs paralel (adopsi pola labsains.online)
App.registerLab({
  id: "circuit", name: "Lab Rangkaian Listrik", emoji: "🔌",
  desc: "Rakit rangkaian seri & paralel, amati arus dan nyala lampu secara real-time.",
  goal: "Memahami beda rangkaian seri & paralel serta hukum Ohm (V = I × R).",
  grade: "SD K5 · SMP K9",
  launch(body, finish) {
    const W = 560, H = 380;
    const cv = App.L.makeCanvas(W, H);
    let bulbs = 2, mode = "seri", volt = 4.5, on = true, t = 0, anim = 0;

    const L = App.L.layout(body, {
      title: "Rangkaian Seri vs Paralel",
      formula: "Hukum Ohm: V = I × R · Seri: R<sub>total</sub> = R₁ + R₂ + … · Paralel: 1/R<sub>total</sub> = 1/R₁ + 1/R₂ + …",
      controls:
        '<div class="lab-ctrl"><label>Baterai</label><span class="lab-chip" id="c-volt">🔋 ' + volt.toFixed(1) + " V</span><input type='range' id='r-volt' min='1.5' max='9' step='1.5' value='" + volt + "'></div>" +
        '<div class="lab-ctrl"><label>Saklar</label><button class="lab-chip on" id="c-sw">🔛 ON</button></div>' +
        '<div class="lab-ctrl"><label>Jumlah lampu</label><button class="lab-chip" id="c-add">➕ Tambah</button><button class="lab-chip" id="c-del">➖ Kurangi</button><span id="c-n" style="font-weight:900"></span></div>' +
        '<div class="lab-ctrl"><label>Mode</label><button class="lab-chip on" id="c-seri">🔗 Seri</button><button class="lab-chip" id="c-par">🔀 Paralel</button></div>',
      visual: cv,
      tasks: [
        "Nyalakan semua lampu dan catat besar arus (A)",
        "Ubah ke mode PARALEL — bandingkan arus & terang lampu dengan seri",
        "Turunkan tegangan baterai ke 1,5 V — apa yang terjadi pada nyala?",
        "Matikan saklar dan amati: semua lampu ikut padam?"
      ],
      onDone: finish
    });

    const chip = (id, fn) => { const e = U.$(id); e.onclick = () => { SND.click(); fn(e); }; };
    chip("#c-sw", (e) => { on = !on; e.classList.toggle("on", on); e.textContent = on ? "🔛 ON" : "⭕ OFF"; });
    U.$("#r-volt").oninput = (e) => { volt = Number(e.target.value); U.$("#c-volt").textContent = "🔋 " + volt.toFixed(1) + " V"; };
    chip("#c-add", () => { bulbs = Math.min(4, bulbs + 1); updateN(); });
    chip("#c-del", () => { bulbs = Math.max(1, bulbs - 1); updateN(); });
    chip("#c-seri", (e) => { mode = "seri"; e.classList.add("on"); U.$("#c-par").classList.remove("on"); });
    chip("#c-par", (e) => { mode = "paralel"; e.classList.add("on"); U.$("#c-seri").classList.remove("on"); });
    function updateN() { U.$("#c-n").textContent = " 💡×" + bulbs; }
    updateN();

    const R_BULB = 3;
    function compute() {
      const n = bulbs;
      const Rt = mode === "seri" ? n * R_BULB + 0.5 : R_BULB / n + 0.5;
      const I = on ? volt / Rt : 0;
      const Ibulb = mode === "seri" ? I : I / n;
      const P = Ibulb * Ibulb * R_BULB;
      return { Rt, I, Ibulb, P };
    }
    function draw() {
      const c = cv.getContext("2d");
      const { I, P } = compute();
      c.fillStyle = "#F4F8FF"; c.fillRect(0, 0, W, H);
      // battery
      const bx = 60, by = H - 80;
      c.fillStyle = "#333"; c.font = "bold 14px Nunito"; c.textAlign = "center";
      c.fillText(volt.toFixed(1) + "V", bx + 50, by + 34);
      c.strokeStyle = "#5b4a1f"; c.lineWidth = 5;
      c.strokeRect(bx, by, 100, 30);
      c.fillStyle = volt > 6 ? "#D64545" : volt > 3 ? "#F59E0B" : "#4ECDC4";
      c.fillRect(bx + 4, by + 4, 92, 22);
      c.fillStyle = "#fff"; c.fillText("+ −", bx + 50, by + 20);
      // wire loop
      c.strokeStyle = on ? "#FF6B6B" : "#999"; c.lineWidth = 4;
      c.strokeRect(40, 60, W - 80, H - 130);
      // switch
      c.save();
      c.translate(W / 2 - 40, 60);
      c.strokeStyle = "#333"; c.lineWidth = 4;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(on ? 46 : 30, on ? 0 : -22); c.stroke();
      c.fillStyle = "#333"; c.beginPath(); c.arc(0, 0, 5, 0, 7); c.arc(50, 0, 5, 0, 7); c.fill();
      c.restore();
      c.fillText("saklar", W / 2, 40);
      // bulbs
      const bright = U.clamp(P / 0.5, 0.06, 1);
      for (let i = 0; i < bulbs; i++) {
        const x = mode === "seri" ? 120 + i * ((W - 240) / Math.max(1, bulbs - 1 || 1)) : 120 + i * 90;
        const y = mode === "seri" ? H - 80 : H / 2 + 30;
        const glow = on ? bright : 0;
        c.beginPath(); c.arc(x, y, 26, 0, 7);
        c.fillStyle = on ? "rgba(255,217,61," + (0.25 + glow * 0.75) + ")" : "#ddd";
        c.fill();
        c.strokeStyle = "#8a8378"; c.lineWidth = 3; c.stroke();
        c.beginPath(); c.moveTo(x - 8, y + 4); c.lineTo(x + 8, y + 4); c.moveTo(x - 5, y - 4); c.lineTo(x + 5, y - 4); c.stroke();
        if (glow > 0.5) { c.shadowColor = "#FFD93D"; c.shadowBlur = 26 * glow; c.stroke(); c.shadowBlur = 0; }
        c.fillStyle = "#5d564d"; c.font = "bold 11px Nunito";
        c.fillText(on ? P.toFixed(2) + "W" : "0W", x, y + 46);
      }
      // electrons
      if (on && I > 0.01) {
        anim += I * 26;
        for (let i = 0; i < 14; i++) {
          const p = (anim / 40 + i / 14) % 1;
          const per = (W - 80) * 2 + (H - 130) * 2;
          let d = p * per, x, y;
          const w1 = W - 80, h1 = H - 130;
          if (d < w1) { x = 40 + d; y = 60; }
          else if (d < w1 + h1) { x = W - 40; y = 60 + (d - w1); }
          else if (d < w1 * 2 + h1) { x = W - 40 - (d - w1 - h1); y = H - 70; }
          else { x = 40; y = H - 70 - (d - w1 * 2 - h1); }
          c.beginPath(); c.arc(x, y, 4, 0, 7); c.fillStyle = "#2F6BFF"; c.fill();
        }
      }
      L.setReads([
        "⚡ Arus: <b>" + I.toFixed(2) + " A</b>",
        "🧱 Tahanan total: <b>" + compute().Rt.toFixed(2) + " Ω</b>",
        "💡 Daya/lampu: <b>" + P.toFixed(2) + " W</b>",
        "🔘 Status: <b>" + (on ? "menyala" : "mati") + "</b>"
      ]);
      t++;
      raf = requestAnimationFrame(draw);
    }
    let raf;
    draw();
    const obs = new MutationObserver(() => { if (!document.body.contains(cv)) { cancelAnimationFrame(raf); obs.disconnect(); } });
    obs.observe(document.body, { childList: true, subtree: true });
  }
});
