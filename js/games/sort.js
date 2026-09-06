// Sort It! — kelompokkan benda ke tempat yang benar (drag & tap)
App.registerGame({
  id: "sort", name: "Sort It!", emoji: "🗂️",
  desc: "Geser benda ke keranjang kelompok yang benar. Cepat dan tepat!",
  how: "Ketuk benda lalu ketuk keranjangnya (atau seret). Kelompokkan semua dengan benar!",
  defaultCfg: (jen) => ({ jen }),
  star3: 9,
  launch(body, cfg, done) {
    const jen = cfg.jen || "tk";
    const data = window.KDATA.banks.sort[jen] || window.KDATA.banks.sort.tk;
    const items = U.shuffle(data.items).slice(0, 10);
    let placed = 0, wrong = 0, selected = null;

    body.innerHTML = '<div class="gwrap">' +
      '<div class="sort-area" id="so-items"></div>' +
      '<div class="sort-bins" id="so-bins"></div>' +
      '<div class="g-feedback"></div></div>';
    const iEl = body.querySelector("#so-items"), bEl = body.querySelector("#so-bins"), fb = body.querySelector(".g-feedback");
    const hud = App.G.hud(body.querySelector(".gwrap"), {});
    body.querySelector(".gwrap").insertBefore(hud.el, iEl);

    data.bins.forEach((bin) => {
      const b = U.el("div", "sort-bin", '<span class="bin-emoji">' + bin.emoji + "</span><b>" + U.esc(bin.name) + "</b>");
      b.dataset.bin = bin.id;
      b.ondragover = (e) => { e.preventDefault(); b.classList.add("over"); };
      b.ondragleave = () => b.classList.remove("over");
      b.ondrop = (e) => { e.preventDefault(); b.classList.remove("over"); const id = e.dataTransfer.getData("text"); drop(id, bin.id, b); };
      b.onclick = () => { if (selected) { drop(selected.dataset.id, bin.id, b); selected.classList.remove("dragging"); selected = null; } };
      bEl.appendChild(b);
    });
    items.forEach((it, i) => {
      const el = U.el("div", "sort-item", it[0] + "<small>" + U.esc(it[1]) + "</small>");
      el.dataset.id = i;
      el.draggable = true;
      el.ondragstart = (e) => { e.dataTransfer.setData("text", i); el.classList.add("dragging"); };
      el.ondragend = () => el.classList.remove("dragging");
      el.onclick = () => {
        U.$$(".sort-item", iEl).forEach((x) => x.classList.remove("dragging"));
        selected = el; el.classList.add("dragging");
        SND.click();
      };
      iEl.appendChild(el);
    });
    function drop(id, binId, binEl) {
      const it = items[Number(id)];
      const el = iEl.querySelector('[data-id="' + id + '"]');
      if (!el || el.dataset.done) return;
      const ok = it[2] === binId;
      if (ok) {
        el.dataset.done = "1";
        el.style.opacity = .25; el.style.pointerEvents = "none";
        const mark = U.el("span", "dropped", it[0]);
        binEl.appendChild(mark);
        placed++; SND.coin();
        fb.textContent = "✅ Tepat!"; fb.style.color = "var(--leaf)";
        hud.addScore(1);
      } else {
        wrong++; SND.wrong();
        fb.textContent = "❌ Bukan di situ!"; fb.style.color = "#D64545";
        el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 260 });
      }
      if (placed >= items.length) {
        const score = Math.max(1, items.length - wrong);
        setTimeout(() => done({ score, title: wrong ? wrong + " kali salah — tetap selesai!" : "Sempurna, tanpa salah!", stars: wrong === 0 ? 3 : wrong <= 2 ? 2 : 1 }), 500);
      }
    }
  }
});
