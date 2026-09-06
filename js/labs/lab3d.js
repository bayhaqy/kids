// Lab 3D: Tata Surya & Molekul (Three.js + fallback 2D)
function registerSolar() {
  App.registerLab({
    id: "solar", name: "Tata Surya 3D", emoji: "🪐",
    desc: "Planet mengorbit Matahari dalam 3D — ketuk planet untuk fakta seru!",
    goal: "Mengenal 8 planet tata surya, urutannya, dan ciri khasnya.",
    grade: "SD K5",
    launch(body, finish) {
      const FACTS = {
        Merkurius: "Planet terkecil & terdekat Matahari. Siangnya 430°C, malamnya −180°C! 🌡️",
        Venus: "Planet terpanas karena efek rumah kaca CO₂. Berputar terbalik! 🔥",
        Bumi: "Rumah kita! Satu-satunya planet berkehidupan yang diketahui. 🌍",
        Mars: "Planet merah berdebu besi oksida. Punya gunung tertinggi: Olympus Mons! ⛰️",
        Juputer: "Raja planet — 1.300 Bumi muat di dalamnya! Punya badai Bintik Merah Raksasa. 🌀",
        Saturnus: "Punya cincin es & batu terindah. Ringannya bisa mengapung di air! 💍",
        Uranus: "Berputar miring 98° seperti bola menggelinding. Es dingin biru-hijau. ❄️",
        Neptunus: "Planet terjauh, anginnya tercepat: 2.100 km/jam! Biru pekat. 💨"
      };
      const PLANETS = [
        ["Merkurius", 0.5, 7, 0.9, "#b8a99a"], ["Venus", 0.8, 10, 0.7, "#e8c07a"],
        ["Bumi", 0.85, 13.5, 0.55, "#4f9de0"], ["Mars", 0.65, 17, 0.45, "#d66a4a"],
        ["Juputer", 1.7, 22, 0.3, "#d8a56c"], ["Saturnus", 1.45, 27.5, 0.24, "#e8d29a"],
        ["Uranus", 1.1, 32, 0.18, "#9adfe8"], ["Neptunus", 1.05, 36, 0.14, "#4a6bd8"]
      ];
      const W = 560, H = 400;
      const L = App.L.layout(body, {
        title: "Eksplorasi Tata Surya",
        formula: "Semakin jauh dari Matahari, semakin lama satu tahun (hukum Kepler III: T² ∝ a³)",
        controls: '<div class="lab-note">🪐 Ketuk planet untuk melihat fakta. Seret untuk memutar sudut pandang!</div>',
        visual: window.THREE ? App.L.makeCanvas(1, 1) : App.L.makeCanvas(W, H),
        tasks: [
          "Ketuk minimal 4 planet berbeda dan baca fakta",
          "Temukan planet terpanas & planet terbesar",
          "Perhatikan: planet terdekat bergerak lebih cepat?"
        ],
        onDone: finish
      });
      const holder = U.$("#lb-vis");
      holder.innerHTML = "";

      if (window.THREE) {
        holder.style.height = "340px";
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x0b0d24);
        const camera = new THREE.PerspectiveCamera(50, holder.clientWidth / 340, 0.1, 300);
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(holder.clientWidth, 340);
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        holder.appendChild(renderer.domElement);
        scene.add(new THREE.AmbientLight(0xffffff, 0.5));
        const sunLight = new THREE.PointLight(0xfff3d6, 1.6, 200);
        scene.add(sunLight);
        const sun = new THREE.Mesh(new THREE.SphereGeometry(3.2, 24, 24), new THREE.MeshBasicMaterial({ color: 0xFFC93D }));
        scene.add(sun);
        // starfield
        const sg = new THREE.BufferGeometry();
        const sp = new Float32Array(600 * 3);
        for (let i = 0; i < 600; i++) { sp[i * 3] = (Math.random() - 0.5) * 200; sp[i * 3 + 1] = (Math.random() - 0.5) * 120; sp[i * 3 + 2] = (Math.random() - 0.5) * 200; }
        sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
        scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.4 })));

        const planets = [];
        PLANETS.forEach(([name, r, orbit, speed, color]) => {
          const g = new THREE.Group();
          const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 20), new THREE.MeshToonMaterial({ color: new THREE.Color(color) }));
          g.add(mesh);
          if (name === "Saturnus") {
            const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 1.6, r * 0.22, 8, 40), new THREE.MeshToonMaterial({ color: 0xd9c07a }));
            ring.rotation.x = 1.3; g.add(ring);
          }
          const orbitLine = new THREE.Mesh(new THREE.TorusGeometry(orbit, 0.02, 6, 80), new THREE.MeshBasicMaterial({ color: 0x2a2f55 }));
          orbitLine.rotation.x = Math.PI / 2; scene.add(orbitLine);
          scene.add(g);
          planets.push({ g, orbit, speed, name, r });
        });
        let az = 0.6, pol = 1.1, dist = 55, drag = null, picked = null;
        const ray = new THREE.Raycaster(), mv = new THREE.Vector2();
        function cam() {
          camera.position.set(dist * Math.sin(pol) * Math.sin(az), dist * Math.cos(pol), dist * Math.sin(pol) * Math.cos(az));
          camera.lookAt(0, 0, 0);
        }
        const dom = renderer.domElement;
        dom.addEventListener("pointerdown", (e) => drag = { x: e.clientX, y: e.clientY });
        window.addEventListener("pointermove", (e) => { if (drag) { az += (e.clientX - drag.x) * 0.006; pol = U.clamp(pol - (e.clientY - drag.y) * 0.005, 0.3, 2.6); drag = { x: e.clientX, y: e.clientY }; } });
        window.addEventListener("pointerup", () => drag = null);
        dom.addEventListener("wheel", (e) => { dist = U.clamp(dist + e.deltaY * 0.05, 20, 110); e.preventDefault(); }, { passive: false });
        dom.addEventListener("click", (e) => {
          const r = dom.getBoundingClientRect();
          mv.x = ((e.clientX - r.left) / r.width) * 2 - 1; mv.y = -((e.clientY - r.top) / r.height) * 2 + 1;
          ray.setFromCamera(mv, camera);
          const hits = ray.intersectObjects(planets.map((p) => p.g), true);
          if (hits[0]) {
            let obj = hits[0].object;
            while (obj.parent && !planets.some((p) => p.g === obj)) obj = obj.parent;
            const pl = planets.find((p) => p.g === obj);
            if (pl) { picked = pl.name; SND.pop(); U.confetti(e.clientX, e.clientY, 16); L.setReads(["🪐 <b>" + pl.name + "</b>", FACTS[pl.name] || ""]); }
          }
        });
        let raf, t0 = performance.now();
        (function tick(now) {
          raf = requestAnimationFrame(tick);
          planets.forEach((p) => {
            const a = (now / 1000) * p.speed + p.orbit;
            p.g.position.set(Math.cos(a) * p.orbit, 0, Math.sin(a) * p.orbit);
            p.g.rotation.y += 0.01;
          });
          cam();
          renderer.render(scene, camera);
        })(t0);
        const obs = new MutationObserver(() => { if (!document.body.contains(renderer.domElement)) { cancelAnimationFrame(raf); obs.disconnect(); renderer.dispose(); } });
        obs.observe(document.body, { childList: true, subtree: true });
        L.setReads(["🪐 Ketuk planet untuk fakta seru!"]);
      } else {
        // fallback 2D
        const cv = App.L.makeCanvas(W, 340);
        holder.appendChild(cv);
        const c = cv.getContext("2d");
        let t = 0, raf2 = null;
        const pos2d = [];
        (function loop() {
          raf2 = requestAnimationFrame(loop);
          t += 0.01;
          c.fillStyle = "#0b0d24"; c.fillRect(0, 0, W, 340);
          for (let i = 0; i < 80; i++) { c.fillStyle = "#fff"; c.fillRect((i * 97) % W, (i * 61) % 340, 2, 2); }
          c.fillStyle = "#FFC93D"; c.beginPath(); c.arc(W / 2, 170, 26, 0, 7); c.fill();
          PLANETS.forEach(([name, r, orbit, speed, color], i) => {
            const a = t * speed * 2 + i;
            const x = W / 2 + Math.cos(a) * orbit * 3.4, y = 170 + Math.sin(a) * orbit * 1.4;
            pos2d[i] = { x, y, name };
            c.fillStyle = color; c.beginPath(); c.arc(x, y, r * 5, 0, 7); c.fill();
          });
        })();
        cv.addEventListener("click", (e) => {
          const r = cv.getBoundingClientRect();
          const x = (e.clientX - r.left) * (W / r.width), y = (e.clientY - r.top) * (340 / r.height);
          pos2d.forEach((p) => {
            if (Math.hypot(p.x - x, p.y - y) < 20) { L.setReads(["🪐 <b>" + p.name + "</b>", FACTS[p.name] || ""]); SND.pop(); }
          });
        });
      }
    }
  });
}
function registerMolecule() {
  App.registerLab({
    id: "molecule", name: "Penampil Molekul 3D", emoji: "🧊",
    desc: "Putar molekul nyata dalam 3D: air, CO₂, metana, alkohol & lainnya.",
    goal: "Memahami bentuk molekul (geometri) dan ikatan kovalen.",
    grade: "SMP K7 · SMA K10",
    launch(body, finish) {
      const L = App.L.layout(body, {
        title: "Geometri Molekul",
        formula: "Ikatan kovalen = berbagi pasangan elektron · Bentuk molekul ditentukan teori VSEPR",
        controls: '<div class="lab-ctrl"><label>Molekul</label><div class="mol-btns" id="ml-btns"></div></div><div class="lab-note">Seret untuk memutar! Bandingkan bentuk H₂O (bengkok) dengan CO₂ (linear).</div>',
        visual: App.L.makeCanvas(1, 1),
        tasks: [
          "Amati minimal 4 molekul berbeda",
          "Temukan molekul berbentuk linear",
          "Temukan molekul berbentuk tetrahedral (4 sisi)",
          "Bandingkan ikatan dalam H₂O dan CH₄"
        ],
        onDone: finish
      });
      const holder = U.$("#lb-vis");
      holder.innerHTML = "";
      holder.style.height = "340px";
      const MOLS = window.KDATA.banks.molecules;
      const btns = U.$("#ml-btns");
      const SIZES = { H: 0.32, O: 0.55, C: 0.6, N: 0.56 };
      const COLORS = { H: 0xf5f5f5, O: 0xe84a5a, C: 0x444a55, N: 0x4a6be8 };

      if (window.THREE) {
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x101830);
        const camera = new THREE.PerspectiveCamera(50, holder.clientWidth / 340, 0.1, 100);
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(holder.clientWidth, 340);
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        holder.appendChild(renderer.domElement);
        scene.add(new THREE.AmbientLight(0xffffff, 0.8));
        const dl = new THREE.DirectionalLight(0xffffff, 0.7); dl.position.set(4, 6, 5); scene.add(dl);
        let group = new THREE.Group(); scene.add(group);
        let az = 0.4, pol = 1.2, dist = 6, drag = null;
        function cam() {
          camera.position.set(dist * Math.sin(pol) * Math.sin(az), dist * Math.cos(pol), dist * Math.sin(pol) * Math.cos(az));
          camera.lookAt(0, 0, 0);
        }
        const dom = renderer.domElement;
        dom.addEventListener("pointerdown", (e) => drag = { x: e.clientX, y: e.clientY });
        window.addEventListener("pointermove", (e) => { if (drag) { az += (e.clientX - drag.x) * 0.008; pol = U.clamp(pol - (e.clientY - drag.y) * 0.006, 0.2, 2.8); drag = { x: e.clientX, y: e.clientY }; } });
        window.addEventListener("pointerup", () => drag = null);
        dom.addEventListener("wheel", (e) => { dist = U.clamp(dist + e.deltaY * 0.01, 3, 14); e.preventDefault(); }, { passive: false });

        function show(name) {
          const m = MOLS[name];
          if (!m) return;
          scene.remove(group); group = new THREE.Group();
          m.atoms.forEach(([el, x, y, z]) => {
            const s = new THREE.Mesh(new THREE.SphereGeometry(SIZES[el] || 0.5, 20, 20), new THREE.MeshToonMaterial({ color: COLORS[el] || 0x99a }));
            s.position.set(x * 1.6, y * 1.6, z * 1.6);
            group.add(s);
          });
          m.bonds.forEach(([a, b]) => {
            const p1 = new THREE.Vector3(m.atoms[a][1] * 1.6, m.atoms[a][2] * 1.6, m.atoms[a][3] * 1.6);
            const p2 = new THREE.Vector3(m.atoms[b][1] * 1.6, m.atoms[b][2] * 1.6, m.atoms[b][3] * 1.6);
            const mid = p1.clone().add(p2).multiplyScalar(0.5);
            const len = p1.distanceTo(p2);
            const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 8), new THREE.MeshToonMaterial({ color: 0xbfc8dd }));
            cyl.position.copy(mid);
            cyl.lookAt(p2); cyl.rotateX(Math.PI / 2);
            group.add(cyl);
          });
          scene.add(group);
          L.setReads(["🧊 <b>" + name + "</b>", m.info]);
          SND.pop();
        }
        Object.keys(MOLS).forEach((name) => {
          const b = U.el("button", "lab-chip", name);
          b.onclick = () => { U.$$(".mol-btns .lab-chip", body).forEach((x) => x.classList.remove("on")); b.classList.add("on"); show(name); };
          btns.appendChild(b);
        });
        let raf;
        (function tick() {
          raf = requestAnimationFrame(tick);
          if (!drag) az += 0.004;
          cam();
          renderer.render(scene, camera);
        })();
        const obs = new MutationObserver(() => { if (!document.body.contains(renderer.domElement)) { cancelAnimationFrame(raf); obs.disconnect(); renderer.dispose(); } });
        obs.observe(document.body, { childList: true, subtree: true });
        show("H₂O");
      } else {
        const cv = App.L.makeCanvas(560, 340); holder.appendChild(cv);
        const c = cv.getContext("2d");
        c.fillStyle = "#101830"; c.fillRect(0, 0, 560, 340);
        c.fillStyle = "#fff"; c.font = "16px Nunito"; c.textAlign = "center";
        c.fillText("Mode 3D tidak tersedia — tampilan 2D sederhana", 280, 40);
        const names = Object.keys(MOLS);
        let ni = 0;
        names.forEach((name) => {
          const b = U.el("button", "lab-chip", name);
          b.onclick = () => {
            const m = MOLS[name];
            c.fillStyle = "#101830"; c.fillRect(0, 0, 560, 340);
            c.fillStyle = "#fff"; c.font = "bold 22px Nunito"; c.fillText(name, 280, 60);
            m.atoms.forEach(([el, x, y]) => {
              c.fillStyle = "#" + (COLORS[el] || 0x99a).toString(16).padStart(6, "0");
              c.beginPath(); c.arc(280 + x * 160, 190 - y * 160, el === "H" ? 12 : 20, 0, 7); c.fill();
            });
            m.bonds.forEach(([a, b2]) => {
              c.strokeStyle = "#bfc8dd"; c.lineWidth = 5;
              c.beginPath(); c.moveTo(280 + m.atoms[a][1] * 160, 190 - m.atoms[a][2] * 160); c.lineTo(280 + m.atoms[b2][1] * 160, 190 - m.atoms[b2][2] * 160); c.stroke();
            });
            c.fillStyle = "#cdd6f4"; c.font = "13px Nunito";
            c.fillText(m.info, 280, 310);
          };
          btns.appendChild(b);
        });
      }
    }
  });
}
registerSolar();
registerMolecule();
