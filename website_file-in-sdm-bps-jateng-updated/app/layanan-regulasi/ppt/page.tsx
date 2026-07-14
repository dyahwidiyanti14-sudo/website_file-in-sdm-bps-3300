type Attachment = {
  label: string;
  url: string; // link Google Drive/Sheets lampiran
};

type MateriItem = {
  title: string;               // judul materi
  presenter?: string;          // opsional, mis. "Dr. Eni Lestariningsih, S.Si., MA"
  presenterRole?: string;      // opsional, mis. "Kepala Biro Sumber Daya Manusia Badan Pusat Statistik"
  description: string;         // paragraf penjelasan (sudah lengkap, tidak perlu digabung manual)
  driveFileId: string;         // ID file Google Drive (dari .../d/ID/view) — Drive bisa preview .pptx/.pdf langsung tanpa perlu convert ke Slides
  attachments?: Attachment[];  // lampiran terkait, opsional
};

// Data diambil dari dokumen "PPT File-in" (Google Docs).
// Kalau ada pembaruan materi, cukup tambah/ubah objek di array ini.
const materiList: MateriItem[] = [
  {
    title: "Penyusunan Analisis Beban Kerja (ABK)",
    presenter: "Dr. Eni Lestariningsih, S.Si., MA",
    presenterRole: "Kepala Biro Sumber Daya Manusia Badan Pusat Statistik, pada Rakor Administrasi Sensus Ekonomi 2026",
    description:
      "Materi ini merangkum aspek penting terkait konsep dasar dan urgensi penyusunan ABK di tengah dinamika perubahan SOTK, dasar hukum penyusunan kebutuhan ASN (Permenpan-RB No. 1 Tahun 2020, Kepka BPS No. 182 Tahun 2024, dan Perban BPS No. 2 Tahun 2025), 7 langkah penyusunan ABK sesuai metode resmi KemenPAN-RB, hingga peta jabatan fungsional di lingkungan BPS. Silakan unduh dokumen ini sebagai panduan bersama dalam memahami tata cara penghitungan kebutuhan SDM yang tepat, efektif, dan efisien guna mendukung organisasi yang adaptif dan berkinerja optimal.",
    driveFileId: "11Pv8hGTBssKqUWno2zFhRhwJ0MZSSpc5",
    attachments: [
      { label: "Formulir Penghitungan Kebutuhan Pranata Komputer", url: "https://docs.google.com/spreadsheets/d/1HqyxmzviG8sVmMCuJfz4oxnKxXty4IXS/edit?usp=drive_link" },
      { label: "Formasi Statistisi Butir Baru", url: "https://docs.google.com/spreadsheets/d/1BfL7IJsx5R8gMJhHeACybVrajVKu-X6A/edit?usp=drive_link" },
      { label: "Formasi Statistisi Butir Baru Asisten Statistisi", url: "https://docs.google.com/spreadsheets/d/1ZslpyH0MiWbtDKWVe8ssrs2W2NacwXDf/edit?usp=drive_link" },
    ],
  },
  {
    title: "Menjaga Profesionalisme ASN melalui Perlindungan ASN",
    presenter: "Bapak Heri Purwanto, S.H., M.H.",
    presenterRole: "Kepala Sekretariat BPASN",
    description:
      "Materi ini merangkum aspek penting terkait dasar hukum perlindungan kepegawaian, prosedur penyelesaian sengketa melalui Keberatan dan Banding Administratif, jenis-jenis pemberhentian PNS/PPPK, hingga statistik ragam kasus kedisiplinan di BPASN. Silakan unduh dokumen ini sebagai panduan bersama dalam memahami hak, kewajiban, serta perlindungan hukum guna mewujudkan lingkungan kerja yang profesional, adil, dan berintegritas.",
    driveFileId: "1e5BR-_iNiEo7ci0J-UTvVQgmWapRlxwY",
  },
  {
    title: "Kode Etik, Disiplin, Perkawinan, dan Perceraian PNS",
    description:
      "Materi ini merangkum aspek-aspek esensial perilaku pegawai, mulai dari nilai dasar kode etik, klasifikasi tingkat hukuman disiplin berdasarkan PP No. 94 Tahun 2021, alur penjatuhan sanksi tidak masuk kerja, hingga prosedur wajib pelaporan perkawinan serta tata cara perizinan perceraian sesuai PP No. 10/1983 dan PP No. 45/1990. Silakan unduh dokumen ini sebagai panduan bersama untuk menjaga integritas, martabat, dan keharmonisan baik dalam lingkungan kerja maupun kehidupan bermasyarakat.",
    driveFileId: "1ahi3EprwuA6tLbhmX5abiPTcZMpecp-i",
  },
  {
    title: "Transformasi Penilaian Angka Kredit Jabatan Fungsional berdasarkan Peraturan BKN Nomor 3 Tahun 2023",
    description:
      "Materi ini merangkum perubahan penting terkait penghapusan DUPAK menjadi penilaian Angka Kredit yang berbasis pada predikat kinerja (SKP), lengkap dengan rumus konversi serta ketentuan pengangkatan pertama maupun perpindahan jabatan. Silakan unduh dokumen ini sebagai panduan bersama dalam mewujudkan pengelolaan arsip kepegawaian yang adaptif, akuntabel, dan terdigitalisasi.",
    driveFileId: "1lSOG36L5Iv-abXQYLepuEi7kOYCpmD1z",
  },
  {
    title: "Manajemen ASN menurut UU Nomor 20 Tahun 2023",
    description:
      "Manajemen ASN menurut UU Nomor 20 Tahun 2023 berfokus pada sistem merit untuk menciptakan ASN yang profesional, netral, dan berintegritas melalui proses perencanaan, pengadaan, penguatan budaya kerja, hingga pemberian penghargaan. UU ini menyamakan perlakuan manajemen antara Pegawai Negeri Sipil (PNS) dan Pegawai Pemerintah dengan Perjanjian Kerja (PPPK) serta memperkenalkan digitalisasi manajemen ASN dan penataan tenaga honorer.",
    driveFileId: "1y8nbYoQTxoopsOJLy_LOHkoStoWAmTmk",
  },
  {
    title: "Manajemen Aparatur Sipil Negara menurut peraturan BKN",
    description:
      "Manajemen Aparatur Sipil Negara menurut peraturan BKN mencakup seluruh proses pengelolaan ASN, mulai dari perencanaan kebutuhan, pengadaan, penilaian kinerja, pengembangan kompetensi, hingga pemberhentian, dengan fokus pada profesionalisme, integritas, dan meritokrasi. BKN berperan penting dalam perumusan kebijakan teknis, pembinaan, dan pengawasan pelaksanaan manajemen ASN, termasuk penerapan sistem merit.",
    driveFileId: "1ZGacPQaRN9zrSpigKgrdHweq7acH1owF",
  },
  {
    title: "Organisasi dan Tata Kerja Badan Pusat Statistik (BPS)",
    description:
      "Organisasi dan Tata Kerja Badan Pusat Statistik (BPS) diatur dalam Peraturan BPS Nomor 2 Tahun 2025. Dalam peraturan tersebut dijabarkan mengenai kedudukan, tugas, fungsi, serta struktur organisasi beserta peran masing-masing unit, hingga ketentuan tata kerja yang menjadi landasan dalam penyelenggaraan kegiatan statistik nasional.",
    driveFileId: "1lqE-jpy4GgSB0D7Pj6n8n05bGvFj9peg",
  },
  {
    title: "Sistem Informasi ASN",
    description:
      "SIASN merupakan kepanjangan dari Sistem Informasi ASN. Melalui SIASN seluruh data pegawai terintegrasi secara sistematis dan menyeluruh berbasis teknologi. Secara umum, ketentuan layanan SIASN tertuang di dalam Peraturan BKN Nomor 7 Tahun 2023 tentang Sistem Informasi Aparatur Sipil Negara.",
    driveFileId: "1iH143H6VadBK1Q2gZRHsNsaMKeEb1hq4",
  },
  {
    title: "Pengembangan karier Pegawai Negeri Sipil",
    description:
      "Pengembangan karier Pegawai Negeri Sipil didasarkan pada Peraturan BKN Nomor 28 Tahun 2020 tentang Penyusunan Rencana Pengembangan Karier Pegawai Negeri Sipil, memuat di antaranya mengenai penyelenggaraan manajemen karier PNS yang dilakukan dengan menerapkan prinsip sistem merit dan disesuaikan dengan kebutuhan instansi.",
    // CATATAN: ID ini di dokumen asal panjangnya tidak biasa (44 karakter). Cek ulang link Drive-nya sebelum deploy.
    driveFileId: "1GRvpSrkkwOglFyNzaLG0S4TXeRofK7CCRonPsPfM0nQ",
  },
  {
    title: "Penyusunan dan Penetapan ASN",
    description:
      "Setiap instansi wajib menyusun informasi jabatan serta menghitung jumlah kebutuhan pegawai ASN. Dasar hukum penyusunan dan penetapan kebutuhan ASN tertuang dalam Peraturan BKN Nomor 9 Tahun 2022. Dalam peraturan tersebut, penyusunan kebutuhan jumlah dan jenis jabatan dilaksanakan berdasarkan analisis jabatan dan analisis beban kerja.",
    driveFileId: "1uZMT12Ju4YH7BVM0Xr6FAaS8QDufUSkV",
  },
  {
    title: "Pengadaan ASN",
    description:
      "Pengadaan ASN mencakup pengadaan PNS dan pengadaan PPPK. Diatur melalui Permen PANRB Nomor 6 Tahun 2024 tentang pengadaan ASN yang bertujuan untuk memenuhi kebutuhan pegawai ASN yang tepat sasaran, tepat jumlah, dan tepat guna serta meningkatkan kualitas pelayanan publik untuk mendukung kelancaran pelaksanaan tugas dan pelayanan kepada masyarakat.",
    driveFileId: "1JkZZnHGl_FxnLXCqkggf-EX5-2IbFItp",
  },
  {
    title: "Disiplin ASN",
    description:
      "Disiplin ASN merupakan kesanggupan Aparatur Sipil Negara (ASN) untuk menaati kewajiban dan menghindari larangan yang ditentukan dalam peraturan perundang-undangan, terutama diatur dalam Peraturan Pemerintah (PP) Nomor 94 Tahun 2021. Dalam hal ini, hukuman disiplin adalah hukuman yang dijatuhkan oleh pejabat yang berwenang menghukum kepada PNS yang melanggar peraturan Disiplin PNS.",
    driveFileId: "1JcNvywV4hNAsDC4OzQ7klxZ6Rb3Wh-TZ",
  },
  {
    title: "Update Regulasi: Penempatan PNS Berdasarkan Perban BPS No. 2 Tahun 2026",
    description:
      "Seluruh kebijakan mengenai penempatan PNS di lingkungan BPS kini merujuk pada Peraturan BPS Nomor 2 Tahun 2026. Untuk mempermudah pemahaman mengenai perubahan ketentuan dari peraturan sebelumnya, silakan pelajari rangkuman materi dalam tampilan PPT berikut. Pastikan Anda merujuk pada pembaruan ini sebagai pedoman administrasi kepegawaian terkini.",
    driveFileId: "10ju0zP-gkVixtqxW5RWqsjIRr52HC9eS",
  },
  {
    title: "Mutasi",
    description:
      "Mutasi merupakan perpindahan tugas dan/atau lokasi kerja baik secara permintaan sendiri maupun kebutuhan organisasi. Adapun, aturan mutasi PNS terbaru diatur dalam Peraturan BKN Nomor 5 Tahun 2019. Mutasi haruslah dilakukan atas dasar kesesuaian antara kompetensi PNS dengan persyaratan jabatan, klasifikasi dan pola karier, dengan memperhatikan kebutuhan organisasi. Selain itu, mutasi PNS juga dilakukan dengan memperhatikan prinsip larangan konflik kepentingan.",
    driveFileId: "1Oy8rB6ipZoAkEaCisIIBmPyRu8GctB8V",
  },
  {
    title: "Penugasan PNS",
    description:
      "Penugasan PNS dilaksanakan dengan menjalankan tugas pada instansi pemerintah maupun di luar instansi pemerintah selain instansi induknya dalam jangka waktu tertentu. Penugasan tersebut dapat berupa penugasan pada instansi pemerintah atau penugasan di luar instansi pemerintah, yang pelaksanaannya harus mempertimbangkan syarat dan ketentuan sesuai peraturan perundang-undangan yang berlaku.",
    driveFileId: "13k2EVpi1chJQ-ZQdtRjyGyQSfY1-vgw4",
  },
  {
    title: "Tugas belajar",
    description:
      "Tugas belajar bertujuan untuk mengurangi kesenjangan antara standar kompetensi dan/atau persyaratan jabatan dengan kompetensi PNS yang akan menduduki suatu jabatan. Selain itu, tugas belajar dilaksanakan untuk memenuhi kebutuhan akan tenaga yang memiliki keahlian atau kompetensi tertentu guna mendukung pelaksanaan tugas dan fungsi organisasi serta pengembangan kelembagaan, serta dimaksudkan untuk meningkatkan pengetahuan, kemampuan, keterampilan, sikap, dan kepribadian profesional PNS sebagai bagian yang tidak terpisahkan dari pengembangan karier.",
    driveFileId: "1Sop8TXk_V2uHl06hlxuoBILpERqGJY2S",
  },
  {
    title: "Penilaian kinerja PNS",
    description:
      "Penilaian kinerja PNS bertujuan untuk menjamin objektivitas pembinaan PNS yang didasarkan pada sistem prestasi dan sistem karier serta dilaksanakan dalam suatu sistem manajemen kinerja PNS yang meliputi perencanaan kinerja, pelaksanaan, pemantauan, dan pembinaan kinerja, penilaian kinerja, tindak lanjut, dan sistem informasi kinerja. Seluruh pengaturan tertuang di dalam PP Nomor 30 Tahun 2019 tentang Penilaian Kinerja Pegawai Negeri Sipil.",
    driveFileId: "1T0_Oo0C_uyd-wbwBaGLqpLUsYq_JI_fp",
  },
  {
    title: "Penghargaan ASN",
    description:
      "Salah satu wujud perhatian Pemerintah terhadap ASN adalah dengan memberikan penghargaan. Ketentuan mengenai penghargaan bagi ASN diatur melalui UU Nomor 20 Tahun 2023 tentang ASN. Lebih lanjut, penghargaan dapat juga diberikan kepada PNS yang telah menunjukkan prestasi kerja selama masa kerja 10 tahun, 20 tahun, dan 30 tahun berupa Tanda Kehormatan Satyalancana Karya Satya sebagaimana diatur di dalam UU Nomor 20 Tahun 2009 tentang Gelar, Tanda Jasa, dan Tanda Kehormatan.",
    driveFileId: "1zYVNWvob5lnITRLul0kiGtqv03GqEm2_",
  },
  {
    title: "Pemberhentian ASN",
    description:
      "Pemberhentian ASN adalah proses penghentian status kepegawaian seorang ASN yang ketentuannya diatur di dalam UU Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara dan Peraturan BKN Nomor 3 Tahun 2020 tentang Petunjuk Teknis Pemberhentian Pegawai Negeri Sipil. Dalam pengaturan tersebut dijabarkan alasan-alasan yang menyebabkan pemberhentian ASN yang bertujuan untuk memastikan pengelolaan kepegawaian yang akuntabel.",
    driveFileId: "166z6aw06trpfLZXA9H446XDfCpGU8sOy",
  },
  {
    title: "Cuti",
    description:
      "Cuti merupakan hak setiap Aparatur Sipil Negara (ASN) untuk tidak melaksanakan tugas kedinasan dalam jangka waktu tertentu yang diberikan oleh Pejabat Pembina Kepegawaian (PPK) atau pejabat yang menerima pelimpahan kewenangan, dengan mekanisme dan ketentuan yang diatur secara jelas dalam Peraturan BKN Nomor 17 Tahun 2020 tentang Tata Cara Pemberian Cuti bagi PNS serta Peraturan BKN Nomor 7 Tahun 2022 tentang Cuti bagi PPPK.",
    driveFileId: "1U8VWrI5-l9MJRWsb8EZNafsqaX5qgpEu",
  },
  {
    title: "Perlindungan ASN",
    description:
      "Perlindungan merupakan hak yang wajib diberikan kepada setiap Aparatur Sipil Negara (ASN), baik Pegawai Negeri Sipil (PNS) maupun Pegawai Pemerintah dengan Perjanjian Kerja (PPPK). Bentuk perlindungan tersebut diselenggarakan untuk menjamin rasa aman, kepastian, serta kesejahteraan pegawai dalam menjalankan tugasnya. Dalam materi ini, pembahasan mengenai perlindungan ASN mencakup tiga jenis jaminan utama sesuai ketentuan peraturan perundang-undangan yang berlaku, yaitu: jaminan kesehatan, jaminan kecelakaan kerja, dan jaminan kematian.",
    driveFileId: "13CT_ipy7UctVpcmuOJ4ciL6mm4LpJXHJ",
  },
  {
    title: "Kerja Sama",
    description:
      "Dalam rangka penyelenggaraan statistik yang berkualitas, pengembangan teknologi informasi, pengembangan SDM dan penyelenggaraan kegiatan statistik serta pengembangan sarana dan prasarana untuk peningkatan infrastruktur yang dilaksanakan melalui kerja sama dengan mitra kerja sama, perlu ditetapkan Peraturan Kepala BPS tentang pedoman pelaksanaan Kerja Sama di lingkungan BPS.",
    driveFileId: "11Doji8v_IT60LeMuUoYKvHFWKIR4chhs",
  },
  {
    title: "Jaminan Pensiun & Jaminan Hari Tua ASN",
    description:
      "Program jaminan pensiun merupakan skema perlindungan yang memberikan penghasilan bulanan kepada penerima pensiun sebagai upaya menjamin kesejahteraan di masa tua sekaligus bentuk apresiasi atas pengabdian mereka selama bertahun-tahun dalam dinas pemerintahan. Pegawai Negeri Sipil berhak atas jaminan pensiun apabila memenuhi ketentuan tertentu. Sementara itu, bagi Pegawai Pemerintah dengan Perjanjian Kerja (PPPK), perlindungan diberikan melalui program Jaminan Hari Tua.",
    driveFileId: "1IskXGjAZTqwvQtL546zZA5QEScTxzrMk",
  },
  {
    title: "Indikator Kinerja Utama (IKU)",
    description:
      "Indikator Kinerja Utama (IKU) merupakan ukuran keberhasilan dari suatu tujuan dalam suatu organisasi, dalam hal ini adalah Badan Pusat Statistik. Dasar hukum terbaru mengenai IKU di lingkungan BPS diatur dalam Peraturan Kepala BPS Nomor 38 Tahun 2020. Melalui peraturan tersebut dijabarkan tujuan/sasaran beserta indikatornya dalam rangka mencapai tujuan Badan Pusat Statistik.",
    driveFileId: "1ETBlXp8wSMHdwUG1FnHTW-HVy-B80iQL",
  },
  {
    title: "Izin Perkawinan dan Perceraian",
    description:
      "Pegawai Negeri Sipil (PNS) yang telah melangsungkan perkawinan wajib menyampaikan laporan perkawinan secara tertulis kepada pejabat yang berwenang. Demikian pula, PNS yang akan melaksanakan perceraian wajib memperoleh izin perceraian melalui Surat Keputusan pemberian izin perceraian yang diterbitkan oleh BPS Provinsi.",
    driveFileId: "1RA9rv-KQnXmVFxIj592AzZzW3g84vkvc",
  },
  {
    title: "Tunjangan kinerja",
    description:
      "Tunjangan kinerja merupakan tunjangan yang diberikan kepada pegawai yang besarannya ditentukan berdasarkan hasil evaluasi jabatan dan capaian kinerja pegawai yang ketentuannya diatur dalam PP Nomor 122 Tahun 2015 dan Peraturan BPS Nomor 3 Tahun 2024.",
    driveFileId: "1v4GEobxRDciTqE6bTOKPDUgT4qzJKoti",
  },
];

