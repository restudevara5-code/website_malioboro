// --- LOGIKA BUKA/TUTUP SIDEBAR HP ---
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    const navOverlay = document.getElementById('navOverlay');
    if (navMenu && navOverlay) {
        navMenu.classList.toggle('show-menu');
        navOverlay.classList.toggle('active');
    }
}

// --- LOGIKA PERPINDAHAN HALAMAN (SPA) ---
function switchPage(pageId, element) {
    const pages = document.querySelectorAll('.page-section');
    pages.forEach(page => {
        page.classList.remove('active-page');
    });

    const targetPage = document.getElementById('page-' + pageId);
    if (targetPage) {
        targetPage.classList.add('active-page');
    }

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    if (element) {
        element.classList.add('active');
    }

    const navMenu = document.getElementById('navMenu');
    const navOverlay = document.getElementById('navOverlay');
    if (navMenu && navOverlay) {
        navMenu.classList.remove('show-menu');
        navOverlay.classList.remove('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- NOTIFIKASI TENGAH LAYAR ---
function tampilkanNotifikasi(pesan) {
    const modal = document.getElementById('customNotif');
    const teks = document.getElementById('customNotifText');
    if (modal && teks) {
        teks.textContent = pesan;
        modal.classList.add('show');
    } else {
        alert(pesan);
    }
}

function tutupNotifikasi() {
    const modal = document.getElementById('customNotif');
    if (modal) {
        modal.classList.remove('show');
    }
}

// --- LOGIKA DATABASE KOMENTAR / TESTIMONI ---
const commentList = document.getElementById('commentList');
const commentForm = document.getElementById('commentForm');

function muatKomentar() {
    if (!commentList) return;
    fetch('proses_komentar.php?aksi=ambil')
        .then(res => res.json())
        .then(data => {
            commentList.innerHTML = '';
            if (data.length === 0) {
                commentList.innerHTML = '<p style="color: #8a737a;">Belum ada testimoni. Jadilah yang pertama!</p>';
                return;
            }
            data.forEach(item => {
                const card = document.createElement('div');
                card.className = 'comment-card';

                const nama = document.createElement('h4');
                nama.textContent = item.nama;

                const tanggal = document.createElement('span');
                tanggal.className = 'comment-date';
                tanggal.textContent = 'Diposting: ' + item.tanggal;

                const ulasan = document.createElement('p');
                ulasan.textContent = '"' + item.ulasan + '"';

                card.appendChild(nama);
                card.appendChild(tanggal);
                card.appendChild(ulasan);
                commentList.appendChild(card);
            });
        })
        .catch(err => console.error("Gagal memuat komentar:", err));
}

muatKomentar();

if (commentForm) {
    commentForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const nama = document.getElementById('reviewerName').value;
        const ulasan = document.getElementById('reviewerText').value;

        const formData = new FormData();
        formData.append('nama', nama);
        formData.append('ulasan', ulasan);

        fetch('proses_komentar.php', {
            method: 'POST',
            body: formData
        })
        .then(res => res.json())
        .then(res => {
            if (res.status === 'success') {
                tampilkanNotifikasi("Terima kasih sudah berbagi pengalaman wisata Anda di Malioboro!");
                commentForm.reset();
                muatKomentar();
            } else {
                tampilkanNotifikasi("Gagal menyimpan testimoni.");
            }
        })
        .catch(err => {
            console.error("Terjadi error:", err);
            tampilkanNotifikasi("Maaf, ulasan gagal dikirim. Silakan coba lagi.");
        });
    });
}

// --- HALAMAN DETAIL ZONA DENAH ---
const dataZona = {
    utara: {
        judul: "1. Zona Utara (Stasiun hingga Tugu)",
        deskripsi: "Gerbang masuk utama Malioboro dari arah utara yang menghubungkan Tugu Yogyakarta dengan Stasiun Tugu. Suasananya lebih santai dan menjadi titik awal wisatawan yang baru tiba.",
        batas: "Simpang Tugu Yogyakarta (Jl. Margo Utomo) hingga perlintasan rel Stasiun Tugu.",
        daftar: [
            "Tugu Yogyakarta (penanda Sumbu Filosofis Jogja)",
            "Stasiun Tugu Yogyakarta (akses kereta jarak jauh & KRL)",
            "Angkringan Kopi Joss Lik Man di utara stasiun",
            "Deretan hotel, penginapan, dan sewa kendaraan"
        ]
    },
    tengah: {
        judul: "2. Zona Tengah (Pedestrian & Pertokoan)",
        deskripsi: "Pusat keramaian utama Malioboro dengan trotoar lebar, bangku santai, lampu klasik, serta pusat belanja pakaian, batik, dan kerajinan khas Jogja.",
        batas: "Selasar selatan Stasiun Tugu hingga kawasan Pasar Beringharjo.",
        daftar: [
            "Teras Malioboro 1 & 2 (pusat belanja batik & souvenir)",
            "Pasar Beringharjo (pasar tradisional tertua di Jogja)",
            "Pertunjukan musik jalanan & angklung di area pedestrian",
            "Jajanan legendaris seperti Lumpia Samijaya"
        ]
    },
    selatan: {
        judul: "3. Zona Selatan (Titik Nol KM & Benteng)",
        deskripsi: "Kawasan cagar budaya bernuansa kolonial yang menjadi ujung selatan Malioboro sekaligus ruang publik favorit wisatawan pada sore hingga malam hari.",
        batas: "Ujung selatan Pasar Beringharjo (Jl. Margo Mulyo) hingga Titik Nol Kilometer.",
        daftar: [
            "Museum Benteng Vredeburg (diorama sejarah perjuangan)",
            "Gedung Agung (Istana Kepresidenan Yogyakarta)",
            "Monumen Serangan Umum 1 Maret & Titik Nol Kilometer",
            "Akses langsung menuju Alun-Alun Utara dan Keraton Yogyakarta"
        ]
    }
};

function bukaZona(id) {
    const z = dataZona[id];
    if (!z) return;
    document.getElementById('zonaJudul').textContent = z.judul;
    document.getElementById('zonaDeskripsi').textContent = z.deskripsi;
    document.getElementById('zonaBatas').textContent = z.batas;

    const ul = document.getElementById('zonaDaftar');
    ul.innerHTML = z.daftar.map(item => `<li>${item}</li>`).join('');

    document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active-page'));
    document.getElementById('page-zona-detail').classList.add('active-page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- HALAMAN DETAIL WISATA ---
const dataWisata = {
    vredeburg: {
        nama: "Benteng Vredeburg",
        foto: "benteng vredebug.webp",
        deskripsi: "Museum sejarah perjuangan nasional yang menempati bangunan benteng peninggalan era kolonial Belanda di ujung selatan kawasan Malioboro.",
        sejarah: "Dibangun pada tahun 1760 oleh Sri Sultan Hamengku Buwono I atas permintaan Belanda dengan dalih menjaga keamanan Keraton Yogyakarta. Awalnya benteng ini dinamai Rustenburg (Benteng Peristirahatan), kemudian pada tahun 1767 diperkuat dan diubah namanya menjadi Vredeburg (Benteng Perdamaian).",
        isi: [
            "4 ruang diorama yang menampilkan kisah perjuangan bangsa Indonesia dari masa kolonial hingga kemerdekaan",
            "Koleksi benda-benda bersejarah, foto dokumentasi, dan replika perlengkapan perang",
            "Area halaman dalam benteng yang luas dengan arsitektur bangunan kolonial klasik untuk berfoto",
            "Perpustakaan, ruang audiovisual, dan area taman terbuka di sekitar parit benteng"
        ],
        htm: "Wisatawan Domestik: sekitar Rp 10.000 - Rp 15.000 / orang (anak-anak & pelajar lebih terjangkau). Wisatawan Mancanegara: sekitar Rp 30.000 / orang.",
        jam: "Buka: Selasa - Minggu, pukul 08.00 - 16.00 WIB (akhir pekan terkadang buka hingga malam untuk wisata malam). Libur: Setiap hari Senin dan hari libur nasional tertentu.",
        lokasi: "Lokasi: Jl. Margo Mulyo No.6, Ngupasan, Gondomanan, Kota Yogyakarta (seberang Gedung Agung).",
        fasilitas: "Fasilitas: Area parkir, toilet, musala, pemandu museum, kafe/kantin, dan akses ramah kursi roda.",
        maps: "https://maps.google.com/?q=Benteng+Vredeburg"
    },
    titiknol: {
        nama: "Titik Nol Kilometer Jogja",
        foto: "titik nol.png",
        deskripsi: "Kawasan ruang publik terbuka di jantung Kota Yogyakarta yang menjadi titik pertemuan jalan-jalan utama sekaligus tempat berkumpulnya wisatawan.",
        sejarah: "Sejak masa pemerintahan Hindia Belanda, persimpangan ini ditetapkan sebagai patokan nol kilometer untuk mengukur jarak dari pusat Kota Yogyakarta ke kota-kota lain. Kawasan ini juga menjadi saksi sejarah peristiwa Serangan Umum 1 Maret 1949.",
        isi: [
            "Monumen Serangan Umum 1 Maret sebagai pengingat sejarah perjuangan mempertahankan kemerdekaan",
            "Deretan gedung cagar budaya bergaya arsitektur Eropa seperti Gedung Agung, Kantor Pos Besar, dan Bank Indonesia",
            "Bangku-bangku pedestrian yang luas untuk duduk santai menikmati suasana malam Jogja",
            "Atraksi seniman jalanan, musisi akustik, dan komunitas kostum karakter pada sore hingga malam hari"
        ],
        htm: "Gratis (tidak dipungut tiket masuk; hanya dikenakan tarif parkir kendaraan jika membawa kendaraan pribadi).",
        jam: "Buka: 24 Jam setiap hari. Libur: Tidak ada hari libur (buka sepanjang tahun).",
        lokasi: "Lokasi: Persimpangan Jl. Pangurakan, Jl. Panembahan Senopati, Jl. KH Ahmad Dahlan, dan Jl. Trikora.",
        fasilitas: "Fasilitas: Trotoar lebar ramah pejalan kaki, tempat duduk publik, lampu penerangan kota, serta dekat dengan halte Trans Jogja dan toilet umum.",
        maps: "https://maps.google.com/?q=Titik+Nol+KM+Yogyakarta"
    },
    teras: {
        nama: "Teras Malioboro 1 & 2",
        foto: "teras malioboro.avif",
        deskripsi: "Pusat perbelanjaan dan kuliner terpadu yang menjadi lokasi resmi relokasi ribuan pedagang kaki lima (PKL) di kawasan Malioboro.",
        sejarah: "Diresmikan pada awal tahun 2022 oleh Pemerintah Daerah Istimewa Yogyakarta sebagai bagian dari penataan kawasan Sumbu Filosofis Yogyakarta agar trotoar Malioboro kembali bersih dan nyaman bagi pejalan kaki.",
        isi: [
            "Ratusan kios pakaian, batik tulis/cap, kaus khas Jogja, blangkon, dan tas kerajinan",
            "Sentra oleh-oleh aksesori, gantungan kunci, kerajinan perak, hingga pernak-pernik wisata",
            "Area pujasera/kuliner lokal dengan beragam makanan dan minuman khas Yogyakarta",
            "Spot duduk santai dan panggung hiburan kecil di area terbuka"
        ],
        htm: "Gratis (tidak ada tiket masuk untuk pengunjung).",
        jam: "Buka: Setiap hari (Senin - Minggu), pukul 08.00 - 22.00 WIB. Libur: Tidak ada hari libur rutin.",
        lokasi: "Lokasi: Teras Malioboro 1 di Jl. Margo Mulyo (seberang Pasar Beringharjo) dan Teras Malioboro 2 di Jl. Malioboro (utara Gedung DPRD DIY).",
        fasilitas: "Fasilitas: Toilet umum, musala, area makan, petunjuk arah kios, dan akses langsung dari jalur pedestrian Malioboro.",
        maps: "https://maps.google.com/?q=Teras+Malioboro+1"
    },
    beringharjo: {
        nama: "Pasar Beringharjo",
        foto: "pasar beringharjo.webp",
        deskripsi: "Pasar tradisional tertua dan terlengkap di Yogyakarta yang menjadi pusat grosir maupun eceran batik, rempah, jamu, dan kuliner tradisional.",
        sejarah: "Wilayah pasar ini sudah menjadi pusat kegiatan jual beli masyarakat sejak tahun 1758, tak lama setelah Keraton Yogyakarta berdiri. Nama 'Beringharjo' diberikan oleh Sri Sultan Hamengku Buwono VIII pada tahun 1925 yang bermakna kawasan hutan beringin yang membawa kesejahteraan.",
        isi: [
            "Lantai 1 & 2 bagian depan: pusat ribuan motif kain batik, daster, kemeja batik, dan pakaian tradisional",
            "Bagian belakang & lantai atas: sentra rempah-rempah, jamu tradisional Jawa, bahan dapur, dan barang antik",
            "Kuliner legendaris pasar seperti pecel senggol, sate kere, dawet, dan jenang gempol di area pintu masuk",
            "Jasa jahit cepat dan penukaran uang/perhiasan di sekitar area pasar"
        ],
        htm: "Gratis (tidak dipungut tiket masuk).",
        jam: "Buka: Setiap hari (Senin - Minggu), pukul 08.00 - 21.00 WIB (kios bagian dalam umumnya mulai tutup pukul 17.00 WIB, sedangkan area depan buka hingga malam). Libur: Buka setiap hari, kecuali hari besar keagamaan tertentu seperti Idulfitri.",
        lokasi: "Lokasi: Jl. Margo Mulyo No.16, Ngupasan, Gondomanan, Kota Yogyakarta (sisi selatan Malioboro).",
        fasilitas: "Fasilitas: Toilet, musala, ATM, area parkir kendaraan di sisi timur/selatan, dan akses mudah menuju bus Trans Jogja.",
        maps: "https://maps.google.com/?q=Pasar+Beringharjo"
    },
    tugu: {
        nama: "Tugu Jogja",
        foto: "tugu jogja.webp",
        deskripsi: "Monumen bersejarah setinggi sekitar 15 meter yang menjadi ikon utama Kota Yogyakarta sekaligus penanda Garis Sumbu Filosofis.",
        sejarah: "Dibangun pertama kali pada tahun 1755 oleh Sri Sultan Hamengku Buwono I dengan bentuk silinder dan puncak bulat bernama 'Tugu Golong-Gilig' sebagai simbol persatuan raja dan rakyat. Setelah runtuh akibat gempa bumi tahun 1867, tugu ini dibangun kembali oleh pemerintah Belanda pada tahun 1889 dengan bentuk persegi seperti saat ini.",
        isi: [
            "Monumen Tugu Pal Putih dengan ornamen keemasan dan prasasti sejarah di bagian dasarnya",
            "Spot foto ikonik dengan latar garis lurus menghadap Gunung Merapi di utara dan Keraton di selatan",
            "Area trotoar sudut simpang yang dilengkapi bangku taman dan papan informasi sejarah Sumbu Filosofis",
            "Deretan kafe, kedai kopi, dan angkringan malam di sekeliling persimpangan Tugu"
        ],
        htm: "Gratis (area ruang terbuka publik).",
        jam: "Buka: 24 Jam setiap hari. Libur: Tidak ada hari libur.",
        lokasi: "Lokasi: Simpang empat Jl. Jenderal Sudirman, Jl. A.M. Sangaji, Jl. Diponegoro, dan Jl. Margo Utomo (ujung utara Malioboro).",
        fasilitas: "Fasilitas: Area trotoar foto yang tertata rapi, lampu sorot malam hari, tempat duduk, dan dekat dengan Stasiun Tugu.",
        maps: "https://maps.google.com/?q=Tugu+Jogja"
    },
    keraton: {
        nama: "Keraton Yogyakarta",
        foto: "keraton.jpg",
        deskripsi: "Istana resmi Kesultanan Ngayogyakarta Hadiningrat yang masih berfungsi sebagai tempat tinggal Sultan sekaligus pusat pelestarian budaya Jawa.",
        sejarah: "Didirikan oleh Pangeran Mangkubumi yang bergelar Sri Sultan Hamengku Buwono I pada tahun 1755 setelah Perjanjian Giyanti. Tata ruang Keraton dibangun mengikuti filosofi Jawa tentang perjalanan hidup manusia dan berada di tengah garis imajiner antara Gunung Merapi dan Laut Selatan.",
        isi: [
            "Kompleks bangsal berarsitektur Jawa klasik seperti Bangsal Kencono dan Bangsal Sri Manganti",
            "Museum koleksi pusaka keraton, kereta kencana, batik keraton, foto raja-raja, dan hadiah dari kerajaan dunia",
            "Pertunjukan seni tradisional harian seperti gamelan, macapat, tari klasik, dan wayang kulit/golek",
            "Kesempatan melihat langsung para Abdi Dalem yang bertugas dengan busana adat Jawa"
        ],
        htm: "Wisatawan Domestik: sekitar Rp 15.000 / dewasa dan Rp 10.000 / anak-anak. Wisatawan Mancanegara: sekitar Rp 25.000 / orang (biaya tambahan kecil jika membawa izin kamera).",
        jam: "Buka: Selasa - Minggu, pukul 08.30 - 14.00 WIB (hari Jumat tutup lebih awal sekitar pukul 11.00 WIB). Libur: Tutup setiap hari Senin dan saat berlangsung upacara adat besar keraton.",
        lokasi: "Lokasi: Jl. Rotowijayan Blok No. 1, Panembahan, Kraton, Kota Yogyakarta (selatan Alun-Alun Utara).",
        fasilitas: "Fasilitas: Pemandu wisata resmi (guide), toilet, area parkir di Alun-Alun Utara, musala, dan toko cenderamata resmi keraton.",
        maps: "https://maps.google.com/?q=Keraton+Yogyakarta"
    }
};

function bukaDetailWisata(id) {
    const w = dataWisata[id];
    if (!w) return;
    document.getElementById('wisataFoto').src = w.foto;
    document.getElementById('wisataFoto').alt = w.nama;
    document.getElementById('wisataNama').textContent = w.nama;
    document.getElementById('wisataDeskripsi').textContent = w.deskripsi;
    document.getElementById('wisataSejarah').textContent = w.sejarah;
    document.getElementById('wisataHtm').textContent = w.htm;
    document.getElementById('wisataJam').textContent = w.jam;
    document.getElementById('wisataLokasi').textContent = w.lokasi;
    document.getElementById('wisataFasilitas').textContent = w.fasilitas;
    document.getElementById('wisataMaps').href = w.maps;

    const ul = document.getElementById('wisataIsi');
    ul.innerHTML = w.isi.map(item => `<li>${item}</li>`).join('');

    document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active-page'));
    document.getElementById('page-wisata-detail').classList.add('active-page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function tutupDetailWisata() {
    document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active-page'));
    document.getElementById('page-wisata').classList.add('active-page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- HALAMAN DETAIL KULINER ---
const dataKuliner = {
    gudeg: {
        nama: "Gudeg Yu Djum",
        foto: "gudeg yu djum.jpg",
        deskripsi: "Gudeg adalah makanan khas Yogyakarta dari nangka muda yang dimasak berjam-jam dengan santan, gula jawa, dan rempah sampai empuk dan berwarna cokelat. Gudeg Yu Djum di Jl. Wijilan sudah dikenal sejak sekitar tahun 1950-an dan sampai sekarang jadi salah satu gudeg paling terkenal di Jogja.",
        ciri: [
            "Gudeg kering dengan rasa manis yang khas",
            "Paket komplet berisi nasi, gudeg, sambal krecek, ayam, dan telur",
            "Telur dimasak lama dengan bumbu sampai meresap",
            "Tersedia kemasan besek dan kendi untuk oleh-oleh",
            "Punya beberapa cabang di Jogja, Sleman, dan Bantul"
        ],
        harga: "Sekitar Rp 20.000 - Rp 60.000 per porsi, tergantung lauk yang dipilih.",
        pasaran: "Gudeg di sentra Wijilan rata-rata dijual Rp 15.000 - Rp 35.000 per porsi.",
        jam: "Setiap hari, sekitar 06.00 - 22.00 WIB.",
        lokasi: "Jl. Wijilan No.167, Panembahan, Kraton, Kota Yogyakarta.",
        sumberNama: "Instagram @gudegyudjum167",
        sumberLink: "https://www.instagram.com/gudegyudjum167/"
    },
    lumpia: {
        nama: "Lumpia Samijaya",
        foto: "lumpia samijaya.webp",
        deskripsi: "Warung lumpia kecil di Jl. Malioboro (depan Hotel Mutiara) yang sudah berdiri sejak tahun 1970-an. Lumpianya baru digoreng saat dipesan, jadi kulitnya masih renyah dan hangat. Warung ini hampir selalu ramai dan sering antre.",
        ciri: [
            "Digoreng saat dipesan sehingga garing dan renyah",
            "Ada varian isi ayam dan telur puyuh spesial",
            "Disajikan dengan bawang putih, acar timun, dan cabai hijau",
            "Cocok jadi camilan sambil jalan-jalan di Malioboro"
        ],
        harga: "Sekitar Rp 6.000 - Rp 8.000 per buah (bisa berubah).",
        pasaran: "Lumpia lain di sekitar Jogja ada yang dijual sekitar Rp 4.000 per buah.",
        jam: "Setiap hari, sekitar 08.00 - 21.00 WIB.",
        lokasi: "Jl. Malioboro No.18, depan Hotel Mutiara, Yogyakarta.",
        sumberNama: "Instagram Lumpia Samijaya",
        sumberLink: "https://www.instagram.com/lumpia_samijaya_malioboro/?hl=id"
    },
    bakpia: {
        nama: "Bakpia Pathok 25",
        foto: "bakpia pathok.jpg",
        deskripsi: "Bakpia adalah kue kecil berkulit lembut dengan isian manis, berasal dari kampung Pathok (Jl. KS Tubun). Bakpia Pathok 25 adalah salah satu merek paling legendaris dan hampir selalu jadi oleh-oleh wajib dari Jogja. Wisatawan bisa membeli langsung di pabriknya.",
        ciri: [
            "Kulit lembut dengan isian kacang hijau, cokelat, keju, dan varian lain",
            "Nama merek memakai angka (nomor rumah tempat usahanya dulu)",
            "Dijual di pabrik dan beberapa toko di Jl. AIP II KS Tubun",
            "Dikemas dalam kotak sehingga mudah dibawa pulang"
        ],
        harga: "Sekitar Rp 30.000 - Rp 55.000 per box, tergantung varian rasa.",
        pasaran: "Bakpia merek lain di Jogja dijual mulai Rp 15.000 sampai Rp 60.000 per box.",
        jam: "Setiap hari, sekitar 06.00 - 21.00 WIB.",
        lokasi: "Pabrik: Sanggrahan Pathuk, Jl. KS Tubun NG I/504, Ngampilan, Yogyakarta.",
        sumberNama: "Instagram Bakpia Pathok",
        sumberLink: "https://www.instagram.com/bakpia25official/"
    },
    klatak: {
        nama: "Sate Klatak Pak Bari",
        foto: "sate.jpeg",
        deskripsi: "Warung sate kambing legendaris di dalam Pasar Wonokromo, Bantul, yang berdiri sejak awal 1990-an. Warung ini baru buka setelah pasar tutup, jadi suasananya malam hari. Pernah dipakai syuting film Ada Apa Dengan Cinta 2 sehingga makin terkenal.",
        ciri: [
            "Daging kambing muda ditusuk dengan jeruji besi sepeda",
            "Nama klatak berasal dari bunyi letupan saat daging dibakar",
            "Bumbunya sederhana sehingga rasa daging tetap terasa",
            "Ada menu lain seperti tongseng dan bakmi",
            "Biasanya ramai, terutama akhir pekan, jadi siap antre"
        ],
        harga: "Sate sekitar Rp 20.000 - Rp 25.000 per porsi (belum termasuk nasi).",
        pasaran: "Sate klatak di warung lain di Jogja sekitar Rp 20.000 - Rp 30.000 per porsi.",
        jam: "Sore sampai tengah malam, sekitar 18.00 - 00.00 WIB (bisa tutup lebih awal kalau habis).",
        lokasi: "Pasar Wonokromo, Jl. Imogiri Timur No.5, Wonokromo, Pleret, Bantul.",
        sumberNama: "Instagram Sate Klatak",
        sumberLink: "https://www.instagram.com/barisate16/"
    },
    joss: {
        nama: "Kopi Joss Lik Man",
        foto: "lik man.jpg",
        deskripsi: "Angkringan Lik Man adalah tempat kopi joss pertama kali dipopulerkan di sekitar Stasiun Tugu pada tahun 1980-an. Usaha keluarganya sudah berjualan kopi dan teh sejak tahun 1964. Nama joss berasal dari bunyi saat arang membara dicelupkan ke dalam kopi.",
        ciri: [
            "Kopi hitam dicelup arang panas yang membara",
            "Rasa kopi jadi lebih halus dan beraroma khas",
            "Menu angkringan lain: nasi kucing, sate-satean, dan jadah bakar",
            "Suasananya santai, biasanya lesehan di malam hari",
            "Punya dua cabang: dekat Stasiun Tugu dan Pasar Kranggan"
        ],
        harga: "Kopi joss sekitar Rp 5.000 - Rp 8.000 per gelas.",
        pasaran: "Kopi joss di angkringan lain di sekitar Tugu rata-rata sekitar Rp 5.000.",
        jam: "Cabang dekat Stasiun Tugu sekitar 15.00 - 01.00 WIB, cabang Pasar Kranggan sekitar 16.00 - 01.00 WIB.",
        lokasi: "Dekat Stasiun Tugu (Jl. Pasar Kembang) dan Pasar Kranggan, Jl. Poncowinatan No.7.",
        sumberNama: "Instagram Kopi Jos",
        sumberLink: "https://www.instagram.com/kopijoslikman/"
    },
    coklat: {
        nama: "Coklat Monggo",
        foto: "coklat monggo.jpg",
        deskripsi: "Coklat Monggo adalah cokelat lokal Jogja yang dirintis oleh Thierry Detournay, seorang chocolatier asal Belgia, sejak awal tahun 2000-an. Resepnya bergaya Belgia tetapi memakai kakao Indonesia. Nama Monggo diambil dari bahasa Jawa yang artinya silakan, dan kini jadi salah satu oleh-oleh cokelat paling terkenal dari Jogja.",
        ciri: [
            "Punya banyak varian rasa unik, termasuk isian rempah seperti jahe, kayu manis, kopi, dan cabai",
            "Dikemas dengan aluminium foil berlapis kertas daur ulang yang ramah lingkungan",
            "Tersedia kemasan gift dan souvenir yang siap dijadikan oleh-oleh",
            "Ada museum dan pabrik di Kasihan, Bantul, serta House of Chocolate & Gelato di Tirtodipuran",
            "Pengunjung bisa belajar proses pembuatan cokelat dan mencoba mencetak cokelat sendiri"
        ],
        harga: "Mulai sekitar Rp 15.000 per bungkus sampai sekitar Rp 200.000, tergantung ukuran dan varian.",
        pasaran: "Cukup ramah di kantong untuk oleh-oleh. Tiket museum dan pabriknya sekitar Rp 40.000 (data tahun 2023).",
        jam: "Museum: Senin - Kamis 09.00 - 17.00 WIB, Jumat - Minggu 09.00 - 18.00 WIB (data tahun 2023).",
        lokasi: "House of Chocolate Monggo, Jl. Tirtodipuran No.10, Mantrijeron, Yogyakarta. Museum dan pabrik: Jl. Tugu Gentong, Kasihan, Bantul.",
        sumberNama: "Instagram Chocolate Monggo",
        sumberLink: "https://www.instagram.com/chocolatemonggo/"
    },
    kukus: {
        nama: "Bakpia Kukus Tugu Jogja",
        foto: "bakpia kukus tugu.webp",
        deskripsi: "Bakpia Kukus Tugu Jogja adalah merek bakpia modern yang didirikan pada tahun 2017 oleh Anggara Kasih Nugroho dan Rizka Wahyu Romadhona. Berbeda dengan bakpia biasa yang dipanggang, bakpia ini dikukus sehingga teksturnya lebih lembut dan basah.",
        ciri: [
            "Dimasak dengan cara dikukus, bukan dipanggang",
            "Tekstur lembut dan basah di mulut",
            "Tersedia berbagai pilihan varian isian",
            "Dijual dalam kemasan kotak sehingga mudah dibawa pulang",
            "Punya beberapa gerai, antara lain di Jl. Kaliurang dan Jl. Magelang"
        ],
        harga: "Sekitar Rp 20.000 - Rp 25.000 per box.",
        pasaran: "Bakpia panggang merek lain seperti Pathok 25 dijual sekitar Rp 30.000 - Rp 55.000 per box.",
        jam: "Setiap hari, sekitar 06.00 - 22.00 WIB.",
        lokasi: "Jl. Kaliurang Km 5,5 No.10A, Manggung, Caturtunggal, Depok, Sleman.",
        sumberNama: "Instagram Bakpia Kukus Tugu Jogja",
        sumberLink: "https://www.instagram.com/bakpiatugujogja/"
    }
};

function bukaDetail(id) {
    const d = dataKuliner[id];
    if (!d) return;

    document.getElementById('detailNama').textContent = d.nama;
    document.getElementById('detailDeskripsi').textContent = d.deskripsi;
    document.getElementById('detailHarga').textContent = "Harga: " + d.harga;
    document.getElementById('detailPasaran').textContent = "Pasaran: " + d.pasaran;
    document.getElementById('detailJam').textContent = d.jam;
    document.getElementById('detailLokasi').textContent = d.lokasi;
    document.getElementById('detailFoto').src = d.foto;
    document.getElementById('detailFoto').alt = d.nama;

    const daftarCiri = document.getElementById('detailCiri');
    daftarCiri.innerHTML = "";
    d.ciri.forEach(teks => {
        const li = document.createElement('li');
        li.textContent = teks;
        daftarCiri.appendChild(li);
    });

    const sumber = document.getElementById('detailSumber');
    sumber.textContent = d.sumberNama;
    sumber.href = d.sumberLink;

    document.querySelectorAll('.page-section').forEach(page => {
        page.classList.remove('active-page');
    });
    document.getElementById('page-kuliner-detail').classList.add('active-page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function tutupDetail() {
    document.querySelectorAll('.page-section').forEach(page => {
        page.classList.remove('active-page');
    });
    document.getElementById('page-kuliner').classList.add('active-page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- LOGIKA KIRIM PESAN HUBUNGI KAMI KE WHATSAPP ---
const touristForm = document.getElementById('touristForm');

if (touristForm) {
    touristForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const nama = document.getElementById('nama').value;
        const email = document.getElementById('email').value;
        const pesan = document.getElementById('pesan').value;

        const nomorWA = "6289681508105";
        const teksWA = `Halo Admin JogjaGuide!\n\nNama: ${nama}\nEmail: ${email}\nPertanyaan: ${pesan}`;

        window.open(`https://wa.me/${nomorWA}?text=${encodeURIComponent(teksWA)}`, '_blank');
        touristForm.reset();
    });
}

// --- FUNGSI BANTU LINK INTERNAL ---
function pindahKeMenu(pageId) {
    const targetNav = document.querySelector(`.nav-link[onclick*="'${pageId}'"]`);
    switchPage(pageId, targetNav);
}