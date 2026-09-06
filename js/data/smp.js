window.KDATA = window.KDATA || {};
window.KDATA.smp = {
  id: "smp",
  name: "SMP / MTs",
  grades: "Kelas 7-9",
  emoji: "🔬",
  worldName: "Kota Lab Sains",
  tagline: "Bongkar rahasia sains di laboratorium kota!",
  color: "#7C5CFC",
  zones: [
    {
      id: "smp-ipa",
      name: "Lab IPA",
      emoji: "🧪",
      color: "#14B8A6",
      desc: "Bongkar tubuh, zat, energi, dan bumi lewat eksperimen seru.",
      nodes: [
        {
          id: "smp-ipa-01",
          title: "Sel & mikroskop",
          grade: "Kelas 7",
          emoji: "🔬",
          xp: 20,
          pages: [
            { h: "Sel: Unit Terkecil Kehidupan", p: "Semua makhluk hidup tersusun dari sel, unit terkecil yang mampu menjalankan fungsi kehidupan. Sel punya tiga bagian utama: membran sel sebagai penjaga pintu, sitoplasma sebagai cairan tempat kegiatan sel, dan inti sel yang menyimpan informasi. Organisme seperti bakteri hanya punya satu sel, sementara tubuhmu terdiri dari miliaran sel yang bekerja tim. Karena itulah sel dijuluki struktur dasar kehidupan." },
            { h: "Membedah Mikroskop", p: "Mikroskop adalah alat untuk melihat benda yang terlalu kecil bagi mata telanjang. Bagian optiknya ada lensa objektif dan lensa okuler, sedangkan bagian mekaniknya ada tabel objek, makrometer, dan mikrometer untuk mengatur fokus. Perbesaran total dihitung dengan mengalikan perbesaran objektif dengan okuler, misalnya 10x dikali 40x sama dengan 400x. Buat preparat yang tipis agar cahaya bisa menembus sampel." },
            { h: "Sel Hewan vs Sel Tumbuhan", p: "Sel tumbuhan punya dinding sel dan vakuola besar, sedangkan sel hewan tidak punya keduanya. Keduanya sama-sama memiliki inti, membran, mitokondria, dan sitoplasma. Dalam praktik sekolah, kulit bawang merah menjadi sampel favorit untuk melihat dinding sel, sementara sel pipi sendiri menunjukkan sel hewan yang bentuknya tidak beraturan. Tetesan iodine membantu inti sel tampak lebih jelas." },
            { fun: "Tahukah kamu? Nama sel berasal dari kata Latin cellula yang berarti kamar kecil, dipakai Robert Hooke pada 1665 ketika melihat potongan gabus di bawah mikroskop buatannya." }
          ],
          key: "Sel adalah unit terkecil makhluk hidup; perbesaran mikroskop = objektif x okuler.",
          quiz: [
            { q: "Perbesaran total mikroskop dengan okuler 10x dan objektif 40x adalah...", o: ["50x", "400x", "4x", "4000x"], a: 1, e: "Perbesaran total = okuler x objektif = 10 x 40 = 400x." },
            { q: "Bagian sel yang mengatur seluruh kegiatan sel adalah...", o: ["Membran sel", "Sitoplasma", "Dinding sel", "Inti sel"], a: 3, e: "Inti sel (nukleus) menyimpan DNA dan menjadi pusat kendali sel." },
            { q: "Ciri sel tumbuhan yang tidak dimiliki sel hewan adalah...", o: ["Dinding sel", "Inti sel", "Sitoplasma", "Membran sel"], a: 0, e: "Dinding sel berselulosa hanya ada pada sel tumbuhan dan membuatnya kokoh." },
            { q: "Agar cahaya dapat menembus sampel, preparat sebaiknya dibuat...", o: ["Setebal mungkin", "Tanpa penutup", "Sangat tipis", "Sangat gelap"], a: 2, e: "Cahaya harus menembus sampel untuk mencapai mata, jadi preparat dibuat tipis." }
          ],
          link: { type: "lab", id: "microscope" }
        },
        {
          id: "smp-ipa-02",
          title: "Klasifikasi makhluk hidup",
          grade: "Kelas 7",
          emoji: "🐾",
          xp: 20,
          pages: [
            { h: "Mengapa Perlu Klasifikasi?", p: "Bumi dihuni jutaan jenis makhluk hidup, dan mempelajarinya satu per satu akan sangat sulit. Klasifikasi adalah mengelompokkan makhluk hidup berdasarkan kesamaan ciri agar mudah dipelajari. Urutan taksonominya dari yang paling luas ke paling khusus: kingdom, filum, kelas, ordo, famili, genus, dan spesies. Semakin ke bawah, kekerabatannya semakin dekat." },
            { h: "Lima Kingdom", p: "Ilmuwan membagi makhluk hidup ke lima kingdom: Monera, Protista, Fungi, Plantae, dan Animalia. Monera berisi bakteri uniseluler tanpa membran inti, sementara Protista seperti amoeba dan euglena sudah punya inti sejati. Fungi atau jamur menyerap makanan dari lingkungan, contohnya jamur tempe dan jamur merang. Plantae berklorofil dan membuat makanan sendiri, sedangkan Animalia memperoleh makanan dari organisme lain." },
            { h: "Kunci Determinasi", p: "Untuk mengenali organisme, ilmuwan memakai kunci determinasi berupa serangkaian pertanyaan pilihan ganda. Contohnya: hewan menyusui ya atau tidak, lalu punya sayap atau tidak, sampai sampai pada nama hewannya. Vertebrata dibagi lima kelas: ikan, amfibi, reptil, burung, dan mamalia. Dengan kunci ini kamu bisa mengidentifikasi makhluk hidup tanpa harus menghafal semuanya." },
            { fun: "Tahukah kamu? Nama ilmiah manusia adalah Homo sapiens, ditulis miring dengan huruf awal genus kapital, hasil sistem penamaan dua kata atau binomial nomenklatur yang dirintis Carolus Linnaeus." }
          ],
          key: "Klasifikasi mengelompokkan makhluk hidup; urutan taksonomi: kingdom hingga spesies.",
          quiz: [
            { q: "Urutan taksonomi yang benar dari paling luas adalah...", o: ["Spesies, genus, famili, ordo, kelas, filum, kingdom", "Kingdom, kelas, filum, ordo, genus, famili, spesies", "Kingdom, filum, kelas, ordo, famili, genus, spesies", "Filum, kingdom, kelas, ordo, famili, spesies, genus"], a: 2, e: "Dari luas ke khusus: Kingdom-Filum-Kelas-Ordo-Famili-Genus-Spesies." },
            { q: "Jamur tempe dan jamur merang termasuk kingdom...", o: ["Fungi", "Plantae", "Monera", "Protista"], a: 0, e: "Keduanya jamur yang menyerap makanan dari lingkungan, masuk kingdom Fungi." },
            { q: "Ciri pembeda utama Monera dari Protista adalah...", o: ["Tidak bisa bergerak", "Tidak punya dinding sel", "Punya akar dan batang", "Tidak punya membran inti"], a: 3, e: "Sel Monera prokariotik tanpa membran inti, sedangkan Protista sudah eukariotik." },
            { q: "Lumba-lumba termasuk kelas...", o: ["Ikan", "Mamalia", "Amfibi", "Reptil"], a: 1, e: "Lumba-lumba menyusui anaknya dan bernapas paru-paru, jadi mamalia meski hidup di laut." }
          ]
        },
        {
          id: "smp-ipa-03",
          title: "Ekosistem & rantai makanan",
          grade: "Kelas 7",
          emoji: "🌾",
          xp: 20,
          pages: [
            { h: "Penghuni Ekosistem", p: "Ekosistem adalah kesatuan antara makhluk hidup dan lingkungan tak hidupnya yang saling berhubungan. Komponen hidupnya ada produsen seperti tumbuhan, konsumen seperti hewan, dan pengurai seperti bakteri pembusuk. Komponen tak hidupnya meliputi cahaya matahari, air, udara, tanah, dan suhu. Sawah, kolam, dan hutan mangrove adalah contoh ekosistem yang mudah kamu temui." },
            { h: "Aliran Energi dalam Rantai Makanan", p: "Rantai makanan menggambarkan perpindahan energi dari satu makhluk ke makhluk yang memakannya. Contohnya padi dimakan tikus, tikus dimakan ular, lalu ular dimakan elang. Produsen selalu menjadi awal rantai karena mampu menyediakan energi bagi seluruh jaring hidup. Jika satu mata rantai hilang, seluruh rantai di atasnya ikut terganggu." },
            { h: "Dari Rantai Menjadi Jaring", p: "Di alam, satu organisme biasanya memakan lebih dari satu jenis makanan sehingga rantai makanan saling bersilangan membentuk jaring-jaring makanan. Makin banyak jalur makanan di sebuah ekosistem, makin stabil ekosistem tersebut. Populasi yang seimbang mencegah salah satu jenis makhluk hidup mendominasi. Itulah sebabnya pemburuan berlebihan pada satu hewan bisa merusak seluruh kawasan." },
            { fun: "Tahukah kamu? Hanya sekitar 10 persen energi yang berpindah ke tingkat berikutnya, sehingga jumlah elang di alam selalu jauh lebih sedikit daripada padi atau rumput." }
          ],
          key: "Ekosistem = makhluk hidup + lingkungannya; aliran energi: produsen, konsumen, pengurai.",
          quiz: [
            { q: "Pada rantai makanan padi - tikus - ular - elang, peran tikus adalah...", o: ["Konsumen tingkat I", "Produsen", "Konsumen tingkat III", "Pengurai"], a: 0, e: "Tikus memakan produsen langsung sehingga menjadi konsumen tingkat I." },
            { q: "Organisme yang menguraikan sisa makhluk hidup adalah...", o: ["Tumbuhan hijau", "Herbivora", "Bakteri pembusuk", "Fitoplankton"], a: 2, e: "Pengurai seperti bakteri dan jamur mengubah sisa organisme menjadi zat hara." },
            { q: "Jika semua ular di suatu sawah diburu habis, yang paling mungkin terjadi adalah...", o: ["Populasi padi meningkat", "Populasi tikus meningkat", "Populasi elang bertambah banyak", "Semua populasi tetap sama"], a: 1, e: "Tanpa pemangsa, populasi tikus meledak dan padi jadi korban serangan hama." },
            { q: "Bagian tak hidup dari ekosistem kolam adalah...", o: ["Ikan mas", "Fitoplankton", "Lumut", "Cahaya matahari"], a: 3, e: "Cahaya, air, dan suhu adalah faktor abiotik atau komponen tak hidup." }
          ]
        },
        {
          id: "smp-ipa-04",
          title: "Zat & perubahan wujud",
          grade: "Kelas 7",
          emoji: "🧊",
          xp: 20,
          pages: [
            { h: "Wujud Zat dan Partikelnya", p: "Zat di sekitar kita punya tiga wujud utama: padat, cair, dan gas. Perbedaannya terletak pada susunan partikel; padat rapat dan teratur, cair agak renggang, sedangkan gas bergerak bebas ke mana-mana. Partikel zat selalu bergerak, dan gerakannya makin cepat saat dipanaskan. Konsep inilah yang disebut teori kinetik partikel." },
            { h: "Enam Perubahan Wujud", p: "Es mencair menjadi air, air membeku jadi es, air menguap menjadi uap, dan uap mengembun jadi titik air. Ada juga menyublim yaitu padat langsung menjadi gas seperti kapur barus, serta mengkristal yaitu gas langsung menjadi padat seperti bunga es di freezer. Mencair dan menguap memerlukan kalor, sedangkan membeku dan mengembun melepas kalor. Titik lebur es 0 derajat Celsius dan titik didih air 100 derajat Celsius pada tekanan normal." },
            { h: "Perubahan Fisika atau Kimia?", p: "Perubahan wujud hanya mengubah penampilan, bukan jenis zatnya, sehingga disebut perubahan fisika. Air yang membeku tetap air dan bisa dicairkan lagi kapan saja. Sebaliknya kertas yang terbakar menjadi asap dan abu yang tidak bisa kembali jadi kertas, itu perubahan kimia karena muncul zat baru. Mengenali keduanya membantu kita memilah mana benda yang masih bisa didaur ulang." },
            { fun: "Tahukah kamu? Kapur barus di lemari makin lama makin habis karena menyublim, berubah dari padat langsung menjadi gas tanpa mencair terlebih dahulu." }
          ],
          key: "Perubahan wujud adalah perubahan fisika; mencair dan menguap menyerap kalor.",
          quiz: [
            { q: "Perubahan padat langsung menjadi gas disebut...", o: ["Mengembun", "Mencair", "Mengkristal", "Menyublim"], a: 3, e: "Menyublim contohnya kapur barus yang langsung menjadi gas." },
            { q: "Saat es mencair, partikel airnya...", o: ["Berhenti bergerak", "Bergerak makin cepat", "Makin rapat dan teratur", "Hilang menjadi gas"], a: 1, e: "Mencair menyerap kalor sehingga gerak partikel semakin cepat dan renggang." },
            { q: "Uap air di tutup panci berubah menjadi titik air. Peristiwa ini disebut...", o: ["Mengembun", "Menguap", "Menyublim", "Membeku"], a: 0, e: "Gas berubah menjadi cair ketika melepas kalor, itu proses mengembun." },
            { q: "Perubahan kimia ditunjukkan oleh peristiwa...", o: ["Es mencair", "Air mendidih", "Kertas terbakar", "Gula larut"], a: 2, e: "Kertas terbakar menghasilkan zat baru berupa abu dan asap yang tidak dapat kembali." }
          ]
        },
        {
          id: "smp-ipa-05",
          title: "Unsur, senyawa & campuran",
          grade: "Kelas 7",
          emoji: "⚗️",
          xp: 20,
          pages: [
            { h: "Unsur: Bahan Dasar Semua Zat", p: "Unsur adalah zat tunggal yang tidak dapat dipecah menjadi zat yang lebih sederhana dengan cara kimia. Hanya ada sekitar 118 unsur yang tersusun rapi dalam tabel periodik, contohnya oksigen, hidrogen, karbon, emas, dan besi. Setiap unsur punya lambang, seperti O untuk oksigen, Fe untuk besi, dan Na untuk natrium. Semua benda di dunia pada dasarnya tersusun dari kombinasi unsur-unsur ini." },
            { h: "Senyawa: Gabungan yang Berubah Sifat", p: "Senyawa terbentuk ketika dua atau lebih unsur bergabung secara kimia dengan perbandingan tetap. Air terdiri atas hidrogen dan oksigen dengan perbandingan 2:1, garam dapur dari natrium dan klorin, serta gula dari karbon, hidrogen, dan oksigen. Sifat senyawa bisa jauh berbeda dari unsur pembentuknya, misalnya natrium yang padam di air dan klorin yang beracun tetapi gabungannya jadi garam yang kita makan. Senyawa hanya bisa dipecah kembali melalui reaksi kimia." },
            { h: "Campuran di Dapur Kita", p: "Campuran adalah gabungan dua zat atau lebih tanpa reaksi kimia sehingga sifatnya masih mengikuti penyusunnya. Nasi goreng, jus jeruk, udara, dan larutan gula adalah campuran. Perbandingan penyusunnya boleh berubah-ubah dan dapat dipisahkan secara fisika dengan penyaringan, magnet, kristalisasi, atau distilasi. Udara misalnya dapat dipisah menjadi nitrogen dan oksigen dengan pendinginan bertingkat." },
            { fun: "Tahukah kamu? Natrium adalah logam yang bereaksi hebat dengan air dan klorin adalah gas beracun, tetapi keduanya membentuk garam dapur yang aman kita makan setiap hari." }
          ],
          key: "Unsur zat tunggal, senyawa gabungan kimia perbandingan tetap, campuran dapat dipisah fisika.",
          quiz: [
            { q: "Lambang unsur besi yang benar adalah...", o: ["Ir", "B", "Fe", "Bs"], a: 2, e: "Besi berasal dari nama Latin ferrum sehingga lambangnya Fe." },
            { q: "Perbandingan unsur hidrogen dan oksigen dalam air adalah...", o: ["1:2", "1:1", "3:1", "2:1"], a: 3, e: "Rumus air H2O berarti dua atom hidrogen untuk setiap satu atom oksigen." },
            { q: "Cara paling tepat memisahkan campuran pasir dan air adalah...", o: ["Dilihat", "Disaring", "Dimagnet", "Dibakar"], a: 1, e: "Pasir tidak larut dalam air sehingga cukup dipisahkan dengan penyaringan." },
            { q: "Zat yang termasuk senyawa adalah...", o: ["Garam dapur", "Oksigen", "Emas", "Nitrogen"], a: 0, e: "Garam dapur tersusun dari unsur natrium dan klorin yang terikat secara kimia." }
          ],
          link: { type: "lab", id: "molecule" }
        },
        {
          id: "smp-ipa-06",
          title: "Sistem pencernaan & sirkulasi",
          grade: "Kelas 8",
          emoji: "🫀",
          xp: 20,
          pages: [
            { h: "Perjalanan Makanan", p: "Makanan yang kamu makan menjalani perjalanan panjang melalui mulut, kerongkongan, lambung, usus halus, usus besar, hingga anus. Di mulut, gigi mengunyah dan enzim amilase mulai mencerna karbohidrat. Di lambung, asam lambung dan enzim melunakkan makanan menjadi bubur. Penyerapan sari makanan sesungguhnya terjadi di usus halus dengan bantuan cairan empedu dan enzim pankreas." },
            { h: "Pompa Hidup di Dadamu", p: "Jantung adalah pompa seukuran kepalan tangan yang memompa darah ke seluruh tubuh tanpa henti. Jantung punya empat ruang, yaitu serambi kanan dan kiri serta bilik kanan dan kiri. Darah kaya oksigen mengalir dari jantung ke tubuh melalui aorta, lalu kembali membawa karbon dioksigen melalui vena. Sirkulasi darah kecil menuju paru-paru dan sirkulasi darah besar menuju seluruh tubuh bekerja bergantian dalam satu denyut." },
            { h: "Isi Darah dan Gaya Hidup Sehat", p: "Darah tersusun dari plasma, sel darah merah pengangkut oksigen, sel darah putih pelawan infeksi, dan keping darah yang membekukan luka. Pola makan tinggi lemak dan jarang bergerak bisa menyumbat pembuluh darah sehingga jantung bekerja ekstra berat. Olahraga rutin, cukup sayur dan buah, serta tidur yang teratur menjaga jantung dan pencernaanmu tetap prima. Dengarkan sinyal tubuh seperti nyeri lambung atau lelah cepat sebagai alarm untuk memperbaiki kebiasaan." },
            { fun: "Tahukah kamu? Jantungmu berdenyut sekitar 100 ribu kali sehari, dan jaringan pembuluh darahmu bila dijumlahkan panjangnya bisa dua kali keliling Bumi." }
          ],
          key: "Pencernaan terjadi dari mulut hingga usus halus; jantung 4 ruang memompa darah dua sirkulasi.",
          quiz: [
            { q: "Penyerapan sari makanan terutama terjadi di...", o: ["Usus halus", "Lambung", "Kerongkongan", "Usus besar"], a: 0, e: "Jonjot usus halus menyerap sari makanan lalu mengalirkannya ke darah." },
            { q: "Jumlah ruang jantung manusia adalah...", o: ["Dua", "Tiga", "Lima", "Empat"], a: 3, e: "Jantung punya 2 serambi dan 2 bilik sehingga total empat ruang." },
            { q: "Sel darah yang berperan membekukan luka adalah...", o: ["Sel darah merah", "Sel darah putih", "Keping darah", "Plasma darah"], a: 2, e: "Trombosit atau keping darah membentuk bekuan agar luka berhenti berdarah." },
            { q: "Sirkulasi darah kecil mengalirkan darah dari jantung ke...", o: ["Otak", "Paru-paru", "Ginjal", "Tangan"], a: 1, e: "Sirkulasi kecil membawa darah ke paru-paru untuk mengambil oksigen." }
          ]
        },
        {
          id: "smp-ipa-07",
          title: "Getaran, gelombang & bunyi",
          grade: "Kelas 8",
          emoji: "🔊",
          xp: 20,
          pages: [
            { h: "Semua Bunyi Berawal dari Getaran", p: "Bunyi tercipta ketika benda bergetar, seperti senar gitar yang bergetar memukul udara di sekitarnya. Getaran merambat sebagai gelombang yang memerlukan perantara, bisa udara, air, atau logam. Karena itu bunyi tidak dapat menjalar di ruang hampa, dan film luar angkasa sebenarnya tidak bersuara. Pada gelombang bunyi, bagian yang rapat disebut rapatan dan bagian yang renggang disebut renggangan." },
            { h: "Frekuensi, Amplitudo, dan Nada", p: "Frekuensi adalah banyaknya getaran tiap detik dan menentukan tinggi rendahnya nada, sedangkan amplitudo atau simpangan menentukan keras lembutnya suara. Nyamuk berdesir tinggi karena mengepakkan sayap dengan frekuensi sangat besar. Suara terdengar makin pelan saat sumbernya menjauh karena energinya menyebar ke arah yang lebih luas. Kecepatan gelombang dihitung dengan rumus v = panjang gelombang x frekuensi." },
            { h: "Gema dan Telingamu", p: "Bunyi merambat di udara dengan kecepatan sekitar 340 meter tiap detik, lebih cepat di air dan paling cepat di logam. Ketika bunyi memantul dari tembok yang jauh dan kembali terdengar, itu disebut gema atau echo. Telinga manusia mampu mendengar bunyi berfrekuensi sekitar 20 hingga 20000 hertz. Dengarkan musik tidak terlalu keras, karena sel telinga dalam yang rusak tidak bisa tumbuh kembali." },
            { fun: "Tahukah kamu? Kelelawar dan lumba-lumba memakai sonar alami, mereka memancarkan bunyi tinggi lalu mendengarkan pantulannya untuk memetakan lokasi mangsa di kegelapan." }
          ],
          key: "Bunyi = getaran yang merambat dan butuh perantara; frekuensi menentukan nada, amplitudo kerasnya.",
          quiz: [
            { q: "Bunyi tidak dapat merambat melalui...", o: ["Udara", "Ruang hampa", "Air", "Besi"], a: 1, e: "Gelombang bunyi butuh perantara zat, sehingga ruang hampa tidak bisa dilewati." },
            { q: "Gelombang dengan frekuensi 2 Hz dan panjang gelombang 1,5 m memiliki kecepatan...", o: ["3 m/s", "0,75 m/s", "1,5 m/s", "6 m/s"], a: 0, e: "v = frekuensi x panjang gelombang = 2 x 1,5 = 3 m/s." },
            { q: "Nada yang tinggi ditentukan oleh...", o: ["Amplitudo besar", "Perantara padat", "Jarak jauh", "Frekuensi tinggi"], a: 3, e: "Frekuensi besar membuat bunyi terdengar tinggi melengking." },
            { q: "Bunyi merambat di udara dengan kecepatan sekitar...", o: ["3 x 10^8 m/s", "1500 m/s", "340 m/s", "34 m/s"], a: 2, e: "Di udara normal bunyi melaju sekitar 340 meter tiap detik." }
          ]
        },
        {
          id: "smp-ipa-08",
          title: "Kalor & perpindahan panas",
          grade: "Kelas 8",
          emoji: "🔥",
          xp: 20,
          pages: [
            { h: "Suhu Bukan Kalor", p: "Suhu menyatakan derajat panas atau dinginnya benda, sedangkan kalor adalah energi panas yang berpindah dari benda bersuhu tinggi ke benda bersuhu rendah. Banyaknya kalor dihitung dengan rumus Q = m x c x delta T, yaitu massa dikali kalor jenis dikali perubahan suhu. Kalor jenis air sangat besar, yaitu 4200 joule per kilogram per derajat, sehingga air dipakai sebagai penahan panas mesin mobil. Air yang memanas lambat juga mendingin lambat." },
            { h: "Tiga Jalur Perpindahan", p: "Konduksi adalah perpindahan panas melalui sentuhan tanpa perpindahan partikel, seperti sendok logam yang ikut panas saat disiram teh. Konveksi terjadi pada zat cair dan gas yang mengalir, misalnya udara panas di ruangan naik dan air mendidih berputar. Radiasi menempuh perpindahan tanpa perantara, seperti panas matahari yang menembus ruang hampa sampai ke Bumi. Logam tergolong konduktor yang baik, sedangkan kayu dan udara adalah isolator." },
            { h: "Kalor dalam Kehidupan", p: "Termos menjaga air tetap panas dengan dinding vakum dan permukaan berkilau yang menghambat ketiga jenis perpindahan. Pakaian hitam lebih cepat terasa panas di matahari karena menyerap radiasi lebih banyak daripada warna putih. Sistem pendingin mesin mobil bekerja memakai konveksi air radiator. Memahami kalor membuatmu pintar memilih bahan pakaian, alat masak, sampai desain rumah yang sejuk." },
            { fun: "Tahukah kamu? Dinding rumah di daerah panas sering diberi rongga udara, karena udara yang terjebak berfungsi sebagai isolator yang menahan panas dari luar." }
          ],
          key: "Kalor = energi yang berpindah; perpindahan panas: konduksi, konveksi, radiasi.",
          quiz: [
            { q: "Kalor yang diperlukan 2 kg air (c = 4200 J/kg derajat) untuk naik suhu 10 derajat adalah...", o: ["42000 J", "21000 J", "8400 J", "84000 J"], a: 3, e: "Q = m x c x delta T = 2 x 4200 x 10 = 84000 joule." },
            { q: "Panas matahari sampai ke Bumi melalui...", o: ["Konduksi", "Konveksi", "Radiasi", "Evaporasi"], a: 2, e: "Radiasi tidak memerlukan perantara sehingga bisa menembus ruang hampa." },
            { q: "Air mendidih berputar naik-turun dalam panci. Peristiwa ini adalah...", o: ["Konveksi", "Konduksi", "Radiasi", "Sublimasi"], a: 0, e: "Perpindahan panas yang disertai aliran zat cair disebut konveksi." },
            { q: "Bahan yang berfungsi sebagai isolator adalah...", o: ["Baja", "Kayu", "Kuningan", "Alumunium"], a: 1, e: "Kayu sulit menghantarkan panas sehingga dipakai sebagai pegangan panci." }
          ]
        },
        {
          id: "smp-ipa-09",
          title: "Listrik statis & arus",
          grade: "Kelas 9",
          emoji: "⚡",
          xp: 20,
          pages: [
            { h: "Muatan yang Diam dan yang Mengalir", p: "Listrik statis adalah muatan listrik yang menumpuk diam di permukaan benda, misalnya saat penggaris plastik digosok rambut lalu menarik potongan kertas. Ada dua jenis muatan, yaitu positif dan negatif, yang sejenis saling tolak-menolak dan berbeda jenis saling tarik-menarik. Listrik arus adalah aliran muatan dalam rangkaian tertutup yang mengalir dari kutub positif ke negatif. Arus diukur dengan ampere, tegangan dengan volt, dan hambatan dengan ohm." },
            { h: "Hukum Ohm dan Rangkaian", p: "Hukum Ohm menyatakan bahwa kuat arus sebanding dengan tegangan dan berbanding terbalik dengan hambatan, ditulis I = V / R. Contohnya lampu dengan tegangan 12 volt dan hambatan 4 ohm dialiri arus 3 ampere. Pada rangkaian seri hambatan dijumlahkan sehingga lampu tiga butir cenderung kurang terang, sedangkan pada paralel arus terbagi dan tiap lampu tetap terang. Instalasi rumah memakai paralel agar mencabut satu alat tidak mematikan yang lain." },
            { h: "Bijak Menggunakan Listrik", p: "Sengatan listrik berbahaya karena arus mengganggu kerja otot dan jantung, jadi jangan pernah menyentuh sambungan listrik dengan tangan basah. Sekring dan arde bekerja sebagai pengaman yang memutus arus saat melebihi batas. Hemat energi bisa dimulai dengan mencabut charger yang tidak dipakai dan memilih lampu LED yang irit. Rangkaian sederhana aman kamu eksplorasi lewat laboratorium maya sebelum praktik sungguhan." },
            { fun: "Tahukah kamu? Kilat adalah listrik statis raksasa di antara awan dan bumi, muatan mencari jalan terdekat sehingga orang disarankan tidak berteduh di bawah pohon tinggi." }
          ],
          key: "Hukum Ohm: I = V / R; rangkaian seri hambatan dijumlah, paralel arus terbagi.",
          quiz: [
            { q: "Lampu dengan tegangan 12 V dan hambatan 4 ohm dialiri arus sebesar...", o: ["48 A", "3 A", "0,3 A", "8 A"], a: 1, e: "I = V / R = 12 / 4 = 3 ampere." },
            { q: "Dua hambatan 2 ohm dan 3 ohm dirangkai seri. Hambatan penggantinya...", o: ["1 ohm", "1,2 ohm", "6 ohm", "5 ohm"], a: 3, e: "Rangkaian seri: R = 2 + 3 = 5 ohm." },
            { q: "Penggaris plastik digosok lalu menarik kertas. Peristiwa ini karena...", o: ["Listrik statis", "Listrik arus", "Magnet sementara", "Induksi kimia"], a: 0, e: "Penggosokan memindahkan muatan sehingga penggaris bermuatan listrik statis." },
            { q: "Muatan sejenis akan...", o: ["Saling tarik-menarik", "Bereaksi menjadi garam", "Saling tolak-menolak", "Tetap diam"], a: 2, e: "Muatan sejenis tolak-menolak, sedangkan muatan berlawanan tarik-menarik." }
          ],
          link: { type: "lab", id: "circuit" }
        },
        {
          id: "smp-ipa-10",
          title: "Bumi, gempa & gunung api",
          grade: "Kelas 9",
          emoji: "🌋",
          xp: 20,
          pages: [
            { h: "Anatomi Bumi Kita", p: "Bumi tersusun dari tiga lapisan utama: kerak yang tipis, mantel yang panas dan liat, serta inti luar dan dalam yang bertekanan sangat besar. Kerak bumi tidak utuh melainkan pecah menjadi lempeng-lempeng tektonik yang bergerak lambat beberapa sentimeter tiap tahun. Gerakan lempeng inilah sumber utama gempa, gunung api, dan terbentuknya pegunungan. Indonesia berada di pertemuan tiga lempeng besar sehingga kaya aktivitas geologi." },
            { h: "Membaca Tanda Gempa", p: "Gempa terjadi ketika energi dilepaskan dari lempeng yang saling bergesekan, dan getarannya direkam alat seismograf. Titik sumber gempa di dalam bumi disebut hiposentrum atau pusat gempa, sedangkan proyeksinya di permukaan disebut episentrum. Gempa dangkal biasanya terasa lebih merusak daripada gempa dalam. Jika pusat gempa berada di dasar laut dengan kekuatan besar, pergeseran air laut dapat memicu tsunami." },
            { h: "Gunung Api dan Siap Siaga", p: "Gunung api terbentuk ketika magma dari perut bumi mencari jalan keluar melalui celah kerak, lalu meletus sebagai lava, abu, dan gas. Ada gunung api aktif seperti Merapi, gunung api tidur, dan gunung api mati yang sudah lama tidak meletus. Mitigasi bencana meliputi mengenali peta bahaya, menyiapkan tas siaga, dan mengetahui jalur evakuasi. Saat gempa di dalam ruangan, lindungi kepala dan berlindung di bawah meja yang kokoh, jangan panik lari." },
            { fun: "Tahukah kamu? Letusan Gunung Tambora tahun 1815 begitu dahsyat hingga debunya menutup matahari dunia dan tahun 1816 dijuluki tahun tanpa musim panas." }
          ],
          key: "Gempa berasal dari pergerakan lempeng; pusat di dalam = hiposentrum, di permukaan = episentrum.",
          quiz: [
            { q: "Titik sumber gempa di dalam bumi disebut...", o: ["Episentrum", "Kerak bumi", "Hiposentrum", "Retakan lempeng"], a: 2, e: "Hiposentrum adalah pusat gempa, sedangkan episentrum proyeksinya di permukaan." },
            { q: "Urutan lapisan Bumi dari luar ke dalam adalah...", o: ["Kerak, mantel, inti", "Inti, mantel, kerak", "Mantel, kerak, inti", "Kerak, inti, mantel"], a: 0, e: "Bumi tersusun dari kerak di luar, lalu mantel, dan inti paling dalam." },
            { q: "Indonesia rawan gempa karena berada di...", o: ["Kutub utara", "Tengah samudra Atlantik", "Kawasan gurun pasir", "Pertemuan lempeng tektonik"], a: 3, e: "Pertemuan lempeng Indo-Australia, Eurasia, dan Pasifik membuat zona sangat aktif." },
            { q: "Tindakan mitigasi yang benar saat gempa di dalam kelas adalah...", o: ["Berteriak dan berlari ke mana-mana", "Berlindung di bawah meja", "Menempel di jendela kaca", "Naik ke atas lemari"], a: 1, e: "Berlindung di bawah meja melindungi kepala dari benda yang jatuh." }
          ]
        },
        {
          id: "smp-ipa-11",
          title: "Bioteknologi pangan",
          grade: "Kelas 9",
          emoji: "🍞",
          xp: 20,
          pages: [
            { h: "Mikroba yang Bekerja untuk Kita", p: "Bioteknologi pangan memanfaatkan makhluk hidup kecil seperti ragi, bakteri, dan kapang untuk mengolah bahan makanan. Yoghurt dan keju dibuat bakteri Lactobacillus yang mengubah laktosa menjadi asam laktat sehingga susu mengental. Roti mengembang karena ragi Saccharomyces cerevisiae menghasilkan gas karbon dioksida saat memfermentasi gula. Proses yang memanfaatkan mikroba alami tanpa mengubah genetiknya disebut bioteknologi konvensional." },
            { h: "Dari Kedelai Jadi Tempe dan Tape", p: "Tempe lahir dari kapang Rhizopus oligosporus yang mengikat kedelai menjadi padatan putih berserat. Tape ketan dan tape singkong dibuat dengan ragi tapai yang mengubah pati menjadi alkohol dan asam organik sehingga rasanya manis-asam khas. Nata de coco berasal dari bakteri Acetobacter xylinum yang menghasilkan lapisan selulosa. Selain lezat, fermentasi memperpanjang daya tahan makanan dan menambah nilai gizi." },
            { h: "Higienis atau Gagal Fermentasi", p: "Keberhasilan fermentasi sangat bergantung pada kebersihan alat, bahan, dan suhu yang tepat. Jika kondisi tidak higienis, mikroba pembusuk ikut tumbuh dan membuat makanan berbau anyir atau berjamur salah warna. Industri modern memakai kultur murni dan bioreaktor agar hasilnya seragam dan aman, contohnya produksi insulin dalam tangki steril. Kamu bisa mencoba membuat yoghurt sendiri di rumah dengan susu dan sedikit yoghurt sebagai bibit." },
            { fun: "Tahukah kamu? Warna putih tempe berasal dari miselium kapang Rhizopus, dan aroma khasnya makin kuat saat fermentasi berjalan 24 sampai 48 jam pada suhu ruang." }
          ],
          key: "Bioteknologi pangan memakai mikroba seperti ragi, Lactobacillus, dan Rhizopus untuk fermentasi.",
          quiz: [
            { q: "Mikroba utama pembuat yoghurt adalah...", o: ["Lactobacillus", "Rhizopus", "Saccharomyces", "Acetobacter"], a: 0, e: "Bakteri Lactobacillus mengubah laktosa menjadi asam laktat sehingga susu mengental." },
            { q: "Gas yang membuat roti mengembang adalah...", o: ["Oksigen", "Nitrogen", "Karbon dioksida", "Hidrogen"], a: 2, e: "Ragi menghasilkan karbon dioksida yang tertahan adonan sehingga roti mengembang." },
            { q: "Kapang yang mengolah kedelai menjadi tempe adalah...", o: ["Lactobacillus bulgaricus", "Rhizopus oligosporus", "Escherichia coli", "Saccharomyces cerevisiae"], a: 1, e: "Rhizopus oligosporus membentuk miselium putih yang mengikat biji kedelai." },
            { q: "Manfaat fermentasi dalam pengolahan pangan adalah...", o: ["Membuat makanan cepat busuk", "Menghilangkan semua zat gizi", "Mengubah makanan menjadi logam", "Memperpanjang daya tahan dan menambah gizi"], a: 3, e: "Fermentasi mengawetkan sekaligus meningkatkan nilai gizi dan cita rasa." }
          ]
        }
      ]
    },
    {
      id: "smp-mat",
      name: "Menara Matematika",
      emoji: "🔢",
      color: "#F59E0B",
      desc: "Panjat seting tangga bilangan, aljabar, sampai peluang.",
      nodes: [
        {
          id: "smp-mat-01",
          title: "Bilangan bulat negatif",
          grade: "Kelas 7",
          emoji: "🌡️",
          xp: 20,
          pages: [
            { h: "Dunia di Bawah Nol", p: "Bilangan bulat terdiri atas bilangan positif, nol, dan bilangan negatif seperti -1, -2, dan -3. Pada garis bilangan, makin ke kanan makin besar, sehingga -2 lebih besar daripada -7. Bilangan negatif muncul dalam kehidupan nyata, seperti suhu puncak gunung yang mencapai -5 derajat Celsius atau kekurangan uang yang dicatat -10000. Memahami arah garis bilangan membuat perbandingan bilangan negatif jadi mudah." },
            { h: "Operasi Hitung Bilangan Bulat", p: "Penjumlahan bilangan berbeda tanda cukup dikurangkan lalu ikuti tanda bilangan yang lebih besar, misalnya -7 + 12 = 5. Pengurangan mengubah tanda bilangan yang dikurangkan, sehingga 15 - (-9) = 15 + 9 = 24. Perkalian dan pembagian bilangan berbeda tanda menghasilkan negatif, seperti (-8) x 3 = -24 dan (-20) : 4 = -5. Tanda sama-sama negatif justru menghasilkan positif, misalnya (-6) x (-5) = 30." },
            { h: "Latihan di Situasi Nyata", p: "Suhu di puncak gunung mula-mula -2 derajat, lalu turun 4 derajat setiap jam selama 3 jam, sehingga suhunya -2 - 12 = -14 derajat. Kamu menabung 5000 setiap hari tetapi jajan 2000, artinya tabunganmu bertambah 3000 per hari. Ketika naik lift ke basement, lantai -2 berarti dua tingkat di bawah permukaan. Latihan rutin dengan cerita semacam ini membuat hitungan tanda negatif terasa otomatis." },
            { fun: "Tahukah kamu? Titik daratan terendah di permukaan bumi adalah pantai Laut Mati, sekitar 430 meter di bawah permukaan laut, sering ditulis sebagai ketinggian -430 meter." }
          ],
          key: "Beda tanda dikali hasilnya negatif, sama tanda hasilnya positif; bandingkan lewat garis bilangan.",
          quiz: [
            { q: "Hasil dari (-7) + 12 adalah...", o: ["-5", "19", "-19", "5"], a: 3, e: "Beda tanda dikurang, ambil tanda yang lebih besar: 12 - 7 = 5." },
            { q: "Hasil dari 15 - (-9) adalah...", o: ["6", "24", "-6", "-24"], a: 1, e: "Mengurangi bilangan negatif sama dengan menambah: 15 + 9 = 24." },
            { q: "Hasil dari (-8) x 3 adalah...", o: ["-24", "24", "11", "-11"], a: 0, e: "Perkalian beda tanda menghasilkan negatif: 8 x 3 = 24 jadi hasilnya -24." },
            { q: "Suhu mula-mula -2 derajat, turun 4 derajat per jam selama 3 jam. Suhu akhirnya...", o: ["-10 derajat", "10 derajat", "-14 derajat", "14 derajat"], a: 2, e: "Turun total 12 derajat, jadi -2 - 12 = -14 derajat." }
          ]
        },
        {
          id: "smp-mat-02",
          title: "Aljabar & persamaan linear",
          grade: "Kelas 7",
          emoji: "✖️",
          xp: 20,
          pages: [
            { h: "Huruf yang Menyimpan Angka", p: "Aljabar memakai huruf untuk mewakili bilangan yang belum diketahui atau yang berubah-ubah. Bentuk 3x artinya 3 dikali x, dan 2x + 3x dapat digabung menjadi 5x karena suku sejenis. Ingat urutan operasi: tanda kurung paling utama, lali kali-bagi dikerjakan lebih dulu daripada tambah-kurang. Dengan aljabar, aturan umum bisa ditulis singkat, misalnya luas persegi panjang menjadi L = p x l." },
            { h: "Menyelesaikan Persamaan Linear", p: "Persamaan linear satu variabel adalah kalimat matematika dengan satu huruf pangkat satu, contohnya 3x + 5 = 20. Kaidahnya sederhana: apa pun yang dilakukan di ruas kiri harus dilakukan juga di ruas kanan agar seimbang. Kurangi kedua ruas dengan 5 menjadi 3x = 15, lalu bagi dengan 3 sehingga x = 5. Selalu periksa jawabanmu dengan menyubstitusikan kembali ke persamaan awal." },
            { h: "Aljabar Memecahkan Masalah", p: "Misalkan tiket bioskop berharga x dan kamu membayar 50000 untuk 3 tiket plus parkir 5000, maka 3x + 5000 = 50000 sehingga x = 15000. Contoh lain, umur kakak 6 tahun lebih tua dari adik, dan jumlah umur mereka 20 tahun, maka adik berumur 7 tahun. Menuliskan model matematika dari cerita adalah keterampilan inti pelajaran ini. Setelah terbiasa, soal cerita seolah berubah menjadi teka-teki seru yang siap dibedah." },
            { fun: "Tahukah kamu? Kata aljabar berasal dari buku Kitab al-Jabr karya ahli matematika Persia al-Khwarizmi pada abad ke-9, dan namanya juga menjadi asal kata algoritma." }
          ],
          key: "Persamaan linear: jaga keseimbangan kedua ruas sampai variabel sendirian.",
          quiz: [
            { q: "Nilai x dari 3x + 5 = 20 adalah...", o: ["15", "7", "5", "3"], a: 2, e: "3x = 15 lalu x = 5; cek: 3 x 5 + 5 = 20 benar." },
            { q: "Hasil penyederhanaan 4a - 7 + 2a adalah...", o: ["2a - 7", "6a + 7", "8a", "6a - 7"], a: 3, e: "Suku sejenis 4a + 2a = 6a, konstanta -7 tetap." },
            { q: "Jika 2(x + 4) = 18 maka nilai x adalah...", o: ["9", "5", "11", "7"], a: 1, e: "2x + 8 = 18 sehingga 2x = 10 dan x = 5." },
            { q: "Umur kakak 6 tahun lebih tua dari adik, jumlah umur mereka 20 tahun. Umur adik...", o: ["7 tahun", "13 tahun", "6 tahun", "14 tahun"], a: 0, e: "x + (x + 6) = 20, jadi 2x = 14 dan x = 7 tahun." }
          ]
        },
        {
          id: "smp-mat-03",
          title: "Rasio, proporsi & skala",
          grade: "Kelas 7",
          emoji: "⚖️",
          xp: 20,
          pages: [
            { h: "Membandingkan dengan Rasio", p: "Rasio membandingkan dua besaran, ditulis a:b atau a per b, contohnya campuran jus dengan perbandingan air 2:1. Bentuk paling sederhana diperoleh dengan membagi kedua bilangan dengan pembagi bersama, jadi 12:18 menjadi 2:3. Rasio juga dipakai untuk laju seperti kecepatan 60 km per jam yang berarti 60 km tiap 1 jam. Memahami satuan membuat perbandingan antarbesaran jadi adil dan bermakna." },
            { h: "Proporsi dan Perkalian Silang", p: "Dua rasio dikatakan sebanding jika hasil pembagiannya sama, misalnya 2:3 = 4:6. Dalam proporsi 2/3 = x/12, nilai x dicari dengan perkalian silang sehingga 3x = 24 dan x = 8. Contoh nyata: resep untuk 4 orang memakai 200 gram beras, maka untuk 10 orang dibutuhkan 500 gram. Proporsi sering dipakai dalam memasak, mengecat dinding, dan mengatur jadwal belajar." },
            { h: "Skala Peta dan Miniatur", p: "Skala membandingkan jarak pada gambar dengan jarak sesungguhnya, ditulis 1:n. Peta berskala 1:500000 dengan jarak peta 6 cm memiliki jarak sesungguhnya 6 x 500000 = 3000000 cm atau 30 km. Kalau jarak dua kota 120 km ingin digambar pada skala 1:2000000, jaraknya menjadi 6 cm. Skala membantu arsitek, pelaut, hingga pembuat maket rumah bekerja dengan tepat." },
            { fun: "Tahukah kamu? Patung miniatur di taman tema biasanya dibuat sekitar skala 1:25, sehingga gedung setinggi 50 meter hanya tampak 2 meter di maketnya." }
          ],
          key: "Proporsi = rasio yang sebanding; jarak sebenarnya = jarak peta x skala.",
          quiz: [
            { q: "Bentuk sederhana dari rasio 12:18 adalah...", o: ["2:3", "3:2", "6:9", "1:2"], a: 0, e: "Keduanya dibagi 6 sehingga 12:18 = 2:3." },
            { q: "Peta skala 1:500000, jarak peta 6 cm. Jarak sebenarnya...", o: ["3 km", "300 km", "60 km", "30 km"], a: 3, e: "6 x 500000 = 3000000 cm = 30 km." },
            { q: "Resep 4 orang butuh 200 gram gula. Untuk 10 orang dibutuhkan...", o: ["400 gram", "800 gram", "500 gram", "250 gram"], a: 2, e: "1 orang butuh 50 gram, maka 10 orang = 500 gram." },
            { q: "Jika 2/3 = x/12 maka nilai x adalah...", o: ["6", "8", "18", "9"], a: 1, e: "Perkalian silang: 3x = 24 sehingga x = 8." }
          ]
        },
        {
          id: "smp-mat-04",
          title: "Relasi & fungsi",
          grade: "Kelas 8",
          emoji: "🎯",
          xp: 20,
          pages: [
            { h: "Hubungan Itu Relasi", p: "Relasi menghubungkan anggota dua himpunan, contohnya himpunan siswa dengan himpunan nomor absennya. Relasi dapat digambarkan dengan diagram panah, himpunan pasangan berurutan, atau grafik kartesius. Daerah asal disebut domain dan daerah tujuan disebut kodomain, sementara anggota yang benar-benar terpetakan membentuk range. Contoh relasi sehari-hari adalah peta pelanggan ke meja kafe yang dipesan." },
            { h: "Fungsi: Relasi yang Disiplin", p: "Fungsi adalah relasi khusus di mana setiap anggota domain punya tepat satu pasangan di kodomain. Dilambangkan f(x) yang dibaca f dari x, misalnya f(x) = 2x + 3. Jika x = 4 maka f(4) = 2 x 4 + 3 = 11. Relasi siswa ke nomor absen adalah fungsi, tetapi relasi hewan ke jenis makanannya bukan fungsi jika satu hewan memakan banyak jenis." },
            { h: "Menggambar dan Membaca Grafik", p: "Grafik fungsi linear f(x) = 2x + 1 berupa garis lurus yang menanjak karena koefisien x positif. Fungsi kuadrat seperti f(x) = x^2 membentuk kurva parabola, mirip lintasan bola saat dilempar ke atas. Di kehidupan, harga taksi sebagai fungsi jarak atau biaya listrik sebagai fungsi pemakaian adalah contoh fungsi nyata. Dengan grafik, pola perubahan terlihat sekilas tanpa perlu menghitung satu per satu." },
            { fun: "Tahukah kamu? Mesin kasir bekerja seperti fungsi: satu daftar belanja dipetakan tepat ke satu nilai tagihan, tidak mungkin satu struk menghasilkan dua tagihan berbeda." }
          ],
          key: "Fungsi = relasi di mana tiap domain punya tepat satu pasangan; nilai f(x) disubstitusi.",
          quiz: [
            { q: "Jika f(x) = 2x + 3 maka f(4) = ...", o: ["8", "11", "24", "14"], a: 1, e: "Substitusi: 2 x 4 + 3 = 11." },
            { q: "Relasi yang BUKAN fungsi adalah...", o: ["Hewan ke jenis makanannya karena satu hewan makan banyak jenis", "Siswa ke nomor absen", "Bulan ke nomor urutnya", "NIM ke nama mahasiswa"], a: 0, e: "Fungsi menuntut tepat satu pasangan; satu hewan punya banyak jenis makanan sehingga gagal." },
            { q: "Domain dari fungsi dengan aturan x bilangan asli kurang dari 4 adalah...", o: ["0, 1, 2, 3", "1, 2, 3, 4", "Semua bilangan", "1, 2, 3"], a: 3, e: "Bilangan asli kurang dari 4 adalah 1, 2, dan 3." },
            { q: "Grafik fungsi f(x) = x^2 berbentuk...", o: ["Garis lurus", "Lingkaran", "Parabola", "Zig-zag"], a: 2, e: "Fungsi kuadrat membentuk kurva parabola seperti lintasan lemparan." }
          ]
        },
        {
          id: "smp-mat-05",
          title: "Teorema Pythagoras",
          grade: "Kelas 8",
          emoji: "📏",
          xp: 20,
          pages: [
            { h: "Kenalan dengan Pythagoras", p: "Pada segitiga siku-siku, sisi terpanjang di depan sudut siku-siku disebut hipotenusa. Teorema Pythagoras menyatakan bahwa kuadrat hipotenusa sama dengan jumlah kuadrat dua sisi lainnya. Rumusnya: a^2 + b^2 = c^2, dengan c adalah hipotenusa. Hanya berlaku untuk segitiga siku-siku, jadi cek dulu sudutnya." },
            { h: "Contoh Nyata", p: "Tangga bersandar ke tembok membentuk segitiga siku-siku. Jika tangga 5 m dan kakinya 3 m dari tembok, tinggi capaiannya: c^2 = 5^2 - 3^2 = 16, jadi tingginya 4 m. Trik cepatnya hafalkan tripel Pythagoras populer: (3,4,5), (6,8,10), (5,12,13)." },
            { h: "Menghitung Jarak Terpendek", p: "Petani ingin menyilang ladang persegi panjang 60 m x 80 m dari pojok ke pojok. Jalur diagonalnya: c^2 = 60^2 + 80^2 = 10000, jadi c = 100 m. Lebih hemat daripada jalan menyusuri tepi sepanjang 140 m. Inilah guna Pythagoras dalam navigasi." },
            { fun: "Tahukah kamu? Petak jalan kota Manhattan disusun rapi sehingga jarak terpendek bisa dihitung langsung dengan Pythagoras tanpa peta GPS." }
          ],
          key: "Segitiga siku-siku: c^2 = a^2 + b^2; hafalkan tripel (3,4,5) untuk hitung cepat.",
          quiz: [
            { q: "Segitiga siku-siku sisi 6 dan 8. Hipotenusanya?", o: ["10", "12", "14", "9"], a: 0, e: "6-8-10 adalah tripel Pythagoras: 36+64=100." },
            { q: "Hipotenusa 13, satu sisi 5. Sisi lainnya?", o: ["8", "9", "12", "18"], a: 2, e: "13^2 - 5^2 = 144, akarnya 12 (tripel 5-12-13)." },
            { q: "Teorema Pythagoras berlaku untuk...", o: ["Semua segitiga", "Segitiga siku-siku saja", "Segitiga sama sisi saja", "Semua bangun datar"], a: 1, e: "Syarat mutlak ada sudut siku-siku 90 derajat." },
            { q: "Persegi sisi 9 cm. Diagonalnya?", o: ["9 akar 2 cm", "18 cm", "81 cm", "12 cm"], a: 0, e: "Diagonal persegi membentuk siku-siku: d^2 = 9^2+9^2 = 162 = (9akar2)^2." }
          ]
        },
        {
          id: "smp-mat-06",
          title: "Lingkaran: keliling & luas",
          grade: "Kelas 8",
          emoji: "⭕",
          xp: 20,
          pages: [
            { h: "Keliling Lingkaran", p: "Lingkaran adalah kumpulan titik yang berjarak sama dari titik pusat, dan jarak itu disebut jari-jari r. Keliling lingkaran dihitung dengan rumus K = 2 x pi x r atau K = pi x d jika yang diketahui diameter. Nilai pi sekitar 3,14 atau 22/7; pakai 22/7 saat jari-jari kelipatan 7 agar hitungan rapi. Contohnya lingkaran r = 7 cm punya keliling 2 x 22/7 x 7 = 44 cm." },
            { h: "Luas Lingkaran", p: "Luas lingkaran dihitung dengan rumus L = pi x r^2, artinya pi dikali jari-jari pangkat dua. Lingkaran berjari-jari 10 cm memiliki luas 3,14 x 100 = 314 cm persegi. Hati-hati, banyak soal memberi diameter sehingga kamu harus membagi dua dulu sebelum dikuadratkan. Biasakan menulis satuan luas dengan benar, misalnya cm persegi, agar jawaban tidak membingungkan." },
            { h: "Juring dan Aplikasinya", p: "Juring adalah irisan lingkaran seperti potongan pizza, dan luasnya sebanding dengan sudut pusatnya. Luas juring = (sudut pusat / 360) x pi x r^2, sehingga juring 90 derajat dari lingkaran r = 14 cm luasnya 154 cm persegi. Konsep ini dipakai menghitung luas kipas, lahan irigasi berbentuk lingkaran, sampai jarak tempuh roda yaitu keliling x banyak putaran. Roda mobil berdiameter 70 cm berputar sekali menempuh sekitar 2,2 meter." },
            { fun: "Tahukah kamu? Odometer sepeda menghitung jarak dengan mengalikan keliling roda dengan jumlah putarannya, sehingga ukuran ban yang salah membuat catatan jarak ikut meleset." }
          ],
          key: "Keliling K = 2 pi r; luas L = pi r^2; luas juring sebanding sudut pusatnya.",
          quiz: [
            { q: "Keliling lingkaran berjari-jari 7 cm adalah...", o: ["154 cm", "22 cm", "88 cm", "44 cm"], a: 3, e: "K = 2 x 22/7 x 7 = 44 cm." },
            { q: "Luas lingkaran berjari-jari 10 cm adalah...", o: ["62,8 cm persegi", "100 cm persegi", "314 cm persegi", "157 cm persegi"], a: 2, e: "L = 3,14 x 10^2 = 3,14 x 100 = 314 cm persegi." },
            { q: "Diameter roda 70 cm, kelilingnya sekitar...", o: ["2,2 m", "1,1 m", "4,4 m", "220 m"], a: 0, e: "K = 3,14 x 70 = 219,8 cm, sekitar 2,2 meter." },
            { q: "Luas juring 90 derajat dari lingkaran r = 14 cm adalah...", o: ["616 cm persegi", "154 cm persegi", "77 cm persegi", "44 cm persegi"], a: 1, e: "90/360 = 1/4, jadi L = 1/4 x 22/7 x 196 = 154 cm persegi." }
          ]
        },
        {
          id: "smp-mat-07",
          title: "Pola & barisan bilangan",
          grade: "Kelas 9",
          emoji: "➡️",
          xp: 20,
          pages: [
            { h: "Membaca Pola Bilangan", p: "Barisan adalah susunan bilangan yang mengikuti aturan tertentu, seperti 3, 7, 11, 15 yang selalu bertambah 4. Penambah tetap seperti itu menandai barisan aritmetika dengan beda d = 4. Pola juga bisa berupa perkalian seperti 2, 6, 18, 54 yang dikali 3 setiap langkah, disebut barisan geometri. Melatih mata melihat pola membantumu menebak bilangan berikutnya dengan cepat." },
            { h: "Rumus Suku ke-n", p: "Suku ke-n barisan aritmetika dihitung dengan Un = a + (n - 1) d. Untuk barisan 3, 7, 11, 15 diperoleh Un = 3 + (n - 1) 4 = 4n - 1, sehingga suku ke-20 adalah 4 x 20 - 1 = 79. Barisan geometri memakai rumus Un = a x r^(n-1), jadi barisan 2, 6, 18 dengan r = 3 memiliki suku ke-5 = 2 x 3^4 = 162. Dengan rumus, kamu tidak perlu menulis seluruh barisan untuk mencari suku yang jauh." },
            { h: "Pola di Sekitar Kita", p: "Pola bilangan muncul di banyak tempat, seperti kursi bioskop yang bertambah 2 tiap baris atau pendapatan penjual yang naik teratur. Bilangan kuadrat 1, 4, 9, 16, 25 memetakan banyak ubin untuk membentuk persegi makin besar. Pola bilangan juga dipakai merancang permainan, komposisi musik, sampai jadwal serka tugas berulang. Terbiasa melihat pola membuatmu tanggap terhadap angka dalam kehidupan sehari-hari." },
            { fun: "Tahukah kamu? Bilangan segitiga 1, 3, 6, 10 muncul pada susunan bola biliar: baris keempat berisi 10 bola karena 1 + 2 + 3 + 4 = 10." }
          ],
          key: "Aritmetika Un = a + (n-1)d; geometri Un = a x r^(n-1).",
          quiz: [
            { q: "Suku ke-20 dari barisan 3, 7, 11, 15 adalah...", o: ["80", "79", "83", "76"], a: 1, e: "Un = 4n - 1, jadi U20 = 4 x 20 - 1 = 79." },
            { q: "Barisan geometri 2, 6, 18, ... Suku ke-5 adalah...", o: ["54", "486", "144", "162"], a: 3, e: "r = 3, U5 = 2 x 3^4 = 2 x 81 = 162." },
            { q: "Bilangan berikutnya dari 1, 4, 9, 16, 25 adalah...", o: ["36", "30", "25", "49"], a: 0, e: "Pola bilangan kuadrat: 6^2 = 36." },
            { q: "Kursi baris pertama 12, tiap baris berikutnya bertambah 3. Banyak kursi baris ke-10...", o: ["42", "30", "39", "36"], a: 2, e: "U10 = 12 + 9 x 3 = 39." }
          ]
        },
        {
          id: "smp-mat-08",
          title: "Statistika: mean, median, modus",
          grade: "Kelas 9",
          emoji: "📊",
          xp: 20,
          pages: [
            { h: "Merangkum Data dengan Satu Angka", p: "Statistika membantu meringkas banyak data menjadi informasi yang mudah dibaca. Mean atau rata-rata diperoleh dengan menjumlahkan seluruh data lalu membagi banyaknya data. Median adalah nilai tengah setelah data diurutkan, dan modus adalah nilai yang paling sering muncul. Ketiganya disebut ukuran pemusatan data dan sering muncul di rapor, olahraga, dan berita." },
            { h: "Menghitung Ketiganya", p: "Data nilai 7, 8, 8, 10, 12 memiliki mean 9 karena jumlahnya 45 dibagi 5. Nilai tengahnya 8, jadi mediannya 8, dan yang paling sering muncul adalah 8 sehingga modusnya 8. Jika jumlah datanya genap, median adalah rata-rata dua nilai tengah. Memilih ukuran yang tepat penting: gaji rata-rata bisa tertipu oleh satu orang super kaya, sementara median lebih mewakili." },
            { h: "Data dalam Kehidupan", p: "Rata-rata suhu harian, statistik gol sepak bola, dan persentase pengguna aplikasi adalah contoh statistika sehari-hari. Diagram batang dan lingkaran membantu melihat perbandingan dengan sekali pandang. Awas data yang disajikan sebagian saja karena bisa menyesatkan kesimpulan. Sebagai konsumen informasi yang cerdas, selalu tanyakan dari mana data itu berasal dan bagaimana dihitung." },
            { fun: "Tahukah kamu? Kata modus berasal dari bahasa Prancis mode yang berarti yang paling populer, persis seperti mode busana yang paling banyak dipakai orang." }
          ],
          key: "Mean = jumlah data dibagi banyak data; median = nilai tengah; modus = paling sering muncul.",
          quiz: [
            { q: "Mean dari data 6, 7, 8, 9, 10 adalah...", o: ["7,5", "9", "8", "10"], a: 2, e: "Jumlahnya 40 dibagi 5 = 8." },
            { q: "Median dari data 3, 5, 7, 9, 11 adalah...", o: ["7", "5", "9", "8"], a: 0, e: "Data sudah terurut, nilai tengahnya 7." },
            { q: "Modus dari data 2, 3, 3, 4, 5, 3, 7 adalah...", o: ["2", "4", "5", "3"], a: 3, e: "Angka 3 muncul paling sering, yaitu tiga kali." },
            { q: "Median dari data 4, 8, 6, 10 adalah...", o: ["6", "7", "8", "9"], a: 1, e: "Urutkan: 4, 6, 8, 10; median = (6 + 8) / 2 = 7." }
          ]
        },
        {
          id: "smp-mat-09",
          title: "Peluang kejadian",
          grade: "Kelas 9",
          emoji: "🎲",
          xp: 20,
          pages: [
            { h: "Mengukur Kemungkinan", p: "Peluang mengukur besar kemungkinan suatu kejadian terjadi dengan rumus P(A) = banyak kejadian yang diharapkan dibagi banyak seluruh kemungkinan. Nilainya selalu di antara 0 dan 1; peluang 0 berarti mustahil dan peluang 1 berarti pasti. Melempar satu dadu memiliki 6 kemungkinan sama besar, sehingga peluang muncul angka 4 adalah 1/6. Konsep ini dipakai meramal cuaca, menilai risiko, dan merancang permainan." },
            { h: "Latihan dengan Dadu dan Koin", p: "Peluang muncul angka lebih besar dari 4 pada satu dadu adalah 2/6 atau 1/3 karena hanya angka 5 dan 6 yang memenuhi. Dua koin dilempar bersamaan menghasilkan empat kemungkinan sama besar, sehingga peluang muncul dua angka adalah 1/4. Peluang tidak muncul angka 6 pada satu lemparan adalah 5/6, disebut peluang kejadian komplemen. Menghitung komplemen sering lebih cepat daripada menghitung langsung." },
            { h: "Peluang dalam Pilihan Hidup", p: "Ramalan cuaca menyatakan peluang hujan 80 persen artinya dari 100 hari serupa, sekitar 80 hari hujan. Peluang menang undian sangat kecil, jadi pahami bahwa membeli banyak tiket tetap bukan jaminan menang. Dalam olahraga, pelatih menilai peluang strategi lewat data tendangan dan pertandingan lampau. Berpikir probabilistik membuatmu tidak mudah percaya klaim keberuntungan tanpa data." },
            { fun: "Tahukah kamu? Permainan dadu sudah ada lebih dari 5000 tahun, jauh sebelum matematikawan merumuskan teori peluang pada abad ke-17 lewat korespondensi tentang permainan judi." }
          ],
          key: "Peluang = kejadian yang diharapkan / seluruh kemungkinan; nilainya antara 0 dan 1.",
          quiz: [
            { q: "Peluang muncul dadu lebih besar dari 4 adalah...", o: ["1/3", "1/6", "1/2", "2/3"], a: 0, e: "Hanya 5 dan 6 yang memenuhi, jadi 2/6 = 1/3." },
            { q: "Peluang muncul dua angka saat melempar dua koin adalah...", o: ["1/2", "1/3", "1/4", "3/4"], a: 2, e: "Empat kemungkinan sama besar, hanya satu yang dua-duanya angka." },
            { q: "Peluang TIDAK muncul angka 6 pada satu lemparan dadu adalah...", o: ["1/6", "5/6", "1/2", "4/6"], a: 1, e: "Komplemen dari 1/6 adalah 1 - 1/6 = 5/6." },
            { q: "Satu kartu diambil dari 52 kartu bridge. Peluang terambil As adalah...", o: ["1/4", "1/52", "4/13", "1/13"], a: 3, e: "Ada 4 As dari 52 kartu, jadi 4/52 = 1/13." }
          ]
        }
      ]
    },
    {
      id: "smp-ips",
      name: "Balai IPS",
      emoji: "🌏",
      color: "#0EA5E9",
      desc: "Jelajah masyarakat, sejarah, ekonomi, dan peta dunia.",
      nodes: [
        {
          id: "smp-ips-01",
          title: "Interaksi sosial & kebutuhan",
          grade: "Kelas 7",
          emoji: "🤝",
          xp: 20,
          pages: [
            { h: "Kontak Sosial dan Komunikasi", p: "Interaksi sosial adalah hubungan antarindividu atau kelompok yang saling mempengaruhi, dan pilar utamanya adalah kontak sosial serta komunikasi. Kontak bisa langsung seperti berjabat tangan atau lewat media seperti pesan di ponsel. Komunikasi memerlukan pengirim, pesan, saluran, dan penerima yang menafsirkan maksud. Interaksi berjalan sehat bila kedua pihak sama-sama terbuka dan saling menghargai." },
            { h: "Bentuk-Bentuk Interaksi", p: "Interaksi asosiatif mempersatukan orang, contohnya kerja kelompok, kerja sama tani, dan akomodasi saat menyelesaikan perselisihan. Interaksi disosiatif justru memisahkan, seperti persaingan antarkelas dan pertengkaran. Persaingan yang sportif membuat kita bertumbuh, sedangkan permusuhan merusak lingkungan sosial. Menyadari bentuk interaksimu membuatmu memilih jalan damai ketika konflik datang." },
            { h: "Kebutuhan Manusia", p: "Kebutuhan manusia terbagi primer seperti makanan dan pakaian, sekunder seperti sepeda untuk sekolah, dan tersier seperti gadget mahal untuk hobi. Faktor yang mempengaruhi kebutuhan antara lain lingkungan tempat tinggal, agama, usia, dan status sosial. Kebutuhan bersifat tak terbatas sementara alat pemuas terbatas, itulah kelangkaan yang mendorong kegiatan ekonomi. Belajar menyusun prioritas kebutuhan membuat belanja keluarga lebih bijak." },
            { fun: "Tahukah kamu? Saat kamu menyapa teman lewat pesan singkat, kamu tetap sedang berinteraksi sosial karena ada kontak dan komunikasi meski tidak bertatap muka." }
          ],
          key: "Interaksi sosial = kontak + komunikasi; kebutuhan primer, sekunder, tersier mendorong ekonomi.",
          quiz: [
            { q: "Dua pilar utama terjadinya interaksi sosial adalah...", o: ["Uang dan kekuasaan", "Hobi dan kesenangan", "Jarak dan waktu", "Kontak sosial dan komunikasi"], a: 3, e: "Tanpa kontak dan komunikasi, interaksi sosial tidak dapat berlangsung." },
            { q: "Kerja sama kelompok untuk tugas sekolah termasuk interaksi...", o: ["Disosiatif", "Asosiatif", "Kontravensi", "Individu"], a: 1, e: "Interaksi asosiatif mengarah pada kerja sama dan persatuan." },
            { q: "Kebutuhan yang wajib dipenuhi agar manusia tetap hidup sehat adalah...", o: ["Kebutuhan primer", "Kebutuhan tersier", "Kebutuhan prestise", "Kebutuhan gaya"], a: 0, e: "Kebutuhan primer seperti pangan dan papan mutlak untuk hidup sehat." },
            { q: "Contoh interaksi disosiatif adalah...", o: ["Kerja bakti", "Musyawarah kelas", "Persaingan antarkelas", "Tolong-menolong"], a: 2, e: "Persaingan termasuk disosiatif karena memisahkan pihak-pihak yang bersaing." }
          ]
        },
        {
          id: "smp-ips-02",
          title: "Membaca peta & skala",
          grade: "Kelas 7",
          emoji: "🗺️",
          xp: 20,
          pages: [
            { h: "Peta dan Unsur-Unsurnya", p: "Peta adalah gambaran permukaan bumi pada bidang datar dengan skala tertentu. Unsur peta meliputi judul, skala, tanda orientasi arah, simbol legenda, serta inset. Judul memberi tahu wilayah apa yang digambar, sementara legenda menjelaskan arti setiap simbol dan warna. Membaca peta adalah keterampilan navigasi dasar yang berguna saat perjalanan dan berkemah." },
            { h: "Skala dan Jenisnya", p: "Skala menunjukkan perbandingan jarak peta dengan jarak sesungguhnya, misalnya 1:250000 artinya 1 cm peta mewakili 2,5 km di lapangan. Ada skala angka yang tertulis perbandingan, dan skala garis yang tampak seperti penggaris berpetak. Peta juga punya skala untuk menghitung luas wilayah yang lebih besar. Peta berskala 1:1000 lebih rinci daripada 1:100000 karena penyebutnya lebih kecil." },
            { h: "Arah, Lintang, dan Bujur", p: "Tanda orientasi menunjukkan arah utara, biasanya ke atas peta, lalu timur di kanan, selatan di bawah, dan barat di kiri. Garis lintang dan bujur membentuk jaring koordinat yang bisa menentukan lokasi tepat, seperti alamat rumah di bumi. Peta tematik menampilkan tema khusus seperti sebaran gunung api atau kepadatan penduduk. Dengan memadukan skala, arah, dan koordinat, kamu bisa merencanakan rute perjalanan yang efisien." },
            { fun: "Tahukah kamu? Garis khatulistiwa melewati Provinsi Riau di Indonesia, dan titik nol lintangnya ditandai monumen tempat populer berfoto dengan satu kaki di belahan utara dan satu kaki di belahan selatan bumi." }
          ],
          key: "Peta = gambaran bumi berskala; skala 1:250000 berarti 1 cm mewakili 2,5 km.",
          quiz: [
            { q: "Peta skala 1:250000. Jarak peta 4 cm mewakili jarak sebenarnya...", o: ["1 km", "25 km", "10 km", "100 km"], a: 2, e: "4 x 250000 = 1000000 cm = 10 km." },
            { q: "Bagian peta yang menjelaskan arti simbol dan warna adalah...", o: ["Inset", "Judul", "Orientasi", "Legenda"], a: 3, e: "Legenda atau keterangan berisi panduan membaca simbol peta." },
            { q: "Skala yang lebih rinci adalah...", o: ["1:100000", "1:1000", "1:1000000", "1:5000000"], a: 1, e: "Semakin kecil penyebut skala, semakin rinci gambarannya." },
            { q: "Titik nol garis lintang disebut...", o: ["Khatulistiwa", "Meridian", "Zona waktu", "Episentrum"], a: 0, e: "Khatulistiwa adalah garis lintang 0 derajat yang membagi belahan utara dan selatan." }
          ]
        },
        {
          id: "smp-ips-03",
          title: "Kerajaan Nusantara: Sriwijaya & Majapahit",
          grade: "Kelas 8",
          emoji: "🏛️",
          xp: 20,
          pages: [
            { h: "Sriwijaya Sang Kuasa Laut", p: "Sriwijaya berdiri sekitar abad ke-7 di Palembang dan menjadi kerajaan bahari yang menguasai Selat Malaka. Posisi di jalur rempah antara India dan Tiongkok membuat pelabuhannya ramai dan cukai melimpah. Prasasti Kedukan Bukit dan Talang Tuo menjadi bukti kejayaannya, ditulis dalam bahasa Melayu Kuno. Sriwijaya juga pusat pendidikan agama Buddha yang dikunjungi pelajar dari luar negeri." },
            { h: "Majapahit dan Sumpah Palapa", p: "Majapahit mencapai masa keemasan pada masa Hayam Wuruk dengan Mahapatih Gajah Mada, sekitar abad ke-14. Sumpah Palapa mencatat ambisi mempersatukan Nusantara di bawah satu kekuasaan. Ibu kota Trowulan berkembang dengan sistem irigasi, pelabuhan, dan perdagangan rempah yang menjulang. Kitab Negarakertagama menyebut wilayah kekuasaan yang sangat luas, meski para ahli masih memperdebatkan tingkat kendalinya." },
            { h: "Warisan yang Terus Hidup", p: "Kedua kerajaan meninggalkan warisan yang masih terasa: bahasa Melayu yang menjadi cikal bakal bahasa Indonesia, jalur dagang, dan gagasan persatuan Nusantara. Candi Muara Takus dan Candi Brahu mengingatkan pada arsitektur masa itu. Kisah keduanya mengajarkan bahwa kekuatan negara lahir dari posisi strategis, pemerintahan yang adil, dan pengendalian jalur dagang. Mempelajari sejarah ini membuatmu memahami akar identitas bangsa." },
            { fun: "Tahukah kamu? Nama Majapahit diambil dari buah maja yang rasanya pahit, sementara pelaut Arab menyebut Sriwijaya sebagai Zabag, kerajaan kaya dalam kisah Sinbad." }
          ],
          key: "Sriwijaya kerajaan bahari Selat Malaka; Majapahit keemasan masa Hayam Wuruk dan Gajah Mada.",
          quiz: [
            { q: "Kerajaan Sriwijaya berpusat di daerah yang sekarang menjadi...", o: ["Palembang", "Mojokerto", "Yogyakarta", "Kutai"], a: 0, e: "Sriwijaya berpusat di Palembang, Sumatra Selatan, menguasai Selat Malaka." },
            { q: "Mahapatih Majapahit yang menyumpah Palapa adalah...", o: ["Hayam Wuruk", "Raden Wijaya", "Ken Arok", "Gajah Mada"], a: 3, e: "Gajah Mada berambisi menyatukan Nusantara melalui Sumpah Palapa." },
            { q: "Bukti tertulis kejayaan Sriwijaya antara lain...", o: ["Candi Borobudur", "Kitab Sutasoma", "Prasasti Kedukan Bukit", "UUD 1945"], a: 2, e: "Prasasti Kedukan Bukit dan Talang Tuo mencatat sejarah Sriwijaya." },
            { q: "Kekayaan Sriwijaya utamanya berasal dari...", o: ["Pertambangan emas", "Cukai jalur perdagangan laut", "Pertanian padi sawah", "Pariwisata"], a: 1, e: "Posisi Selat Malaka membuat kapal dagang harus singgah dan membayar cukai." }
          ]
        },
        {
          id: "smp-ips-04",
          title: "Kedatangan bangsa Eropa & VOC",
          grade: "Kelas 8",
          emoji: "⛵",
          xp: 20,
          pages: [
            { h: "Perebutan Rempah", p: "Sejak zaman dahulu, rempah Nusantara seperti cengkih dan pala laris di pasar Eropa dengan harga setara emas. Jalur rempah darat terhambat perang, sehingga bangsa Eropa berlomba mencari jalur laut langsung ke Asia. Portugis mencapai Maluku lewat Tanjung Harapan pada awal abad ke-16, disusul Spanyol, Belanda, dan Inggris. Motif kedatangan mereka diringkas menjadi 3G, yaitu Gold, Gospel, dan Glory." },
            { h: "VOC: Perusahaan yang Berkuasa", p: "Belanda mendirikan VOC tahun 1602, perusahaan dagang swasta pertama yang diizinkan mencetak uang, memelihara tentara, dan menyatakan perang. Monopoli rempah ditegakkan dengan membumihanguskan tanaman di luar kawasan tertentu dan menghukum petani yang berdagang sendiri. Kantor pusat VOC di Batavia menjadi cikal bakal kota Jakarta. Kekuasaannya merentang dari pengaturan harga sampai campur tangan politik kerajaan lokal." },
            { h: "Dampak dan Akhir Kisah", p: "VOC bangkrut tahun 1799 karena korupsi, beban perang, dan monopoli yang menekan petani. Kekuasaan lalu dialihkan ke pemerintah Belanda dan menjadi awal penjajahan panjang di Indonesia. Dampaknya masih terasa: benteng-benteng tua, sistem kerja paksa, hingga perbatasan administratif warisan kolonial. Mempelajari kisah ini menumbuhkan sikap berani melawan monopoli dan menilai penjajahan dengan mata sejarah." },
            { fun: "Tahukah kamu? VOC pernah menjadi perusahaan paling bernilai di dunia dengan modal setara triliunan rupiah hari ini, tetapi tumbang karena pengelolaan yang korup dan kejam." }
          ],
          key: "Motif Eropa 3G; VOC berdiri 1602 dengan hak monopoli dan tumbang 1799.",
          quiz: [
            { q: "Motif kedatangan bangsa Eropa ke Nusantara disingkat 3G, yaitu...", o: ["Gold, Gas, Glory", "Gold, Gospel, Glory", "Gula, Gospel, Grain", "Gold, Grafik, Glory"], a: 1, e: "3G = Gold (kekayaan), Gospel (agama), dan Glory (kejayaan)." },
            { q: "VOC berdiri pada tahun...", o: ["1602", "1596", "1799", "1642"], a: 0, e: "VOC dibentuk Belanda tahun 1602 dengan hak monopoli dagang rempah." },
            { q: "Kantor pusat VOC di Nusantara berada di...", o: ["Malaka", "Ambon", "Banda", "Batavia"], a: 3, e: "Batavia, kini Jakarta, menjadi pusat VOC sejak 1619." },
            { q: "Penyebab utama VOC bangkrut adalah...", o: ["Hujan deras", "Kehabisan rempah di dunia", "Korupsi dan beban perang", "Serangan Pangeran Diponegoro"], a: 2, e: "Korupsi pejabat dan biaya perang melampaui pendapatan monopoli." }
          ]
        },
        {
          id: "smp-ips-05",
          title: "Perdagangan antarnegara & ASEAN",
          grade: "Kelas 8",
          emoji: "🚢",
          xp: 20,
          pages: [
            { h: "Mengapa Negara Berdagang", p: "Tidak ada negara yang mampu memproduksi semua barang yang dibutuhkan warganya, sehingga perdagangan internasional terjadi. Ekspor adalah penjualan barang ke luar negeri, sedangkan impor adalah pembelian dari luar negeri. Indonesia mengekspor produk unggulan seperti minyak sawit, batu bara, dan nikel, sementara mengimpor mesin serta gandum. Perbedaan sumber daya, teknologi, dan iklim membuat saling ketergantungan antarnegara tak terhindarkan." },
            { h: "Neraca Perdagangan", p: "Neraca perdagangan mencatat nilai ekspor dibanding impor selama satu periode. Jika ekspor lebih besar dari impor, negara mengalami surplus dan devisa bertambah, sebaliknya disebut defisit. Nilai tukar rupiah terhadap dolar ikut mempengaruhi daya beli barang impor. Memahami neraca membuatmu membaca berita ekonomi dengan lebih kritis, termasuk alasan harga barang naik-turun." },
            { h: "ASEAN Rumpun Kerja Sama", p: "ASEAN dibentuk tanggal 8 Agustus 1967 di Bangkok melalui Deklarasi Bangkok, dan Indonesia menjadi salah satu dari lima pendiri bersama Malaysia, Singapura, Filipina, serta Thailand. Kini anggotanya sepuluh negara Asia Tenggara yang bekerja sama di bidang ekonomi, sosial, budaya, dan keamanan. Sejumlah produk kini bebas bea masuk dalam kawasan melalui masyarakat ekonomi ASEAN. Kerja sama ini membuat wilayah kita lebih damai dan kompetitif di pasar dunia." },
            { fun: "Tahukah kamu? Bendera ASEAN berwarna biru dengan sepuluh padi teratai melingkar, mewakili sepuluh negara anggota yang terikat dalam satu rumpun kerja sama." }
          ],
          key: "Ekspor menjual keluar, impor membeli dari luar; ASEAN berdiri 1967 untuk kerja sama kawasan.",
          quiz: [
            { q: "Penjualan barang Indonesia ke luar negeri disebut...", o: ["Impor", "Devisa", "Tarif", "Ekspor"], a: 3, e: "Ekspor adalah menjual barang atau jasa ke negara lain." },
            { q: "ASEAN dibentuk pada tanggal...", o: ["17 Agustus 1945", "8 Agustus 1976", "8 Agustus 1967", "1 Juni 1967"], a: 2, e: "Deklarasi Bangkok menandai berdirinya ASEAN pada 8 Agustus 1967." },
            { q: "Negara yang BUKAN anggota pendiri ASEAN adalah...", o: ["Jepang", "Indonesia", "Malaysia", "Thailand"], a: 0, e: "Jepang berada di Asia Timur, bukan Asia Tenggara." },
            { q: "Indonesia disebut surplus jika...", o: ["Nilai impor lebih besar dari ekspor", "Nilai ekspor lebih besar dari impor", "Tidak berdagang dengan siapa pun", "Cukai dihapus"], a: 1, e: "Surplus terjadi saat ekspor melebihi impor sehingga devisa bertambah." }
          ]
        },
        {
          id: "smp-ips-06",
          title: "Globalisasi & masyarakat digital",
          grade: "Kelas 9",
          emoji: "📱",
          xp: 20,
          pages: [
            { h: "Dunia Tanpa Batas", p: "Globalisasi adalah semakin eratnya hubungan antarnegara dalam bidang ekonomi, budaya, dan teknologi sehingga dunia terasa seperti satu pasar. Contohnya musik Korea digemari remaja Indonesia, sementara batik kita dipakai di luar negeri. Pendorongnya adalah kemajuan transportasi, internet, dan perdagangan bebas. Globalisasi membawa peluang sekaligus tantangan bagi masyarakat lokal." },
            { h: "Hidup di Masyarakat Digital", p: "Masyarakat digital menggunakan teknologi untuk belajar, bekerja, belanja, dan bersosialisasi, misalnya kelas daring dan dompet elektronik. Belajar kini bisa dari mana saja lewat video pembelajaran dan laboratorium maya seperti yang sedang kamu pakai. Namun kecanduan layar, berita bohong, dan pembelian impulsif jadi risiko yang perlu dikelola. Keseimbangan waktu layar dan kegiatan luar ruangan menjaga tubuh serta otak tetap segar." },
            { h: "Cerdas Tapi Tetap Lokal", p: "Globalisasi bisa mengikis kearifan lokal jika generasi muda lalai menjaga bahasa, kesenian, dan tradisinya. Sikap bijak adalah selektif: ambil teknologi dan ilmu yang memajukan, pertahankan budaya yang menjadi identitas. Petani kini memakai pasar daring, pengrajin menjual karya lewat media sosial, dan musisi daerah berkarya ke panggung global. Dengan begitu, masyarakat digital kita tumbuh tanpa kehilangan jati diri." },
            { fun: "Tahukah kamu? Batik asal Jawa telah diakui UNESCO sebagai Warisan Kemanusiaan pada 2009, dan tanggal 2 Oktober diperingati sebagai Hari Batik Dunia." }
          ],
          key: "Globalisasi menyatukan pasar dunia; sikap bijak = selektif dan tetap cinta kearifan lokal.",
          quiz: [
            { q: "Globalisasi ditandai oleh...", o: ["Menutup semua pintu perdagangan", "Makin eratnya keterhubungan antarnegara", "Menghapus budaya lokal sepenuhnya", "Larangan memakai internet"], a: 1, e: "Globalisasi membuat ekonomi, budaya, dan teknologi saling terhubung lintas negara." },
            { q: "Contoh pemanfaatan digital dalam belajar adalah...", o: ["Menulis di batu", "Menunggu surat kabar mingguan", "Belanja di pasar tradisional", "Kelas daring dan lab maya"], a: 3, e: "Teknologi memungkinkan belajar dari mana saja dan kapan saja." },
            { q: "Sikap selektif menghadapi globalisasi berarti...", o: ["Menerima yang memajukan, menjaga identitas lokal", "Menerima semua tanpa berpikir", "Menolak semua teknologi", "Menghapus adat istiadat"], a: 0, e: "Selektif berarti menyaring sesuatu yang masuk dengan bijak." },
            { q: "Risiko masyarakat digital yang perlu diwaspadai adalah...", o: ["Membaca lebih banyak buku", "Belanja di toko fisik", "Berita bohong dan kecanduan layar", "Bermain musik tradisional"], a: 2, e: "Media sosial mempercepat penyebaran hoaks dan perilaku adiktif." }
          ]
        },
        {
          id: "smp-ips-07",
          title: "Negara maju & negara berkembang",
          grade: "Kelas 9",
          emoji: "🌐",
          xp: 20,
          pages: [
            { h: "Membedakan Dua Dunia", p: "Negara maju dicirikan pendapatan per kapita tinggi, industri tangguh, dan layanan pendidikan serta kesehatan yang merata, contohnya Jepang, Jerman, dan Singapura. Negara berkembang masih berfokus pada pertanian dan industri sederhana dengan sebaran kesejahteraan belum merata. Pembagian ini bukan tentang hebat atau tidak, melainkan tahap pembangunan yang berbeda. Beberapa negara seperti Korea Selatan berhasil berubah dari miskin menjadi maju dalam satu generasi." },
            { h: "Indikator Pembangunan", p: "Untuk mengukur kemajuan, para ahli memakai indikator seperti PDB per kapita, tingkat melek huruf, harapan hidup, dan Indeks Pembangunan Manusia. IPM menggabungkan umur sehat, pendidikan, dan standar hidup layak dalam satu angka antara 0 sampai 1. Angka IPM tinggi menandakan warga sehat, terdidik, dan berpenghasilan memadai. Data ini membantu pemerintah memutuskan program mana yang perlu didahulukan." },
            { h: "Peran Kita Sebagai Generasi", p: "Indonesia termasuk negara berkembang dengan bonus demografi berupa jumlah remaja yang sangat besar. Bonus ini jadi keuntungan jika generasi muda sehat, terdidik, dan terampil, tetapi bisa menjadi beban jika tidak. Belajar sungguh-sungguh, menjaga kesehatan, dan menghormati aturan adalah cara nyata membangun negeri. Negara maju tidak lahir dari keajaiban, melainkan dari jutaan orang kecil yang mengerjakan tugasnya dengan baik setiap hari." },
            { fun: "Tahukah kamu? Pada tahun 1960 pendapatan Korea Selatan bahkan lebih rendah daripada Ghana, tetapi kini menjadi negara maju berkat investasi besar dalam pendidikan dan teknologi." }
          ],
          key: "Indikator negara maju: PDB per kapita, IPM, melek huruf, dan harapan hidup yang tinggi.",
          quiz: [
            { q: "Indikator yang menggabungkan kesehatan, pendidikan, dan standar hidup adalah...", o: ["PDB total", "Neraca perdagangan", "IPM", "Pajak"], a: 2, e: "Indeks Pembangunan Manusia menilai kualitas hidup warga secara menyeluruh." },
            { q: "Berikut yang termasuk negara maju adalah...", o: ["Jepang", "Indonesia", "Nepal", "Myanmar"], a: 0, e: "Jepang memiliki pendapatan per kapita tinggi dan industri canggih." },
            { q: "Bonus demografi bermakna...", o: ["Banyaknya warga lanjut usia", "Menurunnya jumlah penduduk", "Naiknya harga pangan", "Banyaknya penduduk usia produktif"], a: 3, e: "Banyaknya remaja produktif bisa jadi mesin pembangunan bila terdidik." },
            { q: "Harapan hidup yang tinggi menunjukkan...", o: ["Angka kelahiran rendah", "Layanan kesehatan baik", "Pertanian melesat", "Harga saham naik"], a: 1, e: "Harapan hidup panjang mencerminkan kesehatan masyarakat yang terjaga." }
          ]
        }
      ]
    },
    {
      id: "smp-info",
      name: "Studio Informatika",
      emoji: "💻",
      color: "#6366F1",
      desc: "Kuasai cara berpikir komputer dan jadi warga digital cerdas.",
      nodes: [
        {
          id: "smp-info-01",
          title: "Berpikir komputasional",
          grade: "Kelas 7",
          emoji: "🧠",
          xp: 20,
          pages: [
            { h: "Empat Fondasi Berpikir Komputasional", p: "Berpikir komputasional adalah cara menyelesaikan masalah seperti seorang ilmuwan komputer, tanpa harus selalu memakai komputer. Fondasinya ada empat: dekomposisi memecah masalah besar jadi bagian kecil, pengenalan pola mencari kesamaan, abstraksi fokus pada info penting, dan algoritma menyusun langkah penyelesaian. Contohnya menata pesta ulang tahun dibagi menjadi menu, dekorasi, dan undangan. Keterampilan ini berguna untuk mata pelajaran apa pun." },
            { h: "Latihan Memecah Masalah", p: "Supaya mudah dipahami, coba bedah tugas membuat infografis sekolah menjadi langkah kecil: kumpulkan data, pilih data penting, rancang tata letak, gambar, lalu minta teman menguji baca. Saat bermain game, pemain hebat mengenali pola musuh dan merumuskan strategi yang bisa dipakai ulang. Di dapur, resep adalah algoritma: bahan adalah data dan langkah memasak adalah instruksi berurutan. Semakin sering melatih, semakin otomatis berpikirmu terstruktur." },
            { h: "Abstraksi: Menyaring yang Penting", p: "Abstraksi berarti mengabaikan detail yang tidak perlu agar fokus pada inti masalah. Peta jalur transportasi mengabaikan pohon dan taman tetapi menampilkan stasiun dan jalur, itu bentuk abstraksi. Ketika merencanakan jadwal belajar, kamu tidak perlu mencatat menit per menit, cukup blok waktu besar. Abstraksi membuat masalah rumit menjadi model sederhana yang bisa dikerjakan." },
            { fun: "Tahukah kamu? Ilmuwan komputer tidak selalu duduk di depan layar; banyak dari mereka mengerjakan masalah besar di kertas dulu memakai berpikir komputasional." }
          ],
          key: "Berpikir komputasional: dekomposisi, pengenalan pola, abstraksi, algoritma.",
          quiz: [
            { q: "Memecah masalah besar menjadi bagian kecil disebut...", o: ["Dekomposisi", "Abstraksi", "Iterasi", "Kompilasi"], a: 0, e: "Dekomposisi membuat masalah besar lebih mudah dikerjakan per bagian." },
            { q: "Mencari kesamaan antar kasus untuk dipakai ulang disebut...", o: ["Dekomposisi", "Debugging", "Pengenalan pola", "Enkripsi"], a: 2, e: "Pola yang dikenali memungkinkan solusi lama dipakai untuk kasus baru." },
            { q: "Fokus pada informasi penting dan mengabaikan detail tidak perlu disebut...", o: ["Agregasi", "Abstraksi", "Animasi", "Arbitrasi"], a: 1, e: "Abstraksi menyederhanakan masalah dengan menyaring yang esensial." },
            { q: "Urutan langkah penyelesaian masalah disebut...", o: ["Variabel", "Perangkat keras", "Spam", "Algoritma"], a: 3, e: "Algoritma adalah resep langkah demi langkah menuju solusi." }
          ]
        },
        {
          id: "smp-info-02",
          title: "Algoritma & block coding",
          grade: "Kelas 7",
          emoji: "🧩",
          xp: 20,
          pages: [
            { h: "Algoritma: Resep Komputer", p: "Algoritma adalah urutan langkah yang jelas dan berurutan untuk menyelesaikan masalah, seperti resep masakan dari bahan sampai sajian. Komputer tidak bisa menebak maksud, jadi setiap instruksi harus tepat dan tidak ambigu. Struktur dasarnya ada urutan atau sekuens, pemilihan atau kondisi jika-maka, dan pengulangan atau loop. Ketiganya cukup untuk membangun program apa pun, dari kalkulator sampai game." },
            { h: "Belajar Lewat Blok", p: "Block coding menyusun program dengan memasang balok instruksi visual seperti puzzle, tanpa mengetik kode. Blok gerak maju, belok, ulangi, dan jika-maka dipasangkan untuk menuntaskan misi robot. Kesalahan logika langsung terlihat saat robot berhenti di dinding sehingga mudah diperbaiki. Setelah lancar, kamu akan menemukan bahwa blok-blok itu sama saja dengan bahasa pemrograman sebenarnya." },
            { h: "Dari Blok ke Program Nyata", p: "Latihan terbaik adalah menaklukkan level tantangan: cobalah menyelesaikan misi dengan blok seminimal mungkin memanfaatkan loop. Pikirkan dulu langkah-langkahnya di kertas, uji, lalu perbaiki bagian yang gagal, inilah siklus debugging. Programmer profesional juga bekerja begini: rancang, uji, temukan bug, perbaiki, ulangi. Kemenangan kecil di setiap level melatih ketekunan dan cara berpikir yang sistematis." },
            { fun: "Tahukah kamu? Program pertama untuk mesin ditulis Ada Lovelace pada 1843, ratusan tahun sebelum komputer modern ada, dan namanya kini dipakai sebagai nama bahasa pemrograman Ada." }
          ],
          key: "Algoritma = urutan langkah; tiga struktur inti: sekuens, kondisi, dan pengulangan.",
          quiz: [
            { q: "Blok ulangi 5 kali termasuk struktur...", o: ["Pemilihan", "Sekuens", "Variabel", "Pengulangan"], a: 3, e: "Loop atau pengulangan menjalankan blok berulang tanpa menulis ulang." },
            { q: "Blok jika menyentuh dinding maka berhenti termasuk struktur...", o: ["Pengulangan", "Pemilihan (kondisi)", "Sekuens", "Deklarasi"], a: 1, e: "Kondisi jika-maka membuat program memilih tindakan sesuai situasi." },
            { q: "Robot macet karena langkah salah. Proses mencari dan memperbaikinya disebut...", o: ["Debugging", "Downloading", "Rendering", "Browsing"], a: 0, e: "Debugging adalah menemukan dan memperbaiki kesalahan program." },
            { q: "Keunggulan block coding untuk pemula adalah...", o: ["Harus hafal ribuan kode", "Hanya bisa dipakai di ponsel", "Visual dan mudah disusun", "Tidak bisa membuat game"], a: 2, e: "Blok visual membantu pemula fokus pada logika tanpa terbebani sintaks." }
          ],
          link: { type: "game", id: "blocks" }
        },
        {
          id: "smp-info-03",
          title: "Sistem komputer & internet",
          grade: "Kelas 8",
          emoji: "🖥️",
          xp: 20,
          pages: [
            { h: "Anatomi Sistem Komputer", p: "Sistem komputer terdiri atas perangkat keras, perangkat lunak, dan pengguna atau brainware. Perangkat keras utamanya meliputi prosesor sebagai otak pengolah, RAM memori kerja sementara, penyimpanan permanen, serta perangkat masukan dan keluaran. Perangkat lunak terbagi sistem operasi yang mengatur seluruh perangkat dan aplikasi untuk tugas khusus. Ketiganya harus bekerja sama, sebab komputer tercepat pun tidak berguna tanpa program dan pengguna yang mengelolanya." },
            { h: "Bagaimana Internet Bekerja", p: "Internet adalah jaringan besar yang menghubungkan miliaran perangkat di seluruh dunia. Setiap perangkat punya alamat unik bernama IP, dan data dikirim terpecah menjadi paket-paket kecil lalu disusun kembali di tujuan. Saat kamu membuka situs, perangkatmu bertanya ke DNS yang menerjemahkan nama situs menjadi alamat IP servernya. Wi-Fi dan paket data hanyalah pintu masuk, sedangkan hampir semua lalu lintas antarbenua lewat kabel serat optik di dasar laut." },
            { h: "Merawat Perangkatmu", p: "Pilih komponen sesuai kebutuhan: belajar dokumen tidak perlu spek gaming, tetapi desain grafis butuh RAM besar. Perbarui sistem operasi secara rutin agar celah keamanan tertutup dan kinerja tetap stabil. Bersihkan penyimpanan dari file sampah dan cadangkan data penting ke cloud atau drive eksternal. Memahami cara kerja perangkat membuatmu pengguna yang cerdas, bukan sekadar penonton layar." },
            { fun: "Tahukah kamu? Sekitar 99 persen data antarbenua lewat kabel serat optik di dasar laut dengan total panjang ratusan ribu kilometer, bukan lewat satelit seperti dugaan banyak orang." }
          ],
          key: "Sistem komputer = hardware, software, brainware; internet mengirim data dalam paket lewat alamat IP.",
          quiz: [
            { q: "Komponen yang berperan sebagai otak pengolah data adalah...", o: ["Monitor", "Keyboard", "Prosesor", "Printer"], a: 2, e: "Prosesor atau CPU menjalankan instruksi dan menghitung data." },
            { q: "Tugas DNS adalah...", o: ["Menyimpan foto", "Mencetak dokumen", "Mengisi baterai", "Menerjemahkan nama situs menjadi alamat IP"], a: 3, e: "DNS seperti buku telepon internet yang menerjemahkan nama domain." },
            { q: "RAM berfungsi sebagai...", o: ["Penyimpanan permanen", "Memori kerja sementara", "Perangkat keluaran", "Kartu jaringan"], a: 1, e: "RAM menyimpan data yang sedang diproses dan hilang saat komputer mati." },
            { q: "Alasan memperbarui sistem operasi adalah...", o: ["Menutup celah keamanan", "Memperbanyak iklan", "Menghapus RAM", "Memperlambat koneksi"], a: 0, e: "Pembaruan rutin menambal celah keamanan dan memperbaiki bug." }
          ]
        },
        {
          id: "smp-info-04",
          title: "Jejak digital & keamanan online",
          grade: "Kelas 8",
          emoji: "🔐",
          xp: 20,
          pages: [
            { h: "Jejakmu Meninggalkan Data", p: "Setiap unggahan, komentar, pencarian, dan lokasi yang kamu izinkan membentuk jejak digital. Jejak aktif adalah data yang sengaja kamu bagikan, sementara jejak pasif terkumpul diam-diam seperti riwayat kunjungan situs. Jejak digital sulit dihapus dan bisa dibaca tahun kemudian, termasuk oleh calon kampus atau pemberi kerja. Prinsipnya sederhana: unggahlah sesuatu yang kamu nyaman dibaca siapa pun sepuluh tahun dari sekarang." },
            { h: "Kata Sandi dan Autentikasi", p: "Kata sandi kuat itu panjang, unik per akun, dan tidak memakai tanggal lahir atau nama sendiri. Cara mudah membuatnya adalah frasa sandi seperti kalimat favorit yang diubah jadi kombinasi huruf, angka, dan simbol. Aktifkan autentikasi dua langkah agar pencuri yang mengetahui sandimu tetap gagal masuk. Jangan pernah menuliskan sandi di catatan ponsel tanpa kunci atau membagikannya kepada siapa pun, termasuk teman dekat." },
            { h: "Mengenali Jebakan Online", p: "Phishing adalah tipuan yang memancingmu menyerahkan data lewat tautan atau pesan palsu yang meniru situs resmi. Ciri curiganya: nada mendesak, imbalan berlebihan, dan alamat situs yang sedikit berbeda dari aslinya. Jangan pernah memasukkan data pribadi melalui tautan yang dikirim orang tak dikenal, dan verifikasi lewat aplikasi resmi. Jika menjadi korban perundungan siber, simpan bukti, blokir pelaku, dan laporkan ke orang dewasa yang dipercaya." },
            { fun: "Tahukah kamu? Kata sandi paling populer di dunia selama bertahun-tahun adalah 123456, dan perangkat lunak peretas hanya butuh waktu kurang dari satu detik untuk membongkarnya." }
          ],
          key: "Jejak digital susah dihapus; sandi kuat + verifikasi dua langkah + waspada tautan mencurigakan.",
          quiz: [
            { q: "Jejak digital yang terkumpul tanpa kita sadari disebut...", o: ["Jejak pasif", "Jejak aktif", "Cache", "Bookmark"], a: 0, e: "Jejak pasif seperti riwayat lokasi dan kunjungan dikumpulkan otomatis." },
            { q: "Kata sandi paling kuat adalah...", o: ["Tanggal lahir", "Nama panggilan", "123456", "Frasa panjang dengan huruf, angka, simbol"], a: 3, e: "Semakin panjang dan bervariasi, semakin sulit sandi ditebak atau dipecahkan." },
            { q: "Ciri pesan phishing adalah...", o: ["Mengundang rapat sekolah resmi", "Berisi materi pelajaran", "Mendesak dan meminta data pribadi", "Dikirim guru mapel"], a: 2, e: "Phishing memancing korban cepat tanpa berpikir agar menyerahkan data." },
            { q: "Langkah tepat saat mengalami perundungan siber adalah...", o: ["Membalas dengan menghina", "Simpan bukti dan laporkan ke orang dipercaya", "Menghapus akun dan diam", "Membagikan ulang"], a: 1, e: "Bukti dan laporan ke orang dewasa memungkinkan penanganan yang tepat." }
          ]
        },
        {
          id: "smp-info-05",
          title: "Spreadsheet & data",
          grade: "Kelas 8",
          emoji: "📈",
          xp: 20,
          pages: [
            { h: "Mengenal Meja Kerja Data", p: "Spreadsheet atau lembar kerja elektronik menyusun data dalam baris dan kolom yang bersilangan membentuk sel. Setiap sel punya alamat seperti A1, yaitu kolom A baris 1, dan di dalamnya bisa diisi angka, teks, atau rumus. Baris atas biasanya berisi judul kolom agar data mudah dibaca mesin maupun manusia. Spreadsheet dipakai guru mengolah nilai, pedagang mencatat kas, dan peneliti mengolah data eksperimen." },
            { h: "Rumus Dasar yang Berguna", p: "Rumus selalu dimulai tanda sama dengan, contohnya =SUM(B2:B9) menjumlahkan sel B2 sampai B9. Fungsi AVERAGE menghitung rata-rata, MAX dan MIN mencari nilai terbesar dan terkecil, sedangkan COUNT menghitung banyak data. Jika data berubah, hasil rumus otomatis memperbarui diri, itulah keunggulan utama spreadsheet. Mulailah dengan latihan sederhana: catat uang sakumu sebulan lalu hitung rata-rata pengeluaran harian." },
            { h: "Dari Angka Menjadi Grafik", p: "Data yang ditampilkan sebagai grafik jauh lebih cepat dipahami daripada tabel angka. Diagram batang cocok membandingkan kategori, diagram garis menunjukkan tren waktu, dan diagram lingkaran memperlihatkan proporsi bagian. Hati-hati membaca grafik yang sumbunya dimanipulasi agar terlihat lebih dramatis dari kenyataan. Keterampilan membaca dan membuat grafik adalah literasi data yang dibutuhkan di hampir semua profesi." },
            { fun: "Tahukah kamu? Spreadsheet pertama yang populer bernama VisiCalc muncul pada 1979, dan kehadirannya disebut-sebut sebagai alasan banyak akuntan beralih dari kertas kerja ke komputer." }
          ],
          key: "Sel ber alamat seperti A1; rumus =SUM dan =AVERAGE otomatis diperbarui saat data berubah.",
          quiz: [
            { q: "Alamat sel kolom C baris 5 ditulis...", o: ["5C", "C5", "C-5", "5.C"], a: 1, e: "Format alamat sel: huruf kolom lalu angka baris, yaitu C5." },
            { q: "Rumus menghitung rata-rata nilai B2 sampai B10 adalah...", o: ["=AVERAGE(B2:B10)", "=MEAN(B2:B10)", "=TOTAL(B2:B10)", "=AVG10"], a: 0, e: "Fungsi AVERAGE menghitung rata-rata dari rentang sel yang diberikan." },
            { q: "Diagram yang paling cocok menunjukkan tren suhu sepanjang minggu adalah...", o: ["Diagram lingkaran", "Peta", "Tabel teks", "Diagram garis"], a: 3, e: "Diagram garis memperlihatkan perubahan nilai dari waktu ke waktu." },
            { q: "Keunggulan utama spreadsheet dibanding catatan kertas adalah...", o: ["Tidak butuh data", "Tidak bisa diubah", "Hasil rumus memperbarui otomatis", "Hanya untuk guru"], a: 2, e: "Saat data berubah, rumus dan grafik ikut menyesuaikan secara otomatis." }
          ]
        },
        {
          id: "smp-info-06",
          title: "AI & etika teknologi",
          grade: "Kelas 9",
          emoji: "🤖",
          xp: 20,
          pages: [
            { h: "Bagaimana AI Belajar", p: "Kecerdasan buatan atau AI adalah program yang mampu melakukan tugas yang biasanya butuh kecerdasan manusia, seperti mengenali wajah atau menerjemahkan bahasa. Banyak AI belajar dari contoh dalam proses bernama pelatihan, mirip kamu berlatih menyelesaikan banyak soal sebelum ujian. Kualitas data menentukan kualitas AI: data yang bias menghasilkan keputusan yang bias pula. AI hebat mengenali pola besar tetapi tidak punya rasa, pengalaman hidup, atau hati nurani." },
            { h: "AI di Sekitarmu", p: "Kamu mungkin sudah memakai AI tanpa sadar: rekomendasi video, penerjemah, asisten suara, hingga filter kamera. Di bidang kesehatan, AI membantu dokter membaca hasil rontgen, dan di pertanian mendeteksi hama dari foto daun. Namun AI juga bisa disalahgunakan untuk deepfake dan penyebaran hoaks yang tampak meyakinkan. Karena itu, selalu periksa sumber informasi dan jangan langsung percaya pada video atau gambar yang beredar." },
            { h: "Etika Pengguna Teknologi", p: "Etika teknologi membahas hal yang seharusnya dilakukan, bukan hanya yang bisa dilakukan. Prinsip utamanya: hormati privasi orang lain, jangan unggah data diri teman tanpa izin, dan cantumkan sumber ketika memakai karya atau bantuan AI. Jangan pernah memakai AI untuk menipu, mencontek, atau membuat konten yang merendahkan. Teknologi hanyalah alat, dan penanggung jawab keputusannya tetap manusia yang memakainya." },
            { fun: "Tahukah kamu? Banyak negara melarang keputusan hukuman sepenuhnya diambil mesin tanpa manusia, karena AI tidak punya hati nurani dan dapat meniru bias dari data." }
          ],
          key: "AI belajar dari data; data bias menghasilkan keputusan bias, manusia tetap penanggung jawab.",
          quiz: [
            { q: "Proses AI belajar dari banyak contoh disebut...", o: ["Pencetakan", "Penyimpanan", "Pengemasan", "Pelatihan"], a: 3, e: "Pelatihan adalah proses menyesuaikan AI menggunakan data contoh." },
            { q: "Akibat melatih AI dengan data yang bias adalah...", o: ["AI menjadi lebih cepat", "AI menjadi gratis", "Keputusannya ikut bias", "AI tidak butuh listrik"], a: 2, e: "AI meniru pola data latihnya, termasuk bias yang ada di dalamnya." },
            { q: "Contoh penggunaan AI yang etis adalah...", o: ["Membaca rontgen membantu dokter", "Membuat video deepfake teman", "Mencontek jawaban ujian", "Menyebar kabar bohong"], a: 0, e: "AI sebagai alat bantu profesional meningkatkan akurasi kerja manusia." },
            { q: "Sikap bijak melihat video yang viral adalah...", o: ["Langsung bagikan", "Periksa sumber kebenarannya", "Percaya karena ada gambar", "Biarkan tanpa tahu"], a: 1, e: "Verifikasi sumber mencegah penyebaran hoaks dan deepfake." }
          ]
        }
      ]
    },
    {
      id: "smp-eng",
      name: "Asrama English",
      emoji: "🗣️",
      color: "#EF4444",
      desc: "Latihan percakapan, kosakata, dan grammar dengan cara seru.",
      nodes: [
        {
          id: "smp-eng-01",
          title: "Greetings & Introducing Yourself",
          grade: "Kelas 7",
          emoji: "👋",
          xp: 20,
          pages: [
            { h: "Say Hello!", p: "Every conversation starts with a greeting. In the morning we say Good morning, in the afternoon Good afternoon, and at night Good evening. Untuk pertanyaan How are you?, jawablah I am fine, thank you, and you? agar terdengar sopan dan ramah." },
            { h: "Introducing Yourself", p: "Perkenalan diri mudah: My name is Dina, I am twelve years old, and I am a student of SMP Nusantara. Untuk bertanya balik, gunakan pertanyaan nama dan asal, misalnya What is your name? Jawabannya: My name is Budi, I am from Bandung. Tutup percakapan dengan Nice to meet you, dan lawan bicara menjawab Nice to meet you too." },
            { h: "Polite Words", p: "Kata sopan membuat bicaramu enak didengar: please untuk meminta, thank you untuk berterima kasih, dan excuse me untuk menyela. Jika tidak mendengar, ucapkan Sorry, can you repeat, please?. Saat melakukan kesalahan, katakan I am sorry. Latihan kecil: sapa tiga temanmu dalam bahasa Inggris setiap pagi dan perkenalkan dirimu dengan kalimat lengkap." },
            { fun: "Tahukah kamu? Kata hello mulai populer setelah telepon ditemukan, Thomas Edison menyarankan hello sebagai sapaan standar saat menelepon, dan kini dipakai di seluruh dunia." }
          ],
          key: "Greeting sesuai waktu + perkenalan: My name is... I am ... years old. Nice to meet you.",
          quiz: [
            { q: "It is 7 a.m. You meet your teacher. You say...", o: ["Good night, Sir", "Good morning, Sir", "Goodbye, Sir", "See you, Sir"], a: 1, e: "Pagi hari (morning) menggunakan sapaan Good morning." },
            { q: "What is your name? Jawaban yang tepat adalah...", o: ["I am fine", "I am twelve", "See you later", "My name is Rani"], a: 3, e: "Pertanyaan tentang nama dijawab dengan My name is..." },
            { q: "Nice to meet you. Jawaban yang sopan adalah...", o: ["Nice to meet you too", "I am fine, thanks", "You are welcome", "Good night"], a: 0, e: "Balasan standar untuk Nice to meet you adalah Nice to meet you too." },
            { q: "You want your friend to repeat the sentence. You say...", o: ["My name is...", "Good evening", "Sorry, can you repeat, please?", "I am from Java"], a: 2, e: "Ungkapan meminta pengulangan: Sorry, can you repeat, please?" }
          ]
        },
        {
          id: "smp-eng-02",
          title: "Numbers, Time & Days",
          grade: "Kelas 7",
          emoji: "⏰",
          xp: 20,
          pages: [
            { h: "Counting in English", p: "Numbers are everywhere: one, two, three, ten, twenty, one hundred. Untuk jam tepat, pakai It is seven oclock untuk pukul tujuh. Half past seven artinya pukul tujuh lewat tiga puluh menit, dan a quarter past seven berarti tujuh lewat lima belas menit. Days of the week: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday." },
            { h: "Months and Dates", p: "Twelve months: January, February, March, April, May, June, July, August, September, October, November, December. Untuk menulis tanggal, gunakan ordinal numbers: May 1st, June 2nd, July 3rd, August 4th. Tanggal lahirmu dalam bahasa Inggris: My birthday is on August 17th. Ingat preposisi: on untuk hari dan tanggal, in untuk bulan dan tahun." },
            { h: "Asking and Telling Time", p: "Untuk bertanya jam berapa, gunakan: What time is it? atau What time does the class start?. Jawab: It is a quarter to eight yang berarti pukul delapan kurang lima belas menit. Our class starts at seven dan selesai at one. Latihan setiap hari: lihat jam lalu ucapkan waktunya dalam bahasa Inggris dengan keras." },
            { fun: "Tahukah kamu? Kata Wednesday berasal dari nama dewa Jermanik Woden sehingga ejaannya aneh, dan orang Inggris sendiri sering salah menulisnya." }
          ],
          key: "Time: oclock, half past, a quarter past/to; urutan hari dari Sunday; on Monday, in July.",
          quiz: [
            { q: "7.30 dalam bahasa Inggris adalah...", o: ["Half past six", "Seven oclock", "Half past seven", "A quarter past seven"], a: 2, e: "Setengah jam lewat tujuh = half past seven." },
            { q: "Hari setelah Tuesday adalah...", o: ["Wednesday", "Monday", "Thursday", "Sunday"], a: 0, e: "Urutan: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday." },
            { q: "My birthday is ... August 17th. Preposisi yang tepat:", o: ["in", "at", "by", "on"], a: 3, e: "Tanggal tertentu memakai on: on August 17th." },
            { q: "What time is it? (jam 9 tepat)", o: ["It is half nine", "It is nine oclock", "It is nine half", "It is quarter nine"], a: 1, e: "Jam tepat menggunakan oclock: It is nine oclock." }
          ]
        },
        {
          id: "smp-eng-03",
          title: "Daily Activities & Food",
          grade: "Kelas 8",
          emoji: "🍜",
          xp: 20,
          pages: [
            { h: "My Daily Routine", p: "Simple present tense describes daily habits: I wake up at five, I go to school at six thirty, I study in the evening. Untuk orang ketiga (he, she), tambahkan -s atau -es: She wakes up early, He goes to school by bus. Adverb of frequency: always, usually, sometimes, never. Contoh: I always have breakfast before school, I never skip lunch." },
            { h: "Food and Drinks", p: "Indonesian meals: rice, fried chicken, vegetables, soup, sambal. Drinks: tea, milk, orange juice. Menyatakan suka-tidak suka: I like fried rice, I do not like spicy food, dan She loves iced tea. Menawarkan makanan: Would you like some cake? Jawab: Yes, please atau No, thank you, dan untuk rasa tanyakan How does it taste, sweet atau salty?" },
            { h: "At the Canteen", p: "Dialog di kantin: What would you like to order? Jawab: I would like a plate of fried rice and a glass of iced tea, lalu tanya How much is it. Kata benda tak terhitung pakai some: some water, some sugar. Kata benda terhitung: a bowl of soup, two pieces of bread. Latihan: tuliskan menu makan siangmu hari ini dalam bahasa Inggris." },
            { fun: "Tahukah kamu? Nasi goreng pernah masuk daftar makanan paling enak di dunia versi jajakan media internasional, dan menu restoran luar menyebutnya Indonesian fried rice." }
          ],
          key: "Simple present untuk kebiasaan; he/she + verb-s; I like... / I do not like... untuk makanan.",
          quiz: [
            { q: "She ... to school by bus every day.", o: ["goes", "go", "going", "gone"], a: 0, e: "Subjek she + simple present memakai goes (verb + es)." },
            { q: "I ... like spicy food. (negative)", o: ["does not", "am not", "do not", "not"], a: 2, e: "Negatif simple present untuk I memakai do not." },
            { q: "How ... the soup taste? It is salty.", o: ["do", "does", "is", "are"], a: 1, e: "Pertanyaan dengan subjek tunggal soup memakai does." },
            { q: "Would you like some cake? Jawaban sopan menerima:", o: ["No, thanks", "You are welcome", "I am sorry", "Yes, please"], a: 3, e: "Menerima tawaran: Yes, please; menolak: No, thank you." }
          ]
        },
        {
          id: "smp-eng-04",
          title: "Describing People & Places",
          grade: "Kelas 8",
          emoji: "🏝️",
          xp: 20,
          pages: [
            { h: "Describing People", p: "Use have/has for features and is/am/are for traits: She has long hair and brown eyes. He is tall and friendly. Urutan kata sifat sederhana: ukuran sebelum bentuk dan warna, misalnya a small round table. Kata sifat umum: tall, short, thin, chubby, kind, smart, cheerful. Peribahasa seru: as busy as a bee artinya sibuk seperti lebah." },
            { h: "Describing Places", p: "Untuk tempat, gunakan there is (satu) dan there are (banyak): There is a big mosque near my house. There are two beaches in my town. Adjectives for places: beautiful, crowded, quiet, clean, amazing. My hometown is small but very peaceful. Tambahkan opini: I think my town is the best place to live." },
            { h: "My Favorite Place", p: "Struktur paragraf deskripsi: buka dengan nama tempat, sebutkan letaknya, tiga ciri khas, lalu alasan menyukainya. Contoh: My favorite place is Bromo, it is in East Java, the view is amazing, the air is cool, and the sunrise is stunning. I love it because it makes me feel calm. Coba tulis lima kalimat tentang tempat favoritmu dengan pola yang sama." },
            { fun: "Tahukah kamu? Kata amazing berasal dari amaze yang aslinya berarti membuat orang bingung kagum, sampai-sampai tidak tahu harus berkata apa." }
          ],
          key: "People: have/has + feature, is/are + trait; Places: there is/there are + adjective.",
          quiz: [
            { q: "She ... curly hair.", o: ["have", "is", "are", "has"], a: 3, e: "Subjek she memakai has untuk menunjukkan ciri yang dimiliki." },
            { q: "There ... two big beaches in my town.", o: ["is", "are", "am", "be"], a: 1, e: "Banyak benda (plural) memakai there are." },
            { q: "My hometown is ... (ramai)", o: ["crowded", "crowd", "crowding", "crowdedly"], a: 0, e: "Setelah is dibutuhkan adjective: crowded berarti ramai." },
            { q: "He is tall and ... (ramah)", o: ["friend", "friendship", "friendly", "be friend"], a: 2, e: "Kata sifat ramah adalah friendly, sejajar dengan tall." }
          ]
        },
        {
          id: "smp-eng-05",
          title: "Story Time: Past Simple & Opinion",
          grade: "Kelas 9",
          emoji: "📖",
          xp: 20,
          pages: [
            { h: "Past Simple Tense", p: "Past simple describes finished actions in the past: I visited grandma yesterday, She watched a movie last night. Regular verbs add -ed: play-played, visit-visited, cook-cooked. Irregular verbs change form: go-went, eat-ate, see-saw, buy-bought. Bentuk negatif: I did not go, dan pertanyaan: Did you see it? Yes, I did." },
            { h: "Telling a Short Story", p: "Gunakan time signals: yesterday, last week, two days ago, dan last holiday. Contoh cerita: Last holiday, I went to my village, I swam in the river, and I ate grilled corn. It was fun and unforgettable. Susun cerita dengan urutan first, then, after that, finally. Tambahkan perasaan: I was happy dan I felt excited." },
            { h: "Giving Your Opinion", p: "Untuk memberi opini: I think..., In my opinion..., I believe... Contoh: I think the story is interesting, In my opinion, reading is fun. Menyetujui: I agree with you. Tidak setuju dengan sopan: I am sorry, but I do not agree. Latihan: baca cerita pendek lalu tulis dua kalimat opini beserta alasannya, misalnya I think the ending is surprising because nobody expects it." },
            { fun: "Tahukah kamu? Cerita Sherlock Holmes pertama muncul di majalah tahun 1887, dan pembaca saat itu menulis surat meminta penulis menghidupkan kembali tokohnya." }
          ],
          key: "Past simple: verb + ed atau bentuk tidak beraturan; opini: I think..., In my opinion...",
          quiz: [
            { q: "I ... to the beach last Sunday.", o: ["go", "goes", "went", "going"], a: 2, e: "Go adalah irregular verb: bentuk past-nya went." },
            { q: "She ... a delicious cake yesterday.", o: ["cooks", "cooking", "cook", "cooked"], a: 3, e: "Kata yesterday menandai past simple: cooked (verb + ed)." },
            { q: "Did you ... the movie last night?", o: ["watched", "watch", "watches", "watching"], a: 1, e: "Setelah Did gunakan verb dasar: Did you watch...?" },
            { q: "Kalimat yang menyatakan opini adalah...", o: ["I think this book is interesting", "I went to school", "She has a cat", "Did you eat?"], a: 0, e: "Opini diawali I think atau In my opinion diikuti pendapat." }
          ]
        }
      ]
    }
  ]
};

