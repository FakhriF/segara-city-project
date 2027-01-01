import type { ImageMetadata } from "astro";
import heksuPortrait from "../assets/images/pemerintahan/heksu.webp";
import akePortrait from "../assets/images/pemerintahan/ake.webp";
import kirwantoPortrait from "../assets/images/pemerintahan/kirwanto.webp";
import raraPortrait from "../assets/images/pemerintahan/rara.webp";

export interface CityStat {
  label: string;
  value: string;
  note: string;
}

export interface LeaderProfile {
  name: string;
  position: string;
  unit: string;
  mandate: string;
  portrait: ImageMetadata;
}

export interface AgencySlot {
  name: string;
  shortName: string;
  head?: string;
  focus: string;
}

export interface RelocationBeat {
  period: string;
  title: string;
  summary: string;
}

export interface RoadmapPhase {
  phase: string;
  period: string;
  status: "Selesai" | "Berjalan" | "Perencanaan" | "Tahap Awal";
  title: string;
  summary: string;
  deliverables: string[];
}

export interface DistrictInfo {
  name: string;
  zone: string;
  summary: string;
}

export const cityMeta = {
  name: "Kota Segara",
  officialName: "Pemerintah Kota Segara",
  agency: "Dinas Komunikasi dan Informatika",
  tagline: "Anchored in Progress · Built Safer, Moving Forward",
  year: "2035",
  mapStatus: "Tahap III: Trans Segara Beroperasi & Pelebaran Koridor",
  creator: "Fakhri",
  disclaimerNote:
    "Seluruh konten, instansi, dan berita pada portal ini adalah fiksi yang disusun dari simulasi permainan Cities: Skylines.",
};

export const cityStats: CityStat[] = [
  {
    label: "Populasi",
    value: "~4.000 jiwa",
    note: "Dilayani 1 rute perdana Trans Segara; hunian masih terpusat di Teluk Harapan",
  },
  {
    label: "Tahap Saat Ini",
    value: "Tahap III — Berjalan",
    note: "Trans Segara beroperasi & lajur merah Jalan Raya Segara Baru aktif",
  },
  {
    label: "Target Strategis",
    value: "Pelabuhan Segara",
    note: "Dibuka pada tahap lanjut setelah ambang pertumbuhan tercapai",
  },
  {
    label: "Tahun Administrasi",
    value: "2035",
    note: "Tahun pertama relokasi pasca-audit gempa 2034",
  },
];

