# 🌞 Petualangan Pintar v3

Platform belajar interaktif untuk anak **TK sampai SMA** — tayang di **https://bayhaqy.my.id/kids**

## Fitur
- 🗺️ **4 Dunia 3D** (Three.js, dengan fallback 2D): Pulau Ceria (TK), Kepulauan Penjelajah (SD), Kota Lab Sains (SMP), Akademi Masa Depan (SMA)
- 📚 **145 node materi** kurikulum Merdeka — scope & sequence **diskrit antar jenjang** (tanpa tumpang tindih): tiap node berisi 3 halaman materi + fakta seru + 4 soal latihan berpenjelasan
- 🎮 **12 game edukatif fleksibel**: Memory Match, Balloon Pop Matematika, Tracing Fun, Count & Catch, Word Builder, Whack-a-Answer, Ular Tangga Cerdas, Robot Coding, Quiz Race 60s, Sort It!, Setimbangkan Persamaan Kimia, UTBK Sprint (adaptif)
- 🔬 **6 lab sains virtual** (terinspirasi labsains.online): Rangkaian Listrik (seri/paralel), Mikroskop Virtual (4 sampel), Titrasi Asam-Basa (kurva pH real-time), Tata Surya 3D, Penampil Molekul 3D, Persilangan Punnett
- 🏆 Gamifikasi: XP/level, koin, misi harian, 16 lencana, streak, avatar shop, Mode Bebas
- 📊 Dashboard Orang Tua (gerbang soal matematika) + **sertifikat PNG** yang bisa diunduh
- 🔊 Efek suara WebAudio sintetis (tanpa file) — kompatibel offline-ish, ringan

## Teknologi
Vanilla JS SPA statis (tanpa build step), Three.js r149 via CDN (fallback cdnjs), Canvas 2D, WebAudio, localStorage. Font: Fredoka & Nunito.

## Struktur
```
index.html
css/          main.css, games.css
js/core/      utils, audio, store (progress)
js/data/      tk, sd, smp, sma, banks (materi & bank soal)
js/world/     world3d.js (peta 3D + fallback)
js/ui/        app (router/hub), world (materi/kuis), dashboard
js/games/     registry + 12 game
js/labs/      labshell + 6 lab virtual
```

## Menjalankan lokal
```bash
python3 -m http.server 8080
# buka http://localhost:8080
```
