// World 3D — peta dunia per jenjang (Three.js) + fallback 2D
(function () {
  const THEMES = {
    tk: { sky: 0xFFE3EC, ground: 0xFFB3C6, sea: 0x8FD8F5, fog: 0xFFE9F0, deco: "balloon", cloud: 0xFFFFFF },
    sd: { sky: 0xBDE9FF, ground: 0x7FD67F, sea: 0x3FB0E8, fog: 0xD8F3FF, deco: "tree", cloud: 0xFFFFFF },
    smp: { sky: 0x1D1440, ground: 0x8F7AE8, sea: 0x5D3FD3, fog: 0x241a52, deco: "flask", cloud: 0x6C5CE7 },
    sma: { sky: 0x0E1B45, ground: 0x3E5FBF, sea: 0x23387F, fog: 0x121f4d, deco: "book", cloud: 0x8FA8FF }
  };

  const W = { active: null, ray: null, mouse: null, hover: null, anims: [] };

  function makeLabel(text, opts) {
    const o = Object.assign({ size: 42, pad: 18, bg: "rgba(255,255,255,.92)", fg: "#33302E", stroke: "rgba(0,0,0,.12)", emoji: "" }, opts || {});
    const c = document.createElement("canvas");
    const ctx = c.getContext("2d");
    const font = (o.emoji ? "48" : o.size) + 'px "Nunito","Fredoka",sans-serif';
    ctx.font = font;
    const w = Math.max(60, ctx.measureText(o.emoji ? "  " + text : text).width) + (o.emoji ? 90 : o.pad * 2);
    c.width = w; c.height = o.emoji ? 96 : o.size + o.pad * 2;
    ctx.font = font;
    ctx.fillStyle = o.bg; ctx.strokeStyle = o.stroke; ctx.lineWidth = 4;
    const r = 20, Wc = c.width, Hc = c.height;
    ctx.beginPath(); ctx.moveTo(r, 2); ctx.arcTo(Wc - 2, 2, Wc - 2, Hc - 2, r); ctx.arcTo(Wc - 2, Hc - 2, 2, Hc - 2, r); ctx.arcTo(2, Hc - 2, 2, 2, r); ctx.arcTo(2, 2, Wc - 2, 2, r); ctx.fill(); ctx.stroke();
    ctx.fillStyle = o.fg; ctx.textBaseline = "middle"; ctx.textAlign = "center";
    if (o.emoji) {
      ctx.font = '54px "Nunito",sans-serif'; ctx.fillText(o.emoji, 46, Hc / 2);
      ctx.font = 'bold 40px "Fredoka",sans-serif'; ctx.fillText(text, 46 + (Wc - 46) / 2, Hc / 2 + 2);
    } else ctx.fillText(text, Wc / 2, Hc / 2 + 2);
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 2;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
    const sp = new THREE.Sprite(mat);
    const scale = (o.emoji ? 1.5 : 1.0) * (o.scale || 1);
    sp.scale.set(scale * (c.width / c.height), scale, 1);
    return sp;
  }

  function makeIsland(radius, ground, sea) {
    const g = new THREE.Group();
    const top = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.92, radius * 0.35, 24),
      new THREE.MeshToonMaterial({ color: ground }));
    top.position.y = 0; g.add(top);
    const bottom = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.92, radius * 1.15, 24),
      new THREE.MeshToonMaterial({ color: sea }));
    bottom.rotation.x = Math.PI; bottom.position.y = -radius * 0.72;
    g.add(bottom);
    const grass = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.99, radius * 0.99, radius * 0.09, 24),
      new THREE.MeshToonMaterial({ color: ground }));
    grass.position.y = radius * 0.22; g.add(grass);
    return g;
  }

  function deco(theme, rng) {
    const g = new THREE.Group();
    const mat = (c) => new THREE.MeshToonMaterial({ color: c });
    if (theme.deco === "tree") {
      for (let i = 0; i < 3; i++) {
        const t = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.7, 8), mat(0x8B5A2B));
        trunk.position.y = 0.35;
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.1, 8), mat(rng() > 0.5 ? 0x2FA055 : 0x3FBF6B));
        leaf.position.y = 1.1;
        t.add(trunk, leaf);
        t.position.set((rng() - 0.5) * 3.4, 0.3, (rng() - 0.5) * 3.4);
        g.add(t);
      }
    } else if (theme.deco === "flask") {
      for (let i = 0; i < 3; i++) {
        const f = new THREE.Group();
        const body = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 12), new THREE.MeshToonMaterial({ color: 0xDFF6FF, transparent: true, opacity: 0.9 }));
        body.position.y = 0.45;
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.5, 8), new THREE.MeshToonMaterial({ color: 0xDFF6FF, transparent: true, opacity: 0.9 }));
        neck.position.y = 1.1;
        const liquid = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.5, 12), mat([0x4ECDC4, 0xFF6B9D, 0xFFD93D][i]));
        liquid.position.y = 0.38;
        f.add(body, neck, liquid);
        f.position.set((rng() - 0.5) * 3.4, 0.3, (rng() - 0.5) * 3.4);
        g.add(f);
      }
    } else if (theme.deco === "book") {
      for (let i = 0; i < 3; i++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.2, 0.6), mat([0xEF4444, 0x3B82F6, 0xF59E0B][i]));
        b.position.set((rng() - 0.5) * 2.4, 0.35 + i * 0.22, (rng() - 0.5) * 1.6);
        b.rotation.y = (rng() - 0.5) * 0.8;
        g.add(b);
      }
      const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 1.8, 6), mat(0xF2B705));
      obelisk.position.set(0, 0.9, -1.8); g.add(obelisk);
    } else if (theme.deco === "balloon") {
      for (let i = 0; i < 3; i++) {
        const b = new THREE.Group();
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 12), mat([0xFF6B6B, 0x4ECDC4, 0xFFD93D][i]));
        const string = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.2, 4), mat(0xffffff));
        string.position.y = -0.8;
        b.add(ball, string);
        b.position.set((rng() - 0.5) * 3, 1.6 + rng() * 0.6, (rng() - 0.5) * 3);
        b.userData.float = { amp: 0.15 + rng() * 0.1, speed: 0.8 + rng(), phase: rng() * 6.28, y: b.position.y };
        g.add(b);
        W.anims.push({ type: "float", obj: b });
      }
    }
    return g;
  }

  function stars(count, color) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { pos[i * 3] = (Math.random() - 0.5) * 90; pos[i * 3 + 1] = Math.random() * 40 - 5; pos[i * 3 + 2] = (Math.random() - 0.5) * 90; }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return new THREE.Points(geo, new THREE.PointsMaterial({ color: color || 0xFFFFFF, size: 0.28, transparent: true, opacity: 0.9 }));
  }

  W.build = function (container, jen, onPick) {
    W.destroy();
    if (!window.THREE) { W.build2D(container, jen, onPick); return; }
    const theme = THEMES[jen.id] || THEMES.sd;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(theme.sky);
    scene.fog = new THREE.Fog(theme.fog, 26, 60);

    const camera = new THREE.PerspectiveCamera(48, container.clientWidth / container.clientHeight, 0.1, 200);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const sun = new THREE.DirectionalLight(0xfff3d6, 0.9);
    sun.position.set(8, 14, 6); scene.add(sun);
    if (jen.id === "smp" || jen.id === "sma") scene.add(stars(300, jen.id === "sma" ? 0xBFD4FF : 0xCFC2FF));

    // Sea disc
    const sea = new THREE.Mesh(new THREE.CircleGeometry(46, 40), new THREE.MeshToonMaterial({ color: theme.sea }));
    sea.rotation.x = -Math.PI / 2; sea.position.y = -3.2; scene.add(sea);

    // Clouds
    for (let i = 0; i < 6; i++) {
      const cl = new THREE.Group();
      for (let j = 0; j < 3 + (i % 3); j++) {
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.7 + Math.random() * 0.6, 10, 10), new THREE.MeshToonMaterial({ color: theme.cloud }));
        p.position.set(j * 0.9 - 1, Math.random() * 0.3, Math.random() * 0.6 - 0.3);
        cl.add(p);
      }
      const ang = Math.random() * Math.PI * 2, r = 16 + Math.random() * 14;
      cl.position.set(Math.cos(ang) * r, 4 + Math.random() * 6, Math.sin(ang) * r);
      cl.userData.spin = 0.02 + Math.random() * 0.03;
      scene.add(cl);
      W.anims.push({ type: "orbit", obj: cl, ang, r, speed: cl.userData.spin });
    }

    // Zone islands in a gentle arc
    const n = jen.zones.length;
    const rng = () => Math.random();
    const islands = [];
    jen.zones.forEach((zone, i) => {
      const ang = -Math.PI / 2 + (i - (n - 1) / 2) * 0.62;
      const radius = 9.5 + (i % 2) * 1.6;
      const x = Math.cos(ang) * radius, z = Math.sin(ang) * radius - 2;
      const y = (i % 2) * 0.9;
      const isl = makeIsland(2.6, theme.ground, theme.sea);
      isl.position.set(x, y - 0.5, z);
      isl.add(deco(theme, rng));
      const prog = window.ST.mastery(jen.id).zones[i] || { done: 0, total: zone.nodes.length };
      const label = makeLabel(zone.name, { emoji: zone.emoji, scale: 1.0 });
      label.position.set(0, 2.7, 0);
      isl.add(label);
      const count = makeLabel(prog.done + "/" + zone.nodes.length + " selesai", { size: 30, fg: "#666", bg: "rgba(255,255,255,.8)", scale: 0.55 });
      count.position.set(0, 1.75, 1.6);
      isl.add(count);
      // flag pole with zone color
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 6), new THREE.MeshToonMaterial({ color: 0xffffff }));
      pole.position.set(1.6, 1.0, -1.2); isl.add(pole);
      const flag = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.45, 0.04), new THREE.MeshToonMaterial({ color: new THREE.Color(zone.color || "#FFB020") }));
      flag.position.set(1.95, 1.5, -1.2); isl.add(flag);
      isl.userData = { zone, idx: i, baseY: isl.position.y, phase: i * 1.3 };
      scene.add(isl); islands.push(isl);
      W.anims.push({ type: "bob", obj: isl, amp: 0.22, speed: 0.7 + i * 0.12, phase: i * 1.3 });
      // path stones
      if (i > 0) {
        const prev = islands[i - 1].position;
        for (let s = 1; s <= 3; s++) {
          const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.18, 8), new THREE.MeshToonMaterial({ color: theme.ground }));
          stone.position.set(prev.x + (x - prev.x) * (s / 4), -2.6 + Math.sin(s) * 0.12, prev.z + (z - prev.z) * (s / 4));
          scene.add(stone);
        }
      }
    });

    // mascot star at center
    const starGroup = new THREE.Group();
    const starShape = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1.1 : 0.5, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const px = Math.cos(a) * r, py = Math.sin(a) * r;
      i === 0 ? starShape.moveTo(px, py) : starShape.lineTo(px, py);
    }
    const star = new THREE.Mesh(new THREE.ExtrudeGeometry(starShape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 }),
      new THREE.MeshToonMaterial({ color: 0xFFD93D }));
    star.position.z = -0.17;
    starGroup.add(star);
    const hubLabel = makeLabel(jen.worldName, { emoji: jen.emoji, scale: 0.95 });
    hubLabel.position.set(0, 1.9, 0);
    starGroup.add(hubLabel);
    starGroup.position.set(0, 0.6, -2);
    starGroup.userData = { zone: null, hub: true };
    scene.add(starGroup);
    W.anims.push({ type: "spin", obj: starGroup, speed: 0.5 });
    islands.push(starGroup);

    // Camera orbit (custom)
    const cam = { az: 0, pol: 1.18, dist: 16, target: new THREE.Vector3(0, 0.5, -2) };
    function applyCam() {
      camera.position.set(
        cam.target.x + cam.dist * Math.sin(cam.pol) * Math.sin(cam.az),
        cam.target.y + cam.dist * Math.cos(cam.pol),
        cam.target.z + cam.dist * Math.sin(cam.pol) * Math.cos(cam.az)
      );
      camera.lookAt(cam.target);
    }
    applyCam();

    let dragging = false, px = 0, py = 0, idle = 0;
    const dom = renderer.domElement;
    function down(e) { dragging = true; idle = 0; px = (e.touches ? e.touches[0].clientX : e.clientX); py = (e.touches ? e.touches[0].clientY : e.clientY); }
    function move(e) {
      if (!dragging) return;
      const x = (e.touches ? e.touches[0].clientX : e.clientX), y = (e.touches ? e.touches[0].clientY : e.clientY);
      cam.az -= (x - px) * 0.006; cam.pol = Math.max(0.6, Math.min(1.45, cam.pol - (y - py) * 0.004));
      px = x; py = y; idle = 0;
      e.preventDefault();
    }
    function up() { dragging = false; }
    dom.addEventListener("mousedown", down); window.addEventListener("mousemove", move); window.addEventListener("mouseup", up);
    dom.addEventListener("touchstart", down, { passive: true }); dom.addEventListener("touchmove", move, { passive: false }); dom.addEventListener("touchend", up);
    dom.addEventListener("wheel", (e) => { cam.dist = Math.max(9, Math.min(26, cam.dist + e.deltaY * 0.02)); e.preventDefault(); }, { passive: false });

    // Click pick
    W.ray = new THREE.Raycaster();
    const mouseV = new THREE.Vector2();
    let downXY = null;
    dom.addEventListener("pointerdown", (e) => { downXY = [e.clientX, e.clientY]; });
    dom.addEventListener("pointerup", (e) => {
      if (!downXY || Math.hypot(e.clientX - downXY[0], e.clientY - downXY[1]) > 8) return;
      const r = dom.getBoundingClientRect();
      mouseV.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouseV.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      W.ray.setFromCamera(mouseV, camera);
      const hits = W.ray.intersectObjects(islands, true);
      let obj = hits[0] ? hits[0].object : null;
      while (obj && !("zone" in (obj.userData || {}))) obj = obj.parent;
      if (obj && obj.userData) {
        SND.pop();
        if (obj.userData.hub) U.confetti(e.clientX, e.clientY, 40);
        onPick(obj.userData.zone, obj.userData.idx);
      }
    });

    let last = performance.now(), raf = 0;
    function tick(now) {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      idle += dt;
      W.anims.forEach((a) => {
        const t = now / 1000;
        if (a.type === "bob") a.obj.position.y = a.obj.userData.baseY + Math.sin(t * a.speed + a.phase) * a.amp;
        else if (a.type === "spin") { a.obj.rotation.y += a.speed * dt; a.obj.position.y = 0.6 + Math.sin(t * 0.8) * 0.18; }
        else if (a.type === "orbit") { a.ang += a.speed * dt; a.obj.position.x = Math.cos(a.ang) * a.r; a.obj.position.z = Math.sin(a.ang) * a.r; }
        else if (a.type === "float") { const f = a.obj.userData.float; a.obj.position.y = f.y + Math.sin(t * f.speed + f.phase) * f.amp; }
      });
      if (!dragging && idle > 3) cam.az += dt * 0.06;
      applyCam();
      renderer.render(scene, camera);
    }
    raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(() => {
      if (!container.isConnected) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });
    ro.observe(container);

    W.active = { renderer, scene, raf, ro, cleanup: () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); } };
  };

  W.destroy = function () {
    if (!W.active) return;
    cancelAnimationFrame(W.active.raf);
    try { W.active.ro.disconnect(); W.active.cleanup(); W.active.renderer.dispose(); W.active.renderer.domElement.remove(); } catch (e) { }
    W.anims = []; W.active = null;
  };

  // ---- Fallback 2D (jika Three.js gagal dimuat) ----
  W.build2D = function (container, jen, onPick) {
    container.innerHTML = '<div class="map2d"><div class="map2d-hub">' + jen.emoji + " " + U.esc(jen.worldName) + "</div><div class=\"map2d-grid\"></div></div>";
    const grid = container.querySelector(".map2d-grid");
    jen.zones.forEach((z, i) => {
      const m = window.ST.mastery(jen.id).zones[i];
      const card = U.el("button", "map2d-island", '<span class="mi-emoji">' + z.emoji + '</span><span class="mi-name">' + U.esc(z.name) + '</span><span class="mi-prog">' + (m ? m.done + "/" + m.total : "0") + " selesai</span>");
      card.style.setProperty("--zc", z.color || "#FFB020");
      card.onclick = () => { SND.pop(); onPick(z, i); };
      grid.appendChild(card);
    });
  };

  window.App3D = W;
})();
