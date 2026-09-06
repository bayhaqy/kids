// Balance the Equation — setimbangkan persamaan reaksi kimia (SMA)
App.registerGame({
  id: "balance", name: "Setimbangkan Persamaan", emoji: "⚖️",
  desc: "Isi koefisien supaya persamaan reaksi kimia seimbang!",
  how: "Ubah koefisien tiap zat dengan tombol +/−. Atom kiri harus sama dengan atom kanan. Tekan PERIKSA!",
  defaultCfg: () => ({ }),
  star3: 8,
  launch(body, cfg, done) {
    const eqs = U.shuffle(window.KDATA.banks.balance.slice());
    let ei = 0, score = 0;

    function load() {
      if (ei >= eqs.length) {
        done({ score, title: score + "/" + eqs.length + " persamaan seimbang!", stars: score >= 8 ? 3 : score >= 5 ? 2 : score > 0 ? 1 : 0 });
        return;
      }
      const eq = eqs[ei];
      const coefs = eq.c.map((v) => (v === 0 ? null : 1));
      body.innerHTML = '<div class="gwrap">' +
        '<div class="g-hud"><span class="pill">⚗️ Soal <b>' + (ei + 1) + "</b>/" + eqs.length + '</span><span class="pill">✅ <b class="h-ok">' + score + '</b></span></div>' +
        '<div class="bal-eq" id="bl-eq"></div>' +
        '<div class="g-feedback"></div>' +
        '<div style="display:flex;gap:10px;justify-content:center"><button class="btn btn-big" id="bl-check">✔️ PERIKSA</button></div>' +
        '<div class="lab-note">💡 Tips: mulai dari atom yang muncul paling sedikit. Angka 1 tidak perlu ditulis.</div></div>';
      const eqEl = body.querySelector("#bl-eq"), fb = body.querySelector(".g-feedback");
      const parts = eq.r.split(" + ").concat(["→"], eq.p.split(" + "));
      const inputs = [];
      let pi = 0;
      parts.forEach((p, idx) => {
        if (p === "→") { eqEl.insertAdjacentHTML("beforeend", '<span style="font-size:26px">⟶</span>'); return; }
        const isProd = idx > eq.r.split(" + ").length;
        const pos = isProd ? idx - eq.r.split(" + ").length - 1 : idx;
        const coefIdx = (isProd ? eq.c.length / 2 + pos : pos);
        const wrap = U.el("span", "");
        wrap.style.display = "inline-flex"; wrap.style.alignItems = "center"; wrap.style.gap = "2px";
        const inp = U.el("button", "bal-coef", "1");
        inp.dataset.v = "1";
        const upDown = U.el("span", "");
        upDown.style.display = "flex"; upDown.style.flexDirection = "column";
        upDown.innerHTML = '<button class="blk-cmd" style="padding:1px 6px;font-size:10px" data-d="1">▲</button><button class="blk-cmd" style="padding:1px 6px;font-size:10px" data-d="-1">▼</button>';
        upDown.querySelectorAll("button").forEach((b) => b.onclick = () => {
          let v = U.clamp(Number(inp.dataset.v) + Number(b.dataset.d), 1, 9);
          inp.dataset.v = v; inp.textContent = v; SND.click();
        });
        wrap.appendChild(inp); wrap.appendChild(upDown);
        wrap.insertAdjacentHTML("beforeend", "<span>" + p + "</span>");
        eqEl.appendChild(wrap);
        inputs.push(inp);
      });
      body.querySelector("#bl-check").onclick = () => {
        const ok = inputs.every((inp, i) => Number(inp.dataset.v) === eq.c[i]);
        if (ok) {
          score++; body.querySelector(".h-ok").textContent = score;
          inputs.forEach((i2) => i2.classList.add("ok"));
          SND.correct(); fb.textContent = "✅ Seimbang! " + eq.f; fb.style.color = "var(--leaf)";
          U.confetti(null, null, 50);
          ei++;
          setTimeout(load, 1200);
        } else {
          SND.wrong();
          inputs.forEach((inp, i2) => { inp.classList.toggle("ok", Number(inp.dataset.v) === eq.c[i2]); inp.classList.toggle("bad", Number(inp.dataset.v) !== eq.c[i2]); });
          fb.textContent = "❌ Belum seimbang. Hitung atomnya lagi!";
          setTimeout(() => inputs.forEach((i2) => i2.classList.remove("bad")), 700);
        }
      };
    }
    load();
  }
});