export const relocationTimeline: RelocationBeat[] = [
  {
    period: "2031 – 2034",
    title: "Segara Lama (Era Awal)",
    summary:
      "Kota tumbuh dari Pasir Putih hingga Dataran Hijau, namun berulang kali dihantam bencana (tsunami dan tornado 2033), skandal jembatan tol, serta tekanan defisit kas daerah.",
  },
  {
    period: "September 2034",
    title: "Gempa M7.2 Dataran Hijau",
    summary:
      "Gempa darat dangkal menewaskan 1.702 jiwa, meruntuhkan Stasiun KAJJ Pasir Batu, dan mengungkap jalur sesar aktif di bawah kawasan kota lama.",
  },
  {
    period: "Akhir 2034",
    title: "Audit Geologi & Keputusan Relokasi",
    summary:
      "Kajian geologi bersama BMS (Bayu Nimbus) menilai cekungan Segara Lama berisiko tinggi untuk pemadatan jangka panjang. Pemerintah menetapkan relokasi ke teluk pesisir baru dengan syarat pengawasan fiskal dan izin bertahap ketat dari pusat serta BKD (Ake Riyu).",
  },
  {
    period: "Januari 2035",
    title: "Tahap I: Permukiman Perintis Pesisir",
    summary:
      "Pembangunan dimulai dari nol melalui jalan dua lajur dasar, listrik-air perintis, dan hunian kepadatan rendah sembari mengejar tahapan pertumbuhan menuju kota pelabuhan.",
  },
  {
    period: "Februari 2035",
    title: "Peresmian Distrik Pertama: Teluk Harapan",
    summary:
      "Wali Kota Heksu Howaito meresmikan Teluk Harapan di tepi teluk sebagai kawasan hunian tapak, deretan ruko, dan satu sekolah dasar yang siap menampung sekitar 500 warga terdampak relokasi Segara Lama.",
  },
  {
    period: "Maret 2035",
    title: "Sektor 2 Hampir Rampung & Layanan Ketertiban Aktif",
    summary:
      "Perluasan Teluk Harapan Sektor 2 mendekati penyelesaian penuh seiring beroperasinya klinik kesehatan, pos pemadam kebakaran, dan kantor polisi secara berderet di koridor utama empat lajur.",
  },
  {
    period: "April 2035",
    title: "Peresmian Penuh Teluk Harapan (~1.700 Warga)",
    summary:
      "Wali Kota Heksu Howaito meresmikan penuh Distrik Teluk Harapan di jalur Teluk Harapan Raya bagi sekitar 1.700 warga relokasi. BKD menyatakan kas aman, sementara prioritas pembangunan berikutnya masih dikaji bersama para ahli.",
  },
  {
    period: "Mei 2035",
    title: "Pembukaan Teluk Harapan Farmland",
    summary:
      "Pemerintah kota meresmikan kawasan industri khusus pertanian Teluk Harapan Farmland untuk menyediakan lapangan kerja awal bagi warga relokasi maupun pendatang di luar sektor hunian.",
  },
  {
    period: "Juni 2035",
    title: "Populasi ~4.000 Jiwa & Dilema Anggaran",
    summary:
      "Menumpuknya sekitar 4.000 jiwa di satu distrik permukiman memicu kenaikan harga sewa rumah dan kos serta kepadatan di Jalan Raya Segara Baru. Pemerintah dihadapkan pada dilema dana terbatas antara meluncurkan Trans Segara atau membuka distrik hunian baru.",
  },
  {
    period: "Akhir Juni 2035",
    title: "Peluncuran Trans Segara & Lajur Merah 3 Lajur",
    summary:
      "Depot bus berdiri disusul peresmian 1 rute perdana Trans Segara yang melayani Teluk Harapan Sektor I–II, kawasan industri, dan Farmland. Jalan Raya Segara Baru turut diperlebar menjadi 3 lajur dengan lajur merah khusus bus serta batas kecepatan naik dari 40 menjadi 60 km/jam.",
  },
  {
    period: "Juli 2035",
    title: "Pelantikan Kepala Diskominfo Baru: Rara Paramita",
    summary:
      "Usai polemik gangguan Dukcapil dan pengunduran diri pejabat sebelumnya, Wali Kota Heksu Howaito melantik Rara Paramita, S.Kom. sebagai Kepala Diskominfo di rumah dinas sementara Teluk Harapan.",
  },
];

export const primaryLeaders: LeaderProfile[] = [
  {
    name: "Heksu Howaito",
    position: "Wali Kota Segara",
    unit: "Balai Kota",
    mandate:
      "Memimpin relokasi Kota Segara menuju kawasan pesisir baru yang lebih aman, bertahap, dan berorientasi jangka panjang pada pelabuhan.",
    portrait: heksuPortrait,
  },
  {
    name: "Ake Riyu",
    position: "Kepala Badan Keuangan Daerah",
    unit: "Balai Kota",
    mandate:
      "Mengawal disiplin fiskal ketat pasca-defisit kota lama, memastikan belanja mengikuti pencairan bertahap dan pelaporan terbuka.",
    portrait: akePortrait,
  },
  {
    name: "Kirwanto, S.T., M.Sc.",
    position: "Kepala Dinas Perhubungan",
    unit: "Perhubungan & Logistik",
    mandate:
      "Mengawal operasional rute perdana Trans Segara, penataan lajur khusus bus dan pelebaran koridor arteri, serta persiapan jalur logistik pelabuhan.",
    portrait: kirwantoPortrait,
  },
  {
    name: "Rara Paramita, S.Kom.",
    position: "Kepala Dinas Komunikasi dan Informatika",
    unit: "Diskominfo & Data",
    mandate:
      "Membenahi keterbukaan informasi publik, memulihkan layanan digital pasca-gangguan Dukcapil, serta membangun sistem cadangan data lokal Kota Segara.",
    portrait: raraPortrait,
  },
];

