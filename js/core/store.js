// Progress store — XP, koin, streak, misi, lencana (localStorage)
(function () {
  const KEY = "pp_v3";
  const TODAY = () => new Date().toISOString().slice(0, 10);
  const S = { profile: null, data: null };

  function fresh() {
    return {
      xp: 0, coins: 60,
      done: {},            // nodeId -> {stars, ts, xp}
      labs: {},            // labId -> ts
      badges: [],
      streak: { last: null, n: 0 },
      missions: { date: TODAY(), items: [] },
      stats: { lessons: 0, correct: 0, wrong: 0, games: 0, labsDone: 0, mins: 0 },
      bests: {}            // gameId -> best score
    };
  }
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "null");
      if (raw) { S.profile = raw.profile || null; S.data = Object.assign(fresh(), raw.data || {}); }
    } catch (e) { }
    if (!S.data) S.data = fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ profile: S.profile, data: S.data })); } catch (e) { } }

  load();

  const BADGES = [
    { id: "first", name: "Langkah Pertama", emoji: "👣", desc: "Selesaikan materi pertamamu" },
    { id: "five", name: "Kecil tapi Kencang", emoji: "🐣", desc: "Selesaikan 5 materi" },
    { id: "ten", name: "Penjelajah Semangat", emoji: "🚀", desc: "Selesaikan 10 materi" },
    { id: "twenty", name: "Master Kecil", emoji: "🏆", desc: "Selesaikan 20 materi" },
    { id: "fifty", name: "Legenda Belajar", emoji: "👑", desc: "Selesaikan 50 materi" },
    { id: "streak3", name: "Api Semangat", emoji: "🔥", desc: "Belajar 3 hari beruntun" },
    { id: "streak7", name: "Petualang Setia", emoji: "🌟", desc: "Belajar 7 hari beruntun" },
    { id: "game10", name: "Pemain Andal", emoji: "🎮", desc: "Main game 10 kali" },
    { id: "game25", name: "Juara Arcade", emoji: "🕹️", desc: "Main game 25 kali" },
    { id: "lab1", name: "Ilmuwan Cilik", emoji: "🔬", desc: "Coba 1 lab virtual" },
    { id: "lab3", name: "Suka Praktikum", emoji: "⚗️", desc: "Coba 3 lab virtual" },
    { id: "lab6", name: "Direktur Lab", emoji: "🥼", desc: "Coba semua 6 lab" },
    { id: "coin100", name: "Kolektor Koin", emoji: "🪙", desc: "Kumpulkan 100 koin" },
    { id: "coin300", name: "Taipan Koin", emoji: "💰", desc: "Kumpulkan 300 koin" },
    { id: "correct50", name: "Otak Cerah", emoji: "🧠", desc: "Jawab 50 soal dengan benar" },
    { id: "quiz30", name: "Sniper Kuis", emoji: "🎯", desc: "Rekor Quiz Race 30+ benar" }
  ];

  const ST = {
    profile: () => S.profile,
    data: () => S.data,
    badges: BADGES,
    setProfile(p) { S.profile = p; save(); },
    save,

    level() { return Math.floor(Math.sqrt((S.data.xp || 0) / 40)) + 1; },
    levelProg() { const lv = ST.level(); const base = Math.pow(lv - 1, 2) * 40; const next = Math.pow(lv, 2) * 40; return { lv, cur: S.data.xp - base, need: next - base }; },

    touchStreak() {
      const st = S.data.streak, t = TODAY();
      if (st.last === t) return;
      const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      st.n = st.last === y ? st.n + 1 : 1;
      st.last = t;
      checkBadges();
      save();
    },
    addXP(n, silent) { S.data.xp += n; if (!silent) save(); },
    addCoins(n, silent) { S.data.coins += n; if (!silent) { checkBadges(); save(); } },

    completeNode(node, stars) {
      const first = !S.data.done[node.id];
      const prev = S.data.done[node.id];
      const best = prev ? Math.max(prev.stars, stars) : stars;
      S.data.done[node.id] = { stars: best, ts: Date.now() };
      if (first) { S.data.stats.lessons++; S.data.xp += node.xp || 20; S.data.coins += 10 * best; }
      checkBadges(); save();
      return first;
    },
    recordAnswer(correct) { if (correct) S.data.stats.correct++; else S.data.stats.wrong++; },
    recordGame(score, gameId) {
      S.data.stats.games++;
      if (gameId) S.data.bests[gameId] = Math.max(S.data.bests[gameId] || 0, score);
      checkBadges(); save();
    },
    recordLab(id) {
      const first = !S.data.labs[id];
      S.data.labs[id] = Date.now();
      if (first) { S.data.stats.labsDone++; S.data.coins += 15; }
      checkBadges(); save();
      return first;
    },
    labCount() { return Object.keys(S.data.labs).length; },

    mastery(jenjangId) {
      const j = (window.KDATA || {})[jenjangId]; if (!j) return { pct: 0, total: 0, done: 0, zones: [] };
      const zones = j.zones.map((z) => ({ id: z.id, name: z.name, emoji: z.emoji, total: z.nodes.length, done: z.nodes.filter((n) => S.data.done[n.id]).length }));
      const total = zones.reduce((a, z) => a + z.total, 0);
      const done = zones.reduce((a, z) => a + z.done, 0);
      return { pct: total ? Math.round(done / total * 100) : 0, total, done, zones };
    },

    // ---- Misi harian ----
    MISSION_POOL: [
      { id: "lesson", label: "Selesaikan 1 materi", goal: 1, coins: 20 },
      { id: "games", label: "Mainkan 2 game", goal: 2, coins: 15 },
      { id: "correct", label: "Jawab 8 soal dengan benar", goal: 8, coins: 20 },
      { id: "lab", label: "Coba 1 lab virtual", goal: 1, coins: 25 },
      { id: "xp", label: "Kumpulkan 60 XP", goal: 60, coins: 25 }
    ],
    missions() {
      const m = S.data.missions;
      if (m.date !== TODAY()) { m.date = TODAY(); m.items = []; }
      if (!m.items.length) {
        m.items = window.U.shuffle(ST.MISSION_POOL).slice(0, 3).map((x) => ({ id: x.id, label: x.label, goal: x.goal, coins: x.coins, prog: 0, claimed: false }));
        save();
      }
      return m.items;
    },
    missionProgress(id, add) {
      const it = ST.missions().find((i) => i.id === id);
      if (!it || it.claimed) return null;
      it.prog = Math.min(it.goal, it.prog + add);
      if (it.prog >= it.goal && !it.notified) { it.notified = true; window.U && U.toast("Misi selesai: " + it.label, "📋"); SND.unlock(); }
      save();
      return it;
    },
    claimMission(id) {
      const it = ST.missions().find((i) => i.id === id);
      if (!it || it.claimed || it.prog < it.goal) return false;
      it.claimed = true; S.data.coins += it.coins; SND.coin(); save();
      return true;
    },

    avatarUnlocked(av) { return (S.data.unlocked || []).includes(av); },
    buyAvatar(av, price) {
      S.data.unlocked = S.data.unlocked || [];
      if (S.data.unlocked.includes(av)) return true;
      if (S.data.coins < price) return false;
      S.data.coins -= price; S.data.unlocked.push(av); save(); return true;
    },

    addBadge(id) {
      if (!S.data.badges.includes(id)) {
        S.data.badges.push(id);
        const b = BADGES.find((x) => x.id === id);
        if (b) { U.toast("Lencana baru: " + b.name, b.emoji); SND.unlock(); }
      }
    }
  };

  function checkBadges() {
    const d = S.data;
    if (d.stats.lessons >= 1) ST.addBadge("first");
    if (d.stats.lessons >= 5) ST.addBadge("five");
    if (d.stats.lessons >= 10) ST.addBadge("ten");
    if (d.stats.lessons >= 20) ST.addBadge("twenty");
    if (d.stats.lessons >= 50) ST.addBadge("fifty");
    if (d.streak.n >= 3) ST.addBadge("streak3");
    if (d.streak.n >= 7) ST.addBadge("streak7");
    if (d.stats.games >= 10) ST.addBadge("game10");
    if (d.stats.games >= 25) ST.addBadge("game25");
    if (ST.labCount() >= 1) ST.addBadge("lab1");
    if (ST.labCount() >= 3) ST.addBadge("lab3");
    if (ST.labCount() >= 6) ST.addBadge("lab6");
    if (d.coins >= 100) ST.addBadge("coin100");
    if (d.coins >= 300) ST.addBadge("coin300");
    if (d.stats.correct >= 50) ST.addBadge("correct50");
  }

  window.ST = ST;
})();
