// Core utilities — Petualangan Pintar v3
(function () {
  const U = {};
  U.$ = (sel, root) => (root || document).querySelector(sel);
  U.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  U.rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  U.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  U.shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  U.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  U.today = () => new Date().toISOString().slice(0, 10);
  U.fmt = (n) => Number(n).toLocaleString("id-ID");

  U.el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  // Toast
  let toastWrap = null;
  U.toast = (msg, emoji) => {
    if (!toastWrap) { toastWrap = U.el("div", "toast-wrap"); document.body.appendChild(toastWrap); }
    const t = U.el("div", "toast", (emoji ? emoji + " " : "") + U.esc(msg));
    toastWrap.appendChild(t);
    setTimeout(() => t.classList.add("show"), 10);
    setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 400); }, 2600);
  };

  // Modal overlay manager (stacked)
  U.overlay = {
    stack: [],
    open(cls, builder) {
      const ov = U.el("div", "overlay " + (cls || ""));
      const inner = U.el("div", "overlay-inner");
      ov.appendChild(inner);
      document.body.appendChild(ov);
      requestAnimationFrame(() => ov.classList.add("open"));
      const api = { el: ov, inner, close() { const i = U.overlay.stack.indexOf(api); if (i >= 0) U.overlay.stack.splice(i, 1); ov.classList.remove("open"); setTimeout(() => { ov.remove(); if (U.overlay.onClose) U.overlay.onClose(api); }, 280); } };
      U.overlay.stack.push(api);
      builder(inner, api);
      return api;
    },
    closeTop() { const top = U.overlay.stack[U.overlay.stack.length - 1]; if (top) top.close(); },
    closeAll() { while (U.overlay.stack.length) U.overlay.stack[U.overlay.stack.length - 1].close(); }
  };

  // Confetti
  U.confetti = (x, y, n) => {
    let cv = document.getElementById("confetti");
    if (!(cv && cv.getContext)) { cv = U.el("canvas"); cv.id = "confetti"; document.body.appendChild(cv); }
    const ctx = cv.getContext("2d");
    cv.width = innerWidth; cv.height = innerHeight; cv.style.display = "block";
    const colors = ["#FF6B6B", "#FFD93D", "#4ECDC4", "#7C5CFC", "#FF8FA3", "#2FB46C"];
    const parts = [];
    n = n || 80;
    for (let i = 0; i < n; i++) parts.push({ x: x != null ? x : cv.width / 2, y: y != null ? y : cv.height / 2, vx: (Math.random() - 0.5) * 14, vy: Math.random() * -13 - 3, g: 0.35, s: Math.random() * 8 + 4, c: U.pick(colors), r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3, life: 70 + Math.random() * 40 });
    let frames = 0;
    (function tick() {
      frames++;
      ctx.clearRect(0, 0, cv.width, cv.height);
      let alive = 0;
      parts.forEach((p) => {
        if (p.life <= 0) return; alive++;
        p.life--; p.x += p.vx; p.y += p.vy; p.vy += p.g; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); ctx.restore();
      });
      if (alive > 0 && frames < 200) requestAnimationFrame(tick); else cv.style.display = "none";
    })();
  };

  // Mascot Bibo SVG
  U.bibo = (size) => '<svg class="bibo" width="' + (size || 64) + '" height="' + (size || 64) + '" viewBox="0 0 100 100"><defs><radialGradient id="bb" cx="35%" cy="30%"><stop offset="0%" stop-color="#FFE38A"/><stop offset="100%" stop-color="#FFB020"/></radialGradient></defs><circle cx="50" cy="52" r="34" fill="url(#bb)" stroke="#E8960C" stroke-width="4"/><path d="M50 8 L56 30 L78 30 L60 43 L67 65 L50 51 L33 65 L40 43 L22 30 L44 30 Z" fill="#FFD93D" opacity="0" /><circle cx="50" cy="14" r="6" fill="#4ECDC4" stroke="#2AA79E" stroke-width="3"/><path d="M50 20 L50 26" stroke="#2AA79E" stroke-width="4" stroke-linecap="round"/><circle cx="38" cy="46" r="7" fill="#fff" stroke="#5b4a1f" stroke-width="2.5"/><circle cx="62" cy="46" r="7" fill="#fff" stroke="#5b4a1f" stroke-width="2.5"/><circle cx="40" cy="47" r="3" fill="#332"/><circle cx="64" cy="47" r="3" fill="#332"/><path d="M38 62 Q50 72 62 62" stroke="#5b4a1f" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="28" cy="60" r="5" fill="#FF8FA3" opacity="0.75"/><circle cx="72" cy="60" r="5" fill="#FF8FA3" opacity="0.75"/></svg>';

  window.U = U;
})();
