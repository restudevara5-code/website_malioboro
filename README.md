# JogjaGuide.Web — Panduan Wisata Digital Kawasan Malioboro

**JogjaGuide.Web** adalah aplikasi web panduan wisata interaktif berbasis web yang menyajikan informasi sejarah, zonasi denah pedestrian, destinasi wisata, kuliner khas, atraksi seni budaya, serta fitur ulasan pengunjung untuk kawasan Malioboro, Yogyakarta.

Proyek ini dikembangkan untuk memenuhi Tugas Besar mata kuliah **Pemrograman Web 1** (Semester 5 — Teknik Informatika, Universitas Pamulang).

---

## Live Demo
Website aktif dapat diakses secara online melalui alamat berikut:  
**[https://jogjaguide.site.je/](https://jogjaguide.site.je/)**

---

## Fitur Utama
* **Beranda & Sejarah Malioboro:** Mengulas sejarah singkat Jalan Malioboro sejak tahun 1756 serta filosofi Garis Sumbu Filosofis Yogyakarta.
* **Denah & Zonasi Kawasan:** Panduan navigasi rute jalan kaki yang terbagi menjadi Zona Utara, Zona Tengah, dan Zona Selatan.
* **Rekomendasi Wisata & Kuliner:** Daftar destinasi ikonik dan kuliner khas Yogyakarta beserta rincian informasi tempat.
* **Atraksi Budaya Multimedia:** Pemutar video suasana kawasan Malioboro dan audio musik tradisional angklung jalanan (di-hosting melalui GitHub Releases).
* **Testimoni Pengunjung Dinamis:** Form ulasan interaktif berbasis PHP dan database MySQL yang menyimpan dan menampilkan pengalaman pengunjung secara langsung.
* **Hubungi Kami & Sitemap:** Integrasi kontak WhatsApp langsung serta peta navigasi seluruh bagian halaman website.

---

## Teknologi & Arsitektur
* **Frontend:** HTML5, CSS3 (Google Fonts: *Playfair Display* & *Plus Jakarta Sans*), JavaScript (Vanilla JS)
* **Backend:** PHP 8
* **Database:** MySQL (`db_jogjaguide`)
* **Hosting & Media Server:**
  * Web & Database Hosting: **InfinityFree**
  * Media File Storage (Video & Audio): **GitHub Releases**

---

## Struktur File Proyek
```text
├── index.html            # Halaman utama & seluruh bagian konten
├── style.css             # Styling tampilan, tipografi, dan tata letak responsif
├── script.js             # Logika navigasi halaman, multimedia, dan interaktivitas
├── koneksi.php           # Konfigurasi koneksi database MySQL
├── proses_komentar.php   # Pemrosesan penyimpanan data ulasan testimoni
├── db_jogjaguide.sql     # Struktur dan data tabel database MySQL
└── assets/               # Kumpulan aset gambar website
