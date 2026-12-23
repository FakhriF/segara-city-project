import type { ImageMetadata } from "astro";
import heksuPortrait from "../assets/images/pemerintahan/heksu.webp";
import akePortrait from "../assets/images/pemerintahan/ake.webp";
import kirwantoPortrait from "../assets/images/pemerintahan/kirwanto.webp";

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

export interface RoadmapPhase {
  phase: string;
  period: string;
  status: "Berjalan" | "Perencanaan" | "Tahap Awal";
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
  tagline: "Kota Pesisir & Gerbang Pelabuhan",
  year: "2035",
  mapStatus: "Tahap Persiapan Lahan & Kawasan Pelabuhan",
  creator: "Fakhri",
  disclaimerNote:
    "Seluruh konten, instansi, dan berita pada portal ini adalah fiksi yang disusun dari simulasi permainan Cities: Skylines.",
};

export const cityStats: CityStat[] = [
  {
    label: "Populasi",
    value: "Tahap Awal",
    note: "Menunggu pembukaan kawasan hunian perdana",
  },
  {
    label: "Karakter Wilayah",
    value: "Pesisir & Pelabuhan",
    note: "Berorientasi logistik laut dan koridor pantai",
  },
  {
    label: "Pelabuhan Utama",
    value: "Perencanaan",
    note: "Kajian dermaga niaga dan akses angkutan barang",
  },
  {
    label: "Tahun Administrasi",
    value: "2035",
    note: "Era penyusunan ulang Kota Segara",
  },
];

export const primaryLeaders: LeaderProfile[] = [
  {
    name: "Heksu Howaito",
    position: "Wali Kota Segara",
    unit: "Balai Kota",
    mandate:
      "Memimpin penataan ulang Kota Segara sebagai kota pesisir yang bertumpu pada pelabuhan, keterhubungan jalan, dan layanan dasar warga.",
    portrait: heksuPortrait,
  },
  {
    name: "Ake Riyu",
    position: "Kepala Badan Keuangan Daerah",
    unit: "Balai Kota",
    mandate:
      "Mengawal disiplin fiskal daerah, penyusunan anggaran bertahap, serta pelaporan pembangunan yang mudah ditelusuri publik.",
    portrait: akePortrait,
  },
  {
    name: "Kirwanto, S.T., M.Sc.",
    position: "Kepala Dinas Perhubungan",
    unit: "Perhubungan & Logistik",
    mandate:
      "Merancang akses darat menuju pelabuhan, pemisahan arus angkutan barang dan warga, serta persiapan jaringan angkutan umum.",
    portrait: kirwantoPortrait,
  },
];

export const supportingAgencies: AgencySlot[] = [
  {
    name: "Otoritas Pelabuhan Segara",
    shortName: "OPS",
    focus:
      "Koordinasi tata letak dermaga niaga, area penumpukan kontainer, alur bongkar muat, serta tambat kapal perikanan rakyat.",
  },
  {
    name: "Dinas Pekerjaan Umum & Penataan Ruang",
    shortName: "PUPR",
    focus:
      "Pembangunan jalan penghubung pesisir, drainase kawasan rendah, tanggul penahan abrasi, dan pengawasan standar konstruksi.",
  },
  {
    name: "Dinas Komunikasi dan Informatika",
    shortName: "Diskominfo",
    focus:
      "Pengelolaan portal resmi pemerintah kota, penerbitan siaran pers kedinasan, dan integrasi layanan informasi publik.",
  },
  {
    name: "Badan Perencanaan Pembangunan Daerah",
    shortName: "Bappeda",
    focus:
      "Penyusunan rencana induk wilayah pesisir, pentahapan pemekaran distrik, dan evaluasi kesesuaian tata ruang.",
  },
];

export const roadmapPhases: RoadmapPhase[] = [
  {
    phase: "Tahap I",
    period: "2035",
    status: "Berjalan",
    title: "Penataan Kawasan Pesisir & Akses Awal",
    summary:
      "Pembukaan jalur utama dari koridor regional menuju garis pantai, pemetaan zona aman banjir, dan penyiapan lahan pelayanan dasar.",
    deliverables: [
      "Pembersihan dan perataan trase jalan akses pesisir",
      "Penentuan batas area pelabuhan niaga dan ruang publik pantai",
      "Pemasangan jaringan listrik dan air bersih tahap perintis",
    ],
  },
  {
    phase: "Tahap II",
    period: "2035 – 2036",
    status: "Perencanaan",
    title: "Pembangunan Dermaga & Pelabuhan Niaga",
    summary:
      "Konstruksi dermaga barang perdana untuk menghidupkan arus logistik laut sekaligus mendukung kegiatan ekonomi kota pesisir.",
    deliverables: [
      "Dermaga bongkar muat dan lapangan kontainer awal",
      "Jalan khusus kendaraan logistik terpisah dari kawasan hunian",
      "Fasilitas tambat perahu nelayan lokal",
    ],
  },
  {
    phase: "Tahap III",
    period: "2036 – 2037",
    status: "Tahap Awal",
    title: "Distrik Hunian & Layanan Dasar Warga",
    summary:
      "Pengembangan kawasan tempat tinggal pertama yang nyaman dengan akses singkat ke sekolah, fasilitas kesehatan, dan ruang terbuka hijau.",
    deliverables: [
      "Pembukaan klaster hunian pesisir dan pusat niaga lokal",
      "Sekolah dasar, puskesmas, serta pos pemadam kebakaran wilayah",
      "Penataan taman tepi laut dan jalur pejalan kaki",
    ],
  },
  {
    phase: "Tahap IV",
    period: "2037 ke atas",
    status: "Tahap Awal",
    title: "Integrasi Angkutan Publik & Logistik",
    summary:
      "Menghubungkan kawasan pelabuhan, distrik hunian, dan pusat kota melalui armada bus terpadu serta jalur barang berkapasitas besar.",
    deliverables: [
      "Koridor perdana angkutan bus kota menuju kawasan pelabuhan",
      "Simpang susun pengurai kemacetan gerbang logistik",
      "Pengembangan layanan penyeberangan pesisir sesuai pertumbuhan kota",
    ],
  },
];

// Akan diisi seiring pembukaan distrik pada kota baru di Cities: Skylines.
export const districts: DistrictInfo[] = [];
