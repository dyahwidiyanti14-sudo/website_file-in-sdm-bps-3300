// Data terpusat untuk semua item "Layanan Pusat".
// Dipakai bareng oleh: app/layanan-pusat/page.tsx (grid/menu),
// app/layanan-pusat/[slug]/page.tsx (halaman detail per item),
// dan components/Navbar.tsx (dropdown menu).
//
// CARA MENGISI KONTEN ASLI:
// Buka halaman lama di Google Sites (link ada di komentar tiap item),
// lalu copy-paste isi layanannya ke array `layanan` di bawah ini.

export type LayananPusatItem = {
  slug: string;
  title: string;
  icon: string;
  color: "blue" | "orange" | "green";
  deskripsi: string;
  layanan: string[];
};

export const layananPusatItems: LayananPusatItem[] = [
  {
    slug: "bps",
    title: "Badan Pusat Statistik",
    icon: "fa-chart-line",
    color: "blue",
    deskripsi: "Informasi layanan terkait jabatan fungsional Statistisi di BPS.",
    // TODO: ganti dengan isi asli dari
    // https://sites.google.com/view/file-in-sdm/layanan-pusat/badan-pusat-statistik
    layanan: [
      "Isi informasi layanan Badan Pusat Statistik di sini (poin 1)",
      "Isi informasi layanan Badan Pusat Statistik di sini (poin 2)",
    ],
  },
  {
    slug: "kearsipan",
    title: "Kearsipan",
    icon: "fa-archive",
    color: "orange",
    deskripsi: "Informasi layanan terkait jabatan fungsional Arsiparis.",
    layanan: [
      "Isi informasi layanan Kearsipan di sini (poin 1)",
      "Isi informasi layanan Kearsipan di sini (poin 2)",
    ],
  },
  {
    slug: "hukum-ham",
    title: "Penyuluh Hukum & HAM",
    icon: "fa-balance-scale",
    color: "green",
    deskripsi: "Informasi layanan terkait jabatan fungsional Penyuluh Hukum & HAM.",
    layanan: [
      "Isi informasi layanan Penyuluh Hukum & HAM di sini (poin 1)",
      "Isi informasi layanan Penyuluh Hukum & HAM di sini (poin 2)",
    ],
  },
  {
    slug: "keuangan",
    title: "Analis Keuangan",
    icon: "fa-wallet",
    color: "blue",
    deskripsi: "Informasi layanan terkait jabatan fungsional Analis Keuangan.",
    layanan: [
      "Isi informasi layanan Analis Keuangan di sini (poin 1)",
      "Isi informasi layanan Analis Keuangan di sini (poin 2)",
    ],
  },
  {
    slug: "pbj",
    title: "PBJ",
    icon: "fa-shopping-cart",
    color: "orange",
    deskripsi: "Informasi layanan terkait jabatan fungsional Pengelola Pengadaan Barang/Jasa.",
    layanan: [
      "Isi informasi layanan PBJ di sini (poin 1)",
      "Isi informasi layanan PBJ di sini (poin 2)",
    ],
  },
  {
    slug: "barang",
    title: "Penata Laksana Barang",
    icon: "fa-boxes",
    color: "green",
    deskripsi: "Informasi layanan terkait jabatan fungsional Penata Laksana Barang.",
    layanan: [
      "Isi informasi layanan Penata Laksana Barang di sini (poin 1)",
      "Isi informasi layanan Penata Laksana Barang di sini (poin 2)",
    ],
  },
  {
    slug: "sdm",
    title: "Analis SDM",
    icon: "fa-users-cog",
    color: "blue",
    deskripsi: "Informasi layanan terkait jabatan fungsional Analis SDM Aparatur.",
    layanan: [
      "Isi informasi layanan Analis SDM di sini (poin 1)",
      "Isi informasi layanan Analis SDM di sini (poin 2)",
    ],
  },
  {
    slug: "humas",
    title: "Pranata HUMAS",
    icon: "fa-bullhorn",
    color: "orange",
    deskripsi: "Informasi layanan terkait jabatan fungsional Pranata Hubungan Masyarakat.",
    layanan: [
      "Isi informasi layanan Pranata HUMAS di sini (poin 1)",
      "Isi informasi layanan Pranata HUMAS di sini (poin 2)",
    ],
  },
];
