window.KDATA = window.KDATA || {};
// Bank konten game & lab (fleksibel, dipakai lintas jenjang)
window.KDATA.banks = {
  // Word Builder: kata Indonesia + emoji, per jenjang
  words: {
    tk: [["API","🔥"],["BUKU","📖"],["BAYI","🍼"],["KUCING","🐱"],["BULAN","🌙"],["BUNGA","🌸"],["GELAS","🥛"],["IKAN","🐟"],["RUMAH","🏠"],["MEJA","🪑"],["BURUNG","🐦"],["SAPI","🐄"]],
    sd: [["SEPEDA","🚲"],["GURU","👩‍🏫"],["MATAHARI","☀️"],["SEKOLAH","🏫"],["KURSI","💺"],["JAM","⏰"],["BAJU","👕"],["MOBIL","🚗"],["KUCING","🐱"],["AIR","💧"],["PELANGI","🌈"],["SAYUR","🥬"]],
    smp: [["GRAVITASI","🌍"],["MAGNET","🧲"],["SEL","🦠"],["EKOSISTEM","🌿"],["VOLTMETER","🔌"],["FUNGSI","📈"],["PROTISTA","🦠"],["KIMIA","⚗️"],["INTERNET","🌐"],["ALGORITMA","🧩"]],
    sma: [["TRIGONOMETRI","📐"],["ELEKTROLISIS","⚡"],["MITOKONDRIA","🔋"],["TURUNAN","📉"],["KOVALEN","🔗"],["ENZIM","🧪"],["FOTON","✨"],["MOMENTUM","🎳"],["HIPOTESIS","🧠"],["STOIKIOMETRI","⚖️"]]
  },
  // Memory pairs per jenjang
  memory: {
    tk: [["A","🍎"],["B","🐻"],["1","1️⃣"],["2","2️⃣"],["🔴","merah"],["🔵","biru"],["🔺","segitiga"],["⭐","bintang"]],
    sd: [["🇮🇩","Indonesia"],["5×3","15"],["🌞","siang"],["🌙","malam"],["🐰","kelinci"],["🥕","wortel"],["7×2","14"],["🎵","musik"]],
    smp: [["H₂O","Air"],["CO₂","Karbon dioksida"],["⚡","Listrik"],["🧲","Magnet"],["a²+b²","c²"],["pH<7","Asam"],["🦠","Sel"],["π","3,14"]],
    sma: [["Na","Natrium"],["Fe","Besi"],["O₂","Oksigen"],["Au","Emas"],["DNA","Gen"],["KWH","Energi"],["sin","depan/miring"],["ATP","Energi sel"]]
  },
  // Sort It! banks: {bins, items:[{e,label,bin}]}
  sort: {
    tk: { bins: [{id:"merah",name:"Merah",emoji:"🔴"},{id:"biru",name:"Biru",emoji:"🔵"},{id:"kuning",name:"Kuning",emoji:"🟡"}],
      items: [["🍎","Apel","merah"],["🍓","Stroberi","merah"],["🍅","Tomat","merah"],["🫐","Blueberry","biru"],["🐬","Lumba-lumba","biru"],["🦋","Kupu-kupu biru","biru"],["🍌","Pisang","kuning"],["🧀","Keju","kuning"],["🍋","Lemon","kuning"],["🐞","Kumbang","merah"]] },
    sd: { bins: [{id:"hidup",name:"Makhluk Hidup",emoji:"🌱"},{id:"benda",name:"Benda Tak Hidup",emoji:"🪨"}],
      items: [["🦋","Kupu-kupu","hidup"],["🥦","Brokoli","hidup"],["🐟","Ikan","hidup"],["🌳","Pohon","hidup"],["🪨","Batu","benda"],["🚗","Mobil","benda"],["📚","Buku","benda"],["☂️","Payung","benda"],["🪑","Kursi","benda"],["🍄","Jamur","hidup"]] },
    smp: { bins: [{id:"mamalia",name:"Mamalia",emoji:"🦁"},{id:"unggas",name:"Unggas",emoji:"🐔"},{id:"ikan",name:"Ikan",emoji:"🐟"}],
      items: [["🦇","Kelelawar","mamalia"],["🐋","Paus","mamalia"],["🦔","Landak","mamalia"],["🐓","Ayam","unggas"],["🦆","Bebek","unggas"],["🦉","Burung hantu","unggas"],["🦈","Hiu","ikan"],["🐠","Nemo","ikan"],["🦐","Udang","ikan"],["🐊","Buaya","ikan"]] },
    sma: { bins: [{id:"asam",name:"Asam",emoji:"🍋"},{id:"basa",name:"Basa",emoji:"🧼"},{id:"netral",name:"Netral",emoji:"💧"}],
      items: [["🍋","Jeruk nipis","asam"],["🧴","Cuka","asam"],["🥤","Soda asam","asam"],["🧼","Sabun mandi","basa"],["🪥","Pasta gigi","basa"],["🧽","Pembersih lantai","basa"],["🍚","Air murni","netral"],["🧂","Larutan garam","netral"],["🥛","Susu segar","netral"],["🍭","Gula larut","netral"]] }
  },
  // Whack / Race topic banks (q, o[4], a)
  raceTopics: {
    sd: [
      ["Hasil dari 7 × 8?","56","54","63","48",0],
      ["Ibu kota Provinsi Jawa Barat?","Bandung","Semarang","Surabaya","Serang",0],
      ["Hewan pemakan tumbuhan disebut...","Herbivora","Karnivora","Omnivora","Insektivora",0],
      ["10 + 25 = ...","35","30","40","25",0],
      ["Planet terdekat dari Matahari?","Merkurius","Venus","Bumi","Mars",0],
      ["Huruf vokal berjumlah...","5","4","6","7",0],
      ["100 - 45 = ...","55","45","65","35",0],
      ["Lambang sila ke-2 Pancasila?","Rantai emas","Pohon beringin","Bintang","Padi dan kapas",0],
      ["1 kg = ... gram","1000","100","10","10000",0],
      ["Tumbuhan membuat makanan lewat...","Fotosintesis","Respirasi","Evaporasi","Kondensasi",0],
      ["3 × 3 × 3 = ...","27","21","9","24",0],
      ["Alat musik dari Jawa Barat?","Angklung","Gendang","Sasando","Kolintang",0],
      ["Bulan dalam setahun ada...","12","10","11","13",0],
      ["Hujan turun karena siklus...","Air","Bulan","Angin","Api",0],
      ["Setengah dari 50 adalah...","25","20","15","30",0]
    ],
    smp: [
      ["Hasil (-7) + 12 = ...","5","-5","19","-19",0],
      ["3x + 6 = 21, maka x = ...","5","4","6","7",0],
      ["Sel paling kecil di organisme? (unit terkecil)","Sel","Jaringan","Organ","Sistem",0],
      ["Suhu manusia normal sekitar...","36-37 °C","30-31 °C","40-41 °C","25-26 °C",0],
      ["Pythagoras: sisi 5 dan 12, hipotenusa?","13","15","17","10",0],
      ["Rata-rata dari 4, 6, 8, 10?","7","6","8","9",0],
      ["VOC berdiri pada tahun...","1602","1596","1645","1700",0],
      ["Kerajaan maritim pertama di Nusantara?","Sriwijaya","Majapahit","Mataram","Demak",0],
      ["Bunyi tidak bisa merambat di...","Ruang hampa","Air","Besi","Udara",0],
      ["Garis singgung persekutuan dalam dua lingkaran...","Menyinggung dua lingkaran di dalam","Melewati pusat","Sejajar diameter","Menyinggung satu titik saja",0],
      ["1 byte = ... bit","8","4","16","2",0],
      ["CSS singkatan dari...","Cascading Style Sheets","Computer Style System","Color Style Sheet","Creative Style System",0],
      ["Peluang muncul angka pada dadu?","1/2","1/6","1/3","1/4",0],
      ["Zat yang menghantarkan listrik disebut...","Konduktor","Isolator","Resistor","Kondensator",0],
      ["Gempa terjadi karena pergerakan...","Lempeng bumi","Bulan","Awan","Angin muson",0]
    ],
    sma: [
      ["Turunan dari x² adalah...","2x","x","2","x²/2",0],
      ["log 100 (basis 10) = ...","2","10","1","100",0],
      ["Momentum p sama dengan...","m·v","m/a","m·a","m/a²",0],
      ["Satuan daya adalah...","Watt","Joule","Newton","Pascal",0],
      ["Konfigurasi elektron Na (Z=11)?","2 8 1","2 8 8","2 6 3","8 2 1",0],
      ["Ikatan antara Na dan Cl disebut...","Ion","Kovalen","Logam","Hidrogen",0],
      ["Asam kuat contohnya...","HCl","CH₃COOH","NH₃","H₂O",0],
      ["Enzim bekerja pada...", "Substrat spesifik","Semua zat","Hanya lemak","Suhu 100°C",0],
      ["Basis nitrogen pada DNA tidak termasuk...","Urasil","Adenin","Guanin","Sitosin",0],
      ["sin 30° = ...","1/2","1","√3/2","√2/2",0],
      ["Barisan 2, 5, 8, ... suku ke-10?","29","26","32","35",0],
      ["Integral dari 2x dx adalah...","x² + C","2 + C","x + C","x³/3 + C",0],
      ["PU: Semua siswa belajar. Sebagian siswa atlet. Simpulan...","Sebagian atlet belajar","Semua atlet belajar","Tidak ada atlet","Semua belajar atletik",0],
      ["Kata 'amanat' dalam cerita berarti...","Pesan moral","Judul","Tokoh","Latar",0],
      ["Fluida: gaya apung dirumuskan...","ρ·g·V","m·g·h","F·s","p·V",0]
    ]
  },
  // UTBK Sprint adaptive questions by difficulty 1-3
  utbk: {
    pu: [
      ["Semua bunga di taman berwarna merah. Mawar adalah bunga taman. Kesimpulan?","Mawar berwarna merah","Mawar berwarna putih","Sebagian mawar biru","Tidak dapat disimpulkan",0],
      ["Ali lebih tinggi dari Budi. Cika lebih rendah dari Budi. Siapa tertinggi?","Ali","Budi","Cika","Sama tinggi",0],
      ["Jika hujan maka jalan basah. Jalan TIDAK basah. Maka...","Tidak hujan","Hujan deras","Jalan kering karena panas","Hujan sebentar",0],
      ["Kode: GATU = 1234, LATU = 9234. Huruf G bernilai...","1","9","2","3",0],
      ["Pola: 2, 6, 12, 20, ... angka berikutnya?","30","28","26","32",0],
      ["Semua dokter bisa menyuntik. Sebagian perawat menyuntik. Simpulan valid?","Tidak dapat disimpulkan semua perawat dokter","Semua perawat dokter","Dokter adalah perawat","Perawat bukan dokter",0],
      ["Harga 3 buku Rp15.000. Harga 7 buku?","Rp35.000","Rp30.000","Rp42.000","Rp28.000",0],
      ["Pola: A, C, F, J, ... huruf berikutnya?","O","N","P","M",0]
    ],
    ppu: [
      ["Kata 'seremonial' bermakna...","Upacara formal","Kesederhanaan","Kekacauan","Perjalanan",0],
      ["Kalimat efektif: ...","Peserta lomba berdatangan","Adanya peserta yang datangnya berdatangan","Para peserta saling berdatangan","Berdatangannya para peserta peserta",0],
      ["Antonim 'abstrak'?","Konkret","Substansi","Filosofi","Nyata-nyata",0],
      ["'Inovasi' sepadan dengan...","Pembaruan","Pengulangan","Penghambatan","Peniruan",0],
      ["Kalimat baku: ...","Saya pergi ke rumah sakit","Aku pi rumah sakit","Saya pergi kerumah sakit","Saya pergi kek rumah sakit",0],
      ["Sinonim 'fasade'?","Tampak depan","Tampak samping","Atap","Lantai",0],
      ["Penulisan yang benar?","Preprasi","Persiapan","Persiapkan","Preparasi (istilah asing)",1],
      ["'Analisis' berasal dari kata Yunani 'ana' dan 'lysis' yang berarti...","Membongkar","Menyusun","Mencatat","Menyimpan",0]
    ],
    literasi: [
      ["Teks: 'Sampah plastik butuh ratusan tahun terurai. Reduksi kantong plastik menurunkan beban TPA.' Gagasan utama?","Reduksi plastik mengurangi beban TPA","Plastik murah","TPA besar","Sampah tidak masalah",0],
      ["'Berkah kerja keras, panen melimpah.' Makna kalimat?","Kerja keras membuahkan hasil","Panen selalu berkah","Melimpah tanpa kerja","Panen mudah",0],
      ["Teks eksposasi bertujuan...","Menguraikan pendapat dengan argumen","Menceritakan pengalaman","Mengajak jalan","Menjual produk",0],
      ["'The meeting was postponed' bermakna rapat...","Ditunda","Dibatalkan","Selesai","Diperpanjang",0],
      ["Sinonim 'significant'?","Considerable","Small","Tiny","Rare",0],
      ["Teks: 'Kurangi gula, garam, lemak.' Ide pokok?","Pola makan sehat","Masakan enak","Diet ketat","Gula enak",0],
      ["'Sebab-akibat' dalam teks ditandai konjungsi...","Karena itu","Selain itu","Misalnya","Akan tetapi",0],
      ["'However' menunjukkan hubungan...","Pertentangan","Tambahan","Sebab","Contoh",0]
    ],
    pm: [
      ["2x + 3 = 11. Nilai x?","4","3","5","6",0],
      ["Rata-rata 5 nilai = 80. Empat nilai: 75, 85, 90, 70. Nilai kelima?","80","75","85","90",0],
      ["Diskriminasi kuadrat x²-4x+4?","0","4","-4","8",0],
      ["Jika f(x)=2x-1 maka f(5)?","9","8","7","10",0],
      ["Peluang muncul mata dadu genap?","1/2","1/3","1/6","2/3",0],
      ["30% dari 250?","75","70","80","65",0],
      ["Barisan 3, 7, 11, ... suku ke-20?","79","75","83","80",0],
      ["Median data 3,7,5,9,11?","7","5","9","6",0]
    ]
  },
  // Elements (SMP molecule/SMA)
  elements: [["H","Hidrogen","Bahan bakar bintang"],["He","Helium","Balon udara"],["C","Karbon","Pensil & inti makhluk hidup"],["N","Nitrogen","78% udara"],["O","Oksigen","Untuk bernapas"],["Na","Natrium","Garam dapur"],["Mg","Magnesium","Klorofil daun"],["Al","Aluminium","Kaleng & foil"],["Si","Silikon","Pasir & chip komputer"],["P","Fosfor","Korek api"],["S","Sulfur","Belerang gunung api"],["Cl","Klorin","Disinfektan kolam"],["K","Kalium","Pisang & pupuk"],["Ca","Kalsium","Tulang & kapur"],["Fe","Besi","Baja bangunan"],["Cu","Tembaga","Kabel listrik"],["Zn","Seng","Baterai"],["Ag","Perak","Perhiasan"],["Sn","Timah","Solder"],["Au","Emas","Perhiasan"],["Hg","Raksa","Termometer"],["Pb","Timbal","Aki mobil"],["U","Uranium","PLTN"]],
  provinces: [["DKI Jakarta","Jakarta"],["Jawa Barat","Bandung"],["Jawa Tengah","Semarang"],["Jawa Timur","Surabaya"],["Banten","Serang"],["Yogyakarta","Yogyakarta"],["Bali","Denpasar"],["Sumatera Utara","Medan"],["Sumatera Barat","Padang"],["Sumatera Selatan","Palembang"],["Aceh","Banda Aceh"],["Riau","Pekanbaru"],["Kalimantan Timur","Samarinda"],["Kalimantan Barat","Pontianak"],["Sulawesi Selatan","Makassar"],["Sulawesi Utara","Manado"],["Papua","Jayapura"],["NTT","Kupang"],["NTB","Mataram"],["Maluku","Ambon"]],
  // Balance equations (SMA kimia): reactants, products, correct coeffs [a,b,c,d]
  balance: [
    { r:"H₂ + O₂", p:"H₂O", c:[2,1,2,0], f:"2H₂ + O₂ → 2H₂O" },
    { r:"CH₄ + O₂", p:"CO₂ + H₂O", c:[1,2,1,2], f:"CH₄ + 2O₂ → CO₂ + 2H₂O" },
    { r:"N₂ + H₂", p:"NH₃", c:[1,3,2,0], f:"N₂ + 3H₂ → 2NH₃" },
    { r:"Na + Cl₂", p:"NaCl", c:[2,1,2,0], f:"2Na + Cl₂ → 2NaCl" },
    { r:"Fe + O₂", p:"Fe₂O₃", c:[4,3,2,0], f:"4Fe + 3O₂ → 2Fe₂O₃" },
    { r:"Al + O₂", p:"Al₂O₃", c:[4,3,2,0], f:"4Al + 3O₂ → 2Al₂O₃" },
    { r:"CO₂ + H₂O", p:"C₆H₁₂O₆ + O₂", c:[6,6,1,6], f:"6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂" },
    { r:"HCl + NaOH", p:"NaCl + H₂O", c:[1,1,1,1], f:"HCl + NaOH → NaCl + H₂O" },
    { r:"Zn + HCl", p:"ZnCl₂ + H₂", c:[1,2,1,1], f:"Zn + 2HCl → ZnCl₂ + H₂" },
    { r:"C₃H₈ + O₂", p:"CO₂ + H₂O", c:[1,5,3,4], f:"C₃H₈ + 5O₂ → 3CO₂ + 4H₂O" }
  ],
  // Molecules for 3D viewer: atoms [element,x,y,z], bonds pairs
  molecules: {
    "H₂O": { info:"Air — bentuk bengkok 104,5°, ikatan kovalen polar.", atoms:[["O",0,0,0],["H",0.76,-0.59,0],["H",-0.76,-0.59,0]], bonds:[[0,1],[0,2]] },
    "CO₂": { info:"Karbon dioksida — linear 180°, gas rumah kaca.", atoms:[["C",0,0,0],["O",1.16,0,0],["O",-1.16,0,0]], bonds:[[0,1],[0,2]] },
    "CH₄": { info:"Metana — tetrahedral 109,5°, bahan bakar gas.", atoms:[["C",0,0,0],["H",0.63,0.63,0.63],["H",-0.63,-0.63,0.63],["H",-0.63,0.63,-0.63],["H",0.63,-0.63,-0.63]], bonds:[[0,1],[0,2],[0,3],[0,4]] },
    "NH₃": { info:"Amonia — piramida trigonal, untuk pupuk.", atoms:[["N",0,0,0],["H",0.94,0,0.27],["H",-0.47,0.81,0.27],["H",-0.47,-0.81,0.27]], bonds:[[0,1],[0,2],[0,3]] },
    "O₂": { info:"Oksigen — linear, kita hirup untuk bernapas.", atoms:[["O",0.6,0,0],["O",-0.6,0,0]], bonds:[[0,1]] },
    "N₂": { info:"Nitrogen — 78% udara, ikatan rangkap tiga kuat.", atoms:[["N",0.55,0,0],["N",-0.55,0,0]], bonds:[[0,1]] },
    "C₂H₅OH": { info:"Etanol — alkohol, bahan antiseptik.", atoms:[["C",1.2,0,0],["C",0,0.4,0],["O",-1.1,-0.4,0],["H",2.1,0.4,0.3],["H",1.2,-1.0,0.2],["H",0.3,1.4,0.3],["H",-0.9,1.1,0],["H",-1.0,-1.4,0],["H",0.6,-0.2,1.0]], bonds:[[0,1],[1,2],[0,3],[0,4],[1,5],[1,6],[2,7],[0,8]] }
  },
  // Punnett lab traits
  punnett: {
    traits: [
      { name:"Warna Bunga Erbis", dom:"Ungu (P)", rec:"Putih (p)", dE:"🌸", rE:"⚪" },
      { name:"Bentuk Biji Erbis", dom:"Bulat (R)", rec:"Keriput (r)", dE:"🟢", rE:"🟡" },
      { name:"Telinga Manusia", dom:"Bebas (E)", rec:"Menempel (e)", dE:"👂", rE:"👂" }
    ]
  }
};
