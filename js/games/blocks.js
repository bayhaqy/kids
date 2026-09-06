// Robot Coding — puzzle block coding (algoritma & urutan)
App.registerGame({
  id: "blocks", name: "Robot Coding", emoji: "🤖",
  desc: "Rancang urutan perintah untuk mengantar robot ke bintang!",
  how: "Susun perintah (maju / putar) lalu tekan JALANKAN. Hati-hati dinding! Level makin lama makin menantang.",
  defaultCfg: () => ({ }),
  star3: 6,
  launch(body, cfg, done) {
    const LEVELS = [
      { map: ["S..G"], pal: ["F"], hint: "Robot menghadap kanan ➡️" },
      { map: ["S...", ".###.", "...G"], pal: ["F"], hint: "Perhatikan belokan? Robot tidak bisa belok di level ini — jalur lurus saja!" },
      { map: ["S..", "..#.", ".#G."], pal: ["F", "L", "R"], hint: "Gunakan PUTAR KIRI/L lalu MAJU." },
      { map: ["S.#G", ".###.", "....F"], pal: ["F", "L", "R"], hint: "" },
      { map: ["S....", "####.", "G...."], pal: ["F", "L", "R"], hint: "" },
      { map: ["S.#..G", ".###..", "......"], pal: ["F", "L", "R"], hint: "" },
      { map: ["S.....", ".#####", "G....."], pal: ["F", "L", "R"], hint: "" },
      { map: ["S..#..", ".#.#.#", "...#..G"], pal: ["F", "L", "R"], hint: "" }
    ];
    let li = 0, score = 0;

    function loadLevel() {
      const L = LEVELS[li];
      const rows = L.map.length, cols = L.map[0].length;
      let r0 = 0, c0 = 0, dir = 1; // dir: 0=up 1=right 2=down 3=left
      const walls = new Set();
      let goal = null;
      L.map.forEach((row, r) => row.split("").forEach((ch, c) => {
        if (ch === "S") { r0 = r; c0 = c; }
        if (ch === "#") walls.add(r + "," + c);
        if (ch === "G") goal = { r, c };
      }));
      const code = [];

      body.innerHTML = '<div class="gwrap">' +
        '<div class="g-hud"><span class="pill">🧩 Level <b>' + (li + 1) + "</b>/" + LEVELS.length + '</span><span class="pill">🤖 Robot</span></div>' +
        '<div class="blk-grid" style="--cols:' + cols + '" id="bl-grid"></div>' +
        (L.hint ? '<div class="lab-note">💡 ' + L.hint + "</div>" : "") +
        '<div class="blk-code" id="bl-code"><span class="dim">Ketuk perintah di bawah untuk menambah...</span></div>' +
        '<div class="blk-pal">' +
        (L.pal.includes("F") ? '<button class="blk-cmd" data-c="F">⬆️ Maju</button>' : "") +
        (L.pal.includes("L") ? '<button class="blk-cmd" data-c="L">↰ Putar kiri</button>' : "") +
        (L.pal.includes("R") ? '<button class="blk-cmd" data-c="R">↱ Putar kanan</button>' : "") +
        '<span style="flex:1"></span>' +
        '<button class="btn" id="bl-run">▶️ JALANKAN</button><button class="btn btn-ghost btn-sm" id="bl-clear">🗑️ Hapus</button></div>' +
        '<div class="g-feedback"></div></div>';

      const grid = body.querySelector("#bl-grid"), codeEl = body.querySelector("#bl-code"), fb = body.querySelector(".g-feedback");
      const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];
      const arrow = ["⬆️", "➡️", "⬇️", "⬅️"];
      let cells = {};
      function draw(rR, cC, d, robot) {
        grid.innerHTML = "";
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const cell = U.el("div", "blk-cell" + (walls.has(r + "," + c) ? " wall" : "") + (goal && goal.r === r && goal.c === c ? " goal" : ""));
          if (r === rR && c === cC) cell.innerHTML = '<div class="rcell">' + (robot ? "🤖" : arrow[d]) + "</div>";
          grid.appendChild(cell);
          cells[r + "," + c] = cell;
        }
      }
      function renderCode() {
        codeEl.innerHTML = code.length ? "" : '<span class="dim">Ketuk perintah di bawah untuk menambah...</span>';
        code.forEach((c, i) => {
          const chip = U.el("button", "blk-cmd" + (c === "F" ? "" : " loop"), (c === "F" ? "⬆️ Maju" : c === "L" ? "↰ Kiri" : "↱ Kanan") + " ✕");
          chip.onclick = () => { code.splice(i, 1); renderCode(); SND.click(); };
          codeEl.appendChild(chip);
        });
      }
      body.querySelectorAll(".blk-pal .blk-cmd[data-c]").forEach((b) => b.onclick = () => { if (code.length < 14) { code.push(b.dataset.c); renderCode(); SND.pop(); } });
      body.querySelector("#bl-clear").onclick = () => { code.length = 0; renderCode(); SND.click(); };
      draw(r0, c0, dir, true);

      body.querySelector("#bl-run").onclick = () => {
        if (!code.length) { fb.textContent = "Susun dulu perintahnya!"; return; }
        let r = r0, c = c0, d = dir, i = 0, crashed = false;
        fb.textContent = "";
        const iv = setInterval(() => {
          if (i >= code.length) { clearInterval(iv); finishStep(); return; }
          const cmd = code[i++];
          if (cmd === "L") d = (d + 3) % 4;
          else if (cmd === "R") d = (d + 1) % 4;
          else {
            const nr = r + dirs[d][0], nc = c + dirs[d][1];
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || walls.has(nr + "," + nc)) {
              crashed = true; SND.wrong();
              fb.textContent = "💥 Aduh, nabrak! Coba urutan lain.";
              clearInterval(iv);
              setTimeout(() => draw(r0, c0, dir, true), 600);
              return;
            }
            r = nr; c = nc;
          }
          draw(r, c, d, true); SND.click();
        }, 330);
        function finishStep() {
          if (goal && r === goal.r && c === goal.c) {
            score++; SND.win(); U.confetti(null, null, 80);
            fb.textContent = "🎉 Robot sampai!";
            setTimeout(() => {
              li++;
              if (li >= LEVELS.length) done({ score, title: "Semua level selesai — kamu coder hebat! 🧑‍💻", stars: 3 });
              else loadLevel();
            }, 900);
          } else {
            SND.wrong();
            fb.textContent = "Robot belum sampai bintang. Tambah/perbaiki perintah!";
          }
        }
      };
    }
    loadLevel();
  }
});
