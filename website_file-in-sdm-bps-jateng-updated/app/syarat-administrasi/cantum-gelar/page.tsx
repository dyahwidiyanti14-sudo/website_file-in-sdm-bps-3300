"use client";

export default function PencantumanGelarPage() {
  return (
    <div className="gelar-page-wrapper">
      <style>{`
        /* ============================================================
           Pencantuman Gelar Akademik
           (prefix: gelar-)
        ============================================================ */
        .gelar-page-wrapper {
          --soft-green-bg: #f1f8e9;
          --primary-green: #4caf50;
          --dark-green: #2e7d32;
          --gelar-soft-blue: #e3f2fd;
          --gelar-accent-blue: #1976d2;
          --gelar-soft-orange: #fff3e0;
          --gelar-accent-orange: #f57c00;
          --text-navy: #001f3f;
          --gelar-white: #ffffff;

          background-color: var(--soft-green-bg);
          font-family: 'Poppins', sans-serif;
          padding: 40px 20px;
          color: #333;
        }

        .gelar-container {
          max-width: 1100px;
          margin: 0 auto;
          background: var(--gelar-white);
          padding: 50px 40px;
          border-radius: 30px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.05);
        }

        .gelar-header-title { text-align: center; color: var(--text-navy); margin-bottom: 40px; }
        .gelar-header-title h2 { font-weight: 700; font-size: 24px; margin-bottom: 10px; }
        .gelar-header-title p { font-size: 14px; color: #666; }

        .gelar-info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
          margin-bottom: 40px;
        }

        .gelar-info-card {
          padding: 30px;
          border-radius: 20px;
          transition: all 0.4s ease;
          box-shadow: 0 4px 15px rgba(0,0,0,0.02);
          display: flex;
          flex-direction: column;
        }
        .gelar-info-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.08);
        }

        .gelar-blue-variant {
          background-color: var(--gelar-soft-blue);
          border-top: 6px solid var(--gelar-accent-blue);
        }
        .gelar-orange-variant {
          background-color: var(--gelar-soft-orange);
          border-top: 6px solid var(--gelar-accent-orange);
        }

        .gelar-card-label {
          display: inline-block;
          padding: 6px 15px;
          background: var(--gelar-white);
          border-radius: 8px;
          font-weight: 700;
          font-size: 13px;
          color: var(--text-navy);
          margin-bottom: 20px;
          box-shadow: 0 2px 5px rgba(0,0,0,0.05);
          line-height: 1.4;
        }
        .gelar-blue-variant .gelar-card-label { color: var(--gelar-accent-blue); border-left: 4px solid var(--gelar-accent-blue); }
        .gelar-orange-variant .gelar-card-label { color: var(--gelar-accent-orange); border-left: 4px solid var(--gelar-accent-orange); }

        .gelar-syarat-list { padding-left: 0; margin: 0; list-style: none; }
        .gelar-syarat-list li {
          font-size: 12.5px;
          line-height: 1.6;
          margin-bottom: 12px;
          color: #444;
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }
        .gelar-syarat-list li i { margin-top: 3px; font-size: 14px; flex-shrink: 0; }

        .gelar-blue-variant i { color: var(--gelar-accent-blue); }
        .gelar-orange-variant i { color: var(--gelar-accent-orange); }

        /* Bullet CSS murni, pengganti icon Font Awesome supaya pasti tampil */
        .gelar-bullet {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 6px;
        }
        .gelar-blue-variant .gelar-bullet { background: var(--gelar-accent-blue); }
        .gelar-orange-variant .gelar-bullet { background: var(--gelar-accent-orange); }

        .gelar-bridging-section {
          text-align: center;
          margin-top: 50px;
          padding: 30px;
          background: #fafafa;
          border-radius: 20px;
          border: 1px dashed #ddd;
        }
        .gelar-bridging-text { font-size: 14px; color: #555; margin-bottom: 25px; }

        .gelar-btn-submit {
          background-color: var(--primary-green);
          color: var(--gelar-white);
          border: none;
          padding: 16px 45px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
          transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          display: inline-flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }
        .gelar-btn-submit:hover {
          transform: scale(1.05);
          background-color: var(--dark-green);
          box-shadow: 0 10px 30px rgba(76, 175, 80, 0.3);
        }

        @media (max-width: 850px) {
          .gelar-info-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="gelar-container">
        <div className="gelar-header-title">
          <h2>Pencantuman Gelar Akademik</h2>
          <p>Persyaratan dokumen usulan pencantuman gelar sesuai jalur pendidikan</p>
        </div>

        <div className="gelar-info-grid">
          <div className="gelar-info-card gelar-blue-variant">
            <span className="gelar-card-label">
              Tugas Belajar (Dibiayai)
              <br />
              <small>Diberhentikan / Tidak Diberhentikan</small>
            </span>
            <ul className="gelar-syarat-list">
              <li><span className="gelar-bullet" /> Perjanjian Tugas Belajar</li>
              <li><span className="gelar-bullet" /> Ijazah dan Transkrip Nilai</li>
              <li><span className="gelar-bullet" /> Surat Keterangan Akreditasi</li>
              <li><span className="gelar-bullet" /> SK Kenaikan Pangkat Terakhir</li>
              <li><span className="gelar-bullet" /> SK Pindah (Jika Unit kerja sekarang dan SK kenaikan pangkat terakhir berbeda)</li>
              <li><span className="gelar-bullet" /> Surat Pengantar dari Kepala Satker</li>
            </ul>
          </div>

          <div className="gelar-info-card gelar-orange-variant">
            <span className="gelar-card-label">
              Tugas Belajar Mandiri
              <br />
              <small>Tidak Diberhentikan (Izin Belajar)</small>
            </span>
            <ul className="gelar-syarat-list">
              <li><span className="gelar-bullet" /> Surat Izin Belajar (Tugas Belajar Mandiri Tidak Diberhentikan)</li>
              <li><span className="gelar-bullet" /> Ijazah dan Transkrip Nilai</li>
              <li><span className="gelar-bullet" /> Surat Keterangan Akreditasi</li>
              <li><span className="gelar-bullet" /> Surat Keterangan Bukan Kelas Jauh / Sabtu-Minggu dari Universitas (Untuk Tugas Belajar dan UT tidak perlu)</li>
              <li><span className="gelar-bullet" /> Jadwal Kuliah</li>
              <li><span className="gelar-bullet" /> Surat Keterangan jarak dan waktu tempuh dari Dishub (Untuk Tugas Belajar dan UT tidak perlu)</li>
              <li><span className="gelar-bullet" /> SK Kenaikan Pangkat Terakhir</li>
              <li><span className="gelar-bullet" /> SK Pindah (Jika Unit kerja sekarang dan SK kenaikan pangkat terakhir berbeda)</li>
              <li><span className="gelar-bullet" /> Surat Pengantar dari Kepala Satker</li>
            </ul>
          </div>
        </div>

        <div className="gelar-bridging-section">
          <p className="gelar-bridging-text">
            Pastikan semua dokumen di-scan dari berkas <b>Asli</b> dengan format PDF.
            <br />
            Kirim usulan Anda melalui tautan di bawah ini:
          </p>

          <a
            href="http://s.bps.go.id/SimpanSDM_sdmjateng"
            className="gelar-btn-submit"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span aria-hidden="true">➤</span> AJUKAN PENCANTUMAN GELAR
          </a>
        </div>
      </div>
    </div>
  );
}
