window.KDATA = window.KDATA || {};
// TK / PAUD — Pulau Ceria (materi diskrit, TIDAK tumpang tindih dengan SD)
window.KDATA.tk = {
  id: "tk",
  name: "TK / PAUD",
  grades: "Usia 4-6",
  emoji: "🎈",
  worldName: "Pulau Ceria",
  tagline: "Belajar huruf, angka, warna, dan sopan santun sambil bermain!",
  color: "#FF8FA3",
  zones: [
    { id: "tk-huruf", name: "Kota Huruf", emoji: "🔤", color: "#FF6B9D", desc: "Kenalan dengan teman-teman huruf di kota yang ramai!", nodes: [
      { id: "tk-huruf-01", title: "Huruf A sampai L", grade: "TK", emoji: "🅰️", xp: 10,
        pages: [
          { h: "Teman Baru A-L", p: "Ada 12 teman huruf: A, B, C, D, E, F, G, H, I, J, K, L. Setiap huruf punya suara sendiri. A untuk Apel, B untuk Bebek, C untuk Cicak. Ayo sapa satu per satu!" },
          { h: "Cari Huruf di Rumah", p: "Huruf ada di mana-mana. Lihat huruf L di Lapangan, huruf G di Gelas, huruf K di Kalender. Ketika jalan-jalan, coba cari huruf di papan nama. Seru kan, berburu huruf?" },
          { fun: "Tahukah kamu? Huruf A berasal dari gambar kepala sapi yang diputar balik. Namanya alif!" }
        ],
        key: "Huruf A sampai L punya suara dan wajah masing-masing.",
        quiz: [
          { q: "Apel dimulai dengan huruf...", o: ["A", "B", "C"], a: 0, e: "A-pel. Huruf pertamanya A!" },
          { q: "Huruf setelah C adalah...", o: ["D", "A", "L"], a: 0, e: "Urutannya A, B, C, D. Lanjut ke D!" },
          { q: "Bebek dimulai dengan huruf...", o: ["B", "E", "K"], a: 0, e: "B-e-bek. Huruf pertamanya B." }
        ], link: { type: "game", id: "memory" } },
      { id: "tk-huruf-02", title: "Huruf M sampai Z", grade: "TK", emoji: "🆎", xp: 10,
        pages: [
          { h: "Teman Baru M-Z", p: "Sekarang 14 teman lagi: M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z. M untuk Mangga, N untuk Nanas, O untuk Obor. Semakin sering disapa, semakin hafal!" },
          { h: "Nyanyikan Alphabot", p: "Coba ucapkan pelan: em-en-o-pe-kiu-er-es-te-u. Lalu ucapkan cepat. Sekarang ucapkan sambil bertepuk tangan satu kali setiap huruf. Tubuh ikut gerak, ingatan makin kuat." },
          { fun: "Tahukah kamu? Z adalah huruf terakhir. Bayangkan membaca buku tanpa huruf Z, kata Zoo jadi Zoh!" }
        ],
        key: "Huruf M-Z melengkapi 26 teman huruf kita.",
        quiz: [
          { q: "Mangga dimulai dengan huruf...", o: ["M", "N", "P"], a: 0, e: "M-a-nga. Huruf pertamanya M!" },
          { q: "Huruf terakhir abjad adalah...", o: ["Z", "Y", "A"], a: 0, e: "Benar, Z. Setelah Z tidak ada lagi." },
          { q: "Nanas dimulai dengan huruf...", o: ["N", "M", "O"], a: 0, e: "N-a-nas. Huruf N!" }
        ] },
      { id: "tk-huruf-03", title: "Vokal A I U E O", grade: "TK", emoji: "🅾️", xp: 10,
        pages: [
          { h: "Huruf Penyanyi", p: "A, I, U, E, O disebut huruf vokal. Suaranya enak dipanjangkan: Aaaaa, Iiii, Uuu. Coba nyanyikan A-I-U-E-O dengan nada naik seperti tangga. Vokal membuat kata bisa dilafalkan." },
          { h: "Vokal di Kata", p: "Setiap kata punya vokal. Ka-ta ada A dan A. Ba-ju ada A dan U. Coba cari vokal di namamu sendiri. Namamu ada berapa vokal?" },
          { fun: "Tahukah kamu? Kalau kamu bersuara Aaaa sambil menyentuh tenggorokan, rasanya ada yang bergetar. Itu pita suaramu!" }
        ],
        key: "Vokal A I U E O adalah huruf bersuara yang bisa dipanjangkan.",
        quiz: [
          { q: "Mana yang bukan vokal?", o: ["B", "A", "U"], a: 0, e: "Vokal hanya A, I, U, E, O. Jadi B bukan vokal." },
          { q: "Vokal ada berapa?", o: ["5", "3", "26"], a: 0, e: "Lima: A, I, U, E, O." },
          { q: "Vokal pada kata BAJU adalah...", o: ["A dan U", "B dan J", "I dan E"], a: 0, e: "B-A-J-U: vokalnya A dan U." }
        ] },
      { id: "tk-huruf-04", title: "Suku Kata ba-bi-bu", grade: "TK", emoji: "🎵", xp: 10,
        pages: [
          { h: "Gabungkan Huruf", p: "Kalau huruf B ketemu vokal, jadilah suku kata: ba, bi, bu, be, bo. Suku kata itu seperti gerbong kereta. Gerbong-gerbong disambung jadi kata: ba-ju, bu-ku, ba-bi." },
          { h: "Kereta Suku Kata", p: "Coba: B-U-K-U dibaca bu-ku, BUKU! Lalu M-A-T-A jadi ma-ta, MATA. Susun gerbong dari namamu. Namamu terdiri dari suku kata apa?" },
          { fun: "Tahukah kamu? Kata Indonesia mudah dibaca karena tiap suku kata selalu ada vokalnya, seperti gerbong yang selalu punya roda!" }
        ],
        key: "Konsonan + vokal = suku kata; suku kata digabung menjadi kata.",
        quiz: [
          { q: "Ba + ju menjadi...", o: ["Baju", "Buja", "Juba"], a: 0, e: "ba-ju, BAJU! Pakaian di badan." },
          { q: "Buku terdiri dari suku kata...", o: ["bu-ku", "ba-ku", "bu-ka"], a: 0, e: "B-U-K-U dibaca bu-ku." },
          { q: "ma-ta adalah suku kata dari kata...", o: ["Mata", "Tama", "Mati"], a: 0, e: "ma-ta = MATA, alat penglihatan kita." }
        ], link: { type: "game", id: "words" } },
      { id: "tk-huruf-05", title: "Kata di Rumah", grade: "TK", emoji: "🏠", xp: 10,
        pages: [
          { h: "Berburu Kata", p: "Di rumah banyak benda: meja, kursi, pintu, jendela, gelas, sendok. Setiap benda punya nama. Kata adalah label benda. Kalau tahu katanya, kita bisa minta tolong dengan jelas." },
          { h: "Permainan Papan Kata", p: "Tunjuk satu benda, ucapkan namanya, lalu sebutkan suku katanya. Me-ja, MEJA! Gel-as, GELAS! Main bergantian dengan ayah, ibu, atau kakak." },
          { fun: "Tahukah kamu? Anak usiamu mengenal sekitar 2000 kata. Wah, kamu hebat ya sudah menyimpan begitu banyak kata di kepala!" }
        ],
        key: "Setiap benda di rumah punya nama yang bisa kita ucapkan.",
        quiz: [
          { q: "Alat untuk makan nasi adalah...", o: ["Sendok", "Gelas", "Bantal"], a: 0, e: "Sendok untuk menakar dan menyuapkan makanan." },
          { q: "Untuk minum kita pakai...", o: ["Gelas", "Meja", "Kursi"], a: 0, e: "Gelas tempat minuman. Meja dan kursi bukan untuk minum." },
          { q: "Me-ja adalah suku kata dari...", o: ["Meja", "Maja", "Mesja"], a: 0, e: "me-ja = MEJA, tempat menaruh barang." }
        ] },
      { id: "tk-huruf-06", title: "Cerita Si Kancil", grade: "TK", emoji: "🦌", xp: 10,
        pages: [
          { h: "Kancil dan Buaya", p: "Si Kancil ingin menyeberang sungai untuk memetik buah. Buaya lapar menunggu di sungai. Kancil pintar berkata: Buaya semua, kancil akan menghitung kalian. Buaya berbaris, dan Kancil melompati punggung mereka satu per satu sampai seberang!" },
          { h: "Pelajaran dari Cerita", p: "Kancil selamat karena berpikir cerdas, bukan karena kuat. Ketika sulit, berhenti sebentar, pikirkan cara. Kadang jawaban ada di kepala kita, bukan di otot." },
          { fun: "Tahukah kamu? Cerita Kancil sudah diceritakan ratusan tahun di Indonesia, bahkan sampai ke negeri Belanda!" }
        ],
        key: "Berpikir cerdas membantu menyelesaikan masalah.",
        quiz: [
          { q: "Si Kancil menyeberang dengan...", o: ["Melompati punggung buaya", "Berrenang sendiri", "Terbang"], a: 0, e: "Kancil memakai punggung buaya yang berbaris sebagai jembatan." },
          { q: "Pelajaran ceritanya adalah...", o: ["Berpikir cerdas", "Melompat tinggi", "Makan buah"], a: 0, e: "Kecerdasan menyelamatkan Kancil." },
          { q: "Kancil ingin memetik...", o: ["Buah", "Ikan", "Bunga"], a: 0, e: "Buah di seberang sungai tujuannya." }
        ] }
    ] },
    { id: "tk-angka", name: "Desa Angka", emoji: "🔢", color: "#F59E0B", desc: "Desa riang tempat angka-angka bermain!", nodes: [
      { id: "tk-angka-01", title: "Angka 1 sampai 5", grade: "TK", emoji: "🖐️", xp: 10,
        pages: [
          { h: "Satu, Dua, Tiga, Empat, Lima", p: "Angka 1, 2, 3, 4, 5 adalah lima teman pertama. Satu seperti monas berdiri, dua seperti bebek berenang, tiga seperti kupu-kupu sayapnya, empat seperti kursi, lima seperti tanganmu." },
          { h: "Hitung Jari Tanganmu", p: "Buka satu jari: satu! Buka dua jari: dua! Lanjut sampai lima. Sekarang hitung benda di sekitarmu: sendok, bantal, mainan. Berapa semuanya?" },
          { fun: "Tahukah kamu? Bebek muda yang baru menetas menganggap benda bergerak pertama yang dilihatnya adalah ibunya!" }
        ],
        key: "Angka 1-5 menyatakan banyak benda dari satu sampai lima.",
        quiz: [
          { q: "Mana angka tiga?", o: ["3", "2", "5"], a: 0, e: "Tiga ditulis 3, seperti kupu-kupu terbalik." },
          { q: "Berapa jari satu tangan?", o: ["5", "3", "10"], a: 0, e: "Satu tangan punya 5 jari." },
          { q: "2 + 1 = ...", o: ["3", "4", "1"], a: 0, e: "Dua ditambah satu menjadi tiga." }
        ], link: { type: "game", id: "catch" } },
      { id: "tk-angka-02", title: "Angka 6 sampai 10", grade: "TK", emoji: "🔟", xp: 10,
        pages: [
          { h: "Lima Tambah Lima Teman", p: "Sekarang enam, tujuh, delapan, sembilan, sepuluh. Enam seperti ceri, tujuh seperti bendera, delapan seperti salju, sembilan seperti balon bertali, sepuluh seperti dua tangan." },
          { h: "Hitung Dua Tangan", p: "Buka tangan kiri: 5. Buka tangan kanan: 10! Kedua tangan kita adalah mesin hitung. Hitung kaki juga ada berapa? Benar, dua. Dua kaki kali lima jari kaki sama sepuluh!" },
          { fun: "Tahukah kamu? Gajah punya 5 kuku di kaki belakangnya, tapi 4 saja di kaki depannya. Aneh tapi nyata!" }
        ],
        key: "Angka 6-10 melanjutkan hitungan sampai sepuluh.",
        quiz: [
          { q: "Mana angka delapan?", o: ["8", "6", "9"], a: 0, e: "Delapan ditulis 8, seperti salju." },
          { q: "5 + 5 = ...", o: ["10", "8", "9"], a: 0, e: "Lima ditambah lima sama dengan sepuluh." },
          { q: "Angka setelah 9 adalah...", o: ["10", "8", "7"], a: 0, e: "Urutannya 8, 9, 10." }
        ] },
      { id: "tk-angka-03", title: "Angka 11 sampai 20", grade: "TK", emoji: "🎯", xp: 10,
        pages: [
          { h: "Jauh Lebih Banyak", p: "Sebelas, dua belas, tiga belas, sampai dua puluh. Nama mereka mirip: belas-belas. Sebelas punya satu belas, dua puluh berarti dua kali sepuluh. Angka besar dibuat dari gabungan angka kecil." },
          { h: "Sepuluh Plus Berapa", p: "Dua belas adalah 10 dan 2. Lima belas adalah 10 dan 5. Kalau 10 kelereng kamu punya, ditambah 3 lagi, jadi berapa? Tiga belas! Kamu sudah menghitung belas-belas." },
          { fun: "Tahukah kamu? Kaki seribu punya banyak kaki, tapi namanya seribu padahal kakinya sekitar 750. Hampir seribu!" }
        ],
        key: "Angka belas berarti sepuluh ditambah angka kecil.",
        quiz: [
          { q: "10 + 2 = ...", o: ["12", "20", "21"], a: 0, e: "Sepuluh ditambah dua adalah dua belas." },
          { q: "Angka setelah 14 adalah...", o: ["15", "16", "13"], a: 0, e: "Empat belas lalu lima belas." },
          { q: "Mana yang paling banyak?", o: ["18", "12", "15"], a: 0, e: "18 lebih besar dari 15 dan 12." }
        ] },
      { id: "tk-angka-04", title: "Berhitung Benda", grade: "TK", emoji: "🧮", xp: 10,
        pages: [
          { h: "Tunjuk dan Hitung", p: "Berhitung paling asyik sambil menunjuk benda satu per satu. Tunjuk, ucapkan: satu, dua, tiga. Setiap benda hanya dihitung satu kali. Kalau bingung, geser benda ke tumpukan sudah dihitung." },
          { h: "Latihan di Rumah", p: "Hitung sendok di rak: berapa? Hitung kursi di ruang tamu: berapa? Hitung bintang di langit malam? Wah itu terlalu banyak, tidak habis dihitung. Makanya ada kata banyaaak sekali." },
          { fun: "Tahukah kamu? Matahari punya bintang tetangga yang bisa dihitung dengan teleskop, tapi bintang di galaksi dihitung dengan jutaan!" }
        ],
        key: "Hitung benda satu per satu tanpa terlewat dan tanpa diulang.",
        quiz: [
          { q: "Ada 3 kucing, 1 pergi. Tinggal...", o: ["2", "4", "1"], a: 0, e: "Tiga kurang satu menjadi dua." },
          { q: "Hitung: 🍎🍎🍎🍎. Ada berapa?", o: ["4", "3", "5"], a: 0, e: "Ada 4 apel." },
          { q: "Berhitung harus...", o: ["Satu per satu", "Semua sekaligus", "Sambil lari"], a: 0, e: "Satu per satu supaya tidak terlewat." }
        ], link: { type: "game", id: "catch" } },
      { id: "tk-angka-05", title: "Banyak & Sedikit", grade: "TK", emoji: "⚖️", xp: 10,
        pages: [
          { h: "Lebih Banyak atau Lebih Sedikit", p: "Dua kelompok bisa dibandingkan. Kelompok bintang ada 5, kelompok bulan ada 2. Bintang lebih banyak, bulan lebih sedikit. Membandingkan membantu kita memilih yang lebih banyak." },
          { h: "Adil atau Tidak", p: "Kamu dan teman berbagi kue. Kamu 3, temanmu 1. Siapa yang lebih banyak? Kamu! Supaya adil, temanmu perlu tambah kue. Berbagi itu menyenangkan kalau seimbang." },
          { fun: "Tahukah kamu? Semut bisa tahu kelompoknya lebih banyak atau kurang dengan mencium jumlah kawan lewat bau khusus!" }
        ],
        key: "Bandingkan dua kelompok: mana lebih banyak, mana lebih sedikit.",
        quiz: [
          { q: "Kelompok mana yang lebih banyak? 🚗🚗🚗 atau 🚗🚗", o: ["Yang 3 mobil", "Yang 2 mobil", "Sama"], a: 0, e: "3 lebih banyak dari 2." },
          { q: "5 permen dibanding 2 permen, 5 lebih...", o: ["Banyak", "Sedikit", "Sama"], a: 0, e: "5 lebih banyak dari 2." },
          { q: "Kalau ingin adil, 4 kue dibagi 2 anak masing-masing...", o: ["2 kue", "1 kue", "3 kue"], a: 0, e: "Empat dibagi dua orang menjadi dua kue tiap anak." }
        ] },
      { id: "tk-angka-06", title: "Pola & Urutan", grade: "TK", emoji: "🧩", xp: 10,
        pages: [
          { h: "Pola Berulang", p: "Pola adalah susunan yang berulang. Merah, biru, merah, biru, lalu apa? Merah lagi! Tubuh kita juga punya pola: jari besar, jari kecil, jari besar, jari kecil." },
          { h: "Urutan Kegiatan", p: "Hari punya urutan: pagi, siang, sore, malam. Cuci tangan urutannya: basahi, sabuni, gosok, bilas. Kalau urutan terbalik, hasilnya kacau. Mengenal urutan membuat kita rapi." },
          { fun: "Tahukah kamu? Sarang lebah dibuat dengan pola segi enam yang berulang ratusan kali. Lebah adalah ahli pola!" }
        ],
        key: "Pola berulang dan urutan membantu menebak yang berikutnya.",
        quiz: [
          { q: "🔴🔵🔴🔵 berikutnya...", o: ["🔴", "🔵", "🟢"], a: 0, e: "Polanya merah-biru berulang, jadi merah lagi." },
          { q: "Urutan hari yang benar: pagi, siang, lalu...", o: ["Sore", "Malam", "Pagi lagi"], a: 0, e: "Setelah siang tiba sore hari." },
          { q: "1, 2, 3, selanjutnya...", o: ["4", "5", "2"], a: 0, e: "Menghitung maju, setelah tiga adalah empat." }
        ] }
    ] },
    { id: "tk-warna", name: "Taman Warna & Bentuk", emoji: "🌈", color: "#8B5CF6", desc: "Taman penuh warna pelangi dan bentuk menarik!", nodes: [
      { id: "tk-warna-01", title: "Warna Dasar", grade: "TK", emoji: "🎨", xp: 10,
        pages: [
          { h: "Dunia Penuh Warna", p: "Warna membuat dunia indah. Merah seperti tomat, kuning seperti pisang, biru seperti langit. Ada juga hijau seperti daun, oranye seperti jeruk, dan ungu seperti anggur." },
          { h: "Berburu Warna", p: "Cari warna di rumah: bantal warna apa? Gelas warna apa? Rambutmu warna apa? Menebak warna benda melatih mata untuk jeli." },
          { fun: "Tahukah kamu? Kucing tidak bisa melihat warna merah, dunia mereka lebih banyak abu-abu dan biru!" }
        ],
        key: "Warna dasar: merah, kuning, biru, hijau, oranye, ungu.",
        quiz: [
          { q: "Pisang berwarna...", o: ["Kuning", "Merah", "Biru"], a: 0, e: "Pisang matang berwarna kuning." },
          { q: "Langit siang cerah berwarna...", o: ["Biru", "Hijau", "Kuning"], a: 0, e: "Langit cerah berwarna biru." },
          { q: "Daun berwarna...", o: ["Hijau", "Ungu", "Oranye"], a: 0, e: "Daun berwarna hijau." }
        ], link: { type: "game", id: "sort" } },
      { id: "tk-warna-02", title: "Campuran Warna", grade: "TK", emoji: "🖌️", xp: 10,
        pages: [
          { h: "Ajaibnya Mencampur", p: "Kalau merah bertemu kuning jadi oranye. Biru bertemu kuning jadi hijau. Merah bertemu biru jadi ungu. Warna bisa bercampur seperti teman bermain berpelukan." },
          { h: "Percobaan Tiga Warna", p: "Dengan tiga warna saja, merah kuning biru, kita bisa membuat banyak warna baru. Coba bayangkan: merah + kuning + sedikit biru menjadi warna apa? Cokelat seperti tanah!" },
          { fun: "Tahukah kamu? Pelangi punya 7 warna sekaligus: merah, jingga, kuning, hijau, biru, nila, ungu!" }
        ],
        key: "Mencampur warna menghasilkan warna baru.",
        quiz: [
          { q: "Merah + kuning = ...", o: ["Oranye", "Hijau", "Ungu"], a: 0, e: "Merah dan kuning bercampur menjadi oranye." },
          { q: "Biru + kuning = ...", o: ["Hijau", "Merah", "Cokelat"], a: 0, e: "Biru dan kuning menjadi hijau." },
          { q: "Merah + biru = ...", o: ["Ungu", "Oranye", "Kuning"], a: 0, e: "Merah dan biru menjadi ungu." }
        ] },
      { id: "tk-warna-03", title: "Bentuk Dasar", grade: "TK", emoji: "🔺", xp: 10,
        pages: [
          { h: "Kenalan dengan Bentuk", p: "Lingkaran bulat seperti pizza. Persegi punya empat sisi sama. Segitiga punya tiga sisi seperti atap rumah. Bintang berkelip lima lancipnya." },
          { h: "Bentuk di Sekitarmu", p: "Jam dinding bulat, buku persegi, terompet? Coba cari: apa yang bentuknya segitiga di rumah? Atap, potongan kue, tanda panah. Bentuk ada di semua benda." },
          { fun: "Tahukah kamu? Mata lebah melihat gambar seperti kotak-kotak, sehingga bunga besar tampak seperti bintang raksasa!" }
        ],
        key: "Bentuk dasar: lingkaran, persegi, segitiga, bintang.",
        quiz: [
          { q: "Bola berbentuk...", o: ["Bulat", "Persegi", "Segitiga"], a: 0, e: "Bola berbentuk bulat sempurna." },
          { q: "Atap rumah biasanya berbentuk...", o: ["Segitiga", "Persegi", "Bintang"], a: 0, e: "Atap sering berbentuk segitiga agar air hujan meluncur." },
          { q: "Buku tulis berbentuk...", o: ["Persegi", "Bulat", "Segitiga"], a: 0, e: "Buku berbentuk persegi panjang." }
        ], link: { type: "game", id: "sort" } },
      { id: "tk-warna-04", title: "Besar, Kecil, Panjang", grade: "TK", emoji: "📏", xp: 10,
        pages: [
          { h: "Membandingkan Benda", p: "Gajah besar, semut kecil. Jalan panjang, jalan setapak pendek. Bandingkan dua benda: mana yang lebih besar, mana yang lebih panjang. Mata kita hebat membandingkan." },
          { h: "Urutkan dari Kecil", p: "Susun tiga bola: kecil, sedang, besar. Seperti keluarga beruang dalam cerita. Kalau semua besar sama, sulit membedakan. Makanya bandingkan dulu satu per satu." },
          { fun: "Tahukah kamu? Burung kolibri sebesar jempol, sedangkan burung unta lebih besar dari anak kecil. Beda jauh ya!" }
        ],
        key: "Benda bisa dibandingkan: besar-kecil, panjang-pendek.",
        quiz: [
          { q: "Mana yang lebih besar?", o: ["Gajah", "Semut", "Kecoa"], a: 0, e: "Gajah paling besar di antara ketiganya." },
          { q: "Mana yang lebih panjang?", o: ["Kereta api", "Sepeda", "Sendok"], a: 0, e: "Kereta api panjangnya luar biasa." },
          { q: "Bayi biasanya...", o: ["Kecil", "Besar", "Panjang sekali"], a: 0, e: "Bayi kecil, nanti tumbuh besar." }
        ] }
    ] },
    { id: "tk-akhlak", name: "Rumah Akhlak", emoji: "💗", color: "#EC4899", desc: "Rumah hangat tempat belajar jadi anak baik!", nodes: [
      { id: "tk-akhlak-01", title: "Salam & Terima Kasih", grade: "TK", emoji: "👋", xp: 10,
        pages: [
          { h: "Kata Pembuka Hebat", p: "Selamat pagi, selamat siang, assalamualaikum. Sapa dulu sebelum bicara. Orang yang menyapa akan terlihat ramah. Seperti burung yang berkicau, sapaan membuat hati ceria." },
          { h: "Kata Ajaib Terima Kasih", p: "Kalau diberi sesuatu atau ditolong, ucapkan terima kasih. Kata ini ajaib: membuat pemberi ikut senang. Coba ingat, kapan terakhir kamu bilang terima kasih hari ini?" },
          { fun: "Tahukah kamu? Orang yang sering berterima kasih ternyata tidur lebih nyenyak. Kata ajaib memang bikin bahagia!" }
        ],
        key: "Sapa sebelum bicara dan ucapkan terima kasih saat diberi sesuatu.",
        quiz: [
          { q: "Bertemu guru di pagi hari, kita bilang...", o: ["Selamat pagi, Bu", "Ayo pergi", "Sini cepat"], a: 0, e: "Menyapa dengan selamat pagi itu sopan." },
          { q: "Diberi kue oleh nenek, ucapkan...", o: ["Terima kasih, Nek", "Sekali lagi", "Sudah nggak"], a: 0, e: "Berterima kasih membuat pemberi senang." },
          { q: "Kata sopan untuk meminta bantuan adalah...", o: ["Tolong", "Cepat!", "Ambilkan"], a: 0, e: "Kata tolong membuat permintaan jadi sopan." }
        ] },
      { id: "tk-akhlak-02", title: "Permisi & Menunggu Giliran", grade: "TK", emoji: "🤝", xp: 10,
        pages: [
          { h: "Melewati Orang", p: "Kalau mau lewat di antara orang yang sedang bicara, ucapkan permisi. Kata ini seperti lampu kecil yang memberi tahu: aku mau lewat ya, jangan kaget." },
          { h: "Antre Itu Baik", p: "Di ayunan, di toilet, di kasir toko, semua orang ingin duluan. Kalau semua menyerempak, jadi ribut. Berdiri rapi mengantre membuat semua kebagian dengan tenang." },
          { fun: "Tahukah kamu? Pinguin saat turun ke laut berbaris rapi di tepi es. Yang paling depan maju dulu, sisanya mengantre!" }
        ],
        key: "Ucapkan permisi saat lewat dan antre dengan tertib.",
        quiz: [
          { q: "Mau lewat di depan orang, ucapkan...", o: ["Permisi", "Geser dong", "Hore"], a: 0, e: "Permisi membuat orang tahu kita mau lewat." },
          { q: "Di ayunan ramai, yang benar adalah...", o: ["Mengantre", "Merebut", "Mendorong"], a: 0, e: "Antre membuat semua kebagian." },
          { q: "Kalau teman sedang bicara dengan bu guru, kita...", o: ["Tunggu giliran", "Teriak keras", "Tarik bajunya"], a: 0, e: "Menunggu giliran itu sopan." }
        ] },
      { id: "tk-akhlak-03", title: "Berbagi Itu Seru", grade: "TK", emoji: "🍪", xp: 10,
        pages: [
          { h: "Setengah Jadi Dua Kebahagiaan", p: "Satu biskuit untuk dua orang bisa jadi dua kebahagiaan. Patah jadi dua, satu untukmu satu untuk teman. Yang menerima ikut senang, yang memberi hatinya lega." },
          { h: "Berbagi Bukan Berarti Kurang", p: "Banyak anak takut berbagi karena merasa kebagian sedikit. Padahal teman yang diberi akan balik membagi juga. Berbagi itu seperti bola: dilempar akan kembali." },
          { fun: "Tahukah kamu? Monyet kapuchin suka berbagi makanan dengan kawannya. Yang berbagi lebih sering diberi makan kawan-kawannya!" }
        ],
        key: "Berbagi membuat dua orang sama-sama bahagia.",
        quiz: [
          { q: "Punya satu permen dan teman tidak punya, yang baik adalah...", o: ["Membagi dua", "Makan semua", "Sembunyikan"], a: 0, e: "Membagi membuat teman ikut senang." },
          { q: "Orang suka berteman dengan anak yang...", o: ["Suka berbagi", "Suka merebut", "Suka diam saja"], a: 0, e: "Anak yang berbagi disukai teman-temannya." },
          { q: "Setelah berbagi mainan, temanmu akan terasa...", o: ["Senang", "Sedih", "Takut"], a: 0, e: "Berbagi membuat teman senang." }
        ] },
      { id: "tk-akhlak-04", title: "Anak Bersih", grade: "TK", emoji: "🧼", xp: 10,
        pages: [
          { h: "Cuci Tangan Pahlawan", p: "Cuci tangan dengan sabun selama menyanyi lagu Selamat Ulang Tahun dua kali. Basahi, sabuni, gosok sela jari, bilas. Kuman takut pada tangan yang bersih." },
          { h: "Rapikan Mainan", p: "Selesai bermain, kembalikan mainan ke kotaknya. Besok pagi mainan mudah dicari lagi. Merapikan juga melatih otot tangan dan hati supaya rapi." },
          { fun: "Tahukah kamu? Di tangan kita bisa hidup ribuan kuman sekaligus, lebih banyak dari jumlah orang di satu kampung!" }
        ],
        key: "Cuci tangan dengan sabun dan rapikan mainan setelah bermain.",
        quiz: [
          { q: "Sebelum makan, kita harus...", o: ["Cuci tangan", "Main lagi", "Tidur"], a: 0, e: "Tangan bersih membuat makanan aman." },
          { q: "Cara cuci tangan yang benar memakai...", o: ["Sabun", "Tanah", "Daun"], a: 0, e: "Sabun membasmi kuman." },
          { q: "Selesai bermain, mainan harus...", o: ["Dirapikan", "Dibuang", "Ditinggal"], a: 0, e: "Merapikan mainan membuat rapi dan mudah dicari." }
        ] },
      { id: "tk-akhlak-05", title: "Adab Makan", grade: "TK", emoji: "🍽️", xp: 10,
        pages: [
          { h: "Sopan di Meja Makan", p: "Cuci tangan dulu, lalu duduk rapi. Berdoa sebelum makan, makan pelan dengan mulut tertutup, dan tidak bermain makanan. Kalau sudah kenyang, bilang alhamdulillah atau terima kasih." },
          { h: "Bersyukur atas Makanan", p: "Nasi di piring datang dari petani yang bekerja keras. Kalau mengambil, ambil sesuai lauk yang bisa dihabiskan. Makanan tidak boleh dibuang begitu saja." },
          { fun: "Tahukah kamu? Menyendok nasi sampai tidak tersisa membantu bumi, karena makanan terbuang berarti tenaga dan air terbuang juga." }
        ],
        key: "Makan dengan sopan, berdoa, dan tidak menyisakan makanan.",
        quiz: [
          { q: "Sebelum makan sebaiknya...", o: ["Berdoa", "Tidur", "Lari"], a: 0, e: "Berdoa sebagai rasa syukur." },
          { q: "Saat mengunyah makanan, mulut...", o: ["Ditutup", "Dibuka lebar", "Berbicara penuh"], a: 0, e: "Mengunyah dengan mulut tertutup itu sopan." },
          { q: "Makanan yang tersisa sebaiknya...", o: ["Tidak dibuang", "Dibuang ke tempat sampah", "Diberi kucing semua"], a: 0, e: "Ambil secukupnya agar tidak bersisa." }
        ] },
      { id: "tk-akhlak-06", title: "Keluarga & Profesi", grade: "TK", emoji: "👨‍👩‍👧", xp: 10,
        pages: [
          { h: "Anggota Keluargaku", p: "Ada ayah, ibu, kakak, adik, kakek, nenek. Setiap anggota punya peran: ayah dan ibu bekerja dan menyayangi, kakak menemani belajar, adik membuat rumah ramai." },
          { h: "Mengenal Profesi", p: "Guru mengajar di sekolah, dokter menyembuhkan sakit, petani menanam padi, nelayan melaut menangkap ikan, pemadam memadamkan api. Kelak kamu akan memilih satu profesi kesukaanmu." },
          { fun: "Tahukah kamu? Lebah punya profesi juga: ratu bertelur, pekerja mengumpulkan madu, dan penjaga menjaga pintu sarang!" }
        ],
        key: "Keluarga saling menyayangi; setiap profesi berjasa bagi kita.",
        quiz: [
          { q: "Orang yang menyembuhkan sakit adalah...", o: ["Dokter", "Petani", "Sopir"], a: 0, e: "Dokter tugasnya mengobati orang sakit." },
          { q: "Padi di sawah ditanam oleh...", o: ["Petani", "Pilot", "Guru"], a: 0, e: "Petani menanam padi agar kita punya nasi." },
          { q: "Ibu dari ibu kita disebut...", o: ["Nenek", "Bibi", "Tante"], a: 0, e: "Ibunya ibu adalah nenek." }
        ] }
    ] },
    { id: "tk-seni", name: "Ladang Seni & Musik", emoji: "🎶", color: "#10B981", desc: "Ladang gembira penuh lagu, gambar, dan irama!", nodes: [
      { id: "tk-seni-01", title: "Lagu Naik Delman", grade: "TK", emoji: "🐴", xp: 10,
        pages: [
          { h: "Nyanyi Bersama", p: "Naik delman istimewa, duduk di depan saja... Lagu Naik Delman bercerita tentang naik kereta kuda yang digandeng kuda poni dengan rambut diikat pita merah menyala." },
          { h: "Bermain Sambil Nyanyi", p: "Berjajar sambil pegangan bahu seperti naik delman, goyangkan badan mengikuti irama tok-tok-tok-tok. Di bagian belakang, teriak seru: tik... tak... tik... tak... tik... tak... sepir!" },
          { fun: "Tahukah kamu? Delman adalah kereta yang ditarik kuda, dulu jadi kendaraan ojek zaman buyut dan nenek kita!" }
        ],
        key: "Lagu tradisional menyenangkan dinyanyikan sambil bergerak.",
        quiz: [
          { q: "Di lagu Naik Delman, yang duduk di mana?", o: ["Di depan saja", "Di belakang", "Di atap"], a: 0, e: "Duduk istimewa di depan saja." },
          { q: "Delman ditarik oleh...", o: ["Kuda", "Ayam", "Kucing"], a: 0, e: "Delman adalah kereta ditarik kuda." },
          { q: "Bunyi langkah kuda delman dalam lagu...", o: ["Tak tik tak tik", "Meong meong", "Kukuruyuk"], a: 0, e: "Tik tak tik tak seperti langkah kuda." }
        ] },
      { id: "tk-seni-02", title: "Mewarnai Buah", grade: "TK", emoji: "🍓", xp: 10,
        pages: [
          { h: "Gambar Jadi Hidup", p: "Gambar semangka tanpa warna terlihat pucat. Tambahkan hijau di kulitnya, merah di dalamnya, hitam kecil di bijinya. Seketika semangka jadi terlihat segar dan menggoda!" },
          { h: "Pilih Warna yang Pas", p: "Pisang kuning, jeruk oranye, anggur ungu, apel merah. Warna yang tepat membuat buah dikenali. Tapi boleh juga kreatif: apel biru? Wah, apel ajaib!" },
          { fun: "Tahukah kamu? Pewarna makanan merah asli bisa dibuat dari kulit buah delima yang dijadut halus!" }
        ],
        key: "Mewarnai dengan warna yang tepat membuat gambar terlihat nyata.",
        quiz: [
          { q: "Warna semangka bagian dalam adalah...", o: ["Merah", "Biru", "Putih"], a: 0, e: "Daging semangka merah segar." },
          { q: "Pisang matang diwarnai...", o: ["Kuning", "Hijau tua", "Ungu"], a: 0, e: "Pisang matang kuning cerah." },
          { q: "Bijinya semangka berwarna...", o: ["Hitam", "Merah", "Kuning"], a: 0, e: "Biji semangka berwarna hitam." }
        ], link: { type: "game", id: "trace" } },
      { id: "tk-seni-03", title: "Gerak & Irama", grade: "TK", emoji: "🕺", xp: 10,
        pages: [
          { h: "Tubuh Ikut Berirama", p: "Dengarkan bunyi bedug: DUM DUM DUM. Tepuk tangan mengikuti iramanya. Irama adalah pola bunyi cepat atau lambat. Lagu cepat bikin badan ingin melompat, lagu lembut bikin badan melambai." },
          { h: "Permainan Beku-Irama", p: "Ketika musik bunyi, bergeraklah: lompat, putar, ayunkan tangan. Ketika musik berhenti, beku! Jangan bergerak. Siapa yang tetap beku paling lama, dia menang." },
          { fun: "Tahukah kamu? Burung jantang menari dengan irama khusus untuk mengajak pasangannya, seperti pesta dansa di alam!" }
        ],
        key: "Irama cepat atau lambat menggerakkan tubuh kita.",
        quiz: [
          { q: "Irama itu pola dari...", o: ["Bunyi", "Warna", "Bau"], a: 0, e: "Irama adalah pola bunyi." },
          { q: "Musik berhenti saat main beku, kita harus...", o: ["Beku", "Terus lari", "Teriak"], a: 0, e: "Aturan mainnya berhenti dan beku." },
          { q: "Lagu lembut cocok untuk gerakan...", o: ["Melambai", "Melompat", "Berkelahi"], a: 0, e: "Lagu lembut pas dengan gerakan lambat dan lembut." }
        ] },
      { id: "tk-seni-04", title: "Alat Musik", grade: "TK", emoji: "🥁", xp: 10,
        pages: [
          { h: "Kelompok Alat Musik", p: "Gendang dan angklung dimainkan dengan tangan, seruling ditiup, gitar dipetik, piano dipencet. Ada yang bunyinya DUM, ada yang TING, ada yang SROOO. Setiap alat punya suara khas." },
          { h: "Alat Musik dari Dapur", p: "Tidak punya drum? Pakai gelas berisi air dengan tinggi berbeda, ketuk dengan sendok, bunyinya TING TING beda-beda. Kaleng biskuit bisa jadi gendang. Musik ada di mana saja!" },
          { fun: "Tahukah kamu? Angklung dari Jawa Barat dibuat dari bambu dan dimainkan digoyangkan, bunyinya jiwanya orang Sunda!" }
        ],
        key: "Alat musik dimainkan dengan cara dipukul, ditiup, atau dipetik.",
        quiz: [
          { q: "Seruling dimainkan dengan cara...", o: ["Ditiup", "Dipukul", "Digigit"], a: 0, e: "Seruling dibunyikan dengan ditiup." },
          { q: "Angklung terbuat dari...", o: ["Bambu", "Besi", "Kaca"], a: 0, e: "Angklung dari bambu, dimainkan digoyang." },
          { q: "Gendang dibunyikan dengan...", o: ["Dipukul", "Ditiup", "Digoyang"], a: 0, e: "Gendang dimainkan dengan dipukul." }
        ] }
    ] }
  ]
};
