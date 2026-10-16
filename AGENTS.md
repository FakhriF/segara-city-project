# AGENTS.md — Panduan Handover & Standar Operasional Kota Segara

Dokumen ini adalah panduan resmi dan komprehensif bagi seluruh AI agent (Antigravity, Claude, Copilot, Cursor, dll.) serta pengembang yang bekerja di repositori **Kota Segara Web** (`segara-cities-web`).

> [!IMPORTANT]
> **Selalu baca dokumen ini sebelum memulai sesi pengerjaan baru.** Dokumen ini merangkum arsitektur teknis, aturan *worldbuilding* & *lore* kota fiksi, transisi aset karakter 3D VRoid, standar penulisan berita multi-perspektif, serta sistem publikasi laporan tahunan.

---

## 📑 Daftar Isi
1. [Tentang Proyek & Filosofi Kota Segara](#1-tentang-proyek--filosofi-kota-segara)
2. [Stack Teknis & Perintah Pengembangan](#2-stack-teknis--perintah-pengembangan)
3. [Tokoh Kepemimpinan & Standar Aset 3D VRoid](#3-tokoh-kepemimpinan--standar-aset-3d-vroid)
4. [Pedoman Penulisan Berita (News Writing Standard)](#4-pedoman-penulisan-berita-news-writing-standard)
5. [Sistem Publikasi Laporan Tahunan (Annual Report)](#5-sistem-publikasi-laporan-tahunan-annual-report)
6. [Geografi Distrik & Garis Waktu Lore (2031–2034)](#6-geografi-distrik--garis-waktu-lore-20312034)
7. [Status Terkini Kota (Handover State per Pertengahan 2034)](#7-status-terkini-kota-handover-state-per-pertengahan-2034)
8. [Aturan Kolaborasi & Kebiasaan Pengguna (Fakhri)](#8-aturan-kolaborasi--kebiasaan-pengguna-fakhri)

---

## 1. Tentang Proyek & Filosofi Kota Segara

* **Pencipta**: Fakhri (`hexwhite`).
* **Sifat Proyek**: Kota fiksi modern yang disimulasikan secara langsung di dalam game **Cities: Skylines**, kemudian diekspresikan menjadi portal web kota metropolitan otentik layaknya situs resmi pemerintah daerah di Indonesia.
* **Tujuan Portal**: Menampilkan portal informasi publik yang hidup dan kaya cerita:
  * Rilis pers resmi birokrasi Balai Kota.
  * Jurnalisme investigatif independen (*The Segara Post*).
  * Laporan lapangan pro-warga (*Radar Segara*).
  * Dinamika cuitan netizen media sosial.
  * Laporan akuntabilitas keuangan dan pembangunan tahunan.

Setiap peristiwa di website ini berakar dari mekanik nyata permainan *Cities: Skylines* (seperti kemacetan simpang tol, defisit kas fiskal per tick, bencana tsunami/tornado, alih fungsi *zoning*, hingga aktivasi bendungan PLTA).

---

## 2. Stack Teknis & Perintah Pengembangan

### Spesifikasi Teknologi
* **Framework**: [Astro 7](https://astro.build) (Mode SSG / Hybrid dengan `@astrojs/cloudflare`).
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com) (via `@tailwindcss/vite`) + [Flowbite](https://flowbite.com).
* **Package Manager**: [Bun](https://bun.sh).
* **Deployment Target**: Cloudflare Pages / Workers via Wrangler (`wrangler.jsonc`).

### Perintah Esensial

```bash
# Menjalankan Dev Server (WAJIB gunakan flag --background)
astro dev --background

# Mengelola server latar belakang
astro dev status    # Cek status server
astro dev logs      # Cek log keluaran server
astro dev stop      # Menghentikan server

# Memeriksa kompilasi & build (Uji integritas sebelum commit)
bun run build

# Menjalankan preview hasil build lokal
bun run preview
```

> [!WARNING]
> Jangan menjalankan server dev Astro dalam mode interaktif biasa di terminal tanpa flag `--background`, karena dapat mengunci sesi shell background agent.

---

## 3. Tokoh Kepemimpinan & Standar Aset 3D VRoid

Kota Segara memiliki tiga tokoh eksekutif sentral di Balai Kota:

1. **Walikota Heksu Howaito**: 
   * Sosok pemimpin yang tenang, pragmatis, dan dekat dengan warga.
   * Sangat memegang prinsip tidak membebani masyarakat dengan kenaikan pajak di tengah krisis.
   * Bersikap transparan dan kooperatif penuh terhadap investigasi independen maupun aparat penegak hukum.
2. **Wakil Walikota / Kepala BKD Ake Riyu**:
   * Pengelola fiskal kota, berlatar belakang teknokrat akuntansi yang presisi dan jujur.
   * Penggagas reformasi laporan kuartalan menjadi Laporan Perkembangan Tahunan.
   * Berani membeberkan fakta keuangan kas kota yang minus (-$30.000/tick) demi akuntabilitas publik.
3. **Kadishub Kirwanto, S.T., M.Sc.**:
   * Kepala Dinas Perhubungan Kota Segara. Bertipe *problem solver* lapangan yang enerjik.
   * Mengatur armada Trans Segara, rekayasa contraflow, pengadaan bus cepat, penanganan macet tol, dan pembukaan simpang susun darurat.
4. **Tokoh Lain Terkait**:
   * *Teguh Prasetia*: Mantan Kadis Pekerjaan Umum (PU), dicopot dan ditahan KPK/Kepolisian pada Januari 2034 atas kasus korupsi konstruksi jembatan tol.
   * *Bapak Setrumiadi*: Kepala Perusahaan Listrik Segara (PLS), penanggung jawab pasokan daya dan jaringan transmisi/SUTET kota.
   * *Bayu Nimbus*: Kepala Badan Meteorologi Segara (BMS) definitif (sejak Mei 2034); mengelola 5 radar Doppler, sirine, dan siaran peringatan cuaca/bencana.
   * *Damar Bara*: Kepala Dinas Pemadam Kebakaran Kota Segara. Menangani insiden kebakaran infrastruktur (menara/SUTET) imbas cuaca ekstrem.

### ⚠️ Aturan Aset Karakter: Transisi 3D VRoid (PENTING)

* **Status Karakter 2D**: Awalnya karakter dibuat menggunakan generator 2D Picrew. Format ini **sudah resmi dihentikan (deprecated)** karena keterbatasan variasi pose dan hilangnya sumber aset 2D.
* **Format Standar Baru (3D VRoid)**: Seluruh karakter utama kini diwujudkan dalam model 3D VRoid Studio yang telah di-render rapi dan dioptimasi ke format WebP.
* **Lokasi Aset 3D Resmi**:
  * Walikota Heksu: `src/assets/images/pemerintahan/heksu_3d.webp`
  * Wawali Ake Riyu: `src/assets/images/pemerintahan/ake_3d.webp`
  * Kadishub Kirwanto: `src/assets/images/pemerintahan/kirwanto_3d.webp`

> [!CAUTION]
> **ATURAN WAJIB BAGI AGENT:**
> * Seluruh halaman baru, artikel berita tahun 2034 ke atas, publikasi laporan tahunan, dan halaman pimpinan (`src/pages/tentang/pemerintahan.astro`) **WAJIB HANYA MENGGUNAKAN** file `*_3d.webp`.
> * Gambar 2D lama (`heksu.webp`, `ake.webp`, `kirwanto.webp`) dipertahankan hanya sebagai arsip historis artikel tahun 2031–2033 dan tidak boleh dipakai untuk konten masa kini.

---

## 4. Pedoman Penulisan Berita (News Writing Standard)

Berita Kota Segara dikelola menggunakan fitur Astro Content Collections di direktori:
`src/content/news/[YYYY]/[MM-DD]-[slug].md`

### Skema Frontmatter

```yaml
---
title: "Judul Berita Menarik, Tegas, dan Lugas"
date: "YYYY-MM-DD"
category: "Infrastruktur" | "Transportasi" | "Politik & Pemerintahan" | "Sosial" | "Ekonomi" | "Lingkungan" | "Tata Kota"
tags: ["Kata Kunci 1", "Nama Tokoh", "Distrik Terkait", "Topik"]
isHeadline: true # pasang true jika berita peristiwa besar/game changer
image: "../../../assets/berita/[YYYY]/[nama-file].webp"
summary: "Satu atau dua kalimat ringkasan padat sebagai pengantar dan teaser kartu."
---
```

### Struktur Wajib Artikel (Formula 4 Perspektif Media)

Setiap artikel berita berita utama disusun dengan gaya jurnalistik multi-perspektif berikut:

```markdown
## 🏛️ Rilis Resmi Humas Pemkot / Dinas Terkait
(Penjelasan formal dari sudut pandang pemerintah, memuat pernyataan resmi Walikota Heksu, Kadishub Kirwanto, atau Kepala BKD Ake Riyu dengan gelar lengkap dan nada birokratis-solutif.)

---

## 📰 The Segara Post (Sudut Pandang Investigatif & Ekonomi/Kebijakan)
(Analisis kritis dari media cetak ternama Kota Segara. Menyoroti dampak fiskal, kelemahan perencanaan tata kota, transparansi tender, serta risiko jangka panjang bagi dunia usaha.)

---

## 📰 Radar Segara (Sudut Pandang Human-Interest & Suara Warga Lapangan)
(Laporan langsung dari jalanan atau lokasi kejadian. Menampilkan kutipan wawancara warga lokal, sopir truk, komuter, pedagang kecil yang terdampak langsung oleh peristiwa.)

---

## 💬 Gaduh di Media Sosial (#Tagar1 #Tagar2 #Tagar3)
- **@UsernameKreatif:** _"Komentar netizen yang lucu, kritis, atau panik."_
- **@WargaLokal_SG:** _"Komentar perspektif warga sehari-hari."_
- **@AnakTeknik_Segara:** _"Komentar mengamati aspek teknis/konstruksi."_
- **@PengamatSkylines:** _"Komentar dengan sindiran halus pada gameplay game."_

<!-- ---

### 🎮 Dampak Terkini di Game
*   Mekanik Simulasi (Cities: Skylines):
    *   Deskripsi dampak mekanik game (traffic flow %, status zonasi R/C/I, pemadaman listrik, dsb).
-->
```

### Konvensi Format & Gaya (WAJIB DIIKUTI)

Seluruh artikel baru **wajib seragam** dengan konvensi arsip yang sudah terbentuk. Referensi utama adalah 20+ artikel 2033–2034 yang sudah ada; jangan memperkenalkan gaya penyajian baru tanpa arahan Fakhri.

1. **Label header pemerintah**: pakai `## 🏛️ Rilis Resmi Humas Pemkot Segara`. Jika melibatkan instansi lain, sisipkan dengan pola sama: `... Humas Pemkot & Dishub Segara`, `... & BPBD Segara`, `... & BKD Segara`, `... & Badan Meteorologi Segara (BMS)`. Situasi darurat boleh memakai `## 🏛️ Rilis Darurat Pemkot & BPBD Segara`. **Jangan** menambah kata "Kota" ("Humas Pemkot Kota Segara" salah).
2. **Header media WAJIB berdeskriptor**: selalu bubuhkan parenthetical singkat yang merangkum sudut pandang section, contoh `## 📰 The Segara Post (Independensi Lembaga & Transparansi Seleksi)` dan `## 📰 Radar Segara (Pasar Sepi, Sirine Berbunyi & Warga Bertahan di Rumah)`. Header media tanpa parenthetical dianggap menyimpang dari gaya rumah.
3. **Header medsos**: `## 💬 Gaduh di Media Sosial (#Tagar1 #Tagar2 #Tagar3)`, isi 3–5 tagar tematik.
4. **Dateline tebal di awal section**: setiap section dibuka `**LOKASI** — ...` (mis. `**BALAI KOTA** —`, `**PASIR PUTIH** —`) atau `**ANALISIS ...** —` untuk media. Penanda gaya ini tidak boleh dihilangkan.
5. **Pola sudut pandang**: *The Segara Post* dibuka dateline `**ANALISIS ...** —` (mis. `**ANALISIS EKONOMI & PASAR MODAL** —`), disusul framing yang menjadikan media sebagai subjek ("penelusuran/laporan mendalam/pemerhati ... *The Segara Post*"), lalu satu **blockquote kutipan analis/sumber** yang diatribusikan (`ulas/ujar/tulis analis ... *The Segara Post*`). **Jangan** memakai headline ALL-CAPS + daftar bernomor "Pertama/Kedua/Ketiga" sebagai kerangka utama. *Radar Segara* dibuka dateline lokasi lalu reproduksi lapangan ("Pantauan tim redaksi *Radar Segara* ...") dan 2–3 kutipan warga (nama + usia + profesi/distrik, dengan kata pengantar `ujar/keluh/ucap/tutur/sembur`).
6. **Wawancara tidak dipecah jadi section sendiri** di dalam artikel peresmian. Pernyataan tokoh — termasuk wawancara terpisah seperti Ake Riyu — dirangkai sebagai paragraf + blockquote di dalam section pemerintah yang relevan. Format wawancara berdiri sendiri (satu meja, tanya-jawab) hanya untuk artikel wawancara khusus.
7. **Nada prosa**: padat dan berita, hindari esai bertele-tele. Istilah teknis boleh diberi glosarium Inggris dalam *italic* di tanda kurung (mis. *mixed-use*, *contraflow*).
8. **Proporsi**: section pemerintah paling detail (3–6 paragraf), section media 3–5 paragraf, section medsos 5 komentar dengan username bervariasi.

### Tips & Catatan Gaya Penulisan Berita:
1. **Refresh Akun Media Sosial**: Jangan memakai nama akun netizen yang itu-itu saja di setiap berita. Variasikan nama akun, persona (mahasiswa, pengusaha pabrik, bapak-bapak pos ronda, komuter), dan gaya bicaranya.
2. **Hindari Nama Orang Nyata di Dunia Nyata**: Nama tokoh fiksi pejabat baru, kontraktor, atau saksi harus fiktif dan unik agar tidak menyinggung orang asli di kehidupan nyata.
3. **Hindari Nama Kota/Negara Asli**: Ini adalah kota fiksi. Jangan memakai nama kota atau negara nyata di artikel. Bila terpaksa merujuk, **samarkan** memakai nama lama atau ciri khasnya agar hanya samar-samar dikenali. Konvensi yang sudah berlaku: **Batavia = Jakarta** (contoh: *Trans Batavia*, "bursa efek pertama di luar Batavia"). Acuan generik seperti "kawasan timur" atau "negeri ini" lebih disukai daripada menyebut negara secara eksplisit.
4. **Komentar Mekanik Game di Akhir File**: Selalu sertakan catatan mekanik simulasi game *Cities: Skylines* di dalam komentar HTML `<!-- ... -->` di bagian paling bawah artikel markdown.
5. **Pemanfaatan Foto Screenshot**: Periksa folder `src/assets/berita/[YYYY]/` atau `public/images/berita/[YYYY]/`. User (Fakhri) rutin mengunggah tangkapan layar in-game untuk disematkan sebagai hero image artikel.

---

## 5. Sistem Publikasi Laporan Tahunan (Annual Report)

Mulai Tahun Anggaran 2033 (yang dirilis Februari 2034), sistem pelaporan kota mengalami reformasi dari **Laporan Kuartal** menjadi **Laporan Perkembangan Tahunan (Annual Development Report)**.

### Komponen Laporan:
1. **Naskah Dokumen Arsip Resmi (Plaintext / Legal Draft)**:
   * Tersimpan di: `public/docs/txts/Annual_Development_Report_[YYYY].txt`
   * Berisi analisis fiskal lengkap, tabel matriks capaian target fisik per sektor, dan lampiran regulasi.
2. **Halaman Web Interaktif**:
   * Tersimpan di: `src/pages/publikasi/laporan-tahunan-[YYYY].astro`
   * Terdiri dari Dashboard KPI fiskal, Kartu Sambutan Walikota Heksu & Kepala BKD Ake Riyu (menggunakan foto `*_3d.webp`), Matriks Proyek Strategis, Kaleidoskop 12 Bulan Foto Otentik, dan Galeri Potret Kota.
3. **Integrasi Portal Publikasi**:
   * Dihubungkan pada halaman utama publikasi: `src/pages/publikasi.astro`.

### Prinsip Desain Laporan Tahunan:
* **Tema Visual**: Harus berdesain **terang, cerah, bersih, modern, dan prestisius** (dominasi warna putih, abu-abu lembut slate-50, aksen biru royal/cyan, dan tipografi tegas). Hindari latar belakang gelap total.
* **Foto Otentik 12 Bulan**: Seluruh 12 bulan pada linimasa tahunan wajib dilengkapi thumbnail foto berita asli dari peristiwa kota tahun bersangkutan.
* **Print-to-PDF Friendly**: Dilengkapi tombol cetak dan CSS `@media print` agar warga atau evaluator dapat mencetak langsung halaman menjadi dokumen PDF formal yang rapi tanpa elemen navigasi website.

---

## 6. Geografi Distrik & Garis Waktu Lore (2031–2034)

### Karakteristik Distrik Kota Segara:
* **Pasir Putih**: Wilayah pesisir bersejarah, pusat wisata bahari, dan pemukiman padat. Mengalami hantaman tsunami besar pada Agustus 2033 dan memiliki simpul bottleneck exit tol utama.
* **Pasir Batu**: Wilayah perbukitan transit. Lokasi Stasiun Kereta Api Jarak Jauh (KAJJ) Pasir Batu berkonsep TOD, sempat dihantam tornado Oktober 2033, kini menjadi pusat penampungan relokasi warga.
* **Ujung Muara**: Kawasan muara sungai, pusat pendidikan dan pemerintahan awal. Menampung Gedung Pelayanan Publik dan Kampus Utama Universitas Segara.
* **Tanjung Karang**: Distrik pemukiman terencana baru yang diresmikan Juli 2033 dengan fasilitas community school terpadu.
* **Kawasan Industri Baru**: Zona manufaktur dan pergudangan raksasa. Menjadi pusat polemik setelah satu-satunya akses jembatan tol layang ambruk awal 2034.
* **Dataran Hijau / Hijau Datar (DHCBD)**: Distrik perluasan modern. Awalnya direncanakan sebagai sentra gedung perkantoran megah, namun dialihkan ke apartemen residensial akibat tingginya kebutuhan hunian. Menampung Kantor Pos Pusat (Sorting Facility) Pos Sagara dan pintu exit tol baru.
* **Karang Tengah**: Mini-distrik berkonsep apartemen medium-rise (20–30 gedung 4–5 lantai) yang dibangun kilat pada April 2034 khusus untuk memompa kas pajak kota.

---

### Kronologi Garis Waktu (Timeline)

#### 2031–2032 (Masa Perintisan & Penataan Awal)
* Pembangunan pemukiman perintis, kemunculan asap industri berat (*Kabut Kemakmuran*), penataan simpang tol, pengangkatan Kirwanto sebagai Kadishub dan Ake Riyu sebagai Kepala BKD.

#### 2033 (Tahun Pembangunan Masif & Bencana Ganda)
* **Mei–Juli**: Peresmian Kawasan Industri Baru, Gedung BPBD, dan Distrik Tanjung Karang.
* **Agustus**: Bencana Tsunami Pasir Putih meluluhlantakkan dua kawasan residensial pesisir; dimulainya apartemen transisi. Reformasi pelaporan tahunan oleh Ake Riyu.
* **Oktober**: Bencana Angin Tornado menerjang Pasir Batu dan Pasir Putih (~900 korban jiwa). Pemkot Segara meresmikan 5 Menara Radar Cuaca Doppler dan integrasi *Building Management System* (BMS).
* **November**: Kontroversi pengadaan 10 bus bekas ex-Trans Batavia oleh Kirwanto untuk koridor 1E & 1F Trans Segara. Peresmian 3 Child Health Care Center.
* **Desember**: Peresmian Stasiun Kereta Api Jarak Jauh (KAJJ) Pasir Batu & Koridor 5. Krisis operasional Trans Segara memuncak: armada dihentikan sementara per 26 Desember untuk evaluasi rute, memicu kemacetan horor, hingga akhirnya dirampingkan dari 10 rute menjadi 5 rute utama.

#### 2034 (Tahun Krisis Fiskal, Skandal Tol, & Ekspansi Baru)
* **Januari**: 
  * Bentang tengah Jembatan Tol Kawasan Industri Baru runtuh mendadak. Ratusan truk ekspedisi terisolasi.
  * Contraflow diberlakukan di bentang sisa.
  * Kadis PU Teguh Prasetia dan kontraktor ditangkap oleh pihak Kepolisian & KPK atas temuan korupsi pengurangan spesifikasi material jembatan.
  * Walikota Heksu Howaito meminta maaf di depan KPK dan mengumumkan kerja sama penyelidikan penuh.
* **Februari**:
  * Walikota Heksu mengerahkan auditor independen memeriksa seluruh administrasi Balai Kota.
  * Laporan Tahunan 2033 resmi ditunda peluncurannya ke pertengahan Februari 2034 akibat audit.
  * Radar Segara menerbitkan ulasan bedah Laporan Tahunan 2033.
  * Pemkot memulai proyek perluasan Distrik Dataran Hijau.
* **Maret**:
  * Walikota Heksu meresmikan layanan Pos Sagara (9 kantor cabang di 5 distrik + Central Sorting Facility di Dataran Hijau).
  * Investigasi *The Segara Post*: Lahan perkantoran DHCBD Dataran Hijau mendadak beralih fungsi menjadi hunian apartemen karena demand perumahan yang tinggi.
* **April**:
  * **Wawancara Eksklusif Ake Riyu**: Kas keuangan Kota Segara diambang minus berdarah-darah, merugi hingga -$30.000 per tick. Walikota Heksu bersikukuh menolak opsi penaikan pajak demi melindungi daya beli warga.
  * Horor kemacetan 6 km di gerbang keluar tol Pasir Putih imbas bottleneck lampu merah pertigaan.
  * Rencana darurat pembukaan exit tol baru langsung menuju Dataran Hijau guna memecah arus kendaraan.
  * Peresmian Mini Distrik Karang Tengah (20–30 gedung apartemen) guna mendongkrak pemasukan kas kota.
* **Mei**:
  * Pembukaan lajur sementara exit tol Dataran Hijau (awalnya satu arah, lalu diuji coba dua arah).
  * PLS (Perusahaan Listrik Segara) mengaktifkan kembali PLTA hidroelektrik lama yang sempat dimatikan karena lonjakan kebutuhan daya listrik kota.
  * Pemasangan *sound barrier* di sepanjang jalan tol Segara.
  * Pengangkatan **Bayu Nimbus** sebagai Kepala Badan Meteorologi Segara (BMS) definitif, menuntaskan janji Heksu melepas rangkap jabatan Plt.
* **Juni**:
  * Wawancara Khusus Kadishub Kirwanto (*The Segara Post*): Penjelasan mengapa perbaikan permanen jembatan tol industri masih ditunda (kondisi tanah labil, biaya ekstra besar, sementara contraflow masih sangat memadai dan lancar).
* **Juli**:
  * Peresmian **Gedung Bursa Efek Segara (Segara Exchange)** — bursa modal pertama di luar Batavia — sekaligus pembukaan kawasan **mixed-use Dataran Hijau** (residensial + perkantoran).
  * BMS mengeluarkan **Peringatan Dini Cuaca Ekstrem disertai petir**; warga diminta tetap di rumah hingga peringatan resmi dicabut.
  * Sambaran petir berintensitas tinggi menghanguskan beberapa menara **SUTET**; listrik **Dataran Hijau, Karang Tengah, & sebagian Hijau Datar padam** dini hari. PLS (Kepala **Setrumiadi**) menargetkan pemulihan secepatnya.
  * **Dua menara Radio Peringatan Bencana** tersambar petir & terbakar. Damkar (Kepala **Damar Bara**) kesulitan memadamkan (komponen listrik + ketinggian menara); Walikota Heksu menjajaki pinjaman **helikopter pemadam udara** dari kota tetangga. BMS mengalihkan siaran ke sirine & kanal digital.

---

## 7. Status Terkini Kota (Handover State per Pertengahan 2034)

Jika Anda melanjutkan pengembangan berita atau halaman web berikutnya, perhatikan **keadaan terkini (status quo)** berikut:

1. **Jembatan Tol Industri**: Masih berstatus penanganan sementara dengan sistem contraflow 1 lajur. Penyelidikan KPK atas kontraktor terus berjalan. Belum ada proyek perbaikan bentang permanen karena tanah belum stabil pasca-bencana.
2. **Exit Tol Dataran Hijau**: Sudah berfungsi dalam mode uji coba dua arah, berhasil meredakan macet parah di Pasir Putih.
3. **Kondisi Kas Fiskal**: Masih dalam pengawasan ketat BKD. Defisit kas ditekan melalui optimalisasi retribusi BUMD (Trans Segara, Pos Sagara) dan pajak dari apartemen baru di Dataran Hijau & Karang Tengah tanpa menaikkan tarif pajak dasar.
4. **Karakter Pemimpin**: Tetap tampil kompak dan aktif di publik dengan aset visual 3D VRoid (`*_3d.webp`).
5. **Bursa Efek Segara & BMS**: Segara Exchange (pasar modal) baru diresmikan Juli 2034 di Dataran Hijau; BMS dipimpin Kepala definitif **Bayu Nimbus** dengan 5 radar Doppler + sirine yang berfungsi penuh untuk peringatan dini.
6. **Aset Gambar**: Fakhri secara berkala menambahkan aset foto tangkapan layar baru di folder `src/assets/berita/2034/` atau `public/images/berita/2034/`. Selalu tanyakan atau cocokkan nama file gambar yang telah disediakan Fakhri saat memperbarui thumbnail berita.

---

## 8. Aturan Kolaborasi & Kebiasaan Pengguna (Fakhri)

* **Gaya Berkomunikasi**: Santai, kolaboratif, terbuka terhadap usulan kreatif dan pengembangan cerita yang masuk akal (*grounded*).
* **Eksekusi Proaktif**: Jika diminta menyusun draft berita atau halaman baru, rancang secara utuh dan tawarkan sudut pandang berita yang menarik sebelum melakukan penyesuaian akhir.
* **Menjaga Konsistensi Teknis**: Jangan mengubah struktur direktori konten atau menghapus metadata frontmatter yang telah ada. Selalu jalankan `bun run build` setelah melakukan modifikasi kode Astro untuk memastikan situs terkompilasi bersih tanpa galat.

---

*Dokumen ini dibuat untuk menjamin transisi dan keberlanjutan kerja yang mulus antar-agen AI di repositori Kota Segara.*
