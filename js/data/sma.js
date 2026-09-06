window.KDATA = window.KDATA || {};
window.KDATA.sma = {
  id: "sma",
  name: "SMA / MA",
  grades: "Kelas 10-12",
  emoji: "🎓",
  worldName: "Akademi Masa Depan",
  tagline: "Kuasai sains, matematika, dan taklukkan UTBK!",
  color: "#2F6BFF",
  zones: [
    { id: "sma-fis", name: "Fakultas Fisika", emoji: "🪐", color: "#3B82F6", desc: "Dari pengukuran dasar hingga fisika modern, kuasai hukum alam dengan hitungan yang tajam.", nodes: [
      {
        id: "sma-fis-01",
        title: "Besaran, satuan & pengukuran",
        grade: "Kelas 10",
        emoji: "📏",
        xp: 20,
        pages: [
          { h: "Besaran Pokok & Turunan", p: "Besaran pokok ada tujuh: panjang (meter), massa (kilogram), waktu (sekon), suhu (kelvin), kuat arus (ampere), intensitas cahaya (kandela), dan jumlah zat (mol). Besaran turunan dibentuk dari kombinasi pokok, misalnya kecepatan m/s dan gaya kg m/s^2 yang disebut newton. Menulis satuan dengan benar adalah bahasa wajib fisika. Tanpa satuan, angka hanya hiasan tanpa makna." },
          { h: "Notasi Ilmiah & Angka Penting", p: "Notasi ilmiah menulis 0,00045 m menjadi 4,5 x 10^-4 m agar ringkas dan mudah dihitung. Angka penting adalah semua angka hasil pengukuran yang bermakna, termasuk satu angka taksiran terakhir. Saat mengalikan, hasil dibulatkan mengikuti angka penting paling sedikit. Contoh: 2,4 m x 3,16 m = 7,584 m^2 dibulatkan menjadi 7,6 m^2 karena dua angka penting." },
          { h: "Alat Ukur & Ketidakpastian", p: "Jangka sorong teliti hingga 0,01 cm dan mikrometer sekrup hingga 0,01 mm, sementara neraca mengukur massa. Ketidakpastian alat biasanya setengah dari skala terkecilnya. Pengukuran berulang dilaporkan sebagai rata-rata ditambah atau dikurangi ketidakpastiannya. Pilih alat sesuai urutan besar yang diukur agar hasilnya kredibel." },
          { fun: "Tahukah kamu? Satu meter kini didefinisikan dari jarak tempuh cahaya selama 1/299.792.458 sekon, sehingga definisi meter terikat pada konstanta alam, bukan pada batang logam yang disimpan di museum." }
        ],
        key: "Tujuh besaran pokok dengan satuan SI, notasi ilmiah untuk angka ekstrem, dan ketidakpastian dari skala terkecil adalah fondasi setiap pengukuran fisika.",
        quiz: [
          { q: "Hasil 0,00072 kg dalam notasi ilmiah adalah...", o: ["7,2 x 10^-4 kg", "72 x 10^-4 kg", "7,2 x 10^4 kg", "0,72 x 10^-3 kg"], a: 0, e: "Geser koma empat langkah ke kanan: 0,00072 = 7,2 x 10^-4 kg." },
          { q: "2,5 m x 1,42 m dengan aturan angka penting menghasilkan...", o: ["3,55 m^2", "3,6 m^2", "3,550 m^2", "3,55 m^2 dengan 4 angka penting"], a: 1, e: "Hasil 3,55 dibulatkan ke dua angka penting menjadi 3,6 m^2." },
          { q: "Di antara besaran berikut, yang termasuk besaran turunan adalah...", o: ["Massa", "Waktu", "Gaya", "Suhu"], a: 2, e: "Gaya = massa x percepatan dengan satuan kg m/s^2, jadi termasuk besaran turunan." },
          { q: "Ketelitian jangka sorong adalah...", o: ["0,1 mm", "1 mm", "10 mm", "0,01 mm"], a: 0, e: "Skala nonius memberi ketelitian 0,1 mm (0,01 cm), sedangkan mikrometer sekrup mencapai 0,01 mm." }
        ]
      },
      {
        id: "sma-fis-02",
        title: "Kinematika: GLB & GLBB",
        grade: "Kelas 10",
        emoji: "🏎️",
        xp: 20,
        pages: [
          { h: "GLB: Gerak Lurus Beraturan", p: "GLB adalah gerak lurus dengan kecepatan konstan sehingga percepatan nol. Rumus utamanya s = v t, dengan s jarak, v kecepatan, dan t waktu. Contohnya kereta peluru di jalur lurus yang jarum speedometernya stabil di 300 km/jam. Pada grafik v-t, GLB tampak sebagai garis datar." },
          { h: "GLBB: Kecepatan Berubah", p: "Pada GLBB percepatan konstan dan tidak nol, sehingga kecepatan berubah teratur. Rumus penting: v_t = v_0 + a t dan s = v_0 t + setengah a t^2. Buah jatuh bebas adalah GLBB dengan a = g sekitar 9,8 m/s^2. Satu detik pertama kecepatannya 9,8 m/s, detik kedua 19,6 m/s, dan seterusnya." },
          { h: "Strategi Soal", p: "Tentukan dulu arah positif, lalu catat besaran yang diketahui: v_0, v_t, a, t, atau s. Pilih rumus yang tepat: jika t dicari dan s tak diketahui, pakai v_t = v_0 + a t. Untuk benda dilempar ke atas, a = -g dan kecepatan nol di titik tertinggi. Latihan konsisten membuat pemilihan rumus jadi refleks." },
          { fun: "Tahukah kamu? Mobil balap F1 mampu 0-100 km/jam dalam 2,6 detik, artinya percepatannya sekitar 10,7 m/s^2, lebih besar dari gravitasi!" }
        ],
        key: "GLB: s = v t (kecepatan tetap); GLBB: v_t = v_0 + a t dan s = v_0 t + setengah a t^2.",
        quiz: [
          { q: "Mobil 20 m/s selama 5 s pada GLB. Jaraknya?", o: ["50 m", "100 m", "25 m", "200 m"], a: 1, e: "s = v t = 20 x 5 = 100 m." },
          { q: "Benda dari diam, a = 4 m/s^2, t = 3 s. v_t?", o: ["6 m/s", "12 m/s", "24 m/s", "36 m/s"], a: 1, e: "v_t = v_0 + a t = 0 + 4x3 = 12 m/s." },
          { q: "Ciri GLBB adalah...", o: ["Percepatan konstan dan tidak nol", "Kecepatan konstan", "Percepatan nol", "Arah selalu berubah"], a: 0, e: "GLBB: percepatan tetap, kecepatan berubah teratur." },
          { q: "Bat dilempar ke atas. Di titik tertinggi...", o: ["v = 0, a = g", "v = 0, a = 0", "v maksimum", "a = 0, v maksimum"], a: 0, e: "Kecepatan sesaat nol, tetapi percepatan tetap g ke bawah." }
        ]
      },
      {
        id: "sma-fis-03",
        title: "Hukum Newton & dinamika",
        grade: "Kelas 10",
        emoji: "🧲",
        xp: 20,
        pages: [
          { h: "Hukum I & II Newton", p: "Hukum I: benda mempertahankan keadaan diam atau bergerak lurus beraturan jika resultan gaya nol; sifat ini disebut inersia. Hukum II: percepatan sebanding resultan gaya dan berbanding terbalik dengan massa, ditulis F = m a. Contoh: gaya 40 N pada massa 8 kg menghasilkan a = 5 m/s^2. Satuan gaya SI adalah newton dengan 1 N = 1 kg m/s^2." },
          { h: "Hukum III & Gaya Gesek", p: "Hukum III: setiap aksi menimbulkan reaksi sama besar dan berlawanan arah pada benda lain. Gaya gesek kinetis dihitung f = mu N dengan N gaya normal; di bidang datar N = m g. Contoh: blok 5 kg (g = 10 m/s^2) dengan mu = 0,2 mengalami gesek 10 N. Agar bergerak dengan a = 2 m/s^2, gaya tariknya F = m a + f = 20 N." },
          { h: "Strategi Soal Dinamika", p: "Buat diagram benda bebas: gambar semua gaya pada satu benda saja, lalu pilih sumbu x dan y. Projeksikan gaya pada bidang miring memakai sin dan cos sudut kemiringan. Tulis persamaan per sumbu: hasil gaya = m a untuk arah gerak dan nol untuk arah tegak lurus. Sistem katrol dipecahkan per benda dengan tegangan tali sama besar jika katrol licin dan tak bermassa." },
          { fun: "Tahukah kamu? Pesawat antariksa Voyager 1 tidak lagi menyala mesinnya sejak 1980, namun tetap melaju 17 km per detik karena di ruang hampa hampir tak ada gaya yang menghentikannya — Hukum I Newton bekerja sempurna." }
        ],
        key: "F = m a adalah inti dinamika; selesaikan soal dengan diagram benda bebas per sumbu dan jangan lupa gaya gesek f = mu N.",
        quiz: [
          { q: "Massa 4 kg diberi gaya 24 N tanpa gesekan. Percepatannya?", o: ["4 m/s^2", "6 m/s^2", "8 m/s^2", "96 m/s^2"], a: 1, e: "a = F/m = 24/4 = 6 m/s^2." },
          { q: "Blok 10 kg di lantai datar, mu = 0,3, g = 10 m/s^2. Gaya geseknya?", o: ["3 N", "30 N", "300 N", "0,3 N"], a: 1, e: "f = mu N = 0,3 x (10 x 10) = 30 N." },
          { q: "Penumpang terlempar ke depan saat bus direm mendadak. Penjelasannya...", o: ["Hukum III Newton", "Inersia sesuai Hukum I Newton", "Gaya gesek roda", "Hukum II Newton"], a: 1, e: "Tubuh penumpang cenderung mempertahankan gerak (inersia) ketika bus tiba-tiba melambat." },
          { q: "Pasangan aksi-reaksi menurut Hukum III bekerja pada...", o: ["Benda yang sama", "Dua benda berbeda", "Hanya benda diam", "Hanya saat tumbukan"], a: 1, e: "Gaya aksi dan reaksi selalu bekerja pada dua benda berbeda sehingga tidak saling meniadakan." }
        ]
      },
      {
        id: "sma-fis-04",
        title: "Usaha, energi & daya",
        grade: "Kelas 11",
        emoji: "⚡",
        xp: 20,
        pages: [
          { h: "Usaha & Energi Kinetik", p: "Usaha W = F s cos(theta) dengan satuan joule; usaha nol jika gaya tegak lurus perpindahan. Energi kinetik Ek = setengah m v^2, dan teorema usaha-energi menyatakan W total = perubahan Ek. Contoh: mobil 1000 kg melaju 20 m/s memiliki Ek = 200.000 J. Jika direm henti dalam 50 m, gaya rem rata-ratanya W/s = 4000 N." },
          { h: "Energi Potensial & Kekekalan Energi", p: "Energi potensial gravitasi Ep = m g h dengan h diukur dari titik acuan. Tanpa gesekan, energi mekanik kekal: Ek + Ep = tetap sepanjang gerak. Contoh: batu 2 kg di ketinggian 15 m (g = 10) menyimpan Ep = 300 J. Tepat sebelum menyentuh tanah seluruhnya menjadi Ek sehingga v = akar(2 g h) = akar(300) sekitar 17,3 m/s." },
          { h: "Daya & Efisiensi", p: "Daya adalah laju perubahan energi: P = W/t atau P = F v, satuannya watt. Contoh: lift mengangkat 500 kg setinggi 12 m dalam 20 s (g = 10) butuh usaha 60.000 J sehingga P = 3.000 W. Efisiensi = energi keluar dibagi energi masuk kali 100 persen. Mesin dengan masukan 5.000 J dan keluaran 3.500 J berefisiensi 70 persen." },
          { fun: "Tahukah kamu? Petir menyemburkan daya sesaat hingga 1 terawatt, sekitar sepuluh kali lipat total kapasitas pembangkit listrik Indonesia, tetapi hanya berlangsung puluhan mikrodetik." }
        ],
        key: "W = F s cos(theta), Ek = setengah m v^2, Ep = m g h, dan P = W/t; tanpa gesekan energi mekanik selalu kekal.",
        quiz: [
          { q: "Gaya 50 N searah perpindahan 4 m. Usahanya?", o: ["200 J", "12,5 J", "54 J", "0 J"], a: 0, e: "W = F s = 50 x 4 = 200 J karena gaya searah perpindahan." },
          { q: "Energi kinetik benda 2 kg yang melaju 3 m/s adalah...", o: ["6 J", "9 J", "18 J", "3 J"], a: 1, e: "Ek = setengah x 2 x 3^2 = 9 J." },
          { q: "Mesin melakukan usaha 1.200 J dalam 8 s. Dayanya?", o: ["96 W", "9.600 W", "150 W", "15 W"], a: 2, e: "P = W/t = 1200/8 = 150 W." },
          { q: "Benda 1 kg jatuh bebas dari 20 m (g = 10). Kecepatan saat menyentuh tanah?", o: ["10 m/s", "20 m/s", "40 m/s", "14 m/s"], a: 1, e: "v = akar(2 g h) = akar(400) = 20 m/s karena Ep seluruhnya menjadi Ek." }
        ]
      },
      {
        id: "sma-fis-05",
        title: "Momentum & impuls",
        grade: "Kelas 11",
        emoji: "🎱",
        xp: 20,
        pages: [
          { h: "Momentum & Impuls", p: "Momentum p = m v (kg m/s) adalah ukuran kecenderungan benda melanjutkan geraknya. Impuls I = F t sama dengan perubahan momentum: F t = m v_t - m v_0, disebut teorema impuls-momentum. Contoh: bola 0,5 kg yang kecepatannya berubah dari 4 m/s menjadi 8 m/s menerima impuls 2 kg m/s. Jika kontak terjadi 0,1 s, gaya rata-ratanya 20 N." },
          { h: "Hukum Kekekalan Momentum", p: "Pada sistem tertutup, momentum total sebelum dan sesudah tumbukan selalu sama. Tumbukan lenting sempurna mempertahankan pula energi kinetik; tumbukan lenting sebagian tidak; tumbukan tidak lenting menyatukan kedua benda. Contoh: benda 2 kg bergerak 6 m/s menumbuk benda diam 4 kg lalu menyatu, kecepatan bersamanya 12/6 = 2 m/s." },
          { h: "Aplikasi Sehari-hari", p: "Prinsip impuls menjelaskan mengapa airbag dan ban berudara menyelamatkan: waktu tumbukan diperpanjang sehingga gaya F = I/t mengecil. Petinju menarik tangan saat menerima pukulan agar kontak lebih lama dan gaya yang diterima lebih kecil. Roket melaju di ruang hampa karena mendorong gas keluar dengan momentum besar, lalu reaksinya mendorong roket ke depan." },
          { fun: "Tahukah kamu? Kapsul antariksa mendarat memakai parasut lalu airbag untuk memperpanjang waktu pengereman, sehingga gaya yang diterima astronot bisa puluhan kali lebih kecil daripada menghantam tanah langsung." }
        ],
        key: "Impuls F t = perubahan momentum, dan momentum sistem tertutup kekal: total m v sebelum tumbukan sama dengan sesudahnya.",
        quiz: [
          { q: "Momentum mobil 1200 kg yang melaju 15 m/s adalah...", o: ["80 kg m/s", "180 kg m/s", "18.000 kg m/s", "12,5 kg m/s"], a: 2, e: "p = m v = 1200 x 15 = 18.000 kg m/s." },
          { q: "Benda 3 kg melaju 4 m/s menumbuk lalu menyatu dengan benda diam 1 kg. Kecepatan bersama?", o: ["4 m/s", "2 m/s", "3 m/s", "1 m/s"], a: 2, e: "Momentum awal 12, massa akhir 4 kg, sehingga v = 12/4 = 3 m/s." },
          { q: "Agar gaya tumbukan kecil pada impuls yang sama, maka...", o: ["Waktu tumbukan diperkecil", "Waktu tumbukan diperbesar", "Massa diperbesar", "Kecepatan diperbesar"], a: 1, e: "F = I/t sehingga memperpanjang t menurunkan gaya — itulah prinsip airbag." },
          { q: "Impuls gaya 25 N yang bekerja 0,4 s adalah...", o: ["62,5 kg m/s", "10 kg m/s", "25,4 kg m/s", "6,25 kg m/s"], a: 1, e: "I = F t = 25 x 0,4 = 10 kg m/s, sama dengan perubahan momentum." }
        ]
      },
      {
        id: "sma-fis-06",
        title: "Fluida statis: Pascal & Archimedes",
        grade: "Kelas 11",
        emoji: "🌊",
        xp: 20,
        pages: [
          { h: "Tekanan & Hukum Pascal", p: "Tekanan P = F/A bersatuan pascal, dan tekanan hidrostatis P = rho g h bertambah seiring kedalaman. Hukum Pascal: tekanan pada zat cair tertutup diteruskan sama besar ke segala arah. Prinsip ini dipakai mesin hidrolik dengan hubungan F1/A1 = F2/A2. Contoh: piston kecil A1 = 0,01 m^2 ditekan 100 N menghasilkan gaya 1.000 N pada piston A2 = 0,1 m^2." },
          { h: "Hukum Archimedes", p: "Gaya apung sama dengan berat zat cair yang dipindahkan: Fa = rho zat cair x g x V tercelup. Benda terapung bila massa jenisnya lebih kecil dari cairan, melayang bila sama, dan tenggelam bila lebih besar. Contoh: balok 0,002 m^3 tercelup penuh di air (rho = 1000, g = 10) mendapat apung 20 N. Berat benda di air tampak berkurang sebesar gaya apung itu." },
          { h: "Mengapung & Menenggelamkan", p: "Kapal baja mengapung karena lambungnya yang mengangkasa memindahkan air sangat banyak sehingga apung melebihi berat. Kapal selam mengatur kedalaman dengan mengisi dan membuang air balast, sementara hidrometer mengukur massa jenis dari kedalaman tercelupnya. Saat benda mengapung, berat benda = gaya apung. Fraksi volume tercelup sama dengan perbandingan massa jenis benda terhadap cairan." },
          { fun: "Tahukah kamu? Gunung es hanya menampakkan sekitar 10 persen volumenya di permukaan karena massa jenis es 917 kg/m^3 hanya sedikit lebih ringan daripada air laut." }
        ],
        key: "P = rho g h, mesin hidrolik F1/A1 = F2/A2, dan gaya apung Fa = rho g V tercelup menentukan terapung atau tenggelamnya benda.",
        quiz: [
          { q: "Tekanan hidrostatis pada kedalaman 5 m di air (rho = 1000, g = 10)?", o: ["500 Pa", "5.000 Pa", "50.000 Pa", "500.000 Pa"], a: 2, e: "P = rho g h = 1000 x 10 x 5 = 50.000 Pa." },
          { q: "Hidrolik: A1 = 0,005 m^2 diberi F1 = 50 N, A2 = 0,05 m^2. Gaya F2?", o: ["5 N", "500 N", "250 N", "5.000 N"], a: 1, e: "F2 = F1 x (A2/A1) = 50 x 10 = 500 N." },
          { q: "Benda 0,001 m^3 tercelup penuh di air (rho = 1000, g = 10). Gaya apungnya?", o: ["1 N", "10 N", "100 N", "0,1 N"], a: 1, e: "Fa = rho g V = 1000 x 10 x 0,001 = 10 N." },
          { q: "Benda melayang di permukaan cairan jika massa jenisnya...", o: ["Lebih besar dari cairan", "Sama dengan cairan", "Lebih kecil dari cairan", "Tidak bergantung massa jenis"], a: 1, e: "Melayang sebagian tercelup terjadi saat massa jenis benda sama dengan massa jenis cairan." }
        ]
      },
      {
        id: "sma-fis-07",
        title: "Listrik dinamis: Ohm & Kirchhoff",
        grade: "Kelas 12",
        emoji: "💡",
        xp: 20,
        pages: [
          { h: "Hukum Ohm & Hambatan", p: "Arus I = Q/t bersatuan ampere, dan Hukum Ohm menyatakan V = I R dengan R hambatan bersatuan ohm. Hambatan kawat R = rho L/A: makin panjang makin besar, makin tebal makin kecil. Contoh: tegangan 12 V pada hambatan 4 ohm mengalirkan I = 3 A. Daya listrik P = V I = I^2 R = V^2/R, sehingga lampu 220 V 40 W berarus sekitar 0,18 A." },
          { h: "Rangkaian Seri & Paralel", p: "Pada rangkaian seri, R total = R1 + R2 dan seterusnya, dengan arus sama di semua titik. Pada paralel, 1/R = 1/R1 + 1/R2, dengan tegangan sama pada tiap cabang. Dua hambatan 6 ohm diparalel menghasilkan 3 ohm, sedangkan diseri menghasilkan 12 ohm. Voltmeter dipasang paralel dan ampermeter dipasang seri agar pengukuran akurat." },
          { h: "Hukum Kirchhoff", p: "Hukum I Kirchhoff: jumlah arus masuk sama dengan jumlah arus keluar di setiap titik simpul. Hukum II: jumlah GGL sama dengan jumlah penurunan tegangan pada satu loop tertutup. Dengan dua persamaan ini, rangkaian bercabang bahkan dengan dua baterai pun dapat dipecahkan sistematis. Contoh simpul: arus masuk 5 A dan 3 A, maka total arus keluar pasti 8 A." },
          { fun: "Tahukah kamu? Burung hinggap di kabel tegangan tinggi tetap aman karena kedua kakinya berada di titik berpotensial hampir sama, sehingga tidak ada arus listrik yang mengalir melalui tubuhnya." }
        ],
        key: "V = I R dan P = V I mengatur satu komponen; Hukum Kirchhoff membagi arus di simpul dan menjumlahkan tegangan pada loop.",
        quiz: [
          { q: "Tegangan 24 V mengalir pada hambatan 6 ohm. Arusnya?", o: ["2 A", "4 A", "144 A", "0,25 A"], a: 1, e: "I = V/R = 24/6 = 4 A." },
          { q: "Dua hambatan 4 ohm dan 12 ohm dirangkai paralel. R totalnya?", o: ["16 ohm", "8 ohm", "3 ohm", "48 ohm"], a: 2, e: "1/R = 1/4 + 1/12 = 4/12 sehingga R = 3 ohm." },
          { q: "Lampu 220 V 60 W dialiri arus kira-kira...", o: ["3,67 A", "0,27 A", "13.200 A", "366 A"], a: 1, e: "I = P/V = 60/220 sekitar 0,27 A." },
          { q: "Di satu simpul masuk arus 7 A dan 2 A, satu cabang keluar 4 A. Cabang keluar lainnya?", o: ["9 A", "5 A", "4 A", "13 A"], a: 1, e: "Total masuk 9 A, maka cabang keluar lain = 9 - 4 = 5 A sesuai Hukum I Kirchhoff." }
        ]
      },
      {
        id: "sma-fis-08",
        title: "Optik: cermin & lensa",
        grade: "Kelas 12",
        emoji: "🔭",
        xp: 20,
        pages: [
          { h: "Pemantulan pada Cermin", p: "Cermin cekung memfokuskan sinar sejajar di titik fokus f = R/2 dengan rumus 1/s + 1/s' = 1/f. Benda di depan fokus menghasilkan bayangan nyata terbalik diperbesar, sedangkan benda antara fokus dan cermin memberi bayangan maya tegak diperbesar seperti pada cermin cukur. Cermin cembalu selalu membentuk bayangan maya tegak diperkecil sehingga cocok untuk spion. Perbesaran dihitung M = -s'/s." },
          { h: "Pembiasan pada Lensa", p: "Lensa cembalu mengumpulkan sinar dan lensa cekung menyebarkannya; rumus lensa sama: 1/s + 1/s' = 1/f. Lup memiliki fokus pendek dan benda diletakkan di dalam fokus agar bayangan maya tegak diperbesar. Kamera membentuk bayangan nyata terbalik kecil pada sensor, sementara mata manusia mengatur fokus dengan mengubah kelengkungan lensa matanya." },
          { h: "Sinar Istimewa & Aplikasi", p: "Tiga sinar istimewa mempermudah menggambar: sinar sejajar sumbu utama dibiaskan melalui fokus, sinar melalui pusat optik kelurusannya, dan sinar melalui fokus dibiaskan sejajar sumbu utama. Mikroskop menggabungkan lensa objektif dan okuler untuk perbesaran bertingkat. Teleskop mengumpulkan cahaya lemah dari benda jauh menggunakan cermin atau lensa berdiameter besar." },
          { fun: "Tahukah kamu? Cermin teleskop James Webb dilapisi emas setipis 100 nanometer karena emas memantulkan cahaya inframerah dengan sangat baik dan tidak mudah teroksidasi di ruang angkasa." }
        ],
        key: "1/s + 1/s' = 1/f berlaku untuk cermin dan lensa; posisi benda relatif terhadap fokus menentukan sifat bayangan yang terbentuk.",
        quiz: [
          { q: "Cermin cekung dengan benda di antara fokus dan cermin membentuk bayangan...", o: ["Nyata, terbalik, diperkecil", "Maya, tegak, diperbesar", "Maya, terbalik, diperkecil", "Nyata, tegak, diperbesar"], a: 1, e: "Benda di dalam fokus cermin cekung menghasilkan bayangan maya, tegak, dan diperbesar — prinsip cermin cukur." },
          { q: "Lensa cembalu f = 10 cm, benda di s = 20 cm. Jarak bayangan?", o: ["10 cm", "20 cm", "30 cm", "5 cm"], a: 1, e: "1/s' = 1/10 - 1/20 = 1/20, jadi s' = 20 cm dan bayangannya nyata." },
          { q: "Spion mobil memakai cermin cembalu karena bayangannya...", o: ["Nyata dan diperbesar", "Maya, tegak, diperkecil dengan pandangan lebih luas", "Selalu terbalik", "Tidak terbentuk"], a: 1, e: "Bayangan maya yang diperkecil membuat medan pandang pengemudi menjadi lebih luas." },
          { q: "Lup memperbesar karena benda diletakkan...", o: ["Di luar fokus lensa", "Di dalam jarak fokus lensa", "Tepat di titik fokus", "Sangat jauh dari lensa"], a: 1, e: "Benda di dalam fokus lensa cembalu menghasilkan bayangan maya tegak yang diperbesar." }
        ]
      },
      {
        id: "sma-fis-09",
        title: "Fisika modern & efek fotolistrik",
        grade: "Kelas 12",
        emoji: "⚛️",
        xp: 20,
        pages: [
          { h: "Kuanta & Efek Fotolistrik", p: "Cahaya membawa energi dalam paket diskrit E = h f dengan h = 6,6 x 10^-34 J s konstanta Planck. Efek fotolistrik: elektron lepas dari logam hanya jika frekuensi cahaya melewati nilai ambang, berapa pun terangnya cahaya. Energi kinetik maksimum elektron Ek = h f - W dengan W fungsi kerja logam. Temuan ini melahirkan konsep foton dan mengubah wajah fisika." },
          { h: "Dualisme Gelombang-Partikel", p: "de Broglie menyatakan partikel materi juga bersifat gelombang dengan panjang lambda = h/(m v). Elektron yang dipercepat beda potensial ternyata berdifraksi seperti cahaya, dibuktikan percobaan Davisson-Germer. Mikroskop elektron memanfaatkan lambda elektron yang jauh lebih pendek daripada cahaya sehingga mampu memotret detail seukuran nanometer." },
          { h: "Model Atom & Radioaktivitas", p: "Model Bohr menempatkan elektron pada tingkat energi diskrit; transisi ke tingkat lebih rendah memancarkan foton dengan E = h f. Inti yang tak stabil melepaskan radiasi alfa, beta, atau gamma dengan laju peluruhan tertentu. Waktu paruh menentukan sisa inti: setelah dua waktu paruh hanya seperempat inti awal yang tersisa, dasar penanggalan karbon." },
          { fun: "Tahukah kamu? Panel surya adalah efek fotolistrik berskala besar: foton matahari melepaskan elektron pada silikon dan menghasilkan arus listrik tanpa satu pun bagian bergerak." }
        ],
        key: "Foton berenergi E = h f; efek fotolistrik memenuhi Ek = h f - W, dan cahaya maupun materi sekaligus bersifat gelombang dan partikel.",
        quiz: [
          { q: "Energi foton ditentukan oleh rumus...", o: ["E = h f", "E = m g h", "E = setengah m v^2", "E = F s"], a: 0, e: "Energi foton sebanding dengan frekuensinya: E = h f dengan h konstanta Planck." },
          { q: "Menaikkan intensitas cahaya di bawah frekuensi ambang akan...", o: ["Melepaskan elektron", "Tidak melepaskan elektron", "Menambah energi tiap foton", "Menurunkan fungsi kerja"], a: 1, e: "Tanpa melewati frekuensi ambang, energi tiap foton kurang dari W sehingga tidak ada elektron keluar." },
          { q: "Panjang gelombang de Broglie dirumuskan...", o: ["lambda = h/(m v)", "lambda = h m v", "lambda = h c", "lambda = m v/h"], a: 0, e: "lambda = h/(m v): makin besar momentum, makin pendek gelombang materinya." },
          { q: "Setelah tiga waktu paruh, sisa inti radioaktif awal adalah...", o: ["Setengah", "Sepertiga", "Seperdelapan", "Seperempat"], a: 2, e: "Tiga kali peluruhan: (1/2)^3 = 1/8 dari jumlah awal." }
        ]
      }
    ] },
    { id: "sma-kim", name: "Fakultas Kimia", emoji: "⚗️", color: "#8B5CF6", desc: "Bedah atom, reaksi, dan senyawa organik sambil berlatih langsung di laboratorium maya.", nodes: [
      {
        id: "sma-kim-01",
        title: "Struktur atom & konfigurasi elektron",
        grade: "Kelas 10",
        emoji: "🌌",
        xp: 20,
        pages: [
          { h: "Dari Model Bohr ke Orbital", p: "Model Bohr menempatkan elektron pada kulit berenergi diskrit, namun model mekanika kuantum memperkenalkan orbital: daerah peluang kehadiran elektron dengan bentuk s, p, d, dan f. Setiap orbital maksimal menampung dua elektron dengan spin berlawanan sesuai asas Pauli. Nomor atom menentukan jumlah proton dan elektron atom netral. Contoh: oksigen dengan Z = 8 memiliki delapan elektron yang terdistribusi pada orbitalnya." },
          { h: "Aturan Konfigurasi", p: "Elektron mengisi orbital dari energi terendah sesuai diagram aufbau: 1s 2s 2p 3s 3p 4s 3d 4p, dan seterusnya. Asas Hund menyatakan orbital setingkat energi diisi satu-satu dulu sebelum berpasangan. Contoh: natrium (Z = 11) memiliki konfigurasi 1s^2 2s^2 2p^6 3s^1. Satu elektron terluar itulah yang mudah dilepas membentuk ion Na^+." },
          { h: "Kulit Valensi & Stabilitas", p: "Elektron valensi pada kulit terluar menentukan reaktivitas dan golongan unsur. Gas mulia stabil karena kulit valensinya penuh; itulah dasar kaidah oktet. Halogen hanya butuh satu elektron untuk melengkapi oktet, sementara logam alkali mudah melepas satu elektron. Pola loncatan elektron ini menjadi kunci memahami ikatan ion dan kovalen pada materi berikutnya." },
          { fun: "Tahukah kamu? Konfigurasi elektron francium mudah diprediksi di kertas, tetapi unsurnya begitu radioaktif dan langka sehingga jumlahnya di seluruh Bumi diperkirakan tidak pernah lebih dari 30 atom pada satu waktu." }
        ],
        key: "Isi orbital dari energi terendah (1s, 2s, 2p, dan seterusnya); elektron valensi menentukan golongan serta sifat kimia unsur.",
        quiz: [
          { q: "Konfigurasi elektron unsur Z = 12 (magnesium) adalah...", o: ["1s^2 2s^2 2p^6 3s^2", "1s^2 2s^2 2p^6 3s^2 3p^2", "1s^2 2s^2 2p^8", "1s^2 2s^2 2p^6 3d^2"], a: 0, e: "Total 12 elektron: dua kulit pertama menampung 10, sisanya 2 mengisi orbital 3s." },
          { q: "Elektron valensi klorin (Z = 17) berjumlah...", o: ["1", "5", "7", "8"], a: 2, e: "Konfigurasinya berakhir 3s^2 3p^5 sehingga kulit terluar berisi 7 elektron." },
          { q: "Asas Pauli menyatakan...", o: ["Orbital diisi satu-satu dulu", "Maksimal dua elektron per orbital dengan spin berlawanan", "Elektron mengisi energi tertinggi dulu", "Proton dan neutron jumlahnya sama"], a: 1, e: "Dua elektron dalam satu orbital wajib memiliki arah spin yang berlawanan." },
          { q: "Ion stabil yang terbentuk dari unsur Z = 11 (natrium) adalah...", o: ["Na^+", "Na^2+", "Na^-", "Na^2-"], a: 0, e: "Natrium melepas satu elektron valensi 3s^1 untuk mencapai konfigurasi gas mulia, menjadi Na^+." }
        ]
      },
      {
        id: "sma-kim-02",
        title: "Tabel periodik & ikatan kimia",
        grade: "Kelas 10",
        emoji: "🔗",
        xp: 20,
        pages: [
          { h: "Membaca Tabel Periodik", p: "Golongan (kolom) menunjukkan jumlah elektron valensi, sedangkan periode (baris) menunjukkan jumlah kulit. Sifat periodik berulang teratur: jari-jari atom mengecil ke kanan dalam satu periode, dan keelektronegatifan membesar ke arah kanan atas. Logam berada di kiri dan tengah tabel, nonlogam di kanan atas. Unsur satu golongan memiliki sifat kimia yang mirip karena valensinya sama." },
          { h: "Ikatan Ion & Kovalen", p: "Ikatan ion terbentuk dari serah terima elektron, biasanya antara logam dan nonlogam, contohnya NaCl; senyawanya padat kristal dan menghantarkan listrik saat larut. Ikatan kovalen adalah penggunaan bersama pasangan elektron antar nonlogam, contohnya H2O dan CO2. Beda keelektronegatifan yang besar mengarah ke ion, yang kecil ke kovalen. Rumus Lewis menggambarkan pasangan elektron ikatan dan pasangan bebas." },
          { h: "Ikatan Logam & Gaya Antarmolekul", p: "Ikatan logam berupa lautan elektron bebas, menjelaskan sifat logam yang dapat ditempa dan menghantarkan listrik. Antar molekul bekerja gaya Van der Waals dan ikatan hidrogen yang menentukan titik didih; air bertitik didih tinggi karena ikatan hidrogennya kuat. Bentuk tiga dimensi molekul ditentukan tolakan pasangan elektron, contohnya bentuk tetrahedral pada CH4. Konsep ini kamu uji langsung di laboratorium molekul." },
          { fun: "Tahukah kamu? Mendeleev meninggalkan celah kosong di tabel periodiknya untuk unsur yang belum ditemukan, dan prediksi sifat galium serta germanium terbukti hampir sempurna saat keduanya akhirnya ditemukan." }
        ],
        key: "Golongan = elektron valensi dan periode = jumlah kulit; ikatan ion menyerahkan elektron, kovalen berbagi, logam melepas ke lautan elektron bersama.",
        quiz: [
          { q: "Senyawa dengan ikatan ion adalah...", o: ["CO2", "NaCl", "CH4", "NH3"], a: 1, e: "NaCl terbentuk dari serah terima elektron antara logam Na dan nonlogam Cl." },
          { q: "Dalam satu periode dari kiri ke kanan, jari-jari atom cenderung...", o: ["Membesar", "Mengecil", "Tetap", "Berubah acak"], a: 1, e: "Muatan inti bertambah menarik elektron lebih kuat sehingga jari-jari atom mengecil." },
          { q: "Air memiliki titik didih tinggi karena...", o: ["Ikatan ion yang kuat", "Ikatan hidrogen antar molekulnya", "Massa jenisnya besar", "Lautan elektronnya"], a: 1, e: "Ikatan hidrogen antar molekul air membuat energi yang dibutuhkan untuk mendidih menjadi besar." },
          { q: "Unsur golongan 1 (alkali) memiliki sifat...", o: ["Sulit bereaksi", "Mudah melepas 1 elektron valensi", "Mudah menangkap 1 elektron", "Kulit valensinya penuh"], a: 1, e: "Logam alkali memiliki satu elektron valensi yang mudah lepas membentuk ion bermuatan +1." }
        ],
        link: { type: "lab", id: "molecule" }
      },
      {
        id: "sma-kim-03",
        title: "Stoikiometri & reaksi kimia",
        grade: "Kelas 10",
        emoji: "⚖️",
        xp: 20,
        pages: [
          { h: "Mol & Massa Molar", p: "Satu mol berisi 6,02 x 10^23 partikel (bilangan Avogadro) dengan massa sebesar massa molar Mr dalam gram. Mol dihitung n = massa/Mr, atau V/22,4 untuk gas pada STP, atau N/(6,02 x 10^23). Contoh: 88 gram CO2 (Mr = 44) berarti 2 mol atau 1,204 x 10^24 molekul. Stoikiometri adalah perhitungan hubungan mol antar zat dalam reaksi kimia." },
          { h: "Persamaan Reaksi & Perbandingan", p: "Persamaan reaksi yang telah disetarakan mematuhi hukum kekekalan massa. Pada 2H2 + O2 menjadi 2H2O, rasio mol H2 : O2 : H2O = 2 : 1 : 2. Contoh: 4 mol H2 memerlukan 2 mol O2 dan menghasilkan 4 mol H2O. Zat pereaksi pembatas habis lebih dulu dan membatasi jumlah produk, sedangkan pereaksi berlebih masih tersisa di akhir reaksi." },
          { h: "Langkah Hitungan Stoikiometri", p: "Langkah baku: setarakan persamaan, ubah data ke mol, tentukan pembatas dengan membagi mol per koefisien, hitung mol produk, lalu kembalikan ke massa atau volume. Contoh: 16 gram CH4 (Mr = 16) membakar sempurna menghasilkan 44 gram CO2 sesuai CH4 + 2O2 menjadi CO2 + 2H2O. Persen hasil = hasil nyata dibagi hasil teori kali 100 persen. Latihan menyetarakan persamaan bisa kamu mainkan di game balance." },
          { fun: "Tahukah kamu? Konsep mol membuat kimiawan menghitung triliunan molekul seperti menghitung telur: 12 gram karbon-12 persis berisi satu mol atom dan menjadi acuan resmi SI hingga 2019." }
        ],
        key: "Mol adalah jembatan massa-volume-partikel; ikuti rasio koefisien persamaan yang disetarakan dan waspadai pereaksi pembatas.",
        quiz: [
          { q: "Massa 2 mol H2O (Mr = 18) adalah...", o: ["9 g", "18 g", "36 g", "72 g"], a: 2, e: "massa = n x Mr = 2 x 18 = 36 g." },
          { q: "Volume 0,5 mol gas pada STP adalah...", o: ["11,2 L", "22,4 L", "5,6 L", "44,8 L"], a: 0, e: "V = 0,5 x 22,4 = 11,2 L pada keadaan standar." },
          { q: "Reaksi N2 + 3H2 menjadi 2NH3: 2 mol N2 bereaksi dengan 6 mol H2 menghasilkan...", o: ["2 mol NH3", "3 mol NH3", "4 mol NH3", "6 mol NH3"], a: 2, e: "Rasio 1:3:2 sehingga 2 mol N2 habis bersama 6 mol H2 menghasilkan 4 mol NH3." },
          { q: "Reaksi 2H2 + O2 menjadi 2H2O dengan 3 mol H2 dan 2 mol O2. Pereaksi pembatasnya...", o: ["H2", "O2", "H2O", "Keduanya habis bersamaan"], a: 0, e: "Bandingkan mol per koefisien: 3/2 = 1,5 untuk H2 dan 2/1 = 2 untuk O2; nilai terkecil adalah H2." }
        ],
        link: { type: "game", id: "balance" }
      },
      {
        id: "sma-kim-04",
        title: "Termokimia",
        grade: "Kelas 11",
        emoji: "🔥",
        xp: 20,
        pages: [
          { h: "Kalor Reaksi & Entalpi", p: "Perubahan entalpi (delta H) mengukur kalor yang berpindah pada tekanan tetap. Reaksi eksotermik melepas kalor sehingga delta H negatif, contohnya pembakaran gas metana. Reaksi endotermik menyerap kalor sehingga delta H positif, contohnya pelarutan amonium klorida. Pada diagram entalpi, produk eksotermik terletak lebih rendah daripada reaktan." },
          { h: "Hukum Hess", p: "Hukum Hess menyatakan delta H reaksi hanya bergantung pada keadaan awal dan akhir, bukan jalurnya. Karena itu perubahan entalpi boleh dijumlahkan dari beberapa tahap: membalik reaksi berarti mengubah tanda delta H, dan melipatgandakan koefisien berarti melipatgandakan delta H. Contoh: delta H pembentukan CO dihitung dari delta H pembakaran C menjadi CO2 dikurangi delta H pembakaran CO menjadi CO2." },
          { h: "Kalorimetri & Energi Ikatan", p: "Kalorimeter sederhana memakai Q = m c delta t: 100 gram air yang naik 5 derajat dengan c = 4,2 J/g derajat menyerap 2.100 J. Energi ikatan menjelaskan delta H dari selisih ikatan yang diputus (menyerap energi) dan terbentuk (melepas energi). Bahan bakar dibandingkan lewat kalor pembakaran per gram, dan hidrogen sangat tinggi karena pembakarannya hanya menghasilkan air." },
          { fun: "Tahukah kamu? Kantong dingin olahraga memakai pelarutan endotermik amonium nitrat, sementara kantong hangat memanfaatkan kristalisasi eksotermik natrium asetat yang bisa dipicu ulang berkali-kali." }
        ],
        key: "delta H negatif berarti eksotermik; Hukum Hess memungkinkan penjumlahan entalpi antar tahap karena entalpi adalah fungsi keadaan.",
        quiz: [
          { q: "Ciri reaksi eksotermik adalah...", o: ["delta H positif", "delta H negatif", "Menyerap kalor dari lingkungan", "Produk lebih tinggi energinya"], a: 1, e: "Reaksi eksotermik melepas kalor sehingga entalpi produk lebih rendah dan delta H negatif." },
          { q: "100 g air (c = 4,2) naik suhu 10 derajat. Kalor yang diserap?", o: ["420 J", "4.200 J", "42.000 J", "420.000 J"], a: 1, e: "Q = m c delta t = 100 x 4,2 x 10 = 4.200 J." },
          { q: "Jika reaksi dibalik arahnya, delta H akan...", o: ["Tetap", "Berubah tanda", "Menjadi nol", "Menjadi dua kali"], a: 1, e: "Membalik reaksi berarti membalik arah aliran kalor, sehingga tanda delta H berubah." },
          { q: "Menurut Hukum Hess, delta H total reaksi hanya bergantung pada...", o: ["Jalur reaksi", "Keadaan awal dan akhir", "Jumlah katalis", "Volume wadah"], a: 1, e: "Entalpi adalah fungsi keadaan sehingga hanya keadaan awal dan akhir yang menentukan nilainya." }
        ]
      },
      {
        id: "sma-kim-05",
        title: "Laju reaksi & kesetimbangan",
        grade: "Kelas 11",
        emoji: "⏱️",
        xp: 20,
        pages: [
          { h: "Teori Tumbukan & Faktor Laju", p: "Reaksi terjadi ketika partikel bertumbukan efektif: energi cukup (energi aktivasi) dan orientasi tepat. Laju naik jika luas permukaan diperbesar, konsentrasi ditingkatkan, suhu dinaikkan, atau katalis ditambahkan. Katalis menurunkan energi aktivasi tanpa ikut habis bereaksi. Contoh nyata: serbuk seng bereaksi jauh lebih cepat daripada butiran seng dengan larutan HCl." },
          { h: "Persamaan Laju", p: "Persamaan laju umumnya v = k [A]^x [B]^y dengan pangkat orde tiap pereaksi ditentukan dari data eksperimen, bukan dari koefisien. Jika konsentrasi A dilipatduakan dan laju naik 4 kali, orde A adalah 2. Satuan laju biasanya molar per sekon. Menggandakan konsentrasi pereaksi berorde satu melipatgandakan laju tepat satu kali." },
          { h: "Kesetimbangan & Le Chatelier", p: "Kesetimbangan tercapai ketika laju maju sama dengan laju balik sehingga konsentrasi tampak tetap. Tetapan kesetimbangan Kc membandingkan produk dengan pereaksi berpangkat koefisien. Asas Le Chatelier: sistem bergeser melawan gangguan; menambah pereaksi menggeser ke produk, menekan volume menggeser ke sisi dengan mol gas lebih sedikit, dan menaikkan suhu menggeser ke arah endotermik." },
          { fun: "Tahukah kamu? Proses Haber-Bosch yang memproduksi amonia untuk pupuk memakai tekanan tinggi dan katalis besi, dan hampir separuh nitrogen di tubuh manusia kini berasal dari proses ini." }
        ],
        key: "Laju naik dengan bertambahnya tumbukan efektif; kesetimbangan dicapai saat laju maju sama dengan laju balik dan bergeser menurut asas Le Chatelier.",
        quiz: [
          { q: "Menurunkan suhu reaksi akan...", o: ["Mempercepat reaksi", "Memperlambat reaksi", "Tidak berpengaruh", "Menghapus energi aktivasi"], a: 1, e: "Suhu rendah menurunkan energi kinetik partikel sehingga tumbukan efektif berkurang." },
          { q: "Katalis mempercepat reaksi dengan cara...", o: ["Menaikkan suhu", "Menurunkan energi aktivasi", "Menambah konsentrasi", "Mengubah produk"], a: 1, e: "Katalis menyediakan jalur reaksi alternatif dengan energi aktivasi lebih rendah." },
          { q: "Konsentrasi A dilipatgandakan dan laju naik 4 kali. Orde reaksi terhadap A...", o: ["0", "1", "2", "3"], a: 2, e: "2^x = 4 berarti x = 2, jadi reaksi berorde dua terhadap A." },
          { q: "Sintesis amonia dari 4 mol gas menjadi 2 mol gas: memperbesar tekanan menggeser kesetimbangan ke...", o: ["Kiri (pereaksi)", "Kanan (produk)", "Tidak bergeser", "Bergantung katalis"], a: 1, e: "Tekanan tinggi menggeser ke sisi mol gas lebih sedikit, yaitu sisi amonia di kanan." }
        ]
      },
      {
        id: "sma-kim-06",
        title: "Asam, basa & pH",
        grade: "Kelas 12",
        emoji: "🧪",
        xp: 20,
        pages: [
          { h: "Teori Asam-Basa", p: "Arrhenius menyatakan asam melepas H+ dan basa melepas OH- dalam air. Bronsted-Lowry memperluasnya: asam donor proton, basa akseptor proton, dan pasangan asam-basa konjugasi terbentuk bersamaan. Asam kuat seperti HCl dan H2SO4 terionisasi sempurna, sedangkan asam lemah seperti CH3COOH hanya terionisasi sebagian. Garam dari asam kuat dan basa kuat bersifat netral ketika dilarutkan." },
          { h: "pH, pOH & Perhitungan", p: "pH = -log[H+] dan pH + pOH = 14 pada suhu 25 derajat Celsius. Larutan asam kuat 0,01 M langsung memberi [H+] = 10^-2 sehingga pH = 2. Untuk asam lemah gunakan tetapan ionisasi Ka dengan aproksimasi [H+] kira-kira akar dari (Ka dikali konsentrasi). Contoh: asam 0,1 M dengan Ka = 10^-5 memberi [H+] = 10^-3 sehingga pH = 3." },
          { h: "Titrasi Asam-Basa", p: "Titrasi menentukan konsentrasi larutan dengan penambahan larutan standar sampai titik ekivalen, ditandai perubahan warna indikator: phenolftalein berubah dari tak berwarna ke merah muda, metil jingga dari merah ke kuning. Rumus intinya V x M x valensi asam = V x M x valensi basa. Contoh: 25 mL HCl 0,2 M memerlukan 50 mL NaOH 0,1 M untuk mencapai titik ekivalen. Kamu bisa mengoperasikan buret sendiri di lab titrasi." },
          { fun: "Tahukah kamu? pH air laut turun sekitar 0,1 unit sejak era industri; terdengar kecil, tetapi karena skala pH logaritmik artinya keasaman laut naik sekitar 30 persen." }
        ],
        key: "pH = -log[H+] dengan pH + pOH = 14; titrasi memakai hubungan V x M x valensi asam = V x M x valensi basa di titik ekivalen.",
        quiz: [
          { q: "Larutan HCl 0,001 M memiliki pH...", o: ["1", "3", "11", "7"], a: 1, e: "Asam kuat terionisasi penuh: [H+] = 10^-3, jadi pH = -log 10^-3 = 3." },
          { q: "Jika pH larutan 4, maka pOH-nya...", o: ["4", "10", "14", "2"], a: 1, e: "pOH = 14 - pH = 14 - 4 = 10." },
          { q: "Menurut Bronsted-Lowry, basa adalah...", o: ["Donor proton", "Akseptor proton", "Donor elektron", "Penghasil OH- di semua pelarut"], a: 1, e: "Bas Bronsted-Lowry menerima proton (H+) dari asam dan membentuk basa konjugasinya." },
          { q: "25 mL HCl 0,1 M dititrasi dengan NaOH 0,2 M. Volume ekivalen?", o: ["12,5 mL", "25 mL", "50 mL", "100 mL"], a: 0, e: "V1 M1 = V2 M2, maka 25 x 0,1 = V2 x 0,2 sehingga V2 = 12,5 mL." }
        ],
        link: { type: "lab", id: "titration" }
      },
      {
        id: "sma-kim-07",
        title: "Elektrokimia & sel volta",
        grade: "Kelas 12",
        emoji: "🔋",
        xp: 20,
        pages: [
          { h: "Redoks & Sel Volta", p: "Redoks adalah reaksi transfer elektron: oksidasi melepas elektron dan reduksi menangkapnya. Sel volta mengubah energi redoks spontan menjadi listrik, dengan oksidasi di anoda (kutub negatif) dan reduksi di katoda (kutub positif). Jembatan garam menjaga netralitas muatan dengan mengalirkan ion antar selahan. Contoh klasik sel Daniell: seng sebagai anoda dan tembaga sebagai katoda." },
          { h: "Potensial Standar & Arah Reaksi", p: "Potensial sel dihitung E sel = E katoda - E anoda memakai data potensial reduksi standar. Sel berjalan spontan bila E sel positif. Contoh: E Cu = +0,34 V dan E Zn = -0,76 V memberi E sel = 0,34 - (-0,76) = 1,10 V. Unsur dengan potensial reduksi lebih besar menjadi katoda, sementara logam aktif seperti lithium dan kalium mudah teroksidasi." },
          { h: "Baterai & Elektrolisis", p: "Baterai alkali dan lithium-ion adalah sel volta praktis yang menyimpan energi kimia untuk dipakai sesuai kebutuhan. Elektrolisis adalah kebalikannya: arus listrik memaksa reaksi tak spontan, misalnya melapisi logam pada perhiasan (elektroplating) atau memecah air menjadi hidrogen dan oksigen. Hukum Faraday menghitung massa zat yang mengendap sebanding dengan muatan listrik yang melewati elektroda." },
          { fun: "Tahukah kamu? Luigi Galvani mengira kaki katak bergerak karena listrik hewan; kebingungan justru memicu Alessandro Volta menciptakan sel volta pertama pada tahun 1800." }
        ],
        key: "Anoda oksidasi dan katoda reduksi; E sel = E katoda - E anoda dan reaksi berlangsung spontan bila E sel positif.",
        quiz: [
          { q: "Pada sel volta, oksidasi terjadi di...", o: ["Katoda", "Anoda", "Jembatan garam", "Voltmeter"], a: 1, e: "Anoda adalah elektroda tempat oksidasi atau pelepasan elektron berlangsung." },
          { q: "Sel dengan E katoda = +0,80 V dan E anoda = -0,25 V memiliki E sel...", o: ["1,05 V", "0,55 V", "-1,05 V", "0,25 V"], a: 0, e: "E sel = 0,80 - (-0,25) = 1,05 V sehingga reaksi spontan." },
          { q: "Fungsi jembatan garam adalah...", o: ["Mengalirkan elektron", "Menjaga netralitas muatan dengan mengalirkan ion", "Menaikkan tegangan", "Memisahkan elektroda"], a: 1, e: "Jembatan garam mengalirkan ion agar larutan tidak menumpuk muatan dan reaksi tetap berlangsung." },
          { q: "Elektrolisis adalah proses...", o: ["Redoks spontan penghasil listrik", "Reaksi tak spontan yang dipaksa arus listrik", "Reaksi asam-basa", "Reaksi pembakaran"], a: 1, e: "Elektrolisis memaksa reaksi nonspontan dengan energi listrik, kebalikan dari sel volta." }
        ]
      },
      {
        id: "sma-kim-08",
        title: "Kimia organik: hidrokarbon & makromolekul",
        grade: "Kelas 12",
        emoji: "🛢️",
        xp: 20,
        pages: [
          { h: "Hidrokarbon & Gugus Fungsi", p: "Alkana (CnH2n+2) jenuh dengan ikatan tunggal, alkena (CnH2n) memiliki ikatan rangkap dua, dan alkuna (CnH2n-2) rangkap tiga. Gugus fungsi mengubah sifat senyawa: alkohol dengan -OH, asam karboksilat dengan -COOH, ditambah aldehid, keton, dan ester. Isomer memiliki rumus molekul sama namun struktur berbeda, misalnya butana dan isobutana. Posisi gugus fungsi menentukan nama dan sifat senyawa." },
          { h: "Reaksi Organik Utama", p: "Reaksi substitusi menggantikan atom, seperti klorinasi metana menjadi CH3Cl. Reaksi adisi menambahkan atom pada ikatan rangkap, contohnya hidrogenasi etena menjadi etana yang dipakai industri margarin. Polimerisasi menyatukan ribuan monomer menjadi polimer seperti etena menjadi polietilen. Pembakaran lengkap hidrokarbon menghasilkan CO2 dan H2O, sedangkan pembakaran tak lengkap menimbulkan CO yang berbahaya." },
          { h: "Makromolekul Kehidupan", p: "Karbohidrat adalah polimer glukosa, protein tersusun dari asam amino yang terhubung ikatan peptida, dan lemak merupakan ester gliserol dengan asam lemak. Asam nukleat menyimpan informasi genetik dalam rantai nukleotida. Pemahaman makromolekul menjadi dasar biokimia, industri pangan, hingga pengembangan obat modern." },
          { fun: "Tahukah kamu? Nylon yang diperkenalkan tahun 1939 langsung diperebutkan publik hingga stoknya habis; benang sintetis ini adalah polimer hasil kondensasi diamina dengan asam dikarboksilat." }
        ],
        key: "Hidrokarbon terbagi alkana, alkena, dan alkuna; gugus fungsi serta reaksi adisi, substitusi, dan polimerisasi membentuk dunia makromolekul.",
        quiz: [
          { q: "Rumus umum alkana adalah...", o: ["CnH2n", "CnH2n+2", "CnH2n-2", "CnHn"], a: 1, e: "Alkana jenuh mengikuti CnH2n+2, contohnya etana C2H6." },
          { q: "Etena bereaksi dengan H2 membentuk etana. Jenis reaksinya...", o: ["Substitusi", "Adisi", "Polimerisasi", "Redoks"], a: 1, e: "H2 menambahkan diri pada ikatan rangkap etena; ini reaksi adisi atau hidrogenasi." },
          { q: "Monomer polietilen adalah...", o: ["Glukosa", "Asam amino", "Etena", "Vinil klorida"], a: 2, e: "Polietilen terbentuk dari polimerisasi etena (C2H4) yang memiliki ikatan rangkap." },
          { q: "Protein tersusun dari monomer...", o: ["Asam amino", "Glukosa", "Nukleotida", "Asam lemak"], a: 0, e: "Asam amino dihubungkan ikatan peptida membentuk rantai protein." }
        ]
      }
    ] },
    { id: "sma-bio", name: "Fakultas Biologi", emoji: "🧬", color: "#10B981", desc: "Telusuri kehidupan dari virus hingga evolusi dengan pendekatan konsep dan eksperimen.", nodes: [
      {
        id: "sma-bio-01",
        title: "Virus & bakteri",
        grade: "Kelas 10",
        emoji: "🦠",
        xp: 20,
        pages: [
          { h: "Karakteristik Virus", p: "Virus adalah partikel aseluler berukuran 20-300 nanometer yang hanya dapat bereproduksi di sel hidup, sehingga disebut parasit obligat intraseluler. Strukturnya sederhana: asam nukleat DNA atau RNA dibungkus kapsid protein, sebagian ditutup ampul lipid. Siklus litik merusak sel inang dengan cepat, sedangkan siklus lisogenik menyisipkan genom virus ke DNA inang tanpa langsung merusak. Virus bukan sel dan tidak melakukan metabolisme." },
          { h: "Bakteri: Prokariot Serbaguna", p: "Bakteri adalah prokariot uniseluler berukuran 1-5 mikrometer dengan dinding sel peptidoglikan dan DNA sirkular tanpa membran inti. Bentuknya kokus (bulat), basil (batang), spirilum (spiral), dan vibrio (koma). Reproduksi utamanya pembelahan biner yang sangat cepat, ditambah konjugasi untuk pertukaran gen. Pewarnaan Gram memisahkan bakteri positif dan negatif, dasar penting pemilihan antibiotik." },
          { h: "Peran & Pengendalian", p: "Virus menyebabkan influenza, dengue, dan hepatitis, sementara bakteri menyebabkan TBC, tifus, dan kolera; namun keduanya juga dimanfaatkan manusia. Bakteri pembuat yogurt dan pengurai limbah sangat bermanfaat, dan fagoteknik memakai virus untuk membunuh bakteri yang resisten antibiotik. Pengendalian dilakukan lewat vaksin untuk pencegahan virus, antibiotik khusus bakteri, dan higienitas yang konsisten." },
          { fun: "Tahukah kamu? Total massa bakteri di tubuh manusia bisa mencapai 1-2 kilogram dengan jumlah jauh melebihi sel tubuh kita sendiri, dan mayoritas hidup damai di usus membantu mencerna makanan." }
        ],
        key: "Virus aseluler bereplikasi hanya di sel inang lewat siklus litik atau lisogenik; bakteri prokariot membelah biner dan diendalikan dengan antibiotik atau vaksin.",
        quiz: [
          { q: "Virus disebut parasit obligat intraseluler karena...", o: ["Selalu membunuh inangnya", "Hanya bereplikasi di dalam sel hidup", "Tidak memiliki asam nukleat", "Dapat berfotosintesis"], a: 1, e: "Tanpa mesin metabolisme sendiri, virus wajib memakai sel inang untuk mereplikasi materi genetiknya." },
          { q: "Ciri khas siklus lisogenik adalah...", o: ["Sel inang langsung lisis", "Genom virus menyisip ke DNA inang", "Virus keluar lewat eksositosis", "Tidak ada replikasi DNA"], a: 1, e: "Pada lisogenik, DNA virus terintegrasi sebagai profag dan terbawa pembelahan sel inang." },
          { q: "Bakteri berbentuk batang disebut...", o: ["Kokus", "Basil", "Spirilum", "Vibrio"], a: 1, e: "Basil berbentuk batang; kokus bulat, spirilum spiral, dan vibrio berbentuk koma." },
          { q: "Antibiotik tidak efektif melawan virus karena...", o: ["Virus terlalu kecil", "Virus tidak punya dinding sel dan metabolisme seluler", "Virus berada di dalam darah", "Virus bermutasi sangat cepat"], a: 1, e: "Antibiotik menyasar struktur sel bakteri; virus tanpa struktur seluler tidak memiliki sasaran bagi antibiotik." }
        ]
      },
      {
        id: "sma-bio-02",
        title: "Jaringan tumbuhan & hewan",
        grade: "Kelas 10",
        emoji: "🌿",
        xp: 20,
        pages: [
          { h: "Jaringan Tumbuhan", p: "Tumbuhan memiliki jaringan meristem yang terus membelah (apikal, lateral, interkalar) dan jaringan dewasa yang berspesialisasi. Epidermis melindungi tubuh dengan kutikula, parenkim berperan menyimpan dan menghasilkan zat, kolenkim serta sklerenkim memberi kekuatan mekanis. Xilem mengangkut air dan mineral dari akar ke daun, sementara floem mendistribusikan hasil metabolisme ke seluruh tubuh tumbuhan." },
          { h: "Empat Tipe Jaringan Hewan", p: "Jaringan epitel melapisi permukaan dan rongga tubuh, jaringan ikat menyambung dan menopang termasuk darah, tulang, dan kartilago. Jaringan otot berkontraksi dalam tiga jenis: polos, lurik, dan jantung, sedangkan jaringan saraf menghantarkan impuls listrik. Kombinasi keduanya membentuk organ: lambung memuat epitel pelindung, otot pengaduk, jaringan ikat penghubung, dan saraf pengatur. Struktur selalu sesuai dengan fungsinya." },
          { h: "Dari Sel ke Sistem Organ", p: "Sel berorganisasi menjadi jaringan, organ, sistem organ, hingga organisme yang utuh. Sistem pencernaan, pernapasan, sirkulasi, dan ekskresi bekerja berkoordinasi menjaga homeostasis tubuh. Contoh spesialisasi: alveolus paru berdinding tipis satu lapis epitel skuamosa untuk difusi cepat, sementara dinding arteri tebal dan berotot untuk menahan tekanan darah tinggi." },
          { fun: "Tahukah kamu? Panjang total pembuluh darah dalam satu tubuh manusia diperkirakan sekitar 100.000 kilometer, cukup untuk mengelilingi Bumi lebih dari dua kali." }
        ],
        key: "Meristem menumbuhkan tumbuhan dan xilem-floem menjadi sistem angkutnya; hewan memiliki empat tipe jaringan dasar yang bergabung membentuk organ.",
        quiz: [
          { q: "Jaringan pengangkut air dan mineral pada tumbuhan adalah...", o: ["Floem", "Xilem", "Kambium", "Parenkim"], a: 1, e: "Xilem mengangkut air dan mineral dari akar, sedangkan floem mengedarkan hasil metabolisme." },
          { q: "Jaringan yang berfungsi menghantarkan impuls adalah...", o: ["Epitel", "Ikat", "Saraf", "Otot"], a: 2, e: "Jaringan saraf tersusun atas neuron yang berspesialisasi menghantarkan sinyal listrik." },
          { q: "Meristem apikal berperan untuk...", o: ["Pertumbuhan memanjang", "Pertahanan tubuh", "Pengangkutan zat", "Penyimpanan lemak"], a: 0, e: "Meristem apikal di ujung akar dan tunas menghasilkan pertumbuhan memanjang." },
          { q: "Dinding alveolus yang tipis satu lapis berfungsi untuk...", o: ["Menahan tekanan tinggi", "Mempercepat difusi gas", "Menghasilkan enzim", "Menyimpan energi"], a: 1, e: "Dinding tipis dengan permukaan luas memperpendek jalur difusi oksigen dan karbon dioksida." }
        ]
      },
      {
        id: "sma-bio-03",
        title: "Biomolekul & enzim",
        grade: "Kelas 10",
        emoji: "🧫",
        xp: 20,
        pages: [
          { h: "Empat Kelas Biomolekul", p: "Karbohidrat tersusun dari unit monosakarida dan menjadi sumber energi cepat bagi tubuh. Lipid menyimpan energi paling padat, menyusun membran, dan larut dalam pelarut nonpolar. Protein adalah polimer asam amino yang strukturnya menentukan fungsi, dari enzim hingga antibodi. Asam nukleat DNA dan RNA bertugas menyimpan serta meneruskan informasi genetik." },
          { h: "Enzim: Katalisator Biologis", p: "Enzim adalah protein yang menurunkan energi aktivasi sehingga reaksi metabolisme berjalan cepat pada suhu tubuh. Enzim bekerja spesifik: substrat masuk ke sisi aktif seperti kunci pada gembok sesuai teori lock and key. Nama enzim lazim diakhiri -ase, misalnya amilase memecah amilum menjadi maltosa. Kofaktor dan koenzim membantu kerja banyak enzim agar optimal." },
          { h: "Faktor yang Memengaruhi Enzim", p: "Suhu optimal manusia sekitar 37 derajat Celsius; suhu terlalu tinggi mendenaturasi protein dan melumpuhkan kerja enzim. Setiap enzim memiliki pH optimal, contohnya pepsin bekerja dalam suasana asam di lambung sementara tripsin basa di usus. Peningkatan konsentrasi substrat menaikkan laju reaksi sampai sisi aktif jenuh. Inhibitor kompetitif bersaing di sisi aktif, sedangkan nonkompetitif mengubah bentuk enzim." },
          { fun: "Tahukah kamu? Satu molekul katalase mampu menguraikan sekitar 5 juta molekul hidrogen peroksida per menit, menjadikannya salah satu enzim tercepat yang pernah diketahui." }
        ],
        key: "Empat biomolekul utama adalah karbohidrat, lipid, protein, dan asam nukleat; enzim adalah protein spesifik yang sensitif terhadap suhu dan pH.",
        quiz: [
          { q: "Sisi aktif enzim berikatan secara spesifik dengan...", o: ["Produk", "Substrat", "Koenzim", "Inhibitor"], a: 1, e: "Substrat cocok dengan bentuk sisi aktif seperti kunci yang pas pada gemboknya." },
          { q: "Suhu terlalu tinggi membuat enzim...", o: ["Makin aktif selamanya", "Mendenaturasi dan kehilangan fungsi", "Berubah menjadi substrat", "Bekerja pada pH basa"], a: 1, e: "Panas berlebih merusak struktur tiga dimensi protein sehingga sisi aktif tidak berfungsi." },
          { q: "Fungsi utama lipid adalah...", o: ["Penyimpan energi padat dan penyusun membran", "Penyimpan informasi genetik", "Katalisator reaksi", "Penghantar impuls"], a: 0, e: "Lipid menyimpan energi terpadat per gram dan menyusun membran fosfolipid sel." },
          { q: "Inhibitor kompetitif bekerja dengan cara...", o: ["Mengubah bentuk enzim", "Bersaing mengisi sisi aktif", "Merusak DNA", "Menaikkan suhu"], a: 1, e: "Inhibitor kompetitif menyerupai substrat sehingga berebut tempat pada sisi aktif enzim." }
        ]
      },
      {
        id: "sma-bio-04",
        title: "Hormon & sistem imun",
        grade: "Kelas 11",
        emoji: "🛡️",
        xp: 20,
        pages: [
          { h: "Sistem Endokrin & Hormon Utama", p: "Hormon adalah pembawa pesan kimia yang dilepas kelenjar endokrin ke darah menuju sel sasaran. Insulin dan glukagon dari pankreas mengatur gula darah secara berlawanan, tiroksin mengatur metabolisme, adrenalin menyiagakan tubuh menghadapi stres, dan hormon pertumbuhan mengatur perkembangan. Kerja hormon lebih lambat tetapi tahan lama dibanding impuls saraf yang cepat sesaat." },
          { h: "Regulasi Umpan Balik", p: "Tubuh memakai umpan balik negatif: gula darah naik memicu insulin, dan ketika normal tercapai sekresi kelenjar berkurang. Umpan balik positif jarang terjadi, contohnya kontraksi persalinan yang makin kuat oleh oksitosin. Gangguan regulasi memunculkan penyakit: diabetes melitus akibat kegagalan insulin, hipertiroidisme dari tiroksin berlebih, dan gigantisme bila hormon pertumbuhan berlebihan saat masa tumbuh." },
          { h: "Pertahanan Tubuh Bertingkat", p: "Imunitas nonspesifik bekerja cepat lewat kulit, lendir, peradangan, dan sel fagosit yang menelan patogen apa pun. Imunitas spesifik melibatkan limfosit B yang memproduksi antibodi dan limfosit T yang membunuh sel terinfeksi. Sel memori menciptakan imunitas jangka panjang, dan itulah dasar kerja vaksin yang melatih sistem imun tanpa menyebabkan penyakit." },
          { fun: "Tahukah kamu? Sistem imun manusia mampu mengenali miliaran bentuk antigen berbeda, dan program vaksinasi global berhasil menghapus virus cacar dari alam liar sejak tahun 1980." }
        ],
        key: "Hormon mengatur metabolisme lewat umpan balik negatif; sistem imun bekerja bertingkat dari nonspesifik hingga antibodi dan sel memori yang spesifik.",
        quiz: [
          { q: "Hormon yang menurunkan kadar gula darah adalah...", o: ["Glukagon", "Insulin", "Adrenalin", "Tiroksin"], a: 1, e: "Insulin membantu sel menyerap glukosa sehingga gula darah turun; glukagon kebalikannya." },
          { q: "Contoh umpan balik positif pada manusia adalah...", o: ["Regulasi gula darah", "Kontraksi persalinan oleh oksitosin", "Regulasi suhu tubuh", "Detak jantung istirahat"], a: 1, e: "Oksitosin membuat kontraksi makin lama makin kuat sampai bayi lahir; itulah umpan balik positif." },
          { q: "Sel yang memproduksi antibodi adalah...", o: ["Limfosit T", "Limfosit B", "Eritrosit", "Trombosit"], a: 1, e: "Limfosit B berdiferensiasi menjadi sel plasma yang menghasilkan antibodi spesifik terhadap antigen." },
          { q: "Dasar kerja vaksin adalah...", o: ["Membunuh semua bakteri", "Membentuk sel memori untuk imunitas spesifik", "Mengganti hormon tubuh", "Menambah jumlah eritrosit"], a: 1, e: "Vaksin melatih sistem imun membentuk sel memori agar respons cepat saat patogen nyata datang." }
        ]
      },
      {
        id: "sma-bio-05",
        title: "Genetika & DNA",
        grade: "Kelas 11",
        emoji: "🧬",
        xp: 20,
        pages: [
          { h: "Struktur & Replikasi DNA", p: "DNA berupa heliks ganda dua untai nukleotida dengan kaidah pasangan basa: A berpasangan dengan T dan G dengan C. Replikasi semikonservatif menghasilkan dua molekul DNA yang masing-masing memuat satu untai lama dan satu untai baru. Gen adalah segmen DNA yang mengkode protein melalui transkripsi menjadi mRNA lalu translasi di ribosoma. Alur DNA menjadi RNA menjadi protein disebut dogma sentral biologi molekuler." },
          { h: "Hukum Mendel & Kotak Punnett", p: "Mendel menyimpulkan gen berpasangan dan terpisah bebas saat pembentukan gamet (segregasi), serta berassortasi bebas antar sifat berbeda. Persilangan monohibrid heterozigot Aa x Aa menghasilkan rasio fenotipe 3 dominan : 1 resesif. Persilangan dihibrid AaBb x AaBb memberi rasio 9 : 3 : 3 : 1. Kotak Punnett memvisualkan semua kombinasi gamet dengan cepat dan akurat, dan kamu bisa mencobanya langsung di lab genetika." },
          { h: "Interaksi Gen & Aplikasinya", p: "Beberapa sifat melibatkan lebih dari dua alel seperti golongan darah ABO, atau poligen dengan efek kumulatif seperti warna kulit. Alel A dan B bersifat kodominan sehingga muncul golongan AB. Mutasi mengubah sekuens DNA dan dapat dipicu mutagen fisik maupun kimia. Teknologi rekombinan kini memungkinkan terapi gen, uji DNA, dan tanaman transgenik yang lebih tahan hama." },
          { fun: "Tahukah kamu? Panjang DNA dari seluruh sel tubuh manusia jika disambung diperkirakan jauh melebihi jarak Bumi ke Matahari, padahal semuanya tersimpan dalam inti sel berdiameter hanya beberapa mikrometer." }
        ],
        key: "DNA berpasangan A-T dan G-C; persilangan monohibrid menghasilkan rasio 3:1 dan dihibrid 9:3:3:1 sebagai pola dasar genetika Mendel.",
        quiz: [
          { q: "Pasangan basa yang benar dalam DNA adalah...", o: ["A-G dan C-T", "A-T dan G-C", "A-C dan G-T", "A-U dan G-C"], a: 1, e: "Dalam DNA, adenin berpasangan dengan timin dan guanin dengan sitosin." },
          { q: "Persilangan Aa x Aa menghasilkan rasio fenotipe...", o: ["1:1", "3:1", "9:3:3:1", "1:2:1"], a: 1, e: "Genotipe 1AA : 2Aa : 1aa, sehingga fenotipenya 3 dominan : 1 resesif." },
          { q: "Sistem golongan darah ABO menunjukkan pola...", o: ["Dominan penuh saja", "Kodominansi dan multiple alel", "Poligen murni", "Mutasi kromosom"], a: 1, e: "Alel A dan B kodominan pada golongan AB, dan populasi memiliki tiga alel (multiple alel)." },
          { q: "Jalur ekspresi gen menjadi protein adalah...", o: ["Replikasi lalu mitosis", "Transkripsi lalu translasi", "Fagositosis lalu imunisasi", "Osmosis lalu difusi"], a: 1, e: "DNA ditranskripsi menjadi mRNA, lalu ditranslasi menjadi rantai asam amino di ribosoma." }
        ],
        link: { type: "lab", id: "genetics" }
      },
      {
        id: "sma-bio-06",
        title: "Bioteknologi",
        grade: "Kelas 12",
        emoji: "🔬",
        xp: 20,
        pages: [
          { h: "Bioteknologi Konvensional", p: "Bioteknologi memanfaatkan makhluk hidup untuk menghasilkan produk bermanfaat. Teknik konvensional memakai mikroorganisme tanpa rekayasa gen: tempe dan kecap dibuat kapang, yogurt dan keju oleh bakteri asam laktat, serta nata de coco oleh Acetobacter xylinum. Fermentasi menghasilkan rasa khas sekaligus memperpanjang daya simpan pangan secara alami." },
          { h: "Bioteknologi Modern", p: "Bioteknologi modern memanipulasi gen secara langsung: DNA rekombinan menyambung gen lintas spesies memakai enzim pemotong dan ligase. PCR memperbanyak segmen DNA dalam jumlah besar, kloning menghasilkan individu identik seperti domba Dolly, dan kultur jaringan menghasilkan tanaman bebas virus. Teknik CRISPR kini memungkinkan penyuntingan gen dengan presisi tinggi pada sel yang hidup." },
          { h: "Manfaat, Risiko & Etika", p: "Aplikasinya sangat luas: insulin manusia diproduksi bakteri rekombinan, vaksin modern dikembangkan cepat, tanaman tahan hama mengurangi pestisida, dan bioremediasi mengurai limbah. Risiko yang harus dikelola meliputi alergi produk transgenik, pergeseran ekologi, dan keamanan data genetik. Karena itu negara menerapkan uji keamanan pangan dan regulasi ketat, sementara publik perlu literasi sains untuk menilai klaim bioteknologi secara kritis." },
          { fun: "Tahukah kamu? Dolly si domba lahir pada 1996 dari sel somat dewasa yang dikloning, membuktikan bahwa DNA sel tubuh dewasa masih dapat diprogram ulang menjadi individu utuh." }
        ],
        key: "Bioteknologi konvensional mengandalkan fermentasi mikroba, sedangkan bioteknologi modern memakai DNA rekombinan, PCR, kloning, hingga CRISPR.",
        quiz: [
          { q: "Yogurt dibuat dengan bantuan...", o: ["Kapang Rhizopus", "Bakteri asam laktat", "Ragi alkohol", "Acetobacter xylinum"], a: 1, e: "Bakteri asam laktat seperti Lactobacillus memfermentasi laktosa menjadi asam laktat yang mengental susu." },
          { q: "Enzim yang menyambung fragmen DNA pada teknologi rekombinan adalah...", o: ["Ligase", "Amilase", "Lipase", "Katalase"], a: 0, e: "Ligase menyambungkan DNA sisipan ke vektor sehingga terbentuk DNA rekombinan." },
          { q: "PCR digunakan untuk...", o: ["Memperbanyak segmen DNA", "Memotong gen", "Membuat antibiotik", "Menyilangkan hewan"], a: 0, e: "PCR (Polymerase Chain Reaction) melipatgandakan DNA target secara eksponensial di laboratorium." },
          { q: "Contoh pemanfaatan bakteri rekombinan adalah...", o: ["Produksi insulin manusia", "Pembuatan tempe", "Pembuatan tape", "Pengomposan limbah"], a: 0, e: "Bakteri ditanam gen insulin manusia sehingga mampu memproduksi insulin secara massal dan murni." }
        ]
      },
      {
        id: "sma-bio-07",
        title: "Evolusi",
        grade: "Kelas 12",
        emoji: "🦕",
        xp: 20,
        pages: [
          { h: "Teori Evolusi & Bukti", p: "Evolusi adalah perubahan frekuensi alel populasi dari generasi ke generasi. Teori Darwin-Wallace menekankan seleksi alam: variasi, persaingan, dan kelangsungan hidup individu paling adaptif. Bukti utamanya fosil transisi, anatomi perbandingan berupa homologi dan analogi, embriologi, biogeografi, serta kesamaan sekuens DNA antar spesies. Bukti molekuler kini paling meyakinkan karena terukur kuantitatif." },
          { h: "Mekanisme Evolusi", p: "Mutasi, aliran gen lewat migrasi, hanyutan genetik, dan seleksi alam mengubah frekuensi alel populasi. Hanyutan genetik paling kuat di populasi kecil karena kebetulan acak mudah menggeser komposisi gen. Seleksi alam bersifat selektif terhadap varian yang sudah ada, bukan menciptakan sifat sesuai kebutuhan. Contoh klasik: ngengat varian gelap mendominasi era industri karena tersamar pada kulit kayu berjelaga." },
          { h: "Spesiasi & Peta Kekerabatan", p: "Spesiasi terjadi ketika populasi terisolasi secara geografis atau reproduktif hingga tidak dapat kawin silang lagi. Laju evolusi bervariasi dari gradualisme bertahap hingga kesetimbangan bersela dengan lonjakan cepat setelah masa stabil panjang. Kladogram dan filogeni memetakan hubungan kekerabatan; manusia dan simpanse berbagi nenek moyang yang sama, bukan saling diturunkan satu dari yang lain." },
          { fun: "Tahukah kamu? Fosil Archaeopteryx dengan sayap berbulu namun bergigi dan berekor panjang menjadi bukti jembatan klasik antara reptil dan burung sekitar 150 juta tahun lalu." }
        ],
        key: "Evolusi adalah perubahan frekuensi alel yang digerakkan mutasi, aliran gen, hanyutan genetik, dan seleksi alam hingga memunculkan spesiasi.",
        quiz: [
          { q: "Inti teori seleksi alam Darwin adalah...", o: ["Individu berubah karena keinginannya", "Varian adaptif mewariskan lebih banyak gen", "Spesiasi terjadi acak tanpa seleksi", "Gen berpindah antar spesies"], a: 1, e: "Individu yang adaptif bertahan dan bereproduksi lebih banyak sehingga gen mereka menyebar di generasi berikutnya." },
          { q: "Hanyutan genetik paling kuat memengaruhi...", o: ["Populasi besar", "Populasi kecil", "Hanya tumbuhan", "Hanya organisme laut"], a: 1, e: "Pada populasi kecil, kebetulan acak dengan mudah mengubah frekuensi alel secara drastis." },
          { q: "Struktur homologi menunjukkan...", o: ["Fungsi sama dengan asal sama", "Asal sama dan struktur dasar serupa meski fungsi berbeda", "Asal berbeda dengan fungsi sama", "Mutasi yang identik"], a: 1, e: "Tulang lengan manusia, sayap kelelawar, dan sirip paus berbagi struktur dasar dari nenek moyang yang sama." },
          { q: "Spesiasi alopatris dipicu oleh...", o: ["Isolasi geografis", "Berpindahnya gen", "Reproduksi aseksual", "Tahap klimaks ekosistem"], a: 0, e: "Penghalang geografis memisahkan populasi hingga evolusi independen membuatnya tak dapat kawin silang lagi." }
        ]
      }
    ] },
    { id: "sma-mat", name: "Fakultas Matematika", emoji: "📐", color: "#F59E0B", desc: "Senjata utama UTBK: logaritma, matriks, hingga kalkulus dipecahkan langkah demi langkah.", nodes: [
      {
        id: "sma-mat-01",
        title: "Eksponen & logaritma",
        grade: "Kelas 10",
        emoji: "📊",
        xp: 20,
        pages: [
          { h: "Sifat Eksponen", p: "Untuk a > 0 berlaku a^m x a^n = a^(m+n), a^m / a^n = a^(m-n), dan (a^m)^n = a^(m n). Eksponen pecahan berarti akar: a^(1/n) = akar pangkat n dari a. Contoh: 2^10 = 1024 dan 27^(2/3) = (akar kubik 27)^2 = 9. Bentuk akar dirasionalkan dengan menghilangkan akar pada penyebut agar bentuknya baku." },
          { h: "Logaritma sebagai Kebalikan Eksponen", p: "a^b = c setara dengan b = alog c, dengan syarat a > 0 dan a tidak sama dengan 1. Sifat inti: alog(xy) = alog x + alog y, alog(x/y) = alog x - alog y, dan alog x^n = n alog x. Contoh: 2log 8 = 3 karena 2^3 = 8, dan 2log 12 = 2 + 2log 3 memakai penguraian 12 = 4 x 3. Logaritma mengubah perkalian menjadi penjumlahan yang lebih mudah." },
          { h: "Aplikasi Pertumbuhan & Peluruhan", p: "Model eksponen y = a x b^t menggambarkan bunga bank yang tumbuh dan zat radioaktif yang meluruh. Waktu modal menjadi dua kali lipat diselesaikan dengan logaritma: 2 = (1,1)^t memberi t = log 2 / log 1,1 sekitar 7,3 tahun. Skala Richter dan pH juga logaritmik, artinya kenaikan satu unit melipatsepuluh besaran yang diukur. Kuasai manipulasi log untuk soal UTBK yang tersembunyi dalam konteks." },
          { fun: "Tahukah kamu? Gempa magnitudo 8 memancarkan energi sekitar 32 kali gempa magnitudo 7, bukan dua kali, karena skala magnitudo bersifat logaritmik." }
        ],
        key: "Sifat utama: a^m x a^n = a^(m+n); alog(xy) = alog x + alog y; alog x^n = n alog x dengan logaritma sebagai kebalikan eksponen.",
        quiz: [
          { q: "Nilai 3^4 adalah...", o: ["12", "27", "64", "81"], a: 3, e: "3^4 = 3 x 3 x 3 x 3 = 81." },
          { q: "Nilai 2log 16 adalah...", o: ["2", "4", "8", "16"], a: 1, e: "Karena 2^4 = 16, maka 2log 16 = 4." },
          { q: "Sederhanakan 5log 25 + 5log 3 menjadi...", o: ["5log 28", "2 + 5log 3", "5log 75", "3"], a: 2, e: "5log 25 = 2, lalu 2 + 5log 3 = 5log 25 + 5log 3 = 5log 75." },
          { q: "Nilai 27^(1/3) adalah...", o: ["3", "9", "27", "1/3"], a: 0, e: "Eksponen 1/3 berarti akar kubik, dan akar kubik 27 adalah 3." }
        ]
      },
      {
        id: "sma-mat-02",
        title: "Fungsi kuadrat",
        grade: "Kelas 10",
        emoji: "🎢",
        xp: 20,
        pages: [
          { h: "Akar Persamaan Kuadrat", p: "Bentuk umum f(x) = ax^2 + bx + c dengan a tidak nol. Akar dicari dengan pemfaktoran, melengkapkan kuadrat sempurna, atau rumus ABC: x = (-b +/- akar(D))/(2a) dengan D = b^2 - 4ac. Diskriminan menentukan jenis akar: D > 0 dua akar berbeda real, D = 0 akar kembar, D < 0 tidak ada akar real. Contoh: x^2 - 5x + 6 = 0 difaktorkan menjadi (x-2)(x-3) = 0." },
          { h: "Grafik Parabola", p: "Grafik fungsi kuadrat adalah parabola terbuka ke atas bila a > 0 dan ke bawah bila a < 0. Titik puncak berada di x = -b/(2a) dengan y = -(b^2 - 4ac)/(4a). Sumbu simetri melalui puncak, dan titik potong sumbu x adalah akar-akarnya. Contoh: f(x) = x^2 - 4x + 3 memiliki puncak (2, -1) dan memotong sumbu x di 1 dan 3." },
          { h: "Nilai Maksimum & Minimum", p: "Nilai ekstrem tercapai di puncak: minimum bila a > 0 dan maksimum bila a < 0. Soal aplikasi lazim mencari luas maksimum atau keuntungan optimum dengan menyusun fungsi kuadrat lebih dulu. Contoh: kawat 40 m untuk keliling persegi panjang memberi luas maksimum pada persegi 10 x 10 = 100 m^2. Selalu periksa syarat domain agar jawaban masuk akal." },
          { fun: "Tahukah kamu? Lintasan bola basket yang melayang ke ring mendekati parabola sempurna, dan di titik puncaknya komponen kecepatan vertikal bola tepat bernilai nol." }
        ],
        key: "Rumus ABC x = (-b +/- akar(D))/(2a) dengan D = b^2 - 4ac; puncak parabola di x = -b/(2a) memberikan nilai ekstrem.",
        quiz: [
          { q: "Akar-akar persamaan x^2 - 7x + 12 = 0 adalah...", o: ["2 dan 6", "3 dan 4", "1 dan 12", "-3 dan -4"], a: 1, e: "Faktorkan (x-3)(x-4) = 0 sehingga x = 3 atau x = 4." },
          { q: "Diskriminan persamaan 2x^2 + 4x + 2 = 0 adalah...", o: ["0", "8", "16", "-8"], a: 0, e: "D = 4^2 - 4(2)(2) = 16 - 16 = 0 sehingga akarnya kembar." },
          { q: "Titik puncak parabola y = x^2 - 6x + 5 adalah...", o: ["(3, -4)", "(6, 5)", "(3, 4)", "(-3, -4)"], a: 0, e: "x = 6/2 = 3 dan y = 9 - 18 + 5 = -4, jadi puncaknya (3, -4)." },
          { q: "Parabola y = -2x^2 + 8x terbuka...", o: ["Ke atas karena a positif", "Ke bawah karena a negatif", "Ke kanan", "Sejajar sumbu x"], a: 1, e: "Koefisien a = -2 bernilai negatif sehingga parabola terbuka ke bawah." }
        ]
      },
      {
        id: "sma-mat-03",
        title: "Trigonometri dasar",
        grade: "Kelas 10",
        emoji: "🧭",
        xp: 20,
        pages: [
          { h: "Perbandingan Trigonometri", p: "Pada segitiga siku-siku: sin = depan/miring, cos = samping/miring, dan tan = depan/samping atau sin dibagi cos. Segitiga istimewa 45-45-90 bersisi 1, 1, akar 2 serta 30-60-90 bersisi 1, akar 3, 2. Nilai penting: sin 30 = setengah, cos 60 = setengah, sin 45 = cos 45 = setengah akar 2, dan tan 45 = 1. Hafal tabel sudut istimewa agar soal terjawab dalam hitungan detik." },
          { h: "Aturan Sinus & Cosinus", p: "Untuk segitiga sembarang berlaku aturan sinus a/sin A = b/sin B = c/sin C dan aturan cosinus a^2 = b^2 + c^2 - 2bc cos A. Aturan cosinus dipakai saat dua sisi dan sudut apitnya diketahui, aturan sinus saat ada pasangan sudut-sisi lengkap. Contoh: b = 8, c = 5, A = 60 derajat memberi a^2 = 64 + 25 - 80 x setengah = 49, sehingga a = 7." },
          { h: "Aplikasi Tinggi & Jarak", p: "Sudut elevasi diukur dari garis horizontal ke atas dan sudut depresi ke bawah; keduanya sama besar karena bersalang. Soal menara: berdiri 20 m dari kaki menara dengan elevasi 30 derajat memberi tinggi = 20 tan 30 = 20/akar 3 sekitar 11,5 m. Biasakan menggambar sketsa, menandai sudut, lalu memilih rasio trigonometri yang tepat sebelum berhitung." },
          { fun: "Tahukah kamu? Eratosthenes mengukur keliling Bumi sekitar 240 SM hanya dengan sudut bayangan matahari di dua kota berbeda, murni trigonometri, dan hasilnya meleset kurang dari 2 persen." }
        ],
        key: "sin = depan/miring, cos = samping/miring, tan = depan/samping; segitiga sembarang diselesaikan dengan aturan sinus dan cosinus.",
        quiz: [
          { q: "Nilai sin 30 derajat adalah...", o: ["1", "setengah", "setengah akar 2", "setengah akar 3"], a: 1, e: "Sudut istimewa: sin 30 derajat = setengah." },
          { q: "Segitiga siku-siku dengan sisi depan 3 dan miring 5. Nilai sin-nya...", o: ["3/5", "4/5", "5/3", "3/4"], a: 0, e: "sin = depan/miring = 3/5." },
          { q: "Aturan cosinus menyatakan a^2 = ...", o: ["b^2 + c^2 - 2bc cos A", "b^2 + c^2 + 2bc cos A", "b^2 - c^2", "2bc sin A"], a: 0, e: "Rumus cosinus: a^2 = b^2 + c^2 - 2bc cos A." },
          { q: "Dari jarak 12 m dari kaki menara, sudut elevasi 45 derajat. Tinggi menara?", o: ["6 m", "12 m", "12 akar 2 m", "24 m"], a: 1, e: "tan 45 = 1, sehingga tinggi = 12 x 1 = 12 m." }
        ]
      },
      {
        id: "sma-mat-04",
        title: "Barisan & deret",
        grade: "Kelas 11",
        emoji: "🔢",
        xp: 20,
        pages: [
          { h: "Barisan Aritmetika & Geometri", p: "Barisan aritmetika memiliki beda tetap b dengan rumus Un = a + (n-1) b, contohnya 3, 7, 11, 15 dengan b = 4. Barisan geometri memiliki rasio tetap r dengan Un = a r^(n-1), contohnya 2, 6, 18 dengan r = 3. Cek jenis barisan dengan mengurangkan atau membagi dua suku berurutan. Soal suku ke-n diselesaikan dengan substitusi langsung ke rumus." },
          { h: "Jumlah Deret", p: "Jumlah n suku aritmetika: Sn = n/2 (2a + (n-1) b) atau Sn = n/2 (U1 + Un). Jumlah n suku geometri: Sn = a (r^n - 1)/(r - 1) untuk r tidak sama dengan 1. Contoh: 2 + 4 + hingga 100 (b = 2) menghasilkan Sn = 50/2 x (2 + 100) = 2.550. Deret geometri 1 + 2 + 4 + 8 sebanyak 10 suku bernilai 2^10 - 1 = 1.023." },
          { h: "Deret Tak Hingga & Aplikasi", p: "Deret geometri tak hingga konvergen jika |r| < 1 dengan jumlah S = a/(1 - r). Contoh: 8 + 4 + 2 + dan seterusnya bernilai 8/(1 - setengah) = 16. Aplikasi nyata meliputi bunga majemuk di bank, peluruhan populasi bakteri, dan masalah bola yang memantul dengan tinggi menyusut rasio tetap setiap pantulan." },
          { fun: "Tahukah kamu? Legenda papan catur: butir gandum digandakan tiap kotak sampai kotak ke-64, totalnya 2^64 - 1 butir atau sekitar 18 triliun triliun, jumlah yang tak mungkin ditampung bumi." }
        ],
        key: "Aritmetika: Un = a + (n-1) b dan Sn = n/2 (2a + (n-1) b); geometri: Un = a r^(n-1) dan Sn = a (r^n - 1)/(r - 1).",
        quiz: [
          { q: "Suku ke-10 barisan 5, 8, 11, dan seterusnya adalah...", o: ["29", "32", "35", "50"], a: 1, e: "b = 3 sehingga U10 = 5 + 9 x 3 = 32." },
          { q: "Suku ke-5 barisan geometri 3, 6, 12, dan seterusnya adalah...", o: ["24", "36", "48", "96"], a: 2, e: "r = 2 sehingga U5 = 3 x 2^4 = 48." },
          { q: "Jumlah 1 + 2 + 3 + hingga 100 adalah...", o: ["5.050", "10.000", "2.550", "1.010"], a: 0, e: "Sn = 100/2 x (1 + 100) = 50 x 101 = 5.050." },
          { q: "Jumlah tak hingga 9 + 3 + 1 + dan seterusnya adalah...", o: ["12", "13,5", "27", "18"], a: 1, e: "S = a/(1 - r) = 9/(1 - 1/3) = 9/(2/3) = 13,5." }
        ]
      },
      {
        id: "sma-mat-05",
        title: "Matriks & operasinya",
        grade: "Kelas 11",
        emoji: "🧮",
        xp: 20,
        pages: [
          { h: "Jenis & Operasi Dasar", p: "Matriks adalah susunan bilangan dalam baris dan kolom dengan ordo m x n berarti m baris dan n kolom. Penjumlahan hanya bisa untuk ordo sama dan dilakukan elemen seletak. Perkalian skalar melipatgandakan semua elemen. Matriks identitas I dengan angka 1 di diagonal memainkan peran angka 1, dan matriks yang sama dengan transposenya disebut simetris." },
          { h: "Perkalian Matriks", p: "Hasil A berordo 2x3 dikali B berordo 3x2 adalah matriks ordo 2x2; syaratnya jumlah kolom A sama dengan jumlah baris B. Elemen hasil adalah jumlah perkalian baris A dengan kolom B. Contoh: baris (1, 2) kali kolom (3, 4) bernilai 1x3 + 2x4 = 11. Perkalian matriks tidak komutatif sehingga AB umumnya tidak sama dengan BA, meski sifat asosiatif dan distributif tetap berlaku." },
          { h: "Determinan & Invers 2x2", p: "Determinan matriks 2x2 dengan entri a, b, c, d adalah ad - bc. Invers hanya ada jika determinan tidak nol, dirumuskan (1/det) dikali matriks dengan entri d, -b, -c, a. Sistem persamaan linear dapat ditulis AX = B dan diselesaikan X = A^-1 B. Contoh: matriks dengan entri 2, 1, 1, 1 memiliki det = 1 dan invers entri 1, -1, -1, 2." },
          { fun: "Tahukah kamu? Grafis game 3D memutar dan menskalakan jutaan titik setiap frame dengan perkalian matriks 4x4; tanpa matriks, kartu grafis modern tidak akan mampu bekerja." }
        ],
        key: "Syarat perkalian matriks: kolom A = baris B; determinan 2x2 = ad - bc; invers ada hanya bila determinan tidak nol.",
        quiz: [
          { q: "Ordo hasil A(3x2) x B(2x4) adalah...", o: ["3x4", "2x2", "4x3", "3x2"], a: 0, e: "Hasil perkalian berordo baris A dikali kolom B, yaitu 3x4." },
          { q: "Determinan matriks dengan entri 3, 2, 1, 4 adalah...", o: ["10", "14", "12", "6"], a: 0, e: "det = 3x4 - 2x1 = 12 - 2 = 10." },
          { q: "Matriks singular adalah matriks yang...", o: ["Determinannya nol", "Ordonya sama", "Elemennya nol semua", "Selalu simetris"], a: 0, e: "Determinan nol berarti matriks tidak memiliki invers dan disebut singular." },
          { q: "Hasil baris (2, 3) dikali kolom (1, 4) adalah...", o: ["14", "24", "10", "6"], a: 0, e: "2x1 + 3x4 = 2 + 12 = 14 sesuai definisi perkalian baris-kolom." }
        ]
      },
      {
        id: "sma-mat-06",
        title: "Vektor & geometri vektor",
        grade: "Kelas 11",
        emoji: "➡️",
        xp: 20,
        pages: [
          { h: "Operasi Vektor", p: "Vektor memiliki besar dan arah, ditulis a = (3, 4) atau kombinasi vektor satuan 3i + 4j. Panjang vektor |a| = akar(3^2 + 4^2) = 5. Penjumlahan dilakukan per komponen, dan pengurangan a - b sama dengan a + (-b). Perkalian skalar k mengubah besar tanpa mengubah arah, atau membalik arah jika k negatif." },
          { h: "Titik, Segmen & Kolinear", p: "Vektor dari titik A(x1, y1) ke B(x2, y2) adalah AB = (x2 - x1, y2 - y1). Titik bagi AB dengan perbandingan m : n memiliki koordinat ((n x1 + m x2)/(m+n), (n y1 + m y2)/(m+n)). Dua vektor kolinear atau sejajar jika a = k b untuk suatu skalar k; praktisnya perbandingan komponennya sama. Titik-titik segaris dicek dengan uji kolinearitas vektor pembentuknya." },
          { h: "Perkalian Titik & Sudut", p: "Perkalian titik a . b = |a| |b| cos(theta) = x1 x2 + y1 y2 digunakan untuk mencari sudut antar vektor. Dua vektor tegak lurus bila a . b = 0. Contoh: (2, 3) . (6, -4) = 12 - 12 = 0, artinya keduanya saling tegak lurus. Aplikasinya meliputi proyeksi gaya pada bidang miring dan perhitungan usaha W = F . s dalam fisika." },
          { fun: "Tahukah kamu? Navigasi drone menghitung ribuan perkalian titik vektor per detik untuk menjaga orientasi, kompensasi arah angin, dan jalur terbang tetap stabil." }
        ],
        key: "Panjang |a| = akar(x^2 + y^2); dua vektor tegak lurus bila a . b = 0 dan kolinear bila a = k b.",
        quiz: [
          { q: "Panjang vektor (6, 8) adalah...", o: ["10", "14", "48", "100"], a: 0, e: "|a| = akar(36 + 64) = akar(100) = 10." },
          { q: "Vektor AB dengan A(1, 2) dan B(4, 6) adalah...", o: ["(3, 4)", "(5, 8)", "(-3, -4)", "(4, 6)"], a: 0, e: "AB = (4-1, 6-2) = (3, 4)." },
          { q: "Vektor (4, -6) tegak lurus dengan...", o: ["(6, 4)", "(4, 6)", "(-6, -4)", "(1, 1)"], a: 0, e: "(4, -6) . (6, 4) = 24 - 24 = 0, jadi keduanya tegak lurus." },
          { q: "Dua vektor kolinear memenuhi hubungan...", o: ["a . b = 0", "a = k b", "|a| = |b|", "a + b = 0"], a: 1, e: "Kolinear berarti satu vektor adalah kelipatan skalar vektor lain, searah atau berlawanan arah." }
        ]
      },
      {
        id: "sma-mat-07",
        title: "Limit & turunan",
        grade: "Kelas 12",
        emoji: "📈",
        xp: 20,
        pages: [
          { h: "Konsep Limit", p: "Limit mendeskripsikan nilai yang didekati fungsi saat x mendekati suatu titik, bukan nilai di titik itu. Bentuk tak tentu 0/0 diselesaikan dengan pemfaktoran atau melipatgandakan bentuk sekawan. Contoh: limit x menuju 2 dari (x^2 - 4)/(x - 2) = limit (x + 2) = 4. Untuk limit di tak hingga, bandingkan pangkat tertinggi pembilang dan penyebut." },
          { h: "Turunan & Aturan Dasar", p: "Turunan f'(x) adalah laju perubahan, dan secara geometris kemiringan garis singgung kurva. Rumus dasar: turunan x^n = n x^(n-1), sehingga turunan x^3 adalah 3x^2. Aturan hasil kali dan hasil bagi menangani fungsi gabungan, sedangkan aturan rantai menangani komposisi: turunan (3x + 1)^5 adalah 15(3x + 1)^4. Turunan konstanta selalu nol." },
          { h: "Aplikasi Turunan", p: "Turunan pertama mencari titik stasioner untuk nilai maksimum dan minimum, lalu turunan kedua menentukan jenisnya. Contoh: f(x) = -2x^2 + 40x memiliki f'(x) = -4x + 40 = 0 di x = 10 dengan nilai maksimum 200. Dalam fisika, turunan posisi menghasilkan kecepatan dan turunan kecepatan menghasilkan percepatan. Logika yang sama dipakai mengoptimalkan laba di ekonomi." },
          { fun: "Tahukah kamu? Newton dan Leibniz mengembangkan kalkulus secara terpisah pada abad ke-17 lalu saling menuduh mencuri ide; kini keduanya diakui sebagai bapak kalkulus." }
        ],
        key: "Limit menangani bentuk tak tentu dengan pemfaktoran; turunan x^n = n x^(n-1) dipakai mencari kemiringan garis singgung dan nilai ekstrem.",
        quiz: [
          { q: "Nilai limit x menuju 3 dari (x^2 - 9)/(x - 3) adalah...", o: ["0", "3", "6", "9"], a: 2, e: "Faktorkan (x-3)(x+3)/(x-3) = x + 3, lalu substitusi x = 3 memberi 6." },
          { q: "Turunan f(x) = 4x^3 adalah...", o: ["12x^2", "4x^2", "x^4", "12x^3"], a: 0, e: "f'(x) = 3 x 4 x x^(3-1) = 12x^2." },
          { q: "Titik stasioner f(x) = x^2 - 8x tercapai pada x = ...", o: ["2", "4", "8", "-4"], a: 1, e: "f'(x) = 2x - 8 = 0 memberikan x = 4." },
          { q: "Turunan (5x + 2)^3 menurut aturan rantai adalah...", o: ["15(5x + 2)^2", "3(5x + 2)^2", "5(5x + 2)^2", "15(5x + 2)^3"], a: 0, e: "Aturan rantai: 3(5x + 2)^2 dikali turunan bagian dalam 5 = 15(5x + 2)^2." }
        ]
      },
      {
        id: "sma-mat-08",
        title: "Integral",
        grade: "Kelas 12",
        emoji: "♾️",
        xp: 20,
        pages: [
          { h: "Integral Tak Tentu", p: "Integral adalah kebalikan turunan: integral x^n dx = x^(n+1)/(n+1) + C untuk n tidak sama dengan -1. Contoh: integral 6x^2 dx = 2x^3 + C. Konstanta C penting karena tak hingga fungsi dapat memiliki turunan yang sama. Sifat linear membuat integral penjumlahan dipecah per suku, dan integral dari turunan f adalah f sendiri ditambah C." },
          { h: "Integral Tentu & Luas", p: "Integral tentu dari a ke b menghitung luas daerah antara kurva dan sumbu x memakai teorema dasar kalkulus: substitusi batas lalu kurangkan. Contoh: integral 0 sampai 3 dari 2x dx = x^2 di 3 dikurangi di 0 = 9. Jika kurva berada di bawah sumbu x, luas dihitung sebagai nilai mutlak integral agar tetap positif." },
          { h: "Aplikasi Integral", p: "Volume benda putar dihitung dengan pi kali integral f(x)^2 dx sepanjang interval. Laju aliran air yang diintegralkan menghasilkan volume total, dan percepatan yang diintegralkan dua kali memberikan posisi. Dalam ekonomi, integral menghitung surplus konsumen dari kurva permintaan. Kalkulus integral menjadi bahasa universal sains terapan dan teknik." },
          { fun: "Tahukah kamu? Format kompresi JPEG menyimpan data hasil transformasi matematis mirip integral sehingga ukuran gambar menyusut puluhan kali tanpa kehilangan detail yang penting bagi mata manusia." }
        ],
        key: "Integral x^n dx = x^(n+1)/(n+1) + C; integral tentu menghitung luas di bawah kurva dengan substitusi batas atas dan bawah.",
        quiz: [
          { q: "Hasil integral 4x^3 dx adalah...", o: ["x^4 + C", "4x^4 + C", "12x^2 + C", "x^3 + C"], a: 0, e: "Naikkan pangkat: 4 x x^4/4 = x^4 + C." },
          { q: "Nilai integral 0 sampai 2 dari 3x^2 dx adalah...", o: ["6", "8", "12", "24"], a: 1, e: "Antiturunannya x^3, substitusi batas: 2^3 - 0 = 8." },
          { q: "Integral tentu menghitung...", o: ["Kemiringan garis singgung", "Luas daerah di bawah kurva", "Akar persamaan", "Turunan kedua"], a: 1, e: "Integral tentu dari a ke b menyatakan luas antara kurva dan sumbu x." },
          { q: "Hasil integral 5 dx adalah...", o: ["5x + C", "x^5 + C", "5 + C tanpa x", "0"], a: 0, e: "Integral konstanta k adalah kx + C, jadi hasilnya 5x + C." }
        ]
      }
    ] },
    { id: "sma-utbk", name: "Arena UTBK", emoji: "🏟️", color: "#EF4444", desc: "Subtes SNBT berubah jadi medan latihan: strategi, pola soal, dan simulasi adaptif yang menantang.", nodes: [
      {
        id: "sma-utbk-01",
        title: "Penalaran Umum (PU)",
        grade: "SMA",
        emoji: "🧩",
        xp: 20,
        pages: [
          { h: "Peta Subtes Penalaran Umum", p: "Penalaran Umum menguji logika verbal dan kuantitatif: analogi, silogisme, hubungan sebab-akibat, ketidakkonsistenan data, penalaran kuantitatif, dan analisis teks. Kunci utamanya bukan hafalan, melainkan membaca struktur argumen dan berhitung cepat. Latihan pola soal membuat otak mengenali tipe soal dalam hitungan detik. Waktu per soal hanya sekitar satu menit, sehingga efisiensi adalah segalanya." },
          { h: "Analogi, Silogisme & Sebab-Akibat", p: "Analogi mencari relasi kata, bukan kemiripan makna: panas terhadap dingin sama seperti naik terhadap turun karena keduanya antonim. Silogisme mengikuti struktur premis mayor, premis minor, lalu simpulan; waspadai kata semua, tidak ada, dan sebagian. Sebab-akibat menuntut melacak urutan kejadian yang benar, bukan sekadar korelasi. Uji setiap pilihan dengan substitusi logis sebelum memutuskan." },
          { h: "Taktik Penalaran Kuantitatif", p: "Soal kuantitatif PU umumnya berupa pola bilangan, rasio, dan persen dengan data ringkas. Tulis relasi matematis secepat mungkin, misalnya jika A dua kali B dan B tiga kali C maka A = 6C. Periksa pilihan ganda mulai dari jawaban yang paling sederhana. Jika buntu lebih dari satu menit, tandai dan lanjutkan agar waktu tidak bocor." },
          { fun: "Tahukah kamu? Penalaran Umum adalah subtes pembuka UTBK; peserta yang mengatur ritme napas dan waktu di 30 menit awal cenderung lebih stabil hingga akhir sesi." }
        ],
        key: "PU menguji analogi, silogisme, sebab-akibat, dan penalaran kuantitatif; fokus pada struktur logika dan kecepatan, bukan hafalan.",
        quiz: [
          { q: "Semua siswa kelas A lulus matematika. Rani bukan siswa kelas A. Simpulan yang sah adalah...", o: ["Rani pasti tidak lulus matematika", "Rani mungkin lulus, mungkin tidak", "Rani pasti lulus matematika", "Simpulan tidak dapat dibuat sama sekali"], a: 1, e: "Pernyataan hanya mengklaim semua anggota kelas A lulus; tentang nonanggota tidak disebutkan, jadi status Rani tak dapat dipastikan." },
          { q: "SUKCI : KUCIS mengikuti pola relasi yang sama dengan...", o: ["BUKU : KUDA", "SIRIH : HIRIS", "SAAT : TAAT", "LAPAR : LAPAS"], a: 1, e: "Relasinya anagram: KUCIS memuat huruf yang sama persis dengan SUKCI, seperti HIRIS dengan SIRIH." },
          { q: "Jika hujan turun, lapangan basah. Faktanya lapangan tidak basah. Kesimpulannya...", o: ["Hujan turun", "Hujan tidak turun", "Hujan mungkin turun", "Lapangan sedang dipakai"], a: 1, e: "Modus tollens: jika P maka Q dan Q salah, maka P salah, sehingga hujan tidak turun." },
          { q: "Umur ayah 5 kali umur anak. Lima tahun lagi umurnya 3 kali umur anak. Umur anak sekarang...", o: ["3 tahun", "4 tahun", "5 tahun", "6 tahun"], a: 2, e: "Misal anak = C: 5C + 5 = 3(C + 5) memberi 2C = 10 sehingga C = 5 tahun." }
        ]
      },
      {
        id: "sma-utbk-02",
        title: "Pengetahuan & Pemahaman Umum (PPU)",
        grade: "SMA",
        emoji: "📚",
        xp: 20,
        pages: [
          { h: "Apa yang Diuji PPU", p: "PPU menguji pemahaman bacaan akademik umum: gagasan utama, makna kata dan ungkapan, simpulan paragraf, hubungan antargagasan, hingga sikap penulis. Teksnya beragam dari sains, sosial, budaya, hingga teknologi dengan tingkat kesulitan perkuliahan. Yang dinilai bukan hafalan fakta, melainkan kemampuan membaca cermat dan menafsir. Kuncinya membaca strategis, bukan membaca kata demi kata." },
          { h: "Teknik Menjawab Cepat", p: "Baca pertanyaan lebih dulu untuk menandai kata kunci, lalu pindai teks menuju bagian yang relevan. Gagasan utama biasanya berada di kalimat pertama atau terakhir paragraf. Opsi yang terlalu absolut seperti selalu dan tidak pernah sering menjadi jebakan; opsi netral sesuai cakupan teks lebih aman. Soal makna kata dijawab dengan konteks kalimat, bukan tebakan makna kamus yang asal." },
          { h: "Simpulan & Sikap Penulis", p: "Simpulan yang sah harus sepenuhnya tercakup oleh informasi teks tanpa menambah asumsi baru. Bedakan fakta yang terverifikasi dari opini penulis lewat penanda seperti seharusnya, sayangnya, atau menurut saya. Tujuan penulis dikenali dari nadanya: menginformasikan, meyakinkan, atau mengkritik. Latih diri membaca artikel serius sepuluh menit per hari lalu rangkum tiga gagasan intinya." },
          { fun: "Tahukah kamu? Riset pemahaman bacaan menunjukkan pembaca ahli tidak membaca cepat terus-menerus, melainkan justru memperlambat tepat di kalimat penting, strategi yang sama dipakai peserta UTBK cerdas." }
        ],
        key: "PPU menuntut gagasan utama, makna konteks, simpulan yang sah, dan sikap penulis; jawab selalu dengan bukti dari teks, bukan asumsi luar.",
        quiz: [
          { q: "Kalimat utama paragraf paling sering menempati posisi...", o: ["Selalu di tengah", "Di awal atau akhir paragraf", "Hanya di judul", "Acak tanpa pola"], a: 1, e: "Paragraf deduktif meletakkan gagasan utama di awal dan induktif di akhir; dua posisi itulah yang paling umum." },
          { q: "Frasa menurut saya dalam sebuah teks menandai...", o: ["Fakta empiris", "Opini penulis", "Simpulan logis", "Kutipan ahli"], a: 1, e: "Penanda seperti menurut saya atau seharusnya mengindikasikan penilaian subjektif penulis." },
          { q: "Simpulan yang TIDAK sah dari sebuah teks adalah yang...", o: ["Sejalan dengan kalimat eksplisit", "Menambah informasi di luar teks", "Merangkum gagasan utama", "Mengutip data dari teks"], a: 1, e: "Simpulan hanya boleh memakai informasi yang tersedia; informasi baru melampaui bukti yang diberikan teks." },
          { q: "Teks berisi data penelitian lalu ditutup ajakan mengubah kebiasaan. Tujuan penulisnya kemungkinan...", o: ["Menghibur pembaca", "Meyakinkan pembaca untuk bertindak", "Menceritakan pengalaman pribadi", "Mendeskripsikan sebuah benda"], a: 1, e: "Kombinasi data dan ajakan adalah ciri teks persuasif yang ingin mengubah perilaku pembacanya." }
        ]
      },
      {
        id: "sma-utbk-03",
        title: "Pemahaman Bacaan & Menulis (PBM)",
        grade: "SMA",
        emoji: "✍️",
        xp: 20,
        pages: [
          { h: "Struktur Subtes PBM", p: "PBM menggabungkan dua kompetensi: memahami bacaan panjang dan menyunting kebahasaan. Soal bacaan menuntut menelusuri ide, mengidentifikasi simpulan, dan menilai argumen. Soal kebahasaan menguji kalimat efektif, konjungsi, penempatan kalimat, ejaan, dan penulisan baku. Karena formatnya mirip soal ujian masuk negara, latihan paket resmi memberikan kebiasaan yang tepat sejak awal." },
          { h: "Kalimat Efektif & Konjungsi", p: "Kalimat efektif itu hemat, logis, dan baku: hindari pengulangan subjek serta struktur yang rancu. Konjungsi menentukan logika antarklausa: tetapi untuk kontras, karena untuk sebab, sehingga untuk akibat, dan meskipun untuk konsesi. Kesalahan umum adalah memakai namun untuk sebab atau karena untuk kontras. Uji kalimat dengan membaca ulang tanpa bagian yang dipertanyakan: jika makna tetap utuh, bagian itu boleh dipangkas." },
          { h: "Penempatan Kalimat & Suntingan", p: "Soal penempatan kalimat menuntut mengikuti alur kata ganti dan kata hubung; kalimat sisipan biasanya merujuk kata pada kalimat sebelumnya. Pada penyuntingan paragraf, cari ketidaksesuaian kala, kata tidak baku, dan pemakaian kata ganda. Bandingkan opsi dari yang paling ringkas; jawaban efektif biasanya paling sederhana namun tetap lengkap secara makna. Cek juga konsistensi sudut pandang penulis." },
          { fun: "Tahukah kamu? Editor profesional memakai aturan membaca dalam hati seolah bersuara: kalimat yang tersendat saat dibaca nyaris selalu mengandung kesalahan struktur yang perlu disunting." }
        ],
        key: "PBM menggabungkan bacaan mendalam dan suntingan kebahasaan; kuasai konjungsi, kalimat efektif, serta logika penempatan kalimat.",
        quiz: [
          { q: "Konjungsi yang tepat: Harga naik, ... daya beli turun.", o: ["karena", "sehingga", "meskipun", "namun"], a: 1, e: "Hubungan sebab-akibat antara harga naik dan daya beli turun memakai konjungsi sehingga." },
          { q: "Kalimat paling efektif adalah...", o: ["Para siswa-siswa berdiskusi", "Para siswa berdiskusi dengan aktif", "Diskusi dilakukan oleh para siswa secara aktif oleh mereka", "Siswa-siswa para berdiskusi"], a: 1, e: "Para sudah bermakna jamak sehingga tidak digandakan dengan siswa-siswa; strukturnya juga logis dan ringkas." },
          { q: "Kalimat sisipan paling tepat diletakkan...", o: ["Di posisi sembarang", "Setelah kalimat yang memuat kata yang dirujuknya", "Selalu di akhir teks", "Sebelum judul"], a: 1, e: "Kata ganti dan rujukan kalimat sisipan harus mengikuti kalimat yang memuat kata acuannya." },
          { q: "Penulisan baku yang benar adalah...", o: ["Praktek", "Praktik", "Practik", "Prakteek"], a: 1, e: "Bentuk baku menurut KBBI adalah praktik; praktek adalah kesalahan tulis yang lazim." }
        ]
      },
      {
        id: "sma-utbk-04",
        title: "Literasi Bahasa Indonesia & Inggris",
        grade: "SMA",
        emoji: "🌐",
        xp: 20,
        pages: [
          { h: "Literasi Bahasa Indonesia", p: "Literasi Indonesia menghadirkan teks panjang dengan lima hingga tujuh pertanyaan per teks: ide pokok, makna kata, simpulan, evaluasi argumen, dan informasi tersirat. Bedakan informasi tersurat yang tertulis jelas dengan tersirat yang harus disimpulkan. Waktu per teks hanya sekitar sepuluh menit, jadi baca pertanyaan dulu, tandai paragraf kunci, lalu jawab dengan bukti baris." },
          { h: "Literasi Bahasa Inggris", p: "Teks Inggris berupa artikel pendek dan umum; yang diuji bukan tata bahasa, melainkan pemahaman dan penalaran. Kuasai kosakata penanda logika seperti however, therefore, dan in contrast untuk memetakan alur teks. Soal kosakata dalam konteks dijawab dengan mengganti kata pada kalimat asli lalu menguji maknanya. Jangan menerjemahkan seluruh teks; cukup pahami struktur dan temukan jawabannya." },
          { h: "Rencana Latihan Efektif", p: "Bangun kebiasaan membaca artikel ilmiah populer berbahasa Inggris lima belas menit per hari untuk mempercepat pemahaman. Untuk Indonesia, latih meringkas setiap paragraf menjadi satu kalimat saat berlatih. Catat kosakata baru di buku kecil dan ulang mingguan agar menempel. Lakukan simulasi paket penuh sebulan sebelum ujian untuk mengukur kecepatan nyata dan menyesuaikan strategi waktu." },
          { fun: "Tahukah kamu? Kosakata akademik yang paling sering muncul di teks bahasa Inggris hanya sekitar 2.000 kata; menguasai daftar itu menaikkan skor literasi lebih cepat daripada menghafal kamus tebal." }
        ],
        key: "Literasi menguji pemahaman dan penalaran teks panjang; jawab selalu dengan bukti teks dan kuasai penanda logika seperti however dan therefore.",
        quiz: [
          { q: "Informasi tersirat adalah informasi yang...", o: ["Ditulis langsung di teks", "Dapat disimpulkan dari petunjuk teks", "Hanya ada di judul", "Berlawanan dengan isi teks"], a: 1, e: "Tersirat tidak tertulis eksplisit namun pasti dapat ditarik dari petunjuk konteks yang diberikan teks." },
          { q: "Kata however dalam teks Inggris menandai...", o: ["Penambahan ide", "Kontras atau penyangkalan", "Sebab-akibat", "Pemberian contoh"], a: 1, e: "However adalah penanda kontras, setara dengan tetapi atau namun dalam Bahasa Indonesia." },
          { q: "Strategi paling efisien mengerjakan teks literasi panjang adalah...", o: ["Membaca kata demi kata hingga habis", "Baca pertanyaan, pindai bagian relevan, jawab dengan bukti", "Menjawab acak lebih dulu", "Menerjemahkan seluruh teks"], a: 1, e: "Membaca strategis dengan kata kunci menghemat waktu dan menjaga jawaban tetap berbasis teks." },
          { q: "Konteks: The plan was futile, it changed nothing. Makna futile adalah...", o: ["Berhasil", "Sia-sia", "Mahal", "Sederhana"], a: 1, e: "Konteks changed nothing menunjukkan futile berarti sia-sia atau tidak membawa hasil." }
        ]
      },
      {
        id: "sma-utbk-05",
        title: "Penalaran Matematika",
        grade: "SMA",
        emoji: "🎯",
        xp: 20,
        pages: [
          { h: "Karakter Subtes PenMat", p: "Penalaran Matematika menguji pemodelan, penalaran proporsional, peluang, statistik, geometri, dan aljabar dasar dalam konteks kehidupan. Soal berbentuk cerita panjang dengan data tabel atau grafik, sehingga membaca data dengan cepat adalah keterampilan inti. Tidak perlu rumus mewah; yang diuji adalah kemampuan menerjemahkan situasi menjadi model sederhana. Persen, rasio, dan laju muncul di hampir setiap paket soal." },
          { h: "Strategi Menjawab", p: "Langkah baku: kenali yang ditanya, catat data penting, susun model berupa persamaan, tabel, atau diagram, hitung, lalu periksa kewajaran jawaban. Manfaatkan pilihan ganda dengan substitusi opsi yang sering lebih cepat daripada aljabar penuh. Waspadai jebakan satuan seperti menit versus jam atau ribu versus juta, serta pertanyaan dua tahap yang butuh perhitungan antara. Perkirakan dulu urutan besarnya sebelum menghitung presisi." },
          { h: "Contoh Pola Soal", p: "Tabel harga dan kuantitas biasanya ditanyakan persentase perubahan atau rata-rata tertimbang. Soal peluang berkonteks undian diselesaikan dengan perbandingan kejadian sederhana tanpa rumus berat. Grafik penjualan lazim ditanyakan laju perubahan tertinggi, cukup dibandingkan selisih per interval. Berlatih dua puluh soal konteks nyata per hari lebih berdampak daripada seratus soal hafalan rumus." },
          { fun: "Tahukah kamu? Soal Penalaran Matematika sengaja dirancang selesai tanpa kalkulator; angka di soal dipilih agar perhitungan manual tetap rampung dalam satu menit." }
        ],
        key: "PenMat menguji membaca data, memodelkan situasi, dan berhitung cerdas; periksa satuan, gunakan substitusi opsi, dan uji kewajaran jawaban.",
        quiz: [
          { q: "Harga beras naik 20% lalu turun 20%. Harga akhir dibanding harga awal...", o: ["Sama", "Lebih rendah 4%", "Lebih tinggi 4%", "Lebih rendah 20%"], a: 1, e: "Misal harga awal 100: naik menjadi 120 lalu turun 20% menjadi 96, jadi 4% lebih rendah." },
          { q: "Dua pekerja menyelesaikan tugas dalam 6 hari. Tiga pekerja dengan kecepatan sama menyelesaikan...", o: ["3 hari", "4 hari", "5 hari", "9 hari"], a: 1, e: "Total kerja 12 hari-orang; dibagi 3 pekerja sama dengan 4 hari karena proporsional berbalik nilai." },
          { q: "Dari 10 bola (4 merah, 6 biru) diambil satu secara acak. Peluang terambil BUKAN merah...", o: ["0,4", "0,6", "0,5", "0,3"], a: 1, e: "P(bukan merah) = 6/10 = 0,6." },
          { q: "Penjualan: Januari 200, Februari 260, Maret 300. Interval pertumbuhan persentase tertinggi...", o: ["Januari ke Februari", "Februari ke Maret", "Sama besar", "Tidak dapat ditentukan"], a: 0, e: "Januari-Februari naik 60 (30%) dan Februari-Maret naik 40 (sekitar 15,4%), jadi tertinggi di Januari-Februari." }
        ]
      },
      {
        id: "sma-utbk-06",
        title: "Strategi UTBK & simulasi CAT",
        grade: "SMA",
        emoji: "🏁",
        xp: 20,
        pages: [
          { h: "Memahami Format Adaptif", p: "UTBK berbasis komputer adaptif: kesulitan soal berikutnya menyesuaikan performamu. Soal-soal awal sangat menentukan karena jawaban benar mengangkat level soal berikutnya yang bernilai skor lebih besar. Tidak ada pengurangan skor untuk jawaban salah, jadi selalu tebak di akhir sesi daripada meninggalkan kosong. Biasakan diri dengan antarmuka komputer melalui simulasi minimal dua kali seminggu." },
          { h: "Manajemen Waktu & Mental", p: "Bagi waktu per subtes dan patuhi jadwal: buntu lebih dari 90 detik, tandai lalu lewati. Sisakan tiga menit per subtes untuk meninjau soal yang bertanda. Malam sebelum ujian cukup tidur tujuh sampai delapan jam; otak lelah menurunkan skor lebih banyak daripada satu jam belajar tambahan. Latihan pernapasan singkat sebelum sesi menjaga detak jantung dan fokus tetap stabil." },
          { h: "Rencana 30 Hari", p: "Pekan satu dan dua: lakukan diagnosis dengan paket penuh, petakan subtes terlemah, pelajari inti PU, PBM, dan PenMat. Pekan tiga: latihan soal per subtes dengan analisis kesalahan di buku catatan khusus. Pekan empat: dua simulasi adaptif penuh dengan waktu sesungguhnya, perbaiki kebiasaan buruk, dan siapkan dokumen serta rute hari-H. Konsistensi harian mengalahkan belajar semalam suntuk." },
          { fun: "Tahukah kamu? Peserta yang berlatih dengan antarmuka komputer serupa ujian asli dilaporkan lebih tenang hari-H karena otak tidak lagi menghabiskan energi untuk mengenal format baru." }
        ],
        key: "Ujian adaptif menaik-turunkan kesulitan mengikuti performa: amankan soal awal, kelola waktu per subtes, dan jalankan rencana 30 hari dengan simulasi.",
        quiz: [
          { q: "Pada sistem adaptif, jawaban benar di soal awal berdampak...", o: ["Kecil karena semua soal sama", "Besar karena menaikkan level kesulitan bernilai skor tinggi", "Nol terhadap skor akhir", "Negatif bagi skor akhir"], a: 1, e: "Level yang lebih tinggi memberi bobot skor lebih besar, sehingga awal yang kuat mengangkat skor total." },
          { q: "Soal buntu setelah 90 detik. Tindakan terbaik adalah...", o: ["Terus berjuang sampai waktu habis", "Tandai, lewati, dan kembali nanti", "Tebak langsung tanpa catatan apa pun", "Keluar dari sesi ujian"], a: 1, e: "Menandai soal menjaga alokasi waktu total; soal bertanda ditinjau kembali di menit-menit akhir." },
          { q: "Mengapa semua soal sebaiknya dijawab meski menebak?", o: ["Ada pengurangan skor untuk jawaban salah", "Tidak ada pengurangan skor sehingga menebak menaikkan peluang", "Sistem menilai keberanian menjawab", "Soal kosong dihitung ganda salahnya"], a: 1, e: "Tanpa penalti jawaban salah, menebak selalu memiliki peluang positif dibanding membiarkan kosong." },
          { q: "Sepekan sebelum ujian, prioritas terbaik adalah...", o: ["Belajar materi baru sepanjang malam", "Simulasi ritme ujian, tidur cukup, dan tinjau kesalahan lama", "Mengerjakan sepuluh paket baru setiap hari", "Beristirahat total tanpa membaca sama sekali"], a: 1, e: "Ritme ujian, kondisi tubuh, dan analisis kesalahan lama lebih menaikkan skor daripada materi baru yang memicu panik." }
        ],
        link: { type: "game", id: "utbk" }
      }
    ] }
  ]
};


