type Variant = "orange" | "blue" | "green";

const careerCards: {
  variant: Variant;
  icon: string;
  title: string;
  badge?: string;
  items: string[];
  fullWidth?: boolean;
}[] = [
  {
    variant: "orange",
    icon: "fas fa-user-gear",
    title: "Umum / Diklat",
    items: [
      "Surat permohonan dari pegawai yang bersangkutan.",
      "Surat usulan atau rekomendasi dari pimpinan unit kerja.",
      "Undangan atau informasi kegiatan pelatihan/diklat (jika berasal dari penyelenggara).",
      "Term of Reference (TOR) atau jadwal kegiatan.",
      "Fotokopi SK Jabatan terakhir.",
    ],
  },
  {
    variant: "blue",
    icon: "fas fa-medal",
    title: "Ujian Dinas Tingkat I",
    badge: "SYARAT PESERTA & TUJUAN",
    items: [
      "PNS Gol. II/d (Pengatur Tk.I) minimal 2 tahun dalam pangkat terakhir.",
      "Tujuan: Kenaikan Pangkat ke Golongan III/a (Penata Muda).",
      "Fotokopi SK Pangkat terakhir.",
      "Penilaian kinerja/SKP terakhir.",
      "Daftar Riwayat Hidup (DRH).",
    ],
  },
  {
    variant: "green",
    icon: "fas fa-graduation-cap",
    title: "Ujian Penyesuaian Kenaikan Pangkat (UPKP)",
    badge: "SYARAT PESERTA",
    fullWidth: true,
    items: [
      "PNS yang memiliki Ijazah lebih tinggi dari pangkat/golongan saat ini.",
      "Ijazah asli (legalisir) dari lembaga terakreditasi.",
      "Memiliki Izin Belajar atau Surat Keterangan Belajar.",
      'Predikat Kinerja minimal bernilai "Baik".',
      "Tujuan: Pangkat disesuaikan dengan ijazah terakhir.",
    ],
  },
];

export default function PengembanganKarierPage() {
  return (
    <div className="karier-page">
      <style>{`
        .karier-page { background-color: #f8fafc; font-family: 'Poppins', sans-serif; padding: 40px 20px; color: #1e293b; }
        .karier-main-container { max-width: 1100px; margin: 0 auto; background: #ffffff; padding: 40px; border-radius: 30px; box-shadow: 0 10px 40px rgba(0,0,0,0.03); }

        .karier-header-title { text-align: center; margin-bottom: 40px; }
        .karier-header-title h2 { font-weight: 700; color: #0f172a; margin-bottom: 8px; }
        .karier-header-title .karier-line { width: 60px; height: 4px; background: #f59e0b; margin: 0 auto; border-radius: 10px; }

        .karier-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; margin-bottom: 25px; }

        .karier-info-card { padding: 30px; border-radius: 24px; transition: all 0.3s ease; border: 1px solid transparent; display: flex; flex-direction: column; }
        .karier-info-card:hover { transform: translateY(-5px); box-shadow: 0 12px 25px rgba(0,0,0,0.06); }

        .karier-orange { background-color: #fff4e6; border-top: 6px solid #f59e0b; }
        .karier-blue { background-color: #eff6ff; border-top: 6px solid #3b82f6; }
        .karier-green { background-color: #f0fdf4; border-top: 6px solid #22c55e; grid-column: span 2; }

        .karier-card-header { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
        .karier-card-header i { font-size: 20px; }
        .karier-orange .karier-card-header i { color: #f59e0b; }
        .karier-blue .karier-card-header i { color: #3b82f6; }
        .karier-green .karier-card-header i { color: #22c55e; }

        .karier-card-title { font-weight: 700; font-size: 16px; text-transform: uppercase; letter-spacing: 0.5px; }

        ul.karier-syarat-list { padding: 0; margin: 0; list-style: none; }
        ul.karier-syarat-list li {
          font-size: 13px; line-height: 1.6; margin-bottom: 10px; padding-left: 25px; position: relative; color: #475569;
        }
        ul.karier-syarat-list li::before {
          content: "\\f058"; font-family: "Font Awesome 6 Free"; font-weight: 900; position: absolute; left: 0; font-size: 14px;
        }
        .karier-orange li::before { color: #f59e0b; }
        .karier-blue li::before { color: #3b82f6; }
        .karier-green li::before { color: #22c55e; }

        .karier-badge-label {
          display: inline-block; padding: 3px 10px; border-radius: 6px; font-size: 11px; font-weight: 700;
          margin-bottom: 10px; background: rgba(255,255,255,0.8);
        }

        .karier-footer-note {
          text-align: center; margin-top: 40px; font-size: 13px; color: #94a3b8;
          border-top: 1px dashed #cbd5e1; padding-top: 20px;
        }

        @media (max-width: 850px) {
          .karier-grid { grid-template-columns: 1fr; }
          .karier-green { grid-column: span 1; }
        }
      `}</style>

      <div className="karier-main-container">
        <div className="karier-header-title">
          <h2>Syarat Pengembangan Karier PNS</h2>
          <div className="karier-line" />
        </div>

        <div className="karier-grid">
          {careerCards.map((card) => (
            <div
              key={card.title}
              className={`karier-info-card karier-${card.variant}`}
            >
              <div className="karier-card-header">
                <i className={card.icon} />
                <span className="karier-card-title">{card.title}</span>
              </div>
              {card.badge && <div className="karier-badge-label">{card.badge}</div>}
              <ul className="karier-syarat-list">
                {card.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="karier-footer-note">
          <i className="fas fa-info-circle" /> Pastikan seluruh dokumen dalam format yang ditentukan (Asli/Legalisir).
        </div>
      </div>
    </div>
  );
}
