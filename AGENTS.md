# AGENTS.md — Panduan Kota Segara v2 (Era Maritim & Pelabuhan)

Dokumen ini adalah panduan resmi bagi seluruh AI agent dan pengembang yang bekerja pada repositori **Kota Segara Web** (`segara-cities-web`), mulai dari cabang `rework/v2`.

> [!NOTE]
> Seluruh arsip Era 1 (2031–2034, 138 artikel, Laporan Tahunan 2033, aset 3D VRoid, dan screenshot lama) disimpan secara permanen di cabang Git `archive/segara-v1` (tag `v1-legacy`). Jangan menghapus cabang/tag tersebut.

---

## 1. Filosofi & Arah Kota (v2)

* **Pencipta**: Fakhri (`hexwhite`).
* **Basis Simulasi**: Kota pesisir fiksi yang dibangun ulang dari awal di **Cities: Skylines** dengan fokus utama pada **kawasan pelabuhan, logistik laut, dan koridor pantai**.
* **Karakter Portal**: Memadukan tampilan portal pemerintah daerah Indonesia yang rapi dan tenang dengan satir ringan yang jujur — siaran pers resmi Diskominfo terdengar sangat birokratis dan "menjilat" pimpinan, lalu diseimbangkan oleh media independen dan tanggapan warga.

---

## 2. Stack Teknis & Perintah

* **Framework**: Astro 7 (static build dengan `@astrojs/cloudflare`).
* **Styling**: Tailwind CSS v4 (tanpa Flowbite dan tanpa DaisyUI).
* **Ikon**: Iconify lokal via `@iconify-json/lucide` + `@iconify/utils`, dibungkus komponen `src/components/UiIcon.astro`.
* **Parser Berita**: `marked` dipakai pada `src/lib/parseNewsPerspectives.ts` untuk memecah satu file Markdown menjadi panel tab sudut pandang.
* **Package Manager**: Bun (`bun install`, `bun run build`, `bun run preview`).

```bash
# Cek kompilasi & hasil build (wajib sebelum commit)
bun run build

# Menjalankan preview lokal
bun run preview
```

---

## 3. Aturan Visual & Anti-AI-ish (WAJIB)

* **Tanpa emoji di UI**: Jangan memakai emoji pada navbar, tombol, tab, badge, kartu, halaman statis, maupun heading `##` di artikel berita. Gunakan `<UiIcon name="..." />` (Lucide icon via Iconify).
* **Estetika yang diwajibkan**: Civic-editorial tenang ala portal pemerintah modern dan koran nasional — garis tipis (`1px` hairline), permukaan datar kertas-dan-tinta, sudut tegas (`rounded-sm`/`rounded-md`), lebar baca nyaman (`max-w-[66ch]`).
* **Palet utama**:
  * Maritime Navy: `#0F2235`
  * Maritime Teal (aksen resmi/Diskominfo): `#0F5266`
  * Harbor Ochre (aksen Radar Segara): `#9A5B13`
  * Canvas terang: `#F7F8F7` / kartu `#FFFFFF` / garis `#D9E1E5`
* **Tipografi**:
  * `Plus Jakarta Sans` untuk antarmuka, headline, dan siaran pers resmi.
  * `Newsreader` (serif) untuk *The Segara Post* dan kutipan editorial.
  * `IBM Plex Mono` untuk nomor dokumen, label metadata, dan penanda tanggal.
* **Pola terlarang**: blur glow blobs (`blur-3xl`), teks gradien, badge/pill berkedip, kartu SaaS berlebihan (`rounded-3xl`, `shadow-xl`, `hover:-translate-y-1`), aksen ungu di latar gelap, atau placeholder siluet abu-abu palsu.

---

## 4. Tokoh Utama & Standar Aset 2D (WAJIB)

Mulai v2, Kota Segara **kembali menggunakan potret 2D asli** (format 3D VRoid `*_3d.webp` sudah dipensiunkan ke arsip `archive/segara-v1`):

