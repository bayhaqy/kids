// Lab Genetika — Persilangan Punnett interaktif (SMA)
App.registerLab({
  id: "genetics", name: "Persilangan Punnett", emoji: "🧬",
  desc: "Silangkan gen induk dan amati rasio keturunan secara otomatis.",
  goal: "Memahami alel dominan-recesif, genotype, dan rasio fenotipe 3:1 serta 1:2:1.",
  grade: "SMA K11",
  launch(body, finish) {
    const traits = window.KDATA.banks.punnett.traits;
    let ti = 0, p1 = "Aa", p2 = "Aa";

    const L = App.L.layout(body, {
      title: "Kotak Punnett Monohibrid",
      formula: "Alel dominan (A) menutupi resesif (a) · Genotype = komposisi alel · Fenotipe = sifat tampak",
      controls:
        '<div class="lab-ctrl"><label>Sifat</label><div class="mol-btns" id="gn-traits"></div></div>' +
        '<div class="lab-ctrl"><label>Induk 1 ♀</label><button class="lab-chip" data-p="1-AA">AA</button><button class="lab-chip on" data-p="1-Aa">Aa</button><button class="lab-chip" data-p="1-aa">aa</button></div>' +
        '<div class="lab-ctrl"><label>Induk 2 ♂</label><button class="lab-chip" data-p="2-AA">AA</button><button class="lab-chip on" data-p="2-Aa">Aa</button><button class="lab-chip" data-p="2-aa">aa</button></div>' +
        '<div class="lab-note">💡 Coba silangkan Aa × Aa untuk menemukan rasio fenotipe 3:1 — persis eksperimen Mendel!</div>',
      visual: App.L.makeCanvas(560, 340),
      tasks: [
        "Silangkan AA × aa — semua keturunan Aa (seragam)",
        "Silangkan Aa × Aa — temukan rasio 3:1",
        "Silangkan Aa × aa — temukan rasio 1:1",
        "Amati: genotype berbeda bisa fenotipe sama?"
      ],
      onDone: finish
    });
    const cv = U.$("#lb-vis canvas");

    const tWrap = U.$("#gn-traits");
    traits.forEach((t, i) => {
      const b = U.el("button", "lab-chip" + (i === 0 ? " on" : ""), t.name);
      b.onclick = () => { ti = i; U.$$("#gn-traits .lab-chip").forEach((x) => x.classList.remove("on")); b.classList.add("on"); render(); SND.click(); };
      tWrap.appendChild(b);
    });
    body.querySelectorAll("[data-p]").forEach((b) => b.onclick = () => {
      const [who, val] = b.dataset.p.split("-");
      if (who === "1") p1 = val; else p2 = val;
      body.querySelectorAll("[data-p^='" + who + "-']").forEach((x) => x.classList.remove("on"));
      b.classList.add("on"); render(); SND.pop();
    });

    function cross(a, b) { return [a[0] + b[0], a[0] + b[1], a[1] + b[0], a[1] + b[1]].map((g) => g.split("").sort().join("")); }
    function phenotype(g) { return g.includes(traits[ti].dom.split(" ")[1].replace("(", "").replace(")", "")) ? "dom" : "rec"; }
    function render() {
      const c = cv.getContext("2d");
      const T = traits[ti];
      const domAllele = T.dom.match(/\((\w)\)/)[1];
      const recAllele = T.rec.match(/\((\w)\)/)[1];
      const g1 = p1.split(""), g2 = p2.split("");
      const cells = [];
      for (let r = 0; r < 2; r++) for (let q = 0; q < 2; q++) cells.push([g1[r] + g2[q]].map((s) => s.split("").sort().join(""))[0]);
      c.fillStyle = "#fff"; c.fillRect(0, 0, 560, 340);
      c.fillStyle = "#33302E"; c.font = "bold 15px Nunito"; c.textAlign = "center";
      c.fillText(T.name + " — " + p1 + " × " + p2, 280, 28);
      // grid
      const gx = 140, gy = 60, cs = 130;
      c.strokeStyle = "#8a8378"; c.lineWidth = 3;
      c.strokeRect(gx, gy, cs * 2, cs * 2);
      c.beginPath(); c.moveTo(gx + cs, gy); c.lineTo(gx + cs, gy + cs * 2); c.moveTo(gx, gy + cs); c.lineTo(gx + cs * 2, gy + cs); c.stroke();
      c.font = "bold 26px Fredoka";
      c.fillStyle = "#7C5CFC"; c.fillText(p1[0] + p1[1], gx - 46, gy + 74); c.fillText(p1[0] + p1[1], gx - 46, gy + 204);
      c.fillStyle = "#2F6BFF"; c.fillText(p2[0] + p2[1], gx + 66, gy - 18); c.fillText(p2[0] + p2[1], gx + 196, gy - 18);
      const counts = {};
      cells.forEach((g, i) => {
        const x = gx + (i % 2) * cs, y = gy + Math.floor(i / 2) * cs;
        const ph = g.includes(domAllele) ? "dom" : "rec";
        c.fillStyle = ph === "dom" ? "#EDE9FE" : "#FEF3C7";
        c.fillRect(x, y, cs, cs);
        c.fillStyle = "#33302E"; c.font = "bold 30px Fredoka";
        c.fillText(g, x + cs / 2, y + cs / 2 + 6);
        c.font = "34px serif";
        c.fillText(ph === "dom" ? T.dE : T.rE, x + cs / 2, y + cs / 2 + 48);
        counts[g] = (counts[g] || 0) + 1;
      });
      const domN = cells.filter((g) => g.includes(domAllele)).length;
      const recN = 4 - domN;
      c.fillStyle = "#33302E"; c.font = "bold 15px Nunito"; c.textAlign = "left";
      c.fillText("Genotype: " + Object.entries(counts).map(([g, n]) => g + " ×" + n).join(" · "), 16, 318);
      c.fillStyle = domN === 3 && recN === 1 ? "#2FB46C" : "#33302E";
      c.fillText("Fenotipe: " + domN + " " + (T.dom.split(" ")[0]) + " : " + recN + " " + (T.rec.split(" ")[0]) + (domN === 3 && recN === 1 ? " ← rasio 3:1! 🎉" : ""), 16, 300);
      L.setReads([
        "🧬 <b>" + T.name + "</b>",
        "Dominan: " + T.dom + " · Resesif: " + T.rec,
        "Fenotipe: <b>" + domN + ":" + recN + "</b>",
        "Genotype: <b>" + Object.entries(counts).map(([g, n]) => g + "×" + n).join(", ") + "</b>"
      ]);
    }
    render();
  }
});