export default function MateriPptPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* HEADER */}
      <div className="relative bg-gradient-to-r from-[#0c4a8f] to-[#1e63b8] py-16 px-4 text-center overflow-hidden">
        <h1 className="text-white text-3xl md:text-4xl font-bold leading-snug">
          Materi PPT<br />Peraturan Kepegawaian
        </h1>
      </div>

      {/* INTRO */}
      <div className="max-w-5xl mx-auto px-4 pt-6 pb-2 text-[13px] text-[#334155] text-center leading-relaxed">
        <p>
          Untuk mendukung pemahaman yang lebih mudah, cepat, dan seragam terhadap berbagai
          ketentuan kepegawaian, disusunlah materi peraturan kepegawaian dalam bentuk
          presentasi PowerPoint (PPT). Materi ini dirancang secara ringkas, sistematis, dan
          informatif guna membantu pegawai memahami pedoman serta ketentuan kepegawaian yang
          berlaku, sekaligus mendorong penerapan peraturan secara tepat dan konsisten dalam
          pelaksanaan tugas sehari-hari.
        </p>
      </div>

      {/* DAFTAR MATERI */}
      <div className="max-w-6xl mx-auto px-4 pb-16 pt-8 space-y-8">
        {materiList.map((materi, idx) => (
          <div
            key={materi.driveFileId}
            className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.08)] p-4 md:p-6"
          >
            {/* PREVIEW SLIDE / PDF */}
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                src={`https://drive.google.com/file/d/${materi.driveFileId}/preview`}
                className="w-full aspect-video"
                allow="autoplay"
                loading="lazy"
              />
            </div>

            {/* DESKRIPSI + LAMPIRAN */}
            <div className="flex flex-col justify-center text-[13.5px] text-[#1e293b] leading-relaxed">
              <h3 className="font-bold text-[#0c4a8f] text-[15px] mb-1.5">
                {idx + 1}. {materi.title}
              </h3>

              {materi.presenter && (
                <p className="text-slate-500 text-[12.5px] mb-2">
                  Dipaparkan oleh <strong>{materi.presenterRole}</strong>
                  {materi.presenterRole ? ", " : ""}
                  {materi.presenter}
                </p>
              )}

              <p className="mb-3">{materi.description}</p>

              {materi.attachments && materi.attachments.length > 0 && (
                <>
                  <p className="mb-1">Bersama ini kami sampaikan lampiran dokumen terkait, yaitu:</p>
                  <ul className="space-y-1 mb-2">
                    {materi.attachments.map((att, i) => (
                      <li key={att.url}>
                        <a
                          href={att.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1e40af] font-medium underline underline-offset-2 hover:text-[#3b82f6]"
                        >
                          ({i + 1}) {att.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
