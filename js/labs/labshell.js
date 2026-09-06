// Lab shell & helper — pola praktikum: konsep → kontrol → visual → data → catatan
App.L = {
  layout(body, opts) {
    // opts: {title, formula, controls(html), visual(canvas element), readouts(selector), tasks([{t}])}
    body.innerHTML = '<div class="lab">' +
      '<div class="lab-cols">' +
      '<div><div class="lab-visual" id="lb-vis"></div>' +
      '<div class="lab-read" id="lb-read"></div></div>' +
      '<div class="lab-panel"><h4>🧪 ' + (opts.title || "Lab") + "</h4>" +
      (opts.formula ? '<div class="lab-formula">' + opts.formula + "</div>" : "") +
      '<div class="lab-ctrls" id="lb-ctrl"></div>' +
      '<div class="lab-tasks"><h4>📋 Catatan Praktikum</h4><div id="lb-tasks"></div></div>' +
      "</div></div></div>";
    U.$("#lb-vis").appendChild(opts.visual);
    if (opts.controls) U.$("#lb-ctrl").innerHTML = opts.controls;
    const taskWrap = U.$("#lb-tasks");
    const done = opts.onDone;
    (opts.tasks || []).forEach((t) => {
      const id = "task" + Math.random().toString(36).slice(2, 7);
      const lb = U.el("label", "", '<input type="checkbox" id="' + id + '"><span>' + t + "</span>");
      lb.querySelector("input").onchange = () => {
        SND.click();
        if (U.$$("#lb-tasks input:checked").length === U.$$("#lb-tasks input").length) {
          U.toast("Semua catatan terisi — praktikum sukses!", "🏆");
          SND.win(); U.confetti(null, null, 80);
          setTimeout(() => done && done(), 700);
        }
      };
      taskWrap.appendChild(lb);
    });
    return {
      read(sel) { return U.$("#lb-read"); },
      setReads(pairs) { U.$("#lb-read").innerHTML = pairs.map((p) => '<span class="ro">' + p + "</span>").join(""); },
      ctrl(html) { U.$("#lb-ctrl").insertAdjacentHTML("beforeend", html); }
    };
  },
  makeCanvas(w, h) {
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    cv.style.touchAction = "none";
    return cv;
  }
};