export const supportingAgencies: AgencySlot[] = [
  {
    name: "Tim Persiapan Otoritas Pelabuhan",
    shortName: "Persiapan OPS",
    focus:
      "Memetakan batas zonasi pesisir dan rancangan dermaga niaga sembari menunggu izin konstruksi pelabuhan dibuka pada tahap lanjut.",
  },
  {
    name: "Dinas Pekerjaan Umum & Penataan Ruang",
    shortName: "PUPR",
    focus:
      "Membangun jalan perintis dan pelebaran arteri, kanal mitigasi banjir, jaringan air dan kelistrikan, serta pengawasan standar bangunan tahan gempa.",
  },
  {
    name: "Dinas Komunikasi dan Informatika",
    shortName: "Diskominfo",
    head: "Rara Paramita, S.Kom.",
    focus:
      "Mengelola portal resmi pemerintah kota, menerbitkan siaran pers kedinasan, dan mengawal pemulihan serta pencadangan data kependudukan.",
  },
  {
    name: "Badan Perencanaan Pembangunan Daerah",
    shortName: "Bappeda",
    focus:
      "Menyusun pentahapan pembangunan sesuai skema izin bertahap pemerintah pusat serta menjaga kesiapan lahan distrik masa depan.",
  },
];

export const roadmapPhases: RoadmapPhase[] = [
  {
    phase: "Tahap I",
    period: "Januari 2035",
    status: "Selesai",
    title: "Permukiman Perintis & Utilitas Dasar",
    summary:
      "Membuka titik awal relokasi dengan akses jalan sederhana, jaringan listrik dan air bersih, lalu memenuhi kebutuhan dasar warga pertama.",
    deliverables: [
      "Jalan dua lajur dari akses regional menuju kawasan perintis",
      "Jaringan listrik, pompa air, dan saluran limbah tahap awal",
      "Zona hunian dan usaha kepadatan rendah perdana",
      "Pembukaan bertahap klinik, sekolah dasar, dan pengelolaan sampah",
    ],
  },
  {
    phase: "Tahap II",
    period: "Februari – Mei 2035",
    status: "Berjalan",
    title: "Pembentukan Distrik & Layanan Ketertiban",
    summary:
      "Distrik resmi pertama dan kawasan pertanian sudah aktif beserta klinik, polisi, dan damkar; fasilitas lanjutan masih dilengkapi bertahap.",
    deliverables: [
      "Pemekaran Distrik Teluk Harapan (Sektor I & II) — selesai",
      "Kantor polisi, pos pemadam kebakaran, dan klinik kesehatan — beroperasi",
      "Kawasan industri khusus Teluk Harapan Farmland — beroperasi",
      "Penambahan sekolah menengah dan ruang terbuka lingkungan — bertahap",
    ],
  },
  {
    phase: "Tahap III",
    period: "Juni 2035",
    status: "Berjalan",
    title: "Angkutan Publik & Pelebaran Koridor",
    summary:
      "Peningkatan kapasitas jalan dan peluncuran transportasi umum perdana untuk mengurangi ketergantungan kendaraan pribadi.",
    deliverables: [
      "Depot bus dan rute perdana Trans Segara — beroperasi",
      "Pelebaran Jalan Raya Segara Baru 3 lajur bermarka merah bus (60 km/jam) — selesai",
      "Pertumbuhan kawasan niaga menengah dan perluasan rute lanjutan — bertahap",
    ],
  },
  {
    phase: "Tahap IV",
    period: "Target Jangka Panjang",
    status: "Tahap Awal",
    title: "Pelabuhan Niaga & Kota Maritim",
    summary:
      "Puncak rencana induk relokasi setelah kota mencapai kesiapan ekonomi, fiskal, dan infrastruktur darat untuk menopang pelabuhan besar.",
    deliverables: [
      "Perizinan dan konstruksi Pelabuhan Niaga & Penumpang Segara",
      "Jaringan kereta barang dan penumpang terhubung ke jalur regional",
      "Penataan kawasan pesisir berkepadatan tinggi",
    ],
  },
];

// Daftar distrik Kota Segara Baru (diperbarui seiring perkembangan simulasi CS1).
export const districts: DistrictInfo[] = [
  {
    name: "Teluk Harapan",
    zone: "Hunian, Niaga, SD & Layanan Dasar (Tahap II)",
    summary:
      "Distrik pertama Kota Segara Baru di tepi teluk yang diresmikan penuh di jalur Teluk Harapan Raya bagi sekitar 1.700 warga relokasi Segara Lama. Dilengkapi hunian kepadatan rendah, deretan ruko dan niaga, satu gedung SD, klinik kesehatan, pos pemadam kebakaran, serta kantor polisi.",
  },
  {
    name: "Teluk Harapan Farmland",
    zone: "Industri Khusus Pertanian (Tahap II)",
    summary:
      "Kawasan industri agrikultur pertama Kota Segara Baru yang menyediakan lapangan kerja bagi warga relokasi maupun pendatang melalui lahan garapan, fasilitas pengolahan utama, peternakan, dan silo penyimpanan.",
  },
];
