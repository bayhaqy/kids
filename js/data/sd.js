window.KDATA = window.KDATA || {};

window.KDATA.sd = {
  id: "sd",
  name: "Sekolah Dasar",
  grades: "Kelas 1-6",
  emoji: "🗺️",
  worldName: "Kepulauan Penjelajah",
  tagline: "Jelajahi gunung, hutan, dan kota pengetahuan!",
  color: "#2FB46C",
  zones: [
    {
      id: "sd-mat",
      name: "Gunung Matematika",
      emoji: "⛰️",
      color: "#F59E0B",
      desc: "Memanjat puncak berhitung, dari penjumlahan sampai bangun ruang!",
      nodes: [
        {
          id: "sd-mat-01",
          title: "Penjumlahan sampai 20",
          grade: "Kelas 1",
          emoji: "➕",
          xp: 20,
          pages: [
            { h: "Apa itu Penjumlahan?", p: "Penjumlahan adalah cara menggabungkan dua kelompok benda menjadi satu kelompok besar. Kata kuncinya adalah berapa jumlahnya sekarang. Contohnya, kamu punya 3 permen, lalu ibu memberi 4 permen lagi. Semua permennya sekarang digabung menjadi satu tumpukan." },
            { h: "Cara Mudah Menghitung", p: "Cara paling mudah adalah mulai dari angka yang lebih besar, lalu maju terus. Untuk 3 + 4, mulai dari 4 lalu maju tiga langkah: 5, 6, 7. Jadi 3 + 4 = 7. Kamu juga bisa pakai jari, kelereng, atau gambar bintang di buku." },
            { h: "Penjumlahan di Sekitar Kita", p: "Setiap hari kita sebenarnya sedang berpenjumlahan. Saat dompet memuat 2 uang koin dan saku memuat 3 uang koin, jumlah uangmu 5 koin. Saat 6 teman sudah datang lalu 4 datang lagi, kelas berisi 10 anak." },
            { fun: "Tahukah kamu? Ular sanca bisa tidur sambil menambah stok energi lemak sampai 3 bulan tanpa makan!" }
          ],
          key: "Penjumlahan = menggabungkan dua kelompok; mulai dari bilangan besar lalu maju.",
          quiz: [
            { q: "7 + 5 = ...", o: ["10", "11", "12", "13"], a: 2, e: "Mulai dari 7 lalu maju 5 langkah: 8, 9, 10, 11, 12." },
            { q: "Ibu punya 9 buah, ditambah 6 buah. Jumlahnya?", o: ["14", "15", "16", "17"], a: 1, e: "9 + 6 = 15, bisa dihitung 9 + 1 = 10 lalu 10 + 5 = 15." },
            { q: "Mana yang hasilnya 14?", o: ["6 + 6", "8 + 5", "9 + 5", "7 + 6"], a: 2, e: "9 + 5 = 14, sedangkan pilihan lain hasilnya 12 dan 13." },
            { q: "4 + 0 = ...", o: ["0", "4", "5", "40"], a: 1, e: "Menambah nol tidak mengubah bilangan, jadi hasilnya tetap 4." }
          ]
        },
        {
          id: "sd-mat-02",
          title: "Pengurangan santai",
          grade: "Kelas 1",
          emoji: "➖",
          xp: 20,
          pages: [
            { h: "Apa itu Pengurangan?", p: "Pengurangan adalah cara mengambil sebagian benda dari kelompok besar. Kata kuncinya adalah berapa yang tersisa. Contohnya, kamu punya 10 permen lalu memberi 3 permen kepada adik, maka permennya tinggal 7." },
            { h: "Cara Mudah Menghitung", p: "Untuk mengurangi, mulai dari bilangan besar lalu mundur sesuai bilangan yang dikurangkan. Untuk 9 dikurangi 4, mulai dari 9 lalu mundur: 8, 7, 6, 5. Jadi hasilnya 5. Kamu juga bisa pakai jari atau kelereng untuk membantu." },
            { h: "Pengurangan di Sekitar Kita", p: "Setiap hari kita banyak mengurangkan. Saat membawa 5 buku dan 2 buku dipinjam teman, sisanya 3 buku. Saat uang jajan 10 ribu rupiah dan es teh dibeli 3 ribu rupiah, uangmu tinggal 7 ribu rupiah." },
            { fun: "Tahukah kamu? Kucing bisa tidur sampai 16 jam sehari. Kalau dihitung, kucing mengurangi waktu bangunnya lebih dari setengah hari!" }
          ],
          key: "Pengurangan = mengambil sebagian dari kelompok; mulai dari bilangan besar lalu mundur.",
          quiz: [
            { q: "10 - 4 = ...", o: ["5", "6", "7", "8"], a: 1, e: "Mulai dari 10 lalu mundur 4 langkah: 9, 8, 7, 6. Jadi hasilnya 6." },
            { q: "12 - 5 = ...", o: ["7", "6", "9", "8"], a: 0, e: "12 dikurangi 5 sama dengan 7, bisa dihitung mundur: 11, 10, 9, 8, 7." },
            { q: "Kamu punya 9 balon, 3 balon meletus. Balon yang tersisa?", o: ["5", "6", "7", "8"], a: 1, e: "9 - 3 = 6, jadi tersisa 6 balon." },
            { q: "8 - 0 = ...", o: ["0", "10", "80", "8"], a: 3, e: "Mengurangi dengan nol tidak mengubah bilangan, hasilnya tetap 8." }
          ]
        },
        {
          id: "sd-mat-03",
          title: "Uang & koin",
          grade: "Kelas 2",
          emoji: "💰",
          xp: 20,
          pages: [
            { h: "Mengenal Uang Kita", p: "Uang Indonesia disebut rupiah. Ada uang kertas dan uang koin. Koin yang sering kita temui adalah 100, 200, 500, dan 1000 rupiah. Uang kertas ada 1000, 2000, 5000, 10000, 20000, dan 50000 rupiah. Setiap uang punya gambar pahlawan dan warna yang berbeda." },
            { h: "Menghitung Uang", p: "Untuk menghitung banyak koin, jumlahkan nilainya satu per satu. Dua koin 500 rupiah nilainya 1000 rupiah. Satu koin 500 rupiah plus dua koin 200 rupiah nilainya 900 rupiah. Mulailah dari koin bernilai paling besar supaya hitungannya mudah." },
            { h: "Jajan di Kantin", p: "Saat berbelanja, kita menjumlahkan harga barang lalu membandingkannya dengan uang kita. Kerupuk 1000 rupiah dan es teh 2000 rupiah, totalnya 3000 rupiah. Kalau kamu membayar dengan 5000 rupiah, kembaliannya 2000 rupiah. Berbelanja dengan hitungan teliti membuat uangmu tidak cepat habis." },
            { fun: "Tahukah kamu? Uang kertas Indonesia bergambar pahlawan nasional. Uang 1000 rupiah bergambar Tjut Nyak Dhien, pahlawan dari Aceh." }
          ],
          key: "Uang rupiah dihitung dengan menjumlahkan nilainya; mulai dari lembaran bernilai besar.",
          quiz: [
            { q: "Dua koin 500 rupiah nilainya berapa?", o: ["250", "500", "1000", "1500"], a: 2, e: "500 + 500 = 1000 rupiah." },
            { q: "Kamu bayar jajan 3000 rupiah dengan uang 5000 rupiah. Kembaliannya?", o: ["2000", "1000", "2500", "1500"], a: 0, e: "5000 - 3000 = 2000 rupiah." },
            { q: "Koin 200 + koin 500 = ...", o: ["600", "700", "800", "900"], a: 1, e: "200 + 500 = 700 rupiah." },
            { q: "Mana yang biasanya berbentuk uang kertas?", o: ["100", "200", "5000", "500"], a: 2, e: "Uang 5000 rupiah berbentuk kertas, sedangkan 100, 200, dan 500 rupiah berbentuk koin." }
          ]
        },
        {
          id: "sd-mat-04",
          title: "Perkalian 2, 5, 10",
          grade: "Kelas 2",
          emoji: "✖️",
          xp: 20,
          pages: [
            { h: "Perkalian Itu Penjumlahan Berulang", p: "Perkalian adalah penjumlahan berulang. 3 x 2 artinya 2 + 2 + 2 hasilnya 6. 4 x 5 artinya 5 + 5 + 5 + 5 hasilnya 20. Kata x dibaca kali. Perkalian membuat hitungan yang panjang menjadi cepat." },
            { h: "Trik Tabel 2, 5, dan 10", p: "Tabel 2 mudah karena tinggal menambah dua terus: 2, 4, 6, 8, 10. Tabel 5 selalu berakhir 0 atau 5: 5, 10, 15, 20. Tabel 10 paling gampang, cukup tambahkan nol di belakang: 3 x 10 = 30." },
            { h: "Perkalian di Sekitar Kita", p: "Saat membeli 4 pensil seharga 2000 rupiah per buah, kamu menghitung 4 x 2000 = 8000 rupiah. Saat menanam 6 baris cabai dengan 10 tanaman tiap baris, jumlahnya 6 x 10 = 60 tanaman. Jari kita punya 5 x 2 = 10." },
            { fun: "Tahukah kamu? Kaki kepiting biasanya berjumlah 10. Itulah sebabnya kepiting masuk kelompok hewan berkaki sepuluh." }
          ],
          key: "Perkalian = penjumlahan berulang; tabel 10 tinggal menambah nol.",
          quiz: [
            { q: "3 x 5 = ...", o: ["8", "10", "15", "25"], a: 2, e: "3 x 5 artinya 5 + 5 + 5 = 15." },
            { q: "6 x 10 = ...", o: ["16", "60", "66", "600"], a: 1, e: "Mengalikan dengan 10 tinggal menambah nol, jadi 60." },
            { q: "2 x 7 = ...", o: ["9", "12", "14", "16"], a: 2, e: "2 x 7 artinya 7 + 7 = 14." },
            { q: "Ibu membeli 5 botol es, satu botol 2000 rupiah. Totalnya?", o: ["10000", "7000", "8000", "12000"], a: 0, e: "5 x 2000 = 10000 rupiah." }
          ]
        },
        {
          id: "sd-mat-05",
          title: "Perkalian & pembagian penuh",
          grade: "Kelas 3",
          emoji: "➗",
          xp: 20,
          pages: [
            { h: "Tabel Perkalian sampai 10", p: "Di kelas 3 kita belajar tabel perkalian seluruhnya sampai 10. Misalnya 7 x 8 = 56 dan 9 x 6 = 54. Cara cepatnya menghafal sedikit demi sedikit setiap hari. Kalau lupa, kita bisa menjumlahkan berulang atau mengelompokkan hitungannya." },
            { h: "Pembagian, Kebalikan Perkalian", p: "Pembagian adalah membagi sesuatu menjadi kelompok yang sama banyak. 20 dibagi 4 artinya 20 kelereng dibagi rata ke 4 anak, tiap anak mendapat 5. Pembagian adalah kebalikan perkalian, karena 4 x 5 = 20." },
            { h: "Berbagi di Sekitar Kita", p: "Saat membagi 24 kue ke 6 piring, tiap piring berisi 4 kue. Saat 3 kotak pensil berisi 36 pensil, satu kotak berisi 12 pensil. Membagi itu adil karena semua kebagian sama banyak." },
            { fun: "Tahukah kamu? Lebah pekerja mengunjungi ratusan bunga setiap hari. Kalau 1 lebah singgah 10 bunga, 9 lebah singgah 90 bunga!" }
          ],
          key: "Pembagian membagi rata menjadi kelompok sama banyak; pembagian adalah kebalikan perkalian.",
          quiz: [
            { q: "7 x 8 = ...", o: ["54", "56", "63", "64"], a: 1, e: "7 x 8 = 56, hafalkan pasangan 7 dan 8 ini." },
            { q: "36 : 4 = ...", o: ["8", "7", "9", "6"], a: 2, e: "4 x 9 = 36, jadi 36 dibagi 4 sama dengan 9." },
            { q: "18 : 3 = ...", o: ["6", "5", "7", "8"], a: 0, e: "3 x 6 = 18, jadi hasilnya 6." },
            { q: "9 x 6 = ...", o: ["45", "54", "56", "63"], a: 1, e: "9 x 6 = 54, bisa dihitung 9 x 5 = 45 lalu ditambah 9." }
          ]
        },
        {
          id: "sd-mat-06",
          title: "Waktu & kalender",
          grade: "Kelas 3",
          emoji: "🕐",
          xp: 20,
          pages: [
            { h: "Jam dan Menit", p: "Satu jam sama dengan 60 menit. Jarum pendek menunjukkan jam, jarum panjang menunjukkan menit. Kalau jarum pendek di angka 3 dan jarum panjang di angka 12, waktunya 3 tepat. Setengah jam itu 30 menit." },
            { h: "Hari, Minggu, dan Bulan", p: "Satu hari ada 24 jam. Satu minggu ada 7 hari, mulai Senin sampai Minggu. Satu bulan bisa 28 sampai 31 hari. Satu tahun ada 12 bulan dan 365 hari, kecuali tahun kabisat yang punya 366 hari." },
            { h: "Kalender di Rumah", p: "Kalender membantu kita menandai hari penting. Ulang tahun nenek bisa ditandai lingkaran merah pada tanggal 5. Dari Senin ke Kamis ada 3 hari lagi. Menghitung hari di kalender membuat kita tidak lupa janji." },
            { fun: "Tahukah kamu? Tahun kabisat datang setiap 4 tahun sekali. Waktu itu bulan Februari punya 29 hari, bukan 28 hari." }
          ],
          key: "1 jam = 60 menit, 1 hari = 24 jam, 1 minggu = 7 hari; kalender menandai tanggal penting.",
          quiz: [
            { q: "1 jam = ... menit", o: ["30", "50", "60", "100"], a: 2, e: "Satu jam terdiri dari 60 menit." },
            { q: "1 minggu = ... hari", o: ["7", "5", "8", "6"], a: 0, e: "Satu minggu terdiri dari 7 hari, dari Senin sampai Minggu." },
            { q: "Hari ini Senin. 4 hari lagi hari apa?", o: ["Kamis", "Jumat", "Sabtu", "Rabu"], a: 1, e: "Senin ditambah 4 hari adalah Jumat: Selasa 1, Rabu 2, Kamis 3, Jumat 4." },
            { q: "Berapa menit setengah jam?", o: ["20", "25", "30", "45"], a: 2, e: "Setengah jam = 30 menit karena setengah dari 60 adalah 30." }
          ]
        },
        {
          id: "sd-mat-07",
          title: "Pecahan sederhana",
          grade: "Kelas 4",
          emoji: "🍕",
          xp: 20,
          pages: [
            { h: "Bagian dari Keseluruhan", p: "Pecahan adalah bilangan yang menunjukkan bagian dari keseluruhan. Satu pizza dibagi dua sama besar, tiap bagian bernilai setengah atau 1 per 2. Dibagi tiga sama besar, tiap bagian bernilai 1 per 3. Angka di atas disebut pembilang, angka di bawah disebut penyebut." },
            { h: "Pecahan Senilai", p: "Setengah bisa juga ditulis 2 per 4 atau 4 per 8. Caranya membagi kue yang sama besar menjadi lebih banyak bagian. Satu per dua, dua per empat, dan empat per delapan nilainya sama. Karena nilainya sama, mereka disebut pecahan senilai." },
            { h: "Pecahan di Sekitar Kita", p: "Ibu membeli setengah kilo gula di pasar. Kamu minum tiga perempat gelas es teh. Saat membagi roti kepada 4 teman, tiap orang mendapat seperempat roti. Pecahan muncul terus dalam kehidupan sehari-hari." },
            { fun: "Tahukah kamu? Satu potong pizza biasanya seperdelapan pizza utuh. Kalau kamu makan 2 potong, kamu sudah makan seperempat pizza!" }
          ],
          key: "Pecahan menunjukkan bagian dari keseluruhan; pembilang di atas, penyebut di bawah.",
          quiz: [
            { q: "Satu donat dibagi 4 sama besar, kamu dapat 1 bagian. Bagianmu?", o: ["1 per 2", "1 per 3", "1 per 4", "1 per 5"], a: 2, e: "Dibagi 4 sama besar, tiap bagian bernilai 1 per 4 atau seperempat." },
            { q: "Pecahan senilai dengan 1 per 2 adalah ...", o: ["2 per 3", "2 per 4", "3 per 4", "1 per 4"], a: 1, e: "2 per 4 = 1 per 2 karena kue yang sama besar dibagi menjadi dua kali lebih banyak bagian." },
            { q: "3 per 4 gelas artinya gelas terisi ...", o: ["tiga perempat", "seperempat", "setengah", "penuh"], a: 0, e: "Penyebut 4 berarti gelas dibagi 4 bagian, pembilang 3 berarti 3 bagian terisi." },
            { q: "Mana pecahan yang paling besar?", o: ["1 per 8", "1 per 4", "1 per 2", "1 per 10"], a: 2, e: "Semakin sedikit potongan, semakin besar tiap bagian, jadi 1 per 2 paling besar." }
          ]
        },
        {
          id: "sd-mat-08",
          title: "Keliling & luas persegi-persegi panjang",
          grade: "Kelas 4",
          emoji: "📐",
          xp: 20,
          pages: [
            { h: "Keliling, Jalan Keliling Bangun", p: "Keliling adalah panjang garis yang mengelilingi bangun. Keliling persegi = 4 x sisi. Keliling persegi panjang = 2 x (panjang + lebar). Bayangkan kamu berjalan mengelilingi lapangan, jumlah langkahmu itu kelilingnya." },
            { h: "Luas, Daerah yang Dihuni", p: "Luas adalah banyak ubin persegi untuk menutupi seluruh permukaan. Luas persegi = sisi x sisi. Luas persegi panjang = panjang x lebar. Contohnya persegi panjang berukuran 6 meter kali 4 meter luasnya 24 meter persegi." },
            { h: "Keliling dan Luas Berbeda", p: "Dua kebun bisa punya keliling sama tetapi luas berbeda. Kebun 5 kali 2 meter kelilingnya 14 meter dan luasnya 10 meter persegi. Kebun 4 kali 3 meter kelilingnya juga 14 meter tetapi luasnya 12 meter persegi." },
            { fun: "Tahukah kamu? Lapangan bulu tangkis untuk tunggal berukuran 13,4 meter kali 5,2 meter. Luasnya sekitar 70 meter persegi." }
          ],
          key: "Keliling persegi panjang = 2 x (panjang + lebar); luas = panjang x lebar.",
          quiz: [
            { q: "Keliling persegi bersisi 6 cm adalah ...", o: ["12 cm", "18 cm", "24 cm", "36 cm"], a: 2, e: "4 x 6 = 24 cm." },
            { q: "Luas persegi panjang 7 m kali 3 m adalah ...", o: ["21 m persegi", "20 m persegi", "24 m persegi", "10 m persegi"], a: 0, e: "7 x 3 = 21 meter persegi." },
            { q: "Keliling persegi panjang panjang 8 cm dan lebar 3 cm adalah ...", o: ["11 cm", "16 cm", "22 cm", "24 cm"], a: 2, e: "2 x (8 + 3) = 2 x 11 = 22 cm." },
            { q: "Luas persegi bersisi 5 m adalah ...", o: ["10 m persegi", "15 m persegi", "20 m persegi", "25 m persegi"], a: 3, e: "5 x 5 = 25 meter persegi." }
          ]
        },
        {
          id: "sd-mat-09",
          title: "Desimal & uang",
          grade: "Kelas 5",
          emoji: "💵",
          xp: 20,
          pages: [
            { h: "Mengenal Bilangan Desimal", p: "Desimal adalah bilangan yang memakai tanda koma. Setengah atau 1 per 2 ditulis 0,5 dan seperempat ditulis 0,25. Angka di depan koma adalah bagian bulat, sedangkan angka di belakang koma adalah bagian kecilnya. Di Indonesia tanda koma dipakai untuk menulis pecahan." },
            { h: "Membaca dan Membandingkan Desimal", p: "Bilangan 3,25 dibaca tiga koma dua puluh lima. Untuk membandingkan desimal, lihat bagian bulatnya dulu, baru angka di belakang koma. Bilangan 2,5 lebih besar dari 2,45 karena di belakang koma angka 5 lebih besar dari 4. Jangan terkecoh oleh banyaknya angka di belakang koma." },
            { h: "Desimal dan Uang di Pasar", p: "Di pasar, timbangan bisa menunjukkan 1,5 kilogram mangga. Berarti kamu membayar satu setengah kali harga per kilogram. Kalau harga mangga 20000 rupiah per kilogram, 1,5 kilogram harganya 30000 rupiah. Teliti menghitung uang membuat belanja aman dan tidak kekurangan." },
            { fun: "Tahukah kamu? 0,5 kilogram sama dengan 500 gram, yaitu berat sebotol air minum kecil yang sering kamu bawa ke sekolah." }
          ],
          key: "Desimal memakai tanda koma; bandingkan bagian bulat dulu baru bagian di belakang koma.",
          quiz: [
            { q: "1 per 2 sama dengan ...", o: ["0,2", "0,25", "0,5", "1,5"], a: 2, e: "Setengah ditulis 0,5 dalam bentuk desimal." },
            { q: "Bilangan mana yang paling besar?", o: ["2,45", "2,5", "2,05", "2,15"], a: 1, e: "2,5 lebih besar karena angka pertama di belakang koma adalah 5, lebih besar dari 4, 0, dan 1." },
            { q: "0,5 kilogram = ... gram", o: ["500", "50", "5", "5000"], a: 0, e: "Satu kilogram 1000 gram, jadi setengah kilogram 500 gram." },
            { q: "2,75 + 1,25 = ...", o: ["3,50", "4,00", "4,50", "3,00"], a: 1, e: "0,75 + 0,25 = 1,00, lalu 2 + 1 + 1 = 4, jadi hasilnya 4,00." }
          ]
        },
        {
          id: "sd-mat-10",
          title: "Operasi campuran & tanda kurung",
          grade: "Kelas 5",
          emoji: "🧮",
          xp: 20,
          pages: [
            { h: "Urutan Mengerjakan Hitung", p: "Dalam soal campuran, kerjakan kali dan bagi lebih dulu, baru tambah dan kurang. Contohnya 2 + 3 x 4 hasilnya 14, karena 3 x 4 dikerjakan dulu menjadi 12, lalu ditambah 2. Kalau dihitung asal dari kiri, hasilnya bisa salah." },
            { h: "Tanda Kurung Itu Prioritas", p: "Tanda kurung berarti kerjakan dahulu bagian di dalamnya. Pada 2 + (3 + 4) x 2, kerjakan 3 + 4 menjadi 7, lalu 7 x 2 = 14, terakhir 2 + 14 = 16. Bandingkan dengan 2 + 3 + 4 x 2 tanpa kurung, hasilnya berbeda." },
            { h: "Soal Cerita Operasi Campuran", p: "Ani membeli 3 buku tulis seharga 4000 rupiah per buah dan 1 pensil seharga 2000 rupiah. Kalimat hitungnya 3 x 4000 + 2000 = 14000 rupiah. Ani membayar dengan 20000 rupiah, kembaliannya 20000 - 14000 = 6000 rupiah. Soal cerita bisa ditulis menjadi kalimat hitung bertanda kurung." },
            { fun: "Tahukah kamu? Kalkulator juga mengikuti aturan kali-bagi lebih dulu. Coba tekan 2 + 3 x 4, jawabannya 14, bukan 20." }
          ],
          key: "Kali dan bagi dikerjakan lebih dulu; isi tanda kurung paling diutamakan.",
          quiz: [
            { q: "2 + 3 x 4 = ...", o: ["20", "14", "24", "10"], a: 1, e: "3 x 4 = 12 dikerjakan dulu, lalu 2 + 12 = 14." },
            { q: "(2 + 3) x 4 = ...", o: ["20", "14", "24", "10"], a: 0, e: "Isi kurung dulu, 2 + 3 = 5, lalu 5 x 4 = 20." },
            { q: "12 : 3 + 2 = ...", o: ["6", "2", "10", "3"], a: 0, e: "12 : 3 = 4 dikerjakan dulu, lalu 4 + 2 = 6." },
            { q: "5 x (6 - 2) = ...", o: ["40", "28", "20", "16"], a: 2, e: "6 - 2 = 4 dulu, lalu 5 x 4 = 20." }
          ]
        },
        {
          id: "sd-mat-11",
          title: "Pecahan, desimal & persen",
          grade: "Kelas 6",
          emoji: "🎯",
          xp: 20,
          pages: [
            { h: "Tiga Cara Menulis Hal yang Sama", p: "Setengah bisa ditulis sebagai pecahan 1 per 2, desimal 0,5, atau persen 50 persen. Persen artinya per seratus. Jadi 50 persen artinya 50 dari 100 bagian. Ketiganya menunjukkan jumlah yang sama, hanya cara menulisnya berbeda." },
            { h: "Mengubah Bentuk Pecahan", p: "Mengubah pecahan menjadi persen mudah, cukup kalikan dengan 100. Pecahan 1 per 4 sama dengan 25 persen dan 3 per 4 sama dengan 75 persen. Desimal 0,2 sama dengan 20 persen. Untuk mengubah persen ke desimal, tinggal dibagi 100." },
            { h: "Persen di Sekitar Kita", p: "Diskon di toko sering ditulis dengan persen, misalnya diskon 20 persen. Baterai ponsel menunjukkan 80 persen artinya sisa daya delapan dari sepuluh bagian. Nilai ulangan 90 berarti kamu menjawab benar sembilan puluh persen soal." },
            { fun: "Tahukah kamu? Tubuh manusia dewasa sekitar 60 persen tersusun dari air. Artinya lebih dari setengah tubuhmu adalah air!" }
          ],
          key: "Persen artinya per seratus; 1 per 2 = 0,5 = 50 persen.",
          quiz: [
            { q: "50 persen sama dengan pecahan ...", o: ["1 per 4", "1 per 2", "3 per 4", "1 per 5"], a: 1, e: "50 dari 100 sama dengan setengah atau 1 per 2." },
            { q: "0,25 dalam persen adalah ...", o: ["25 persen", "2,5 persen", "250 persen", "0,25 persen"], a: 0, e: "0,25 x 100 = 25 persen." },
            { q: "Diskon 10 persen dari 10000 rupiah berarti hemat ...", o: ["100 rupiah", "500 rupiah", "1000 rupiah", "2000 rupiah"], a: 2, e: "10 persen dari 10000 adalah 1000 rupiah." },
            { q: "3 per 4 sama dengan ... persen", o: ["75", "34", "43", "57"], a: 0, e: "3 per 4 x 100 = 75 persen." }
          ]
        },
        {
          id: "sd-mat-12",
          title: "Bangun ruang & volume",
          grade: "Kelas 6",
          emoji: "📦",
          xp: 20,
          pages: [
            { h: "Dari Bangun Datar ke Bangun Ruang", p: "Bangun datar seperti persegi hanya punya panjang dan lebar. Bangun ruang seperti kubus punya panjang, lebar, dan tinggi sehingga bisa diisi sesuatu. Contoh bangun ruang adalah kubus, balok, tabung, dan limas. Kotak sepatu adalah balok dan dadu adalah kubus." },
            { h: "Volume, Isi Bangun Ruang", p: "Volume adalah banyak isi yang muat di dalam bangun ruang. Volume kubus = sisi x sisi x sisi. Volume balok = panjang x lebar x tinggi. Kubus bersisi 3 cm volumenya 27 sentimeter kubik." },
            { h: "Volume di Sekitar Kita", p: "Akuarium berukuran 50 cm kali 30 cm kali 40 cm volumenya 60000 sentimeter kubik, artinya bisa menampung 60 liter air. Bak mandi, ember, dan gelas juga punya volume. Saat menuang air ke gelas, kamu sedang mengisi volume gelas itu." },
            { fun: "Tahukah kamu? Satu liter sama dengan 1000 sentimeter kubik. Ember 10 liter bisa menampung 10000 kubus kecil bersisi 1 sentimeter." }
          ],
          key: "Volume kubus = sisi x sisi x sisi; volume balok = panjang x lebar x tinggi.",
          quiz: [
            { q: "Volume kubus bersisi 4 cm adalah ...", o: ["12 kubik", "16 kubik", "48 kubik", "64 kubik"], a: 3, e: "4 x 4 x 4 = 64 sentimeter kubik." },
            { q: "Volume balok 5 cm kali 3 cm kali 2 cm adalah ...", o: ["30 kubik", "25 kubik", "10 kubik", "15 kubik"], a: 0, e: "5 x 3 x 2 = 30 sentimeter kubik." },
            { q: "Kubus bersisi 2 cm volumenya ...", o: ["4 kubik", "6 kubik", "8 kubik", "10 kubik"], a: 2, e: "2 x 2 x 2 = 8 sentimeter kubik." },
            { q: "1 liter sama dengan ... sentimeter kubik", o: ["10", "100", "1000", "10000"], a: 2, e: "Satu liter sama dengan 1000 sentimeter kubik." }
          ]
        }
      ]
    },
    {
      id: "sd-ipa",
      name: "Hutan IPA",
      emoji: "🌳",
      color: "#22A559",
      desc: "Mengupas rahasia alam, tubuh, dan semesta di rimba raya.",
      nodes: [
        {
          id: "sd-ipa-01",
          title: "Tubuhku & 5 indra",
          grade: "Kelas 1",
          emoji: "👀",
          xp: 20,
          pages: [
            { h: "Tubuh Hebatku", p: "Tubuhku punya kepala, tangan, kaki, dan perut. Tangan digunakan untuk memegang dan menulis. Kaki digunakan untuk berjalan dan berlari. Setiap bagian tubuh punya tugas penting dan harus dijaga kebersihannya." },
            { h: "Lima Indra Kita", p: "Mata untuk melihat, telinga untuk mendengar, hidung untuk mencium, lidah untuk mengecap, dan kulit untuk meraba. Semua indra mengirim pesan ke otak. Berkat indra, kita bisa tahu rasa manis, bunga wangi, dan suara musik." },
            { h: "Merawat Indra", p: "Cuci tangan sebelum makan supaya kuman tidak masuk mulut. Jangan menonton terlalu dekat agar mata tidak lelah. Bersihkan telinga bagian luar dengan handuk. Istirahat yang cukup membuat semua indra tetap sehat." },
            { fun: "Tahukah kamu? Hidungmu bisa mengenali lebih dari sepuluh ribu jenis bau. Karena itu kamu langsung tahu ada gorengan di dapur!" }
          ],
          key: "Ada 5 indra: mata, telinga, hidung, lidah, dan kulit; semuanya harus dijaga.",
          quiz: [
            { q: "Indra untuk melihat adalah ...", o: ["telinga", "mata", "hidung", "lidah"], a: 1, e: "Mata adalah indra penglihatan." },
            { q: "Indra pengecap ada pada ...", o: ["kulit", "hidung", "lidah", "mata"], a: 2, e: "Lidah mengecap rasa manis, asin, asam, dan pahit." },
            { q: "Kita meraba tekstur benda dengan indra ...", o: ["kulit", "telinga", "mata", "hidung"], a: 0, e: "Kulit adalah indra peraba, bisa merasa halus, kasar, dingin, dan panas." },
            { q: "Sebelum makan kita sebaiknya ...", o: ["menonton TV", "cuci tangan", "berlari", "tidur"], a: 1, e: "Cuci tangan sebelum makan menjaga kuman tidak masuk ke tubuh." }
          ]
        },
        {
          id: "sd-ipa-02",
          title: "Makhluk hidup & benda tak hidup",
          grade: "Kelas 2",
          emoji: "🌱",
          xp: 20,
          pages: [
            { h: "Ciri Makhluk Hidup", p: "Makhluk hidup bernapas, bergerak, bertumbuh, berkembang biak, dan membutuhkan makan. Kucing bernapas, tumbuh besar, dan melahirkan anak kucing. Kita juga makhluk hidup karena makan, tumbuh, dan bernapas setiap hari." },
            { h: "Ciri Benda Tak Hidup", p: "Benda tak hidup tidak bernapas, tidak berkembang biak, dan tidak membutuhkan makanan. Batu, kursi, dan air dalam ember adalah benda tak hidup. Batu tidak tumbuh meski diberi pupuk. Benda tak hidup hanya berpindah kalau digerakkan." },
            { h: "Melihat di Sekitar Rumah", p: "Di pekarangan ada pohon mangga yang hidup dan ayam yang berkokok. Di dalam rumah ada meja, gelas, dan lemari yang tak hidup. Benda tak hidup dibuat dari bahan yang berasal dari makhluk hidup, seperti kursi kayu dari pohon." },
            { fun: "Tahukah kamu? Jamur dulu sempat membingungkan ilmuwan karena tidak berdaun hijau. Kini jamur masuk kelompok sendiri, bukan tumbuhan dan bukan hewan." }
          ],
          key: "Makhluk hidup bernapas, makan, tumbuh, dan berkembang biak; benda tak hidup tidak.",
          quiz: [
            { q: "Yang termasuk makhluk hidup adalah ...", o: ["batu", "ayam", "meja", "gelas"], a: 1, e: "Ayam bernapas, makan, dan berkembang biak, jadi ayam makhluk hidup." },
            { q: "Benda tak hidup tidak bisa ...", o: ["dipindah", "berkembang biak", "dihias", "dibeli"], a: 1, e: "Benda tak hidup tidak berkembang biak dan tidak tumbuh." },
            { q: "Ciri makhluk hidup berikut ini adalah ...", o: ["butuh makanan", "tidak bergerak", "tidak bernapas", "tidak tumbuh"], a: 0, e: "Semua makhluk hidup membutuhkan makanan untuk energi." },
            { q: "Kursi kayu berasal dari ...", o: ["pohon", "kucing", "ikan", "burung"], a: 0, e: "Kursi kayu dibuat dari batang pohon, tetapi pohonnya yang hidup, bukan kursinya." }
          ]
        },
        {
          id: "sd-ipa-03",
          title: "Hewan & tumbuhan di sekitarku",
          grade: "Kelas 2",
          emoji: "🐔",
          xp: 20,
          pages: [
            { h: "Hewan di Sekitar Kita", p: "Di sekitar rumah ada ayam, kucing, sapi, dan burung. Ayam bertelur, sapi memberi susu, dan kucing menangkap tikus. Setiap hewan punya suara dan makanan yang berbeda. Kita harus memperlakukan hewan dengan baik dan lembut." },
            { h: "Tumbuhan di Sekitar Kita", p: "Di pekarangan ada pohon mangga, pisang, dan bunga mawar. Ada juga padi di sawah dan sayur di kebun. Tumbuhan memberi kita makanan, udara segar, dan tempat bermain yang sejuk. Karena itu kita tidak boleh menebang pohon sembarangan." },
            { h: "Merawat Hewan dan Tumbuhan", p: "Berikan makan dan minum pada hewan peliharaan setiap hari. Siram tanaman bunga di pagi dan sore. Cabut rumput liar yang mengganggu tanaman. Merawat makhluk hidup membuat lingkungan rumah menjadi asri dan ramai." },
            { fun: "Tahukah kamu? Pohon mangga bisa hidup ratusan tahun. Mangga yang ditanam kakek-nenekmu mungkin masih berbuah sampai kamu dewasa." }
          ],
          key: "Hewan dan tumbuhan di sekitar kita perlu dirawat; keduanya membantu hidup manusia.",
          quiz: [
            { q: "Hewan yang memberi kita susu adalah ...", o: ["ayam", "kucing", "sapi", "burung"], a: 2, e: "Sapi diperah untuk menghasilkan susu." },
            { q: "Tumbuhan memberi kita udara ...", o: ["segar dan sejuk", "kotor", "panas", "berasap"], a: 0, e: "Tumbuhan menghasilkan udara segar dan membuat lingkungan sejuk." },
            { q: "Cara merawat tanaman adalah ...", o: ["dibiarkan kering", "disiram rutin", "dicabut semua", "dijemur di aspal"], a: 1, e: "Tanaman perlu disiram rutin agar tumbuh subur." },
            { q: "Kucing sering membantu manusia menangkap ...", o: ["tikus", "belalang", "kupu-kupu", "semut"], a: 0, e: "Kucing adalah pemburu tikus yang andal di rumah." }
          ]
        },
        {
          id: "sd-ipa-04",
          title: "Gigi sehat & makanan bergizi",
          grade: "Kelas 3",
          emoji: "🦷",
          xp: 20,
          pages: [
            { h: "Gigi Kita yang Tangguh", p: "Gigi membantu memotong dan mengunyah makanan. Gigi anak ada 20 buah, lalu digantikan gigi tetap yang berjumlah 32. Gigi taring untuk menyobek dan gigi geraham untuk mengunyah. Gigi berlubang membuat sakit dan susah makan." },
            { h: "Merawat Gigi", p: "Sikat gigi dua kali sehari, yaitu pagi setelah makan dan malam sebelum tidur. Ganti sikat gigi bila bulunya rontok. Kurangi permen dan minuman manis yang membuat lubang gigi. Periksakan gigi ke dokter gigi tiap enam bulan." },
            { h: "Makanan Bergizi Seimbang", p: "Piring makan sehat berisi karbohidrat, protein, dan sayur buah. Nasi memberi tenaga, ikan dan tahu memberi protein untuk tumbuh, sayur dan buah memberi vitamin. Minum air putih enam gelas sehari juga penting. Sarapan membuat kita kuat belajar di sekolah." },
            { fun: "Tahukah kamu? Gigi adalah bagian tubuh yang paling keras, lebih keras daripada tulang. Karena itu gigi bisa mengunyah makanan yang keras." }
          ],
          key: "Sikat gigi dua kali sehari dan makan makanan bergizi agar tubuh dan gigi sehat.",
          quiz: [
            { q: "Jumlah gigi tetap orang dewasa adalah ...", o: ["20", "24", "32", "36"], a: 2, e: "Gigi tetap berjumlah 32 buah." },
            { q: "Sebaiknya sikat gigi dilakukan ...", o: ["sekali seminggu", "dua kali sehari", "sebulan sekali", "saat lapar"], a: 1, e: "Sikat gigi dua kali sehari, pagi dan malam sebelum tidur." },
            { q: "Sumber protein untuk tumbuh adalah ...", o: ["permen", "ikan dan tahu", "es krim", "soda"], a: 1, e: "Ikan, telur, dan tahu kaya protein untuk pertumbuhan." },
            { q: "Yang perlu dikurangi agar gigi tidak berlubang adalah ...", o: ["air putih", "sayur", "permen manis", "nasi"], a: 2, e: "Gula pada permen membuat bakteri merusak gigi." }
          ]
        },
        {
          id: "sd-ipa-05",
          title: "Bagian tumbuhan & fotosintesis",
          grade: "Kelas 4",
          emoji: "🍃",
          xp: 20,
          pages: [
            { h: "Bagian-Bagian Tumbuhan", p: "Akar menyerap air dan menambatkan tumbuhan di tanah. Batang menyalurkan air dan menopang tumbuhan. Daun adalah tempat makanan dibuat. Bunga menjadi buah dan biji. Setiap bagian bekerja sama seperti satu tim." },
            { h: "Dapur Kecil di Daun", p: "Daun membuat makanan tumbuhan dengan bantuan cahaya matahari. Proses ini disebut fotosintesis. Tumbuhan mengambil air dari akar dan karbon dioksida dari udara, lalu mengubahnya menjadi makanan dan oksigen. Karena itulah daun sebaiknya tidak ditutup." },
            { h: "Tumbuhan Menolong Kita", p: "Oksigen hasil fotosintesis adalah udara yang kita hirup. Buah dan sayur yang kita makan berasal dari tumbuhan. Menanam pohon membuat udara lebih segar. Ayo rawat tumbuhan, karena tumbuhan menolong hidup kita setiap hari." },
            { fun: "Tahukah kamu? Daun berwarna hijau karena zat klorofil. Zat inilah dapur tumbuhan yang menangkap cahaya matahari." }
          ],
          key: "Fotosintesis = daun membuat makanan memakai air, karbon dioksida, dan cahaya matahari.",
          quiz: [
            { q: "Bagian tumbuhan yang menyerap air adalah ...", o: ["daun", "bunga", "akar", "buah"], a: 2, e: "Akar menyerap air dan zat hara dari tanah." },
            { q: "Fotosintesis terjadi di bagian ...", o: ["akar", "daun", "batang", "biji"], a: 1, e: "Fotosintesis berlangsung di daun yang berwarna hijau." },
            { q: "Hasil fotosintesis yang kita hirup adalah ...", o: ["oksigen", "karbon dioksida", "asap", "debu"], a: 0, e: "Tumbuhan melepaskan oksigen yang penting untuk bernapas." },
            { q: "Yang dibutuhkan tumbuhan untuk fotosintesis adalah ...", o: ["cahaya matahari", "es batu", "lampu tidur", "angin kipas"], a: 0, e: "Cahaya matahari adalah sumber energi fotosintesis." }
          ]
        },
        {
          id: "sd-ipa-06",
          title: "Gaya & gerak",
          grade: "Kelas 4",
          emoji: "🛒",
          xp: 20,
          pages: [
            { h: "Gaya, Tarikan dan Dorongan", p: "Gaya adalah tarikan atau dorongan yang membuat benda bergerak, berhenti, atau berubah arah. Menendang bola adalah contoh dorongan. Menarik kereta mainan adalah contoh tarikan. Gaya tidak terlihat, tetapi hasilnya terasa." },
            { h: "Macam-Macam Gaya", p: "Gaya otot berasal dari tubuh kita saat mendorong meja. Gaya magnet menarik benda dari besi. Gaya gravitasi menarik semua benda ke bawah, itulah sebabnya buah jatuh ke tanah. Gaya gesek membuat benda melambat dan berhenti." },
            { h: "Gerak di Sekitar Kita", p: "Sepeda bergerak cepat karena kita mengayuh kuat dan jalannya mulus. Saat hujan jalan licin, sepeda mudah tergelincir karena gesekan mengecil. Bola menggelinding lebih jauh di lapangan daripada di rumput tinggi. Gaya dan gerak ada di setiap permainan kita." },
            { fun: "Tahukah kamu? Astronot di luar angkasa hampir tanpa gravitasi, sehingga mereka bisa melayang di dalam kapal antariksa." }
          ],
          key: "Gaya = tarikan atau dorongan; gravitasi menarik benda ke bawah, gesekan memperlambat.",
          quiz: [
            { q: "Gaya yang membuat buah jatuh ke bawah adalah gaya ...", o: ["magnet", "otot", "gravitasi", "gesek"], a: 2, e: "Gravitasi bumi menarik semua benda ke bawah." },
            { q: "Menendang bola termasuk contoh gaya ...", o: ["dorongan", "magnet", "gravitasi", "listrik"], a: 0, e: "Menendang adalah mendorong, sehingga bola bergerak menjauh." },
            { q: "Yang menghentikan bola menggelinding di rumput adalah gaya ...", o: ["magnet", "listrik", "gesek", "angkat"], a: 2, e: "Gaya gesek antara bola dan rumput memperlambat bola." },
            { q: "Gaya magnet bisa menarik benda dari ...", o: ["kayu", "besi", "kertas", "plastik"], a: 1, e: "Magnet menarik benda yang mengandung besi." }
          ]
        },
        {
          id: "sd-ipa-07",
          title: "Rangkaian listrik sederhana",
          grade: "Kelas 5",
          emoji: "🔋",
          xp: 20,
          pages: [
            { h: "Jalur Listrik Sederhana", p: "Rangkaian listrik adalah jalur tertutup yang dilalui arus listrik. Komponen dasarnya adalah baterai, kabel penghantar, dan lampu. Arus mengalir dari kutub baterai, melewati lampu, lalu kembali ke baterai. Kalau jalurnya terputus, lampu tidak menyala." },
            { h: "Rangkaian Seri dan Paralel", p: "Pada rangkaian seri, lampu dipasang berurutan di satu jalur. Kalau satu lampu mati, semua lampu ikut mati. Pada rangkaian paralel, setiap lampu punya jalur sendiri, sehingga satu lampu mati tidak mempengaruhi yang lain. Lampu jalan memakai rangkaian paralel." },
            { h: "Listrik Harus Dihormati", p: "Jangan pernah mencolok alat listrik dengan tangan basah. Jangan menyentuh kabel yang terkelupas. Keluarkan colokan saat badai besar. Di rumah kita belajar memahami rangkaian lewat baterai dan lampu kecil, bukan colokan dinding." },
            { fun: "Tahukah kamu? Burung bisa hinggap di kabel listrik tanpa tersengat karena tidak menyentuh dua titik yang berbeda sekaligus." }
          ],
          key: "Rangkaian listrik butuh jalur tertutup; seri berbagi satu jalur, paralel punya jalur masing-masing.",
          quiz: [
            { q: "Syarat lampu menyala dalam rangkaian adalah jalurnya harus ...", o: ["terputus", "tertutup", "panjang", "tebal"], a: 1, e: "Arus hanya mengalir bila jalurnya tertutup atau lengkap." },
            { q: "Satu lampu mati dan semua lampu ikut mati. Ini rangkaian ...", o: ["paralel", "seri", "campuran", "putus"], a: 1, e: "Pada rangkaian seri hanya ada satu jalur, jadi semua ikut mati." },
            { q: "Lampu jalan memakai rangkaian ...", o: ["seri", "terputus", "paralel", "berputar"], a: 2, e: "Dengan paralel, satu lampu mati tidak mempengaruhi lampu lain." },
            { q: "Sumber energi rangkaian sederhana adalah ...", o: ["baterai", "kertas", "kayu", "karet"], a: 0, e: "Baterai menyimpan energi kimia yang mengalirkan arus listrik." }
          ],
          link: { type: "lab", id: "circuit" }
        },
        {
          id: "sd-ipa-08",
          title: "Siklus air",
          grade: "Kelas 5",
          emoji: "💧",
          xp: 20,
          pages: [
            { h: "Perjalanan Air yang Tak Pernah Berhenti", p: "Siklus air adalah perjalanan air dari bumi ke langit lalu kembali lagi. Air laut dan sungai menguap karena panas matahari. Uap air naik ke langit dan berkumpul membentuk awan. Awan yang berat akan turun sebagai hujan." },
            { h: "Empat Tahap Siklus Air", p: "Tahapnya adalah penguapan, pengembunan, curah hujan, dan pengaliran. Pengembunan terjadi saat uap air mendingin menjadi tetesan di awan. Hujan mengalir ke sungai, danau, dan laut. Lalu air menguap lagi, begitu terus berulang tanpa berhenti." },
            { h: "Air Itu Berharga", p: "Air hujan mengisi sungai yang kita pakai untuk mandi dan minum. Karena siklus air butuh waktu, kita tidak boleh menghamburkan air. Matikan keran saat menyikat gigi. Tanam pohon agar air hujan terserap ke dalam tanah." },
            { fun: "Tahukah kamu? Air yang kamu minum hari ini mungkin pernah ada di zaman dinosaurus. Air di bumi terus diputar ulang selama jutaan tahun!" }
          ],
          key: "Siklus air = penguapan, pengembunan, hujan, lalu pengaliran kembali ke laut.",
          quiz: [
            { q: "Uap air naik ke langit karena ...", o: ["angin malam", "panas matahari", "suara guntur", "kilat"], a: 1, e: "Panas matahari menyebabkan air menguap." },
            { q: "Uap air yang mendingin menjadi tetesan disebut ...", o: ["penguapan", "pengembunan", "pengaliran", "penyaringan"], a: 1, e: "Pengembunan adalah uap air yang berubah menjadi titik air saat mendingin." },
            { q: "Awan yang berat akan turun sebagai ...", o: ["hujan", "kabut", "angin", "pelangi"], a: 0, e: "Awan yang penuh uap air menurunkan hujan." },
            { q: "Cara menjaga ketersediaan air adalah ...", o: ["membuang limbah ke sungai", "matikan keran saat menyikat gigi", "menghamburkan air", "menebang pohon"], a: 1, e: "Menghemat air dan menanam pohon menjaga ketersediaan air." }
          ]
        },
        {
          id: "sd-ipa-09",
          title: "Tata surya",
          grade: "Kelas 5",
          emoji: "🪐",
          xp: 20,
          pages: [
            { h: "Rumah Kita: Tata Surya", p: "Tata surya adalah matahari beserta benda-benda yang mengelilinginya. Matahari adalah bintang besar yang menjadi pusat tata surya. Delapan planet berputar mengelilingi matahari dengan jalur yang disebut orbit. Planet juga berputar pada porosnya sendiri." },
            { h: "Delapan Planet", p: "Urutan planet dari matahari adalah Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus. Bumi adalah planet ketiga dan satu-satunya yang dihuni makhluk hidup. Jupiter adalah planet terbesar. Saturnus terkenal dengan cincin yang indah." },
            { h: "Bumi dan Bulan", p: "Bumi berputar pada porosnya sehingga ada siang dan malam. Satu putaran penuh butuh 24 jam. Bumi mengelilingi matahari selama satu tahun. Bulan adalah satelit alami bumi yang bercahaya karena memantulkan cahaya matahari." },
            { fun: "Tahukah kamu? Di Bumi satu hari 24 jam, tetapi di Jupiter satu hari hanya sekitar 10 jam karena putarannya sangat cepat." }
          ],
          key: "Tata surya = matahari sebagai pusat dan 8 planet berputar di orbitnya.",
          quiz: [
            { q: "Pusat tata surya adalah ...", o: ["Bumi", "Bulan", "Matahari", "Mars"], a: 2, e: "Semua planet mengelilingi matahari, pusat tata surya." },
            { q: "Planet yang kita huni adalah ...", o: ["Bumi", "Mars", "Venus", "Jupiter"], a: 0, e: "Bumi adalah planet ketiga yang dihuni makhluk hidup." },
            { q: "Planet terbesar dalam tata surya adalah ...", o: ["Bumi", "Saturnus", "Merkurius", "Jupiter"], a: 3, e: "Jupiter adalah planet terbesar." },
            { q: "Siang dan malam terjadi karena ...", o: ["Bumi berputar pada porosnya", "Bumi berhenti bergerak", "Matahari bergerak mundur", "Bulan turun ke bumi"], a: 0, e: "Perputaran Bumi pada porosnya menyebabkan siang dan malam bergantian." }
          ],
          link: { type: "lab", id: "solar" }
        },
        {
          id: "sd-ipa-10",
          title: "Adaptasi hewan",
          grade: "Kelas 6",
          emoji: "🐫",
          xp: 20,
          pages: [
            { h: "Bertahan di Tempat Tinggalnya", p: "Adaptasi adalah penyesuaian tubuh dan perilaku hewan agar bisa bertahan hidup di tempatnya. Unta punya punuk untuk menyimpan lemak di gurun yang panas. Beruang kutub punya bulu tebal di tempat bersalju. Ikan punya sirip untuk berenang." },
            { h: "Adaptasi Bentuk Tubuh", p: "Burung punya sayap untuk terbang dan tulang yang ringan. Katak punya kulit licin dan kaki berselaput untuk berenang. Bunglon bisa mengubah warna kulit agar tersembunyi dari musuh. Belalang sembah memakai kaki depannya untuk menangkap mangsa." },
            { h: "Adaptasi Perilaku", p: "Burung migran terbang ribuan kilometer mencari tempat hangat saat musim berubah. Beberapa hewan berhibernasi atau tidur panjang di musim dingin untuk menghemat energi. Ular berjemur di batu panas agar tubuhnya tetap hangat." },
            { fun: "Tahukah kamu? Punuk unta menyimpan lemak, bukan air. Lemak itu menjadi cadangan energi saat unta menyeberangi gurun yang luas." }
          ],
          key: "Adaptasi = penyesuaian tubuh dan perilaku hewan agar dapat bertahan di habitatnya.",
          quiz: [
            { q: "Unta bertahan di gurun karena punuknya menyimpan ...", o: ["air", "lemak", "pasir", "batu"], a: 1, e: "Punuk unta menyimpan lemak sebagai cadangan energi." },
            { q: "Beruang kutub punya bulu tebal untuk bertahan di tempat yang ...", o: ["panas", "dingin", "berdebu", "kering"], a: 1, e: "Bulu tebal menjaga tubuh tetap hangat di daerah bersalju." },
            { q: "Bunglon mengubah warna kulit untuk ...", o: ["berenang", "terbang", "bersembunyi", "menggali"], a: 2, e: "Perubahan warna membantu bunglon menyamar dari predator." },
            { q: "Berhibernasi artinya ...", o: ["terbang jauh", "tidur panjang", "berenang cepat", "bermain salju"], a: 1, e: "Hibernasi adalah tidur panjang untuk menghemat energi saat musim dingin." }
          ]
        },
        {
          id: "sd-ipa-11",
          title: "Energi & energi terbarukan",
          grade: "Kelas 6",
          emoji: "☀️",
          xp: 20,
          pages: [
            { h: "Energi Penggerak Dunia", p: "Energi adalah kemampuan untuk melakukan kerja, seperti bergerak, menyala, dan berbunyi. Kita butuh energi untuk berlari, dan lampu butuh energi untuk menyala. Sumber energi ada dua macam, yaitu energi terbarukan dan energi tak terbarukan." },
            { h: "Energi Terbarukan dan Tak Terbarukan", p: "Energi terbarukan tidak akan habis, seperti sinar matahari, angin, air, dan panas bumi. Energi tak terbarukan bisa habis, seperti minyak bumi, batu bara, dan gas. Minyak butuh jutaan tahun untuk terbentuk. Karena itu energi tak terbarukan harus dihemat." },
            { h: "Pahlawan Energi Bersih", p: "Panel surya mengubah sinar matahari menjadi listrik. Kincir angin mengubah tiupan angin menjadi listrik untuk desa. Energi bersih tidak menghasilkan asap yang mencemari udara. Dengan hemat energi, kita ikut menjaga bumi." },
            { fun: "Tahukah kamu? Sinar matahari yang tiba di bumi dalam satu jam cukup untuk seluruh dunia satu tahun, jika kita bisa menampungnya." }
          ],
          key: "Energi terbarukan tidak akan habis, seperti matahari, angin, dan air.",
          quiz: [
            { q: "Yang termasuk energi terbarukan adalah ...", o: ["batu bara", "minyak bumi", "gas", "sinar matahari"], a: 3, e: "Sinar matahari tidak akan habis, jadi termasuk energi terbarukan." },
            { q: "Panel surya mengubah sinar matahari menjadi ...", o: ["air", "listrik", "angin", "batu bara"], a: 1, e: "Panel surya mengubah energi cahaya menjadi energi listrik." },
            { q: "Yang termasuk energi tak terbarukan adalah ...", o: ["angin", "air", "minyak bumi", "panas bumi"], a: 2, e: "Minyak bumi bisa habis karena butuh jutaan tahun untuk terbentuk." },
            { q: "Alasan kita hemat energi adalah ...", o: ["supaya listrik mahal", "agar energi tidak cepat habis", "supaya lampu redup", "agar hujan turun"], a: 1, e: "Sumber energi tak terbarukan terbatas, jadi harus dihemat." }
          ]
        }
      ]
    },
    {
      id: "sd-ips",
      name: "Kota IPS & Kewarganegaraan",
      emoji: "🏙️",
      color: "#0EA5E9",
      desc: "Menjelajah kampung, kota, dan negeri Indonesia bersama warganya.",
      nodes: [
        {
          id: "sd-ips-01",
          title: "Keluargaku",
          grade: "Kelas 1",
          emoji: "👨‍👩‍👧",
          xp: 20,
          pages: [
            { h: "Keluargaku Tercinta", p: "Keluargaku terdiri dari ayah, ibu, kakak, dan adik. Keluarga bisa besar atau kecil, semuanya istimewa. Di rumah kita saling menyayangi dan membantu. Keluarga adalah tempat pertama kita belajar dan bertumbuh." },
            { h: "Tugas di Rumah", p: "Ayah dan ibu bekerja untuk keluarga. Kakak membantu mencuci piring, adik merapikan mainan. Aku bisa membantu menyapu lantai dan menyiram tanaman. Bekerja sama membuat rumah menjadi nyaman." },
            { h: "Saling Menghormati", p: "Kepada kakek dan nenek kita berbahasa sopan dan membantu membawa barang. Saat ayah bicara, kita mendengarkan dengan baik. Cium tangan orang tua adalah tanda hormat. Keluarga yang rukun membuat hati bahagia." },
            { fun: "Tahukah kamu? Istilah keluarga inti berarti ayah, ibu, dan anak. Kalau ada kakek, nenek, om, dan tante, disebut keluarga besar." }
          ],
          key: "Keluarga saling menyayangi, membantu, dan menghormati satu sama lain.",
          quiz: [
            { q: "Anggota keluarga inti adalah ...", o: ["ayah, ibu, dan anak", "tetangga", "guru", "teman sekelas"], a: 0, e: "Keluarga inti terdiri dari ayah, ibu, dan anak." },
            { q: "Tanda hormat kepada orang tua adalah ...", o: ["berteriak", "cium tangan", "menabrak", "berlari pergi"], a: 1, e: "Cium tangan menunjukkan rasa hormat anak kepada orang tua." },
            { q: "Saat ibu memasak, kita bisa membantu dengan ...", o: ["bermain jauh", "menata piring", "berteriak di dapur", "membuang piring"], a: 1, e: "Menata piring dan menyiapkan meja adalah bentuk membantu." },
            { q: "Keluarga rukun membuat kita merasa ...", o: ["sedih", "bahagia", "takut", "marah"], a: 1, e: "Keharmonisan keluarga membuat setiap anggota merasa bahagia." }
          ]
        },
        {
          id: "sd-ips-02",
          title: "Sekolahku & aturan",
          grade: "Kelas 2",
          emoji: "🏫",
          xp: 20,
          pages: [
            { h: "Sekolahku Kedua Rumah", p: "Sekolah adalah tempat belajar bersama guru dan teman. Di sekolah ada kelas, perpustakaan, kantin, dan lapangan. Guru mengajarkan banyak hal baru. Sekolah membuat kita pintar dan punya banyak teman." },
            { h: "Aturan di Sekolah", p: "Aturan dibuat agar semua nyaman belajar. Contohnya datang tepat waktu, berpakaian rapi, dan tidak ramai saat belajar. Antri dengan tertib saat membeli jajan di kantin. Minta izin kepada guru kalau ingin keluar kelas." },
            { h: "Patuh Itu Keren", p: "Mematuhi aturan menunjukkan kita anak yang disiplin. Kalau semua anak menyerobot antrean, kantin jadi kacau. Kalau semua bicara bersamaan, teman lain tidak bisa belajar. Aturan itu untuk kebaikan bersama, bukan untuk menyusahkan siapa pun." },
            { fun: "Tahukah kamu? Kata disiplin berasal dari bahasa Latin yang berarti pengajaran dan latihan. Anak disiplin tumbuh jadi orang hebat." }
          ],
          key: "Aturan sekolah menjaga kenyamanan belajar semua murid dan harus dipatuhi.",
          quiz: [
            { q: "Tujuan aturan sekolah adalah ...", o: ["menyusahkan murid", "kenyamanan bersama", "menghukum acak", "membosankan"], a: 1, e: "Aturan dibuat supaya semua nyaman dan lancar belajar." },
            { q: "Membeli jajan di kantin sebaiknya ...", o: ["menyerobot antrean", "antre dengan tertib", "mendorong teman", "memotong garis"], a: 1, e: "Antre dengan tertib menjaga ketertiban bersama." },
            { q: "Ingin keluar kelas, kita harus ...", o: ["melompat jendela", "minta izin kepada guru", "diam saja", "sembunyi di lorong"], a: 1, e: "Minta izin kepada guru sebelum keluar kelas." },
            { q: "Anak yang datang ke sekolah tepat waktu disebut ...", o: ["disiplin", "malas", "lambat", "cerewet"], a: 0, e: "Datang tepat waktu adalah tanda anak yang disiplin." }
          ]
        },
        {
          id: "sd-ips-03",
          title: "Lingkunganku: kampung & kota",
          grade: "Kelas 3",
          emoji: "🏘️",
          xp: 20,
          pages: [
            { h: "Hidup di Kampung", p: "Di kampung banyak pepohonan dan sawah. Udara terasa segar dan suasana tenang. Tetangga saling kenal dan sering gotong royong. Anak-anak bermain di halaman dan sungai yang jernih." },
            { h: "Hidup di Kota", p: "Di kota ada gedung tinggi, jalan raya ramai, dan pasar besar. Fasilitasnya lengkap, seperti rumah sakit, taman bermain, dan stasiun. Kendaraan banyak sehingga kadang macet dan udara terasa panas. Kota berdenyut cepat dari pagi sampai malam." },
            { h: "Cintai Lingkunganmu", p: "Baik di kampung atau kota, kita wajib menjaga kebersihan. Buang sampah pada tempatnya dan jangan menyumbat saluran air. Ikut kerja bakti membersihkan lingkungan. Lingkungan bersih membuat kita sehat dan bangga." },
            { fun: "Tahukah kamu? Banyak nama gang di kampung diambil dari pohon, seperti gang mangga dan gang rambutan, penanda pohon yang dulu tumbuh di sana." }
          ],
          key: "Kampung dan kota punya kelebihan masing-masing; keduanya harus dijaga kebersihannya.",
          quiz: [
            { q: "Lingkungan kampung biasanya memiliki ...", o: ["gedung tinggi", "sawah dan pepohonan", "macet parah", "mal sebesar-sebarnya"], a: 1, e: "Kampung identik dengan sawah, kebun, dan udara segar." },
            { q: "Fasilitas yang biasanya lengkap di kota adalah ...", o: ["rumah sakit dan stasiun", "sawah luas", "sungai jernih", "lumbung padi"], a: 0, e: "Kota memiliki banyak fasilitas seperti rumah sakit dan stasiun." },
            { q: "Cara menjaga lingkungan adalah ...", o: ["buang sampah sembarangan", "ikut kerja bakti", "menyumbat saluran air", "menebang pohon"], a: 1, e: "Kerja bakti menjaga lingkungan tetap bersih dan sehat." },
            { q: "Udara di kota bisa terasa panas karena ...", o: ["banyak pepohonan", "banyak kendaraan", "sedang hujan", "jauh dari laut"], a: 1, e: "Asap kendaraan membuat udara kota lebih panas dan kotor." }
          ]
        },
        {
          id: "sd-ips-04",
          title: "Provinsi & budaya daerah",
          grade: "Kelas 4",
          emoji: "🎭",
          xp: 20,
          pages: [
            { h: "Indonesia Kaya Provinsi", p: "Indonesia memiliki 38 provinsi. Setiap provinsi punya ibu kota, lagu daerah, dan makanan khas. Provinsi bisa berbentuk daratan atau kepulauan. Setiap daerah memiliki keunikan yang membuat kita bangga." },
            { h: "Budaya Daerah Kita", p: "Budaya meliputi bahasa, tarian, lagu, rumah adat, dan pakaian tradisional. Jawa punya tari serimpi, Bali punya tari kecak, Papua punya tarian perang. Rumah adat joglo dari Jawa dan rumah gadang dari Minangkabau. Semua budaya adalah harta Indonesia." },
            { h: "Merawat Budaya", p: "Kita bisa menjaga budaya dengan mempelajari tari dan lagu daerah. Ikut lomba seni daerah di sekolah adalah cara seru belajar budaya. Saat berlibur, ajak keluarga mengunjungi tempat wisata budaya. Budaya yang dirawat akan diwariskan kepada anak cucu." },
            { fun: "Tahukah kamu? Rumah gadang punya atap melengkung seperti tanduk kerbau. Anehnya, rumah adat ini dibangun tanpa paku besi." }
          ],
          key: "Indonesia punya 38 provinsi dengan budaya daerah yang beragam dan patut dirawat.",
          quiz: [
            { q: "Jumlah provinsi Indonesia saat ini adalah ...", o: ["34", "38", "27", "40"], a: 1, e: "Indonesia kini memiliki 38 provinsi." },
            { q: "Rumah gadang adalah rumah adat dari ...", o: ["Jawa", "Sumatera Barat", "Papua", "Bali"], a: 1, e: "Rumah gadang berasal dari Minangkabau, Sumatera Barat." },
            { q: "Tari kecak berasal dari ...", o: ["Bali", "Jawa", "Sulawesi", "Kalimantan"], a: 0, e: "Tari kecak adalah tari khas Pulau Bali." },
            { q: "Cara merawat budaya adalah ...", o: ["malu memakai kain tradisional", "mempelajari lagu dan tarian daerah", "membuang makanan tradisional", "melupakan bahasa daerah"], a: 1, e: "Mempelajari lagu dan tarian daerah menjaga budaya tetap hidup." }
          ]
        },
        {
          id: "sd-ips-05",
          title: "Lambang & sila Pancasila",
          grade: "Kelas 4",
          emoji: "🦅",
          xp: 20,
          pages: [
            { h: "Pancasila Dasar Negara", p: "Pancasila adalah dasar negara Indonesia, berisi lima sila. Namanya berasal dari kata panca yang artinya lima dan sila yang artinya dasar. Pancasila tertulis dalam Pembukaan Undang-Undang Dasar 1945. Semua aturan di Indonesia berlandaskan Pancasila." },
            { h: "Lima Sila dan Lambangnya", p: "Sila pertama Ketuhanan Yang Maha Esa dilambangkan bintang. Sila kedua kemanusiaan yang adil dan beradab dilambangkan rantai. Sila ketiga persatuan Indonesia dilambangkan pohon beringin. Sila keempat kerakyatan dilambangkan kepala banteng. Sila kelima keadilan sosial dilambangkan padi dan kapas." },
            { h: "Pancasila di Kehidupan", p: "Beribadah sesuai agama adalah pengamalan sila pertama. Menolong korban bencana adalah pengamalan sila kedua. Tidak memicu pertengkaran antarteman adalah pengamalan sila ketiga. Rapat kelas memilih ketua kelas adalah pengamalan sila keempat. Berbagi dengan yang kurang mampu adalah pengamalan sila kelima." },
            { fun: "Tahukah kamu? Burung Garuda Pancasila punya 17 bulu sayap, 8 bulu ekor, dan 19 bulu pangkal ekor. Angka itu mengenang 17 Agustus 1945." }
          ],
          key: "Pancasila punya 5 sila, tiap sila punya lambang: bintang, rantai, beringin, banteng, padi dan kapas.",
          quiz: [
            { q: "Jumlah sila Pancasila adalah ...", o: ["3", "4", "5", "6"], a: 2, e: "Pancasila berarti lima dasar, jadi terdiri dari lima sila." },
            { q: "Sila pertama dilambangkan dengan ...", o: ["bintang", "rantai", "beringin", "banteng"], a: 0, e: "Sila Ketuhanan Yang Maha Esa dilambangkan bintang emas." },
            { q: "Pohon beringin adalah lambang sila ...", o: ["pertama", "kedua", "ketiga", "kelima"], a: 2, e: "Pohon beringin melambangkan sila ketiga, persatuan Indonesia." },
            { q: "Padi dan kapas melambangkan sila ...", o: ["kedua", "ketiga", "keempat", "kelima"], a: 3, e: "Padi dan kapas melambangkan sila kelima, keadilan sosial." }
          ]
        },
        {
          id: "sd-ips-06",
          title: "Peta Indonesia",
          grade: "Kelas 5",
          emoji: "🗺️",
          xp: 20,
          pages: [
            { h: "Membaca Peta", p: "Peta adalah gambar permukaan bumi yang diperkecil. Peta punya judul, legenda, arah mata angin, dan skala. Mata angin ada empat arah utama, yaitu utara, timur, selatan, dan barat. Skala menunjukkan jarak sebenarnya di lapangan." },
            { h: "Bentuk Wilayah Indonesia", p: "Indonesia adalah negara kepulauan dengan lebih dari 17 ribu pulau. Wilayahnya terbagi menjadi Pulau Sumatera, Jawa, Kalimantan, Sulawesi, Bali dan Nusa Tenggara, Maluku, serta Papua. Indonesia dikelilingi dua benua dan dua samudra, yaitu Benua Asia dan Australia, Samudra Hindia dan Pasifik." },
            { h: "Posisi Indonesia yang Istimewa", p: "Indonesia berada di garis khatulistiwa sehingga cuacanya tropis dengan dua musim. Posisi silang membuat Indonesia ramai kapal dari seluruh dunia. Peta membantu pilot, pelaut, dan wisatawan menemukan arah. Ayo latihan membaca peta saat perjalanan bersama keluarga." },
            { fun: "Tahukah kamu? Indonesia punya lebih dari 17000 pulau. Kalau mengunjungi satu pulau setiap hari, butuh sekitar 47 tahun untuk semua!" }
          ],
          key: "Peta punya judul, legenda, skala, dan mata angin; Indonesia adalah negara kepulauan tropis.",
          quiz: [
            { q: "Bagian peta yang menjelaskan tanda-tanda disebut ...", o: ["judul", "legenda", "skala", "rambu"], a: 1, e: "Legenda menjelaskan arti simbol pada peta." },
            { q: "Arah mata angin utama antara lain utara, selatan, barat, dan ...", o: ["tengah", "timur", "atas", "bawah"], a: 1, e: "Empat arah utama mata angin adalah utara, timur, selatan, dan barat." },
            { q: "Indonesia berbentuk negara ...", o: ["daratan", "kepulauan", "pegunungan", "gurun"], a: 1, e: "Indonesia terdiri dari lebih dari 17000 pulau, jadi negara kepulauan." },
            { q: "Dua samudra yang mengapit Indonesia adalah ...", o: ["Hindia dan Pasifik", "Atlantik dan Arktik", "Arab dan Kaspia", "Bering dan Karibia"], a: 0, e: "Indonesia diapit Samudra Hindia dan Samudra Pasifik." }
          ]
        },
        {
          id: "sd-ips-07",
          title: "Kisah Perjuangan Kemerdekaan",
          grade: "Kelas 5",
          emoji: "🇮🇩",
          xp: 20,
          pages: [
            { h: "Zaman Penjajahan", p: "Dulu Indonesia dijajah bangsa asing selama ratusan tahun. Rakyat harus menyerahkan hasil bumi dan banyak penderitaan. Para pahlawan bangun perlawanan, seperti Pangeran Diponegoro, Tuanku Imam Bonjol, dan Cut Nyak Dien. Semangat mereka menyalakan keberanian rakyat." },
            { h: "Menggapai Kemerdekaan", p: "Tokoh seperti Soekarno dan Hatta memimpin perjuangan lewat organisasi dan sidang. Setelah Jepang menyerah, momentum datang. Para tokoh muda mendesak proklamasi segera. Pada 17 Agustus 1945, Soekarno membacakan Proklamasi di Jakarta." },
            { h: "Menjaga Kemerdekaan", p: "Kemerdekaan tidak datang sendiri, ia diperjuangkan dengan pengorbanan besar. Banyak pahlawan gugur dan ditawan. Tugas kita adalah menjaga persatuan, belajar sungguh-sungguh, dan cinta produk Indonesia. Dengan begitu, pengorbanan pahlawan tidak sia-sia." },
            { fun: "Tahukah kamu? Teks Proklamasi hanya satu halaman dan diketik oleh Sayuti Melik. Naskah aslinya kini disimpan dengan sangat aman." }
          ],
          key: "Indonesia merdeka pada 17 Agustus 1945 hasil perjuangan dan pengorbanan para pahlawan.",
          quiz: [
            { q: "Proklamasi Kemerdekaan Indonesia dibacakan pada tanggal ...", o: ["1 Juni 1945", "17 Agustus 1945", "10 November 1945", "28 Oktober 1928"], a: 1, e: "Proklamasi dibacakan Soekarno pada 17 Agustus 1945." },
            { q: "Pahlawan perjuangan dari Aceh adalah ...", o: ["Cut Nyak Dien", "Ki Hajar Dewantara", "Sultan Hasanuddin", "Pattimura"], a: 0, e: "Cut Nyak Dien adalah pahlawan nasional dari Aceh." },
            { q: "Sang proklamator bersama Soekarno adalah ...", o: ["Mohammad Hatta", "Sayuti Melik", "Bung Tomo", "Sudirman"], a: 0, e: "Soekarno dan Mohammad Hatta adalah pahlawan proklamator." },
            { q: "Cara kita menjaga kemerdekaan adalah ...", o: ["berkelahi dengan tetangga", "belajar sungguh-sungguh dan bersatu", "membuang sejarah", "hanya bermain"], a: 1, e: "Belajar sungguh-sungguh dan menjaga persatuan menghormati perjuangan pahlawan." }
          ]
        },
        {
          id: "sd-ips-08",
          title: "Bhinneka Tunggal Ika",
          grade: "Kelas 6",
          emoji: "🤝",
          xp: 20,
          pages: [
            { h: "Berbeda-Beda Tetapi Tetap Satu", p: "Bhinneka Tunggal Ika artinya berbeda-beda tetapi tetap satu. Indonesia punya ratusan bahasa daerah, banyak agama, dan suku bangsa yang beragam. Meskipun berbeda, kita tetap satu bangsa Indonesia. Perbedaan itu keindahan, bukan alasan bertengkar." },
            { h: "Menghormati Perbedaan", p: "Sahabat bisa berbeda agama, suku, dan bahasa. Kita tetap bermain dan bekerja sama dengan baik. Jangan mengolok-olok makanan, pakaian, atau ibadah teman. Menghormati perbedaan membuat persahabatan makin kuat." },
            { h: "Persatuan dalam Keseharian", p: "Di hari kemerdekaan, semua warga berlomba bersama tanpa memandang suku. Di warung, pembeli dan penjual dari daerah berbeda saling ramah. Saat musibah datang, kita saling menolong apa pun latar belakangnya. Itulah wajah Bhinneka Tunggal Ika." },
            { fun: "Tahukah kamu? Bhinneka Tunggal Ika tertulis pada lambang negara Garuda Pancasila. Kalimat itu berasal dari kitab kuno Jawa bernama Sutasoma." }
          ],
          key: "Bhinneka Tunggal Ika = berbeda-beda tetapi tetap satu; perbedaan adalah kekayaan bangsa.",
          quiz: [
            { q: "Arti Bhinneka Tunggal Ika adalah ...", o: ["satu untuk semua", "berbeda-beda tetapi tetap satu", "menang sendiri", "tinggal bersama"], a: 1, e: "Bhinneka Tunggal Ika berarti berbeda-beda tetapi tetap satu." },
            { q: "Bhinneka Tunggal Ika tertulis pada ...", o: ["uang rupiah", "lambang negara Garuda Pancasila", "bendera merah putih", "kartu pelajar"], a: 1, e: "Semboyan itu tercantum pada pita di lambang negara." },
            { q: "Sikap yang benar terhadap teman yang berbeda agama adalah ...", o: ["menghindarinya", "mengolok-oloknya", "bergaul dengan baik", "mengejek ibadahnya"], a: 2, e: "Perbedaan tidak boleh menghalangi kita bergaul dengan baik." },
            { q: "Ratusan bahasa daerah di Indonesia menunjukkan ...", o: ["bangsa kita kaya ragam", "kita harus bertengkar", "satu suku saja", "bahasa tak penting"], a: 0, e: "Banyaknya bahasa daerah adalah kekayaan dan kebanggaan bangsa." }
          ]
        },
        {
          id: "sd-ips-09",
          title: "Kebutuhan, keinginan & uang",
          grade: "Kelas 6",
          emoji: "🛍️",
          xp: 20,
          pages: [
            { h: "Kebutuhan dan Keinginan", p: "Kebutuhan adalah sesuatu yang wajib dimiliki untuk hidup, seperti makanan, air, pakaian, dan tempat tinggal. Keinginan adalah sesuatu yang ingin kita punya tetapi tidak wajib, seperti mainan baru dan es krim setiap hari. Belajar membedakan keduanya membuat kita bijak." },
            { h: "Mengelola Uang Jajan", p: "Tulis catatan kecil setiap kali uang jajan keluar. Simpan sebagian di celengan setiap hari, misalnya dua ribu rupiah. Beli kebutuhan lebih dulu, baru keinginan bila uangnya cukup. Jangan meminjam hanya untuk membeli barang yang tidak perlu." },
            { h: "Uang, Tabungan, dan Cita-Cita", p: "Menabung adalah menyimpan uang di bank atau celengan untuk masa depan. Tabungan bisa dipakai membeli buku, sepeda, atau biaya sekolah lanjutan. Ayah dan ibu bekerja demi kebutuhan keluarga. Ayo hargai jerih payah mereka dengan hidup hemat dan tidak boros." },
            { fun: "Tahukah kamu? Bank menyimpan uang nasabah dan memberi bunga. Bunga adalah hadiah kecil karena kamu menyimpan uang dengan aman." }
          ],
          key: "Kebutuhan wajib dipenuhi, keinginan bisa ditunda; menabung melatih hidup hemat.",
          quiz: [
            { q: "Yang termasuk kebutuhan adalah ...", o: ["mainan robot", "makanan sehat", "permen setiap jam", "gitar baru"], a: 1, e: "Makanan wajib ada untuk hidup, jadi termasuk kebutuhan." },
            { q: "Sikap bijak terhadap uang jajan adalah ...", o: ["habis semua pada hari pertama", "membeli kebutuhan dulu lalu menabung", "meminjam untuk jajan terus", "membuang uang"], a: 1, e: "Penuhi kebutuhan lebih dulu, sisanya ditabung." },
            { q: "Menabung bermanfaat untuk ...", o: ["kebutuhan masa depan", "membuat boros", "menghabiskan uang", "melupakan cita-cita"], a: 0, e: "Tabungan menyiapkan kebutuhan di masa depan, seperti buku atau sekolah." },
            { q: "Keinginan sebaiknya ...", o: ["selalu dipenuhi segera", "ditunda bila uang tidak cukup", "dipenuhi dengan meminjam terus", "dilupakan saja"], a: 1, e: "Keinginan boleh ditunda sampai uang benar-benar cukup." }
          ]
        },
        {
          id: "sd-ips-10",
          title: "Gotong royong & musyawarah",
          grade: "Kelas 6",
          emoji: "💪",
          xp: 20,
          pages: [
            { h: "Gotong Royong Kekuatan Kita", p: "Gotong royong adalah bekerja bersama-sama untuk kebaikan bersama. Contohnya kerja bakti membersihkan selokan, membangun balai warga, dan panen raya di sawah. Pekerjaan berat terasa ringan bila dikerjakan bersama. Ini warisan luhur bangsa Indonesia." },
            { h: "Musyawarah untuk Mufakat", p: "Musyawarah adalah diskusi untuk mengambil keputusan bersama. Setiap orang boleh berpendapat dengan sopan dan mendengarkan orang lain. Keputusan diambil untuk kepentingan bersama, bukan kepentingan satu pihak. Contohnya rapat RT menentukan jadwal ronda dan rapat kelas memilih ketua." },
            { h: "Melatihnya Mulai Sekarang", p: "Di rumah, keluarga bisa musyawarah memilih menu makan malam atau liburan. Di kelas, kita musyawarah menentukan tema pameran. Saat gotong royong, jalankan tugas dengan tertib dan jangan mengeluh. Bersatu kita kuat, bercerai kita runtuh." },
            { fun: "Tahukah kamu? Pepatah Indonesia mengatakan bulat air karena pembetung, bulat manusia karena musyawarah. Artinya manusia menjadi bijak lewat musyawarah." }
          ],
          key: "Gotong royong = bekerja bersama; musyawarah = bermufakat demi keputusan terbaik bersama.",
          quiz: [
            { q: "Kerja bakti membersihkan lingkungan adalah contoh ...", o: ["gotong royong", "musyawarah", "tantangan", "perebutan"], a: 0, e: "Kerja bakti adalah gotong royong membersihkan lingkungan bersama." },
            { q: "Musyawarah bertujuan mengambil ...", o: ["keputusan sepihak", "keputusan bersama", "balas dendam", "hadiah"], a: 1, e: "Musyawarah menghasilkan keputusan untuk kepentingan bersama." },
            { q: "Saat berpendapat dalam musyawarah sebaiknya ...", o: ["berteriak dan mengancam", "sopan dan mendengarkan", "diam saja selamanya", "menyalahkan semua orang"], a: 1, e: "Berpendapat dengan sopan dan mendengarkan orang lain." },
            { q: "Contoh musyawarah di sekolah adalah ...", o: ["rebutan tempat duduk", "rapat kelas memilih ketua", "membolos bersama", "lomba berteriak"], a: 1, e: "Rapat kelas adalah musyawarah untuk memilih atau memutuskan bersama." }
          ]
        }
      ]
    },
    {
      id: "sd-bind",
      name: "Pelabuhan Bahasa",
      emoji: "⛵",
      color: "#EF4444",
      desc: "Melabuhkan dayung ke dunia baca-tulis, cerita, dan karya.",
      nodes: [
        {
          id: "sd-bind-01",
          title: "Membaca suku kata",
          grade: "Kelas 1",
          emoji: "🔤",
          xp: 20,
          pages: [
            { h: "Huruf Menjadi Suku Kata", p: "Suku kata adalah potongan bunyi dalam kata. Huruf b dan a digabung menjadi ba. Kata buku terdiri dari suku kata bu dan ku. Membaca per suku kata membuat kata yang panjang menjadi mudah." },
            { h: "Cara Merangkai Bunyi", p: "Mulai pelan-pelan: b-a-ba, l-u-lu, k-u-ku. Lalu rangkai menjadi kata: bu-ku buku, me-ja meja, sa-pi sapi. Ulangi dengan nyaring supaya lidah hafal bunyinya. Bacalah bersama ibu, ayah, atau guru." },
            { h: "Latihan Setiap Hari", p: "Bacalah kartu huruf atau papan kata di rumah. Bacakan tulisan pada kemasan jajan dan papan nama jalan. Coba baca satu buku cerita pendek setiap malam. Semakin sering latihan, semakin lancar kita membaca." },
            { fun: "Tahukah kamu? Bahasa Indonesia memakai 26 huruf latin, sama seperti bahasa Inggris, tetapi cara bacanya selalu sama di mana pun." }
          ],
          key: "Membaca suku kata = merangkai bunyi huruf, contoh bu-ku menjadi buku.",
          quiz: [
            { q: "Suku kata pada kata bola adalah ...", o: ["b-o-l-a", "bo-la", "bola", "bal"], a: 1, e: "Kata bola dibaca per suku kata menjadi bo-la." },
            { q: "b-a dirangkai menjadi ...", o: ["ab", "ba", "ab-ba", "baba"], a: 1, e: "Bunyi b dan a dirangkai menjadi ba." },
            { q: "Kata sapi dibaca ...", o: ["sa-pi", "sapi-pi", "si-pa", "spa"], a: 0, e: "Kata sapi terdiri dari suku kata sa dan pi." },
            { q: "Supaya lancar membaca, kita harus ...", o: ["latihan setiap hari", "membaca sekali setahun", "hanya menonton", "tidur terus"], a: 0, e: "Latihan rutin membuat membaca makin lancar." }
          ]
        },
        {
          id: "sd-bind-02",
          title: "Kalimat sederhana",
          grade: "Kelas 2",
          emoji: "✏️",
          xp: 20,
          pages: [
            { h: "Apa Itu Kalimat?", p: "Kalimat adalah susunan kata yang menyampaikan makna utuh. Kalimat diawali huruf kapital dan diakhiri tanda titik. Contohnya, Ibu memasak nasi. Kalimat sederhana biasanya ada siapa, melakukan apa, dan di mana." },
            { h: "Menyusun Kata Menjadi Kalimat", p: "Kata harus disusun dengan urutan yang benar agar mudah dimengerti. Kata pergi, kakak, ke pasar disusun menjadi Kakak pergi ke pasar. Kalimat yang rapi membuat pembaca senang. Baca ulang tulisanmu sebelum dikumpulkan." },
            { h: "Latihan Menulis", p: "Tulis tiga kalimat tentang kegiatanmu hari ini. Gunakan huruf kapital di awal kalimat dan titik di akhir. Kemudian bacakan kalimatmu kepada teman sebangku. Dengan sering menulis, kalimatmu makin hebat." },
            { fun: "Tahukah kamu? Kalimat paling pendek di buku cerita bisa hanya satu kata, seperti ya, setelah diberi tanda titik." }
          ],
          key: "Kalimat dimulai huruf kapital, diakhiri titik, dan menyampaikan makna utuh.",
          quiz: [
            { q: "Penulisan kalimat yang benar adalah ...", o: ["ibu memasak nasi", "Ibu memasak nasi", "ibu Memasak nasi", "Ibu memasak Nasi"], a: 1, e: "Awal kalimat huruf kapital dan diakhiri tanda titik." },
            { q: "Susunan yang tepat untuk kata ke, ayah, pergi, kantor adalah ...", o: ["Ayah pergi ke kantor", "Ke kantor ayah pergi", "Pergi ayah ke kantor", "Kantor ayah ke pergi"], a: 0, e: "Susunan kata yang wajar adalah Ayah pergi ke kantor." },
            { q: "Tanda di akhir kalimat berita adalah ...", o: ["tanda tanya", "tanda seru", "tanda titik", "tanda koma"], a: 2, e: "Kalimat berita diakhiri tanda titik." },
            { q: "Kalimat sederhana memuat siapa, melakukan apa, dan ...", o: ["harga barang", "di mana", "warna buku", "nomor halaman"], a: 1, e: "Kalimat sederhana biasanya ada pelaku, kegiatan, dan tempat." }
          ]
        },
        {
          id: "sd-bind-03",
          title: "Ide pokok & paragraf",
          grade: "Kelas 3",
          emoji: "📖",
          xp: 20,
          pages: [
            { h: "Ide Pokok, Inti Paragraf", p: "Ide pokok adalah gagasan utama yang menjadi inti paragraf. Ide pokok biasanya berada di awal paragraf, kadang di tengah atau akhir. Kalimat yang memuat ide pokok disebut kalimat utama. Kalimat lain berfungsi menerangkan kalimat utama." },
            { h: "Menemukan Ide Pokok", p: "Bacalah paragraf dengan teliti lalu tanyakan, tentang apa tulisan ini. Contoh paragraf tentang kucing: Kucing adalah hewan peliharaan yang lincah. Ide pokoknya adalah kucing sebagai hewan peliharaan yang lincah. Kalimat tentang makanannya hanya penjelas." },
            { h: "Membuat Paragraf Sendiri", p: "Saat menulis, letakkan satu ide pokok di setiap paragraf. Tambahkan dua sampai lima kalimat penjelas yang mendukung. Contoh, paragraf tentang liburan bisa berisi tempatnya, cuacanya, dan perasaanmu. Tulisan akan runtut dan enak dibaca." },
            { fun: "Tahukah kamu? Wartawan menulis berita dengan pola piramida terbalik. Ide pokok yang paling penting diletakkan paling awal." }
          ],
          key: "Ide pokok adalah gagasan utama paragraf, biasanya ada di kalimat utama.",
          quiz: [
            { q: "Gagasan utama dalam paragraf disebut ...", o: ["ide pokok", "kata benda", "judul buku", "tanda baca"], a: 0, e: "Gagasan utama paragraf disebut ide pokok." },
            { q: "Kalimat yang memuat ide pokok disebut kalimat ...", o: ["penjelas", "utama", "tanya", "seru"], a: 1, e: "Kalimat utama memuat ide pokok paragraf." },
            { q: "Ide pokok paling sering berada di ... paragraf.", o: ["awal", "akhir", "sampul", "daftar isi"], a: 0, e: "Ide pokok paling sering diletakkan di awal paragraf." },
            { q: "Satu paragraf yang baik memuat ...", o: ["banyak ide campur", "satu ide pokok", "tanpa ide", "hanya judul"], a: 1, e: "Sebaiknya satu paragraf berisi satu ide pokok saja." }
          ]
        },
        {
          id: "sd-bind-04",
          title: "Sinonim & antonim",
          grade: "Kelas 4",
          emoji: "↔️",
          xp: 20,
          pages: [
            { h: "Sinonim, Kata Kembar Makna", p: "Sinonim adalah kata yang maknanya sama atau mirip. Contohnya pintar dengan cerdas, gembira dengan senang, indah dengan cantik. Sinonim membuat tulisan tidak membosankan karena kata bisa diganti-ganti. Coba ganti kata besar sesuai kalimatnya." },
            { h: "Antonim, Kata Berlawanan", p: "Antonim adalah kata yang maknanya berlawanan. Contohnya tinggi dengan rendah, panas dengan dingin, terang dengan gelap, cepat dengan lambat. Antonim sering dipakai dalam peribahasa dan teka-teki kata. Kata siang berlawanan dengan kata malam." },
            { h: "Bermain Kata Setiap Hari", p: "Saat membaca buku, tandai kata yang menarik lalu cari sinonimnya. Saat bermain teka-teki, tebak antonim kata yang disebutkan. Kamus adalah sahabat baik untuk menemukan makna kata. Kosakata kita makin kaya dan tulisan makin hidup." },
            { fun: "Tahukah kamu? Antonim bisa ditemukan di sekitar kita, seperti lampu menyala saat terang dan padam saat gelap." }
          ],
          key: "Sinonim = makna mirip, antonim = makna berlawanan.",
          quiz: [
            { q: "Sinonim kata pintar adalah ...", o: ["malas", "cerdas", "diam", "lupa"], a: 1, e: "Pintar dan cerdas memiliki makna yang sama." },
            { q: "Antonim kata tinggi adalah ...", o: ["besar", "rendah", "panjang", "berat"], a: 1, e: "Tinggi berlawanan makna dengan rendah." },
            { q: "Sinonim kata gembira adalah ...", o: ["senang", "sedih", "marah", "takut"], a: 0, e: "Gembira dan senang bermakna mirip." },
            { q: "Pasangan antonim yang benar adalah ...", o: ["panas dan hangat", "cepat dan lambat", "senang dan gembira", "indah dan cantik"], a: 1, e: "Cepat berlawanan dengan lambat; pasangan lain adalah sinonim." }
          ]
        },
        {
          id: "sd-bind-05",
          title: "Teks deskripsi: tempat favorit",
          grade: "Kelas 5",
          emoji: "🏞️",
          xp: 20,
          pages: [
            { h: "Menggambarkan dengan Kata", p: "Teks deskripsi adalah teks yang menggambarkan sesuatu secara jelas sehingga pembaca seperti melihatnya. Yang digambarkan bisa tempat, benda, atau orang. Kuncinya adalah memakai kata yang menggugah indra, seperti warna, bunyi, dan aroma." },
            { h: "Struktur Teks Deskripsi", p: "Paragraf pembuka memperkenalkan objek yang digambarkan. Paragraf isi menjelaskan bagian demi bagian dengan rinci. Paragraf penutup merangkum kesan pembaca. Susunan ini membuat gambaran mudah dibayangkan." },
            { h: "Deskripsi Tempat Favorit", p: "Contoh, di pantai favoritku pasirnya putih lembut dan ombaknya berkejaran. Aroma laut asin menyegarkan hidung sementara burung camar bersiul di angkasa. Sore hari, matahari turun merah memantul di air. Menggambarkan tempat favorit membuat kenangan tidak hilang." },
            { fun: "Tahukah kamu? Penulis hebat sering membawa buku catatan kecil untuk mencatat hal yang mereka lihat dan bau sepanjang hari." }
          ],
          key: "Teks deskripsi menggambarkan objek dengan kata-kata indra agar pembaca seolah melihatnya.",
          quiz: [
            { q: "Teks yang menggambarkan sesuatu secara rinci disebut teks ...", o: ["narasi", "deskripsi", "prosedur", "persuasi"], a: 1, e: "Teks deskripsi menggambarkan objek secara rinci." },
            { q: "Kata yang tepat untuk deskripsi pantai adalah ...", o: ["pasirnya putih lembut", "tombol keyboard", "isi dompet ayah", "nomor halaman"], a: 0, e: "Pasir putih lembut menggambarkan pantai lewat indra." },
            { q: "Bagian teks deskripsi yang memperkenalkan objek adalah ...", o: ["penutup", "pembuka", "daftar isi", "lampiran"], a: 1, e: "Pembuka memperkenalkan objek yang akan digambarkan." },
            { q: "Deskripsi yang hidup memakai kata yang terkait ...", o: ["harga", "indra", "jumlah lembar", "jenis kertas"], a: 1, e: "Kata indrawi tentang warna, bunyi, dan aroma membuat deskripsi hidup." }
          ]
        },
        {
          id: "sd-bind-06",
          title: "Puisi anak",
          grade: "Kelas 5",
          emoji: "🌈",
          xp: 20,
          pages: [
            { h: "Puisi, Ungkapan Hati yang Indah", p: "Puisi adalah karya sastra yang menyampaikan perasaan dengan bahasa indah. Bentuknya bebas, boleh berima atau tidak. Puisi memakai kata rasa, seperti cinta, rindu, dan gembira. Membaca puisi dengan lafal jelas membuat pendengar terbawa suasananya." },
            { h: "Sajak dan Imaji", p: "Sajak adalah baris-baris dalam puisi. Penulis puisi sering memakai imaji atau bayangan indra, seperti hujan menari di genteng. Perbandingan juga sering dipakai, misalnya senyummu bagai mentari pagi. Pilihan kata yang tepat membuat puisi hidup." },
            { h: "Menulis Puisi Pertamamu", p: "Pilih tema yang kamu sukai, seperti hujan, kucing, atau ibu. Tulis perasaanmu dalam kalimat pendek yang kuat. Susun menjadi beberapa baris, lalu baca nyaring dan perbaiki. Puisi pertamamu belum harus sempurna, yang penting jujur." },
            { fun: "Tahukah kamu? Setiap 28 Oktober Indonesia merayakan Sumpah Pemuda dengan banyak pentas puisi dan deklamasi." }
          ],
          key: "Puisi menyampaikan perasaan dengan bahasa indah, sajak, dan imaji.",
          quiz: [
            { q: "Karya sastra yang menyampaikan perasaan dengan bahasa indah adalah ...", o: ["puisi", "prosedur", "iklan", "surat resmi"], a: 0, e: "Puisi menyampaikan perasaan dengan bahasa yang indah." },
            { q: "Baris-baris dalam puisi disebut ...", o: ["judul", "sajak", "paragraf", "bab"], a: 1, e: "Baris dalam puisi disebut sajak." },
            { q: "Senyummu bagai mentari pagi memakai gaya bahasa ...", o: ["perbandingan", "data angka", "petunjuk", "daftar isi"], a: 0, e: "Kata bagai menunjukkan perbandingan." },
            { q: "Langkah menulis puisi dimulai dengan ...", o: ["menghafal kamus", "memilih tema yang disukai", "menulis rumus", "membuat tabel"], a: 1, e: "Memilih tema favorit memudahkan menulis puisi." }
          ]
        },
        {
          id: "sd-bind-07",
          title: "Teks prosedur: resep & petunjuk",
          grade: "Kelas 6",
          emoji: "🍰",
          xp: 20,
          pages: [
            { h: "Panduan Langkah demi Langkah", p: "Teks prosedur adalah teks berisi urutan langkah untuk mencapai tujuan. Contohnya resep masakan, petunjuk memasang mainan, dan cara membuat origami. Tanpa teks prosedur, kita bisa tersesat di tengah pekerjaan." },
            { h: "Struktur Teks Prosedur", p: "Bagian awal berisi judul dan tujuan, misalnya cara membuat jus mangga. Bagian alat dan bahan menyebutkan semua yang diperlukan. Bagian langkah menyusun urutan kerja dengan kata pertama, kemudian, lalu, dan terakhir. Ada juga penutup berisi hasil yang diharapkan." },
            { h: "Membaca Resep dengan Cermat", p: "Sebelum memasak, baca seluruh resep hingga selesai. Sediakan semua bahan, seperti dua buah mangga, es batu, dan susu kental manis. Ikuti langkah sesuai urutan, jangan melompat. Hasilnya, segelas jus mangga manis siap diminum bersama keluarga." },
            { fun: "Tahukah kamu? Pakar komputer memberi robot petunjuk serupa teks prosedur, karena robot hanya bisa mengikuti langkah berurutan." }
          ],
          key: "Teks prosedur berisi tujuan, alat bahan, dan langkah berurutan dengan kata pertama, kemudian, lalu, terakhir.",
          quiz: [
            { q: "Teks berisi urutan langkah mencapai tujuan disebut teks ...", o: ["deskripsi", "prosedur", "narasi", "puisi"], a: 1, e: "Teks prosedur memandu lewat langkah berurutan." },
            { q: "Kata penanda urutan langkah adalah ...", o: ["pertama dan terakhir", "mungkin dan barangkali", "di mana dan kapan", "besar dan kecil"], a: 0, e: "Kata pertama, kemudian, lalu, dan terakhir menandai urutan." },
            { q: "Bagian teks prosedur yang menyebutkan yang diperlukan adalah ...", o: ["tujuan", "alat dan bahan", "penutup", "kesimpulan"], a: 1, e: "Alat dan bahan menjelaskan semua yang perlu disiapkan." },
            { q: "Sebelum memasak sesuai resep, sebaiknya kita ...", o: ["langsung memasak asal cepat", "membaca seluruh resep", "membuang buku resep", "menebak bahan"], a: 1, e: "Membaca seluruh resep membuat pekerjaan lancar dan benar." }
          ]
        },
        {
          id: "sd-bind-08",
          title: "Meringkas cerita",
          grade: "Kelas 6",
          emoji: "📝",
          xp: 20,
          pages: [
            { h: "Apa Itu Ringkasan?", p: "Ringkasan adalah cerita yang dibuat lebih pendek dengan memuat bagian penting saja. Ringkasan tetap runtut dari awal hingga akhir cerita. Kalimat yang kurang penting boleh dihapus. Ringkasan yang baik dibaca cepat tetapi maknanya utuh." },
            { h: "Cara Meringkas Cerita", p: "Baca cerita sampai habis untuk memahami isinya. Tandai tokoh, latar, peristiwa penting, dan akhir cerita. Tulis ulang dengan kalimatmu sendiri, singkat dan jelas. Periksa kembali apakah inti cerita masih tersampaikan." },
            { h: "Latihan Meringkas", p: "Coba ringkas dongeng Si Kancil dan Buaya menjadi lima kalimat. Muat kancil yang pintar, buaya yang nakal, dan akhir ceritanya. Rincian lucu boleh hilang tetapi alur utama harus ada. Meringkas melatih kita memahami dan menceritakan kembali." },
            { fun: "Tahukah kamu? Cuplikan film adalah ringkasan cerita berdurasi singkat. Tujuannya membuat penonton penasaran menonton film penuhnya." }
          ],
          key: "Ringkasan memuat bagian penting cerita secara singkat, runtut, dan jelas.",
          quiz: [
            { q: "Ringkasan adalah ...", o: ["cerita versi pendek berisi bagian penting", "cerita yang diperpanjang", "cerita tanpa akhir", "salinan persis seluruh halaman"], a: 0, e: "Ringkasan memuat bagian penting dalam bentuk lebih pendek." },
            { q: "Yang harus ditandai saat meringkas adalah ...", o: ["nomor halaman", "tokoh dan peristiwa penting", "harga buku", "warna sampul"], a: 1, e: "Tokoh, latar, dan peristiwa penting menjadi inti ringkasan." },
            { q: "Rincian kecil yang kurang penting sebaiknya ...", o: ["dihapus", "diperbesar", "diulang tiga kali", "dijadikan judul"], a: 0, e: "Rincian kurang penting dihapus agar ringkasan tetap singkat." },
            { q: "Ringkasan yang baik harus tetap ...", o: ["acak alurnya", "runtut dari awal ke akhir", "tanpa tokoh", "penuh dialog"], a: 1, e: "Alur ringkasan tetap runtut agar mudah dimengerti." }
          ]
        }
      ]
    },
    {
      id: "sd-seni",
      name: "Teluk Seni & Logika",
      emoji: "🎨",
      color: "#A855F7",
      desc: "Bermain pola, warna, dan telinga yang peka di teluk tenang.",
      nodes: [
        {
          id: "sd-seni-01",
          title: "Pola gambar & logika",
          grade: "Kelas 4",
          emoji: "🧩",
          xp: 20,
          pages: [
            { h: "Mengenal Pola", p: "Pola adalah susunan yang berulang dengan aturan tertentu. Contohnya lingkaran, persegi, lingkaran, persegi, lalu berulang lagi. Pola ada pada kain batik, ubin lantai, dan hiasan masjid. Menemukan aturan pola adalah latihan logika yang seru." },
            { h: "Melanjutkan dan Menebak Pola", p: "Untuk melanjutkan pola, cari dulu bagian yang berulang. Pada pola bintang, bulan, bulan, setelah bintang muncul bulan lagi. Pola juga bisa membesar, seperti segitiga kecil, sedang, besar, lalu kecil lagi. Kalau aturannya ketemu, tebakannya pasti tepat." },
            { h: "Kreasi Polamu Sendiri", p: "Buat pola dengan stensil, stiker, atau goresan pensil warna. Gunakan dua sampai tiga bentuk agar polanya jelas. Pasang karyamu di dinding kelas dan minta teman menebak aturannya. Merancang pola melatih kesabaran dan ketelitianmu." },
            { fun: "Tahukah kamu? Motif batik parang tersusun dari pola diagonal yang berulang seperti ombak. Pola itu dulu hanya boleh dipakai keluarga keraton." }
          ],
          key: "Pola adalah susunan berulang; temukan aturannya untuk melanjutkan atau membuat pola.",
          quiz: [
            { q: "Susunan bentuk yang berulang disebut ...", o: ["pola", "warna", "garis", "bayangan"], a: 0, e: "Susunan berulang dengan aturan tertentu disebut pola." },
            { q: "Pola bintang, bulan, bulan, bintang, bentuk berikutnya adalah ...", o: ["bintang", "bulan", "segitiga", "persegi"], a: 1, e: "Bagian yang berulang adalah bintang, bulan, bulan, sehingga setelah bintang muncul bulan." },
            { q: "Pola dapat ditemukan pada ...", o: ["kain batik dan ubin lantai", "udara kosong", "suara hening", "gelap total"], a: 0, e: "Motif batik dan ubin lantai tersusun dari pola berulang." },
            { q: "Langkah pertama melanjutkan pola adalah ...", o: ["mewarnai dulu", "mencari bagian yang berulang", "menghapus semuanya", "menebak asal"], a: 1, e: "Menemukan bagian yang berulang memudahkan menebak lanjutan pola." }
          ]
        },
        {
          id: "sd-seni-02",
          title: "Menyimak cerita",
          grade: "Kelas 2",
          emoji: "👂",
          xp: 20,
          pages: [
            { h: "Seni Mendengarkan", p: "Menyimak adalah mendengarkan dengan penuh perhatian untuk memahami isi cerita. Tubuh menghadap pendongeng, mata memperhatikan, dan mulut tidak bicara. Saat guru membacakan cerita, duduklah tenang dan ikuti alurnya. Menyimak membuat kita tidak kehilangan bagian penting." },
            { h: "Tanda Kita Paham Cerita", p: "Pendengar yang baik bisa menceritakan kembali tokoh dan kejadian utamanya. Kita bisa menjawab siapa, di mana, dan apa yang terjadi. Ekspresi wajah ikut berubah mengikuti cerita, kadang terkejut, kadang terkikik. Itu tanda hati kita ikut terbawa." },
            { h: "Latihan Menyimak di Rumah", p: "Minta ibu atau ayah mendongeng sebelum tidur. Setelah selesai, ceritakan kembali bagian yang paling kamu sukai. Ajukan pertanyaan bila ada bagian yang belum jelas. Kebiasaan menyimak membuat kita teman bicara yang baik." },
            { fun: "Tahukah kamu? Pendongeng tradisional berkeliling kampung dengan wayang atau kentrung. Penonton menyimak berjam-jam tanpa buku gambar sama sekali." }
          ],
          key: "Menyimak = mendengarkan penuh perhatian, lalu bisa menceritakan kembali isi cerita.",
          quiz: [
            { q: "Menyimak berarti ...", o: ["mendengar sambil bermain", "mendengarkan penuh perhatian", "bicara terus-menerus", "berjalan-jalan"], a: 1, e: "Menyimak adalah mendengarkan dengan sengaja untuk memahami." },
            { q: "Sikap penyimak yang baik adalah ...", o: ["berbisik dengan teman", "menghadap pendongeng dengan tenang", "berlari keliling", "melamun"], a: 1, e: "Menghadap pendongeng dengan tenang membantu kita fokus." },
            { q: "Tanda kita memahami cerita adalah bisa ...", o: ["menceritakan kembali tokohnya", "tidur saat dongeng", "membanting buku", "memotong cerita orang"], a: 0, e: "Mampu menceritakan kembali menandakan pemahaman." },
            { q: "Kegiatan menyimak bisa dilatih dengan ...", o: ["mendengarkan dongeng orang tua", "menutup telinga", "berteriak", "bermain sendiri"], a: 0, e: "Mendongeng keluarga adalah latihan menyimak yang menyenangkan." }
          ]
        }
      ]
    }
  ]
};