* Wali Kota **Heksu Howaito**: `src/assets/images/pemerintahan/heksu.webp`
* Kepala BKD **Ake Riyu**: `src/assets/images/pemerintahan/ake.webp`
* Kadishub **Kirwanto, S.T., M.Sc.**: `src/assets/images/pemerintahan/kirwanto.webp`

Seluruh data kota (nama, tagline, tahun, statistik ringkas, pimpinan, satuan kerja, roadmap, dan daftar distrik) dikelola terpusat di **`src/data/city.ts`**. Perbarui file tersebut setiap kali kota baru berkembang.

---

## 5. Standar Penulisan Berita v2 (Ringan, Tidak Padat)

Lokasi artikel: `src/content/news/[YYYY]/[MM-DD]-[slug].md`

### Skema Frontmatter

```yaml
---
title: "Judul Berita Lugas dan Ringkas"
date: "YYYY-MM-DD"
category: "Pelabuhan & Maritim" | "Infrastruktur" | "Transportasi" | "Pemerintahan" | "Ekonomi" | "Tata Kota" | "Lingkungan" | "Sosial" | "Bencana"
source: "Diskominfo Segara" | "The Segara Post" | "Radar Segara" | "Liputan Gabungan"
summary: "Ringkasan 1-2 kalimat yang jelas."
tags: ["Kata Kunci 1", "Kata Kunci 2"]
isHeadline: false
# image: "../../../assets/berita/2035/nama-file.webp"
---
```

### Struktur Heading yang Dibaca Parser (TANPA Emoji)

`src/lib/parseNewsPerspectives.ts` otomatis mengenali empat heading `##` berikut dan menampilkannya sebagai **tab terpisah** (dengan tombol *Tampilkan Semua*):

1. `## Siaran Pers Diskominfo (Subjudul Opsional)` — tab **Diskominfo**
2. `## The Segara Post (Subjudul Opsional)` — tab **Segara Post**
3. `## Radar Segara (Subjudul Opsional)` — tab **Radar Segara**
4. `## Linimasa Warga (#Tagar1 #Tagar2 #Tagar3)` — tab **Warga**

**Fleksibel**: Tidak wajib memakai keempat sudut pandang sekaligus. Peristiwa kecil cukup **2 sudut pandang** (mis. `Siaran Pers Diskominfo` + `Linimasa Warga`) atau **1 sudut pandang saja**. Gunakan keempatnya hanya untuk tonggak besar kota.

### Batas Panjang (Anti-Padat)

* **Siaran Pers Diskominfo**: 100–160 kata (2–3 paragraf pendek + maks 1 kutipan).
* **The Segara Post**: 110–170 kata (tajam, fokus data/anggaran/dampak).
* **Radar Segara**: 90–140 kata (1 suasana lapangan singkat + 1–2 kutipan warga fiktif).
* **Linimasa Warga**: 3–4 komentar pendek dengan format:
  `- **@Username** (Peran singkat): "Komentar ringkas."`

### Panduan Gaya "Menjilat / ABS" untuk Siaran Pers Diskominfo

Agar terasa otentik seperti kehumasan pemerintah daerah Indonesia:

* **Pembukaan seremonial**: *"Sesuai arahan langsung Wali Kota Segara Bapak Heksu Howaito..."*, *"Sebagai wujud nyata komitmen pemerintah daerah..."*
* **Kata kunci andalan**: *sinergi lintas perangkat daerah, langkah strategis, inklusif, berkelanjutan, aman, tertib, lancar, kondusif, disambut antusias seluruh lapisan masyarakat*.
* **Eufemisme masalah nyata**:
  * Macet → *"peningkatan geliat mobilitas positif"* atau *"dinamika arus kendaraan"*
  * Proyek belum jelas → *"tahapan kajian komprehensif secara terukur"*
  * Gangguan layanan → *"penyesuaian teknis optimalisasi layanan"*
