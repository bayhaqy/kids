// Word Builder — susun huruf jadi kata (dengan petunjuk emoji)
App.registerGame({
  id: "words", name: "Word Builder", emoji: "🔤",
  desc: "Susun huruf acak menjadi kata yang benar sesuai gambar!",
  how: "Lihat gambar petunjuk, ketuk huruf untuk mengisi kotak. Salah susun? Ketuk huruf di kotak untuk mengembalikan.",
  defaultCfg: (jen) => ({ jen }),
  star3: 8,
  launch(body, cfg, done) {
    const jen = cfg.jen || "tk";
    const bank = window.KDATA.banks.words[jen] || window.KDATA.banks.words.sd;
    const words = U.shuffle(bank).slice(0, 8);
    let wi = 0, placed = [], score = 0, t = 90;

    body.innerHTML = '<div class="gwrap">' +
      '<div class="wd-emoji" id="wd-e">🎯</div>' +
      '<div class="wd-slots" id="wd-s"></div>' +
      '<div class="wd-letters" id="wd-l"></div>' +
      '<div class="g-feedback"></div>' +
      '<div style="display:flex;gap:8px;justify-content:center"><button class="btn btn-sm btn-ghost" id="wd-reset">🔄 Acak ulang</button><button class="btn btn-sm btn-ghost" id="wd-skip">⏭ Lewati</button></div>' +
      "</div>";
    const eEl = body.querySelector("#wd-e"), sEl = body.querySelector("#wd-s"), lEl = body.querySelector("#wd-l"), fb = body.querySelector(".g-feedback");
    const hud = App.G.hud(body.querySelector(".gwrap"), { timer: t });
    body.querySelector(".gwrap").insertBefore(hud.el, eEl);

    function setup() {
      if (wi >= words.length) return finish();
      placed = [];
      const [word, emoji] = words[wi];
      eEl.textContent = emoji;
      sEl.innerHTML = "";
      lEl.innerHTML = "";
      word.split("").forEach((_, i) => {
        const s = U.el("div", "wd-slot", "&nbsp;");
        s.dataset.i = i;
        s.onclick = () => {
          const pi = placed.findIndex((p) => p.slot === i);
          if (pi >= 0) {
            const p = placed[pi];
            p.btn.classList.remove("used");
            placed.splice(pi, 1);
            render();
          }
        };
        sEl.appendChild(s);
      });
      U.shuffle(word.split("")).forEach((ch) => {
        const b = U.el("button", "wd-letter", ch);
        b.onclick = () => {
          if (b.classList.contains("used")) return;
          const slotIdx = nextSlot();
          if (slotIdx == null) return;
          placed.push({ ch, slot: slotIdx, btn: b });
          b.classList.add("used"); SND.pop();
          render();
          check(word, b);
        };
        lEl.appendChild(b);
      });
    }
    function nextSlot() {
      for (let i = 0; i < words[wi][0].length; i++) if (!placed.some((p) => p.slot === i)) return i;
      return null;
    }
    function render() {
      U.$$(".wd-slot", sEl).forEach((s) => {
        const p = placed.find((x) => x.slot === Number(s.dataset.i));
        s.textContent = p ? p.ch : "\u00a0";
        s.classList.toggle("filled", !!p);
      });
    }
    function check(word, lastBtn) {
      const cur = words[wi][0];
      if (placed.length === cur.length) {
        const guess = cur.split("").map((_, i) => placed.find((p) => p.slot === i).ch).join("");
        if (guess === cur) {
          score++; SND.correct(); fb.textContent = "✅ " + cur + " benar!"; fb.style.color = "var(--leaf)";
          U.confetti(null, null, 40);
          wi++;
          setTimeout(setup, 700);
        } else {
          SND.wrong(); fb.textContent = "❌ Belum tepat, coba susun ulang!"; fb.style.color = "#D64545";
          lastBtn.animate([{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "translateX(0)" }], { duration: 250 });
          setTimeout(() => { placed.forEach((p) => p.btn.classList.remove("used")); placed = []; render(); }, 600);
        }
      } else fb.textContent = "";
    }
    function finish() {
      done({ score, title: score + " kata tersusun sempurna!", stars: score >= 8 ? 3 : score >= 5 ? 2 : score > 0 ? 1 : 0 });
    }
    body.querySelector("#wd-reset").onclick = () => { placed.forEach((p) => p.btn.classList.remove("used")); placed = []; render(); SND.click(); };
    body.querySelector("#wd-skip").onclick = () => { wi++; setup(); SND.click(); };
    setup();
    const stopT = App.G.countdown(hud, finish);
  }
});
