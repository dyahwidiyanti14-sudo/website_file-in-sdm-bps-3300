// Data terpusat untuk semua item "Syarat Administrasi".
// Dipakai bareng oleh: app/syarat-administrasi/page.tsx (grid/menu)
// dan app/syarat-administrasi/[slug]/page.tsx (halaman detail per item).
//
// CARA MENGISI KONTEN ASLI:
// Buka halaman lama di Google Sites (link ada di komentar tiap item),
// lalu copy-paste isi persyaratannya ke array `syarat` di bawah ini.
// Setiap string di array `syarat` akan tampil sebagai satu baris/poin.

export type SyaratAdministrasiItem = {
  slug: string;
  title: string;
  icon: string; // nama icon Font Awesome, tanpa prefix "fa-"
  color: "blue" | "orange" | "green";
  deskripsi: string;
  syarat: string[];
};

export const syaratAdministrasiItems: SyaratAdministrasiItem[] = [
  {
    slug: "kenaikan-pangkat",
    title: "Kenaikan Pangkat",
    icon: "fa-chart-line",
    color: "blue",
    deskripsi: "Persyaratan pengajuan kenaikan pangkat bagi PNS BPS Provinsi Jawa Tengah.",
    // TODO: ganti dengan isi asli dari
    // https://sites.google.com/view/file-in-sdm/syarat-administrasi/kenaikan-pangkat
    syarat: [
      "Isi syarat administrasi kenaikan pangkat di sini (poin 1)",
      "Isi syarat administrasi kenaikan pangkat di sini (poin 2)",
    ],
  },
  {
    slug: "pensiun",
    title: "Pensiun",
    icon: "fa-umbrella",
    color: "orange",
    deskripsi: "Persyaratan pengajuan pensiun bagi PNS BPS Provinsi Jawa Tengah.",
    syarat: [
      "Isi syarat administrasi pensiun di sini (poin 1)",
      "Isi syarat administrasi pensiun di sini (poin 2)",
    ],
  },
  {
    slug: "satyalancana",
    title: "Satyalancana",
    icon: "fa-award",
    color: "green",
    deskripsi: "Persyaratan pengajuan tanda kehormatan Satyalancana Karya Satya.",
    syarat: [
      "Isi syarat administrasi satyalancana di sini (poin 1)",
      "Isi syarat administrasi satyalancana di sini (poin 2)",
    ],
  },
  {
    slug: "tugas-belajar",
    title: "Tugas Belajar",
    icon: "fa-user-graduate",
    color: "blue",
    deskripsi: "Persyaratan pengajuan tugas belajar bagi PNS.",
    syarat: [
      "Isi syarat administrasi tugas belajar di sini (poin 1)",
      "Isi syarat administrasi tugas belajar di sini (poin 2)",
    ],
  },
  {
    slug: "pengangkatan-pns",
    title: "Pengangkatan PNS",
    icon: "fa-user-check",
    color: "orange",
    deskripsi: "Persyaratan pengangkatan CPNS menjadi PNS.",
    syarat: [
      "Isi syarat administrasi pengangkatan PNS di sini (poin 1)",
      "Isi syarat administrasi pengangkatan PNS di sini (poin 2)",
    ],
  },
  {
    slug: "peninjauan-masa-kerja",
    title: "Peninjauan Masa Kerja",
    icon: "fa-history",
    color: "green",
    deskripsi: "Persyaratan pengajuan peninjauan masa kerja.",
    syarat: [
      "Isi syarat administrasi peninjauan masa kerja di sini (poin 1)",
      "Isi syarat administrasi peninjauan masa kerja di sini (poin 2)",
    ],
  },
  {
    slug: "cantum-gelar",
    title: "Cantum Gelar",
    icon: "fa-graduation-cap",
    color: "blue",
    deskripsi: "Persyaratan pencantuman gelar akademik pada data kepegawaian.",
    syarat: [
      "Isi syarat administrasi cantum gelar di sini (poin 1)",
      "Isi syarat administrasi cantum gelar di sini (poin 2)",
    ],
  },
  {
    slug: "uji-kompetensi",
    title: "Uji Kompetensi",
    icon: "fa-user-edit",
    color: "orange",
    deskripsi: "Persyaratan pengajuan uji kompetensi jabatan fungsional.",
    syarat: [
      "Isi syarat administrasi uji kompetensi di sini (poin 1)",
      "Isi syarat administrasi uji kompetensi di sini (poin 2)",
    ],
  },
  {
    slug: "jft",
    title: "Layanan JFT",
    icon: "fa-sitemap",
    color: "green",
    deskripsi: "Kenaikan jenjang, pemberhentian, dan pengaktifan kembali Jabatan Fungsional Tertentu (JFT).",
    syarat: [
      "Isi syarat administrasi layanan JFT di sini (poin 1)",
      "Isi syarat administrasi layanan JFT di sini (poin 2)",
    ],
  },
  {
    slug: "pengembangan-karir",
    title: "Pengembangan Karir",
    icon: "fa-briefcase",
    color: "blue",
    deskripsi: "Persyaratan pengajuan pengembangan karir pegawai.",
    syarat: [
      "Isi syarat administrasi pengembangan karir di sini (poin 1)",
      "Isi syarat administrasi pengembangan karir di sini (poin 2)",
    ],
  },
];