* **Kontras tajam**: `The Segara Post`, `Radar Segara`, dan `Linimasa Warga` langsung membedah atau menyindir klaim halus Diskominfo dengan bahasa lugas dan membumi.

### Aturan Lore & Fiksi

* Hindari nama orang, kota, negara, maupun perusahaan nyata di dunia nyata (gunakan plesetan atau istilah generik).
* Selalu sertakan catatan mekanik game *Cities: Skylines* dalam komentar HTML `<!-- ... -->` di bagian paling bawah file Markdown (otomatis dibuang oleh parser sebelum tampil di web).

---

## 6. Lore Kanon v2 (Relokasi Pasca-Gempa 2034)

* **Jembatan dari Era 1 (`archive/segara-v1`)**: Kota Segara Lama (2031–2034) menghadapi tsunami dan tornado 2033, kasus jembatan tol industri roboh, defisit kas hingga `-$30.000/siklus`, lalu **gempa M7.2 Dataran Hijau (September 2034)** yang menewaskan 1.702 jiwa dan meruntuhkan Stasiun KAJJ Pasir Batu.
* **Audit Geologi & Relokasi (Akhir 2034 – Awal 2035)**: Kajian bersama BMS (**Bayu Nimbus**) menyatakan cekungan Segara Lama berada di atas jalur sesar aktif yang terlalu berisiko untuk pembangunan padat. Wali Kota **Heksu Howaito** menetapkan relokasi ke teluk pesisir baru dengan visi jangka panjang sebagai kota maritim & pelabuhan.
* **Pengawasan Ketat**: Akibat trauma defisit dan skandal masa lalu, pemerintah pusat bersama BKD (**Ake Riyu**) memberlakukan disiplin anggaran serta skema **izin bertahap** sejak hari pertama relokasi (artikel jembatan: `src/content/news/2035/01-05-penetapan-relokasi-kota-segara-kawasan-pesisir-baru.md`).

### Aturan Progresi *Cities: Skylines 1* (Izin Bertahap)

Save baru dimainkan dalam mode **CS1 vanilla tanpa Unlock All**. Seluruh kunci *milestone* dipadankan secara naratif sebagai **izin & pencairan bertahap pemerintah pusat**:

* **Tahap I — Permukiman Perintis**: Jalan dua lajur dasar, listrik, air bersih, saluran limbah, zona hunian/niaga/industri kepadatan rendah, lalu pembukaan klinik, sekolah dasar, dan pengelolaan sampah.
* **Tahap II — Pembentukan Distrik & Layanan Ketertiban**: Pemekaran distrik resmi, kantor polisi, pos damkar, sekolah menengah, taman lingkungan, dan industri khusus.
* **Tahap III — Angkutan Publik & Pelebaran Koridor**: Rute perdana bus kota (Dishub), jalan arteri lebih lebar, dan kawasan niaga menengah.
* **Tahap IV — Pelabuhan Niaga & Kota Maritim**: Perizinan dan konstruksi Pelabuhan Niaga & Penumpang (*Cargo/Passenger Harbor*), jaringan kereta barang/penumpang, serta zona berkepadatan tinggi.

> [!IMPORTANT]
> Jangan menulis berita yang seolah-olah fasilitas terkunci (klinik, distrik resmi, bus kota, taman, kereta, atau pelabuhan) sudah beroperasi sebelum Fakhri benar-benar membukanya dan melaporkan progresnya dari dalam game. Kontras antara jargon megah Diskominfo dan keterbatasan Tahap I justru menjadi bahan satir yang kuat.

---

## 7. Struktur Cabang Git

* `main`: Cabang produksi (diubah hanya atas persetujuan/merge Fakhri).
* `archive/segara-v1` (+ tag `v1-legacy`): Arsip lengkap Kota Segara 2031–2034.
* `maintenance/diskominfo`: Halaman pemeliharaan resmi bergaya Diskominfo.
* `rework/v2`: Fondasi portal baru Kota Segara era maritim & pelabuhan.

---

*Selalu jalankan `bun run build` setelah mengubah kode atau konten.*
