type VideoItem = {
  title: string;      // label kecil di bawah kartu (mis. "Manajemen ASN")
  videoTitle: string; // judul asli video (untuk alt text)
  youtubeId: string;  // ID video, contoh: "dQw4w9WgXcQ" dari youtube.com/watch?v=dQw4w9WgXcQ
};

// GANTI / TAMBAH data di bawah ini sesuai daftar video asli kamu.
// youtubeId diambil dari URL video: https://www.youtube.com/watch?v=XXXXXXXXXXX
//                                                                    ^^^^^^^^^^^ ini ID-nya
const videos: VideoItem[] = [
  { title: "Manajemen ASN", videoTitle: "Pembahasan Lengkap Undang-Undang ASN Terbaru! UU No. 20 Tahun 2023", youtubeId: "6YOkAL8BoUU" },
  { title: "Penyusunan Kebutuhan ASN", videoTitle: "Penyusunan Kebutuhan ASN", youtubeId: "bXEFoWW18D4" },
  { title: "Pengadaan ASN", videoTitle: "Aturan Pengadaan ASN (PNS & PPPK) Tahun 2024", youtubeId: "jzeu_EKYCGI" },
  { title: "Pangkat & Jabatan ASN", videoTitle: "Belajar Angka Kredit, Kenaikan Pangkat dan Jenjang Jabatan Fungsional", youtubeId: "SWtio8NmRwk" },
  { title: "Pola & Pengembangan Karir", videoTitle: "Pola Karier PNS dan Rencana Pengembangan Karier PNS", youtubeId: "BABQgpsJJ0s" },
  { title: "Mutasi, Rotasi & Promosi ASN", videoTitle: "Mengenal Mutasi, Rotasi, dan Promosi PNS", youtubeId: "_LPjmXK_ljw" },
  { title: "Penugasan ASN", videoTitle: "Penugasan PNS pada Instansi Pemerintah", youtubeId: "hL8l-0z4zmc" },
  { title: "Penilaian Kinerja ASN", videoTitle: "Tahapan Penilaian Kinerja Tahunan Pegawai ASN", youtubeId: "IHeMZofncmE" },
  { title: "Tunjangan dan Fasilitas ASN", videoTitle: "7 Tunjangan PNS, Apa Saja?", youtubeId: "DcFMW2JvYZA" },
  { title: "Perlindungan ASN", videoTitle: "Perlindungan ASN: Jaminan Kecelakaan Kerja dan Jaminan Kematian", youtubeId: "K-tUhegCfZE" },
  { title: "Budaya Kerja ASN", videoTitle: "Panduan Perilaku Core Values ASN BerAKHLAK", youtubeId: "KB_FSMBYxKw" },
  { title: "Cantum Gelar", videoTitle: "Pencantuman Gelar ASN: Syarat & Prosedur Terbaru", youtubeId: "oJix6sAe7MI" },
  { title: "Banding Administrasi ASN", videoTitle: "Webinar BKN Menyapa ASN Seri 09: Banding Administrasi ASN", youtubeId: "pYLXIAkloHk" },
  { title: "Tata Cara Pemberian Gaji CPNS dan PNS", videoTitle: "Penetapan Awal Pembayaran Gaji PNS", youtubeId: "Zk5MOksbY6c" },
  { title: "Skema Jenjang PPPK Jabatan Fungsional", videoTitle: "BKNTalk Edisi Skema Jenjang PPPK Jabatan Fungsional", youtubeId: "0-lMgpnfVNI" },
{ title: "Disiplin ASN", videoTitle: "BKNTalk Edisi Skema Jenjang PPPK Jabatan Fungsional", youtubeId: "TwbKe6Cygrg" },
{ title: "Penghargaan ASN", videoTitle: "BKNTalk Edisi Skema Jenjang PPPK Jabatan Fungsional", youtubeId: "CjVTv43h9W0" },
{ title: "Pemberhentian ASN", videoTitle: "BKNTalk Edisi Skema Jenjang PPPK Jabatan Fungsional", youtubeId: "6rJUbpXrvBY" },
{ title: "Cuti ASN", videoTitle: "BKNTalk Edisi Skema Jenjang PPPK Jabatan Fungsional", youtubeId: "W7C9wmnuToI" },
];

export default function VideoSosialisasiPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* HEADER */}
      <div className="relative bg-gradient-to-r from-[#0c4a8f] to-[#1e63b8] py-16 px-4 text-center overflow-hidden">
        <h1 className="text-white text-3xl md:text-4xl font-bold leading-snug">
          Video Sosialisasi<br />Peraturan Kepegawaian
        </h1>
      </div>

      {/* INTRO */}
      <div className="max-w-5xl mx-auto px-4 pt-6 pb-2 text-[13px] text-[#334155] leading-relaxed">
        <p>
          Berikut disajikan kumpulan video animasi yang memuat penjelasan setiap peraturan
          kepegawaian, yang dirancang secara informatif dan mudah dipahami untuk membantu
          pegawai dalam memahami pedoman serta ketentuan kepegawaian yang berlaku di
          lingkungan Badan Pusat Statistik, dengan tujuan:
        </p>
        <ul className="list-disc list-inside mt-2 space-y-0.5">
          <li>Meningkatkan pemahaman pegawai terhadap peraturan dan kebijakan kepegawaian yang berlaku.</li>
          <li>Menyajikan informasi kepegawaian secara ringkas, jelas, dan mudah diakses.</li>
          <li>Mendukung keseragaman pemahaman dalam penerapan peraturan kepegawaian di seluruh satuan kerja.</li>
          <li>Mempermudah proses pembelajaran mandiri bagi pegawai melalui media digital yang interaktif.</li>
          <li>Mendorong kepatuhan pegawai terhadap peraturan kepegawaian sesuai ketentuan yang berlaku.</li>
        </ul>
      </div>

      {/* GRID VIDEO */}
      <div className="max-w-7xl mx-auto px-4 pb-16 pt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {videos.map((video) => (
            <a
              key={video.youtubeId + video.title}
              href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white rounded-xl overflow-hidden shadow-[0_4px_14px_-4px_rgba(0,0,0,0.1)] border border-slate-100 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_-6px_rgba(0,0,0,0.15)]"
            >
              <div className="relative aspect-video bg-slate-200">
                <img
                  src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                  alt={video.videoTitle}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-red-600/90 flex items-center justify-center shadow-lg">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white ml-0.5"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                </div>
              </div>
              <div className="px-3 py-2 bg-slate-100 text-[12px] font-medium text-slate-700 text-center">
                {video.title}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
