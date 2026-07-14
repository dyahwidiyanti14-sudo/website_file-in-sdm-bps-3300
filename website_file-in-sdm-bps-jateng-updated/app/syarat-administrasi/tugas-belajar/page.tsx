"use client";

export default function TugasBelajarMandiriPage() {
  return (
    <div className="w-full bg-white">
      <style>{`
        /* ============================================================
           SECTION 1: Tugas Belajar Mandiri Tidak Diberhentikan
           (prefix: tbtd-)
        ============================================================ */
        .tbtd-container {
          --bg-main: #f8fafc;
          --soft-green: #e8f5e9;
          --deep-green: #2d6a4f;
          --soft-orange: #fff3e0;
          --accent-orange: #ff9d42;
          --white: #ffffff;
          --text-main: #334155;

          font-family: 'Poppins', sans-serif;
          max-width: 1100px;
          margin: 40px auto;
          padding: 20px;
        }

        .tbtd-main-title { text-align: center; margin-bottom: 35px; }
        .tbtd-main-title h1 {
          color: var(--deep-green);
          font-weight: 800;
          font-size: 26px;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin: 0;
        }
        .tbtd-title-line {
          width: 80px;
          height: 4px;
          background: var(--accent-orange);
          margin: 10px auto;
          border-radius: 10px;
        }

        .tbtd-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; }

        .tbtd-card {
          background: var(--white);
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.03);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 1px solid rgba(0,0,0,0.05);
          position: relative;
        }
        .tbtd-card:hover {
          transform: translateY(-8px);
          filter: brightness(1.02);
          box-shadow: 0 15px 35px rgba(0,0,0,0.08);
        }

        .tbtd-card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 2px solid;
        }
        .tbtd-card-header i { font-size: 20px; }
        .tbtd-card-header h3 { margin: 0; font-size: 16px; font-weight: 700; }

        .tbtd-green-box { background-color: var(--soft-green); }
        .tbtd-green-box .tbtd-card-header { border-color: var(--deep-green); color: var(--deep-green); }

        .tbtd-orange-box { background-color: var(--soft-orange); }
        .tbtd-orange-box .tbtd-card-header { border-color: var(--accent-orange); color: var(--accent-orange); }

        .tbtd-list { list-style: none; padding: 0; margin: 0; }
        .tbtd-list li {
          background: rgba(255, 255, 255, 0.7);
          margin-bottom: 10px;
          padding: 12px 15px;
          border-radius: 12px;
          font-size: 12.5px;
          line-height: 1.5;
          display: flex;
          align-items: flex-start;
          gap: 10px;
          transition: 0.3s;
          color: var(--text-main);
        }
        .tbtd-list li:hover { background: var(--white); transform: translateX(5px); }
        .tbtd-list i { margin-top: 3px; font-size: 14px; }

        .tbtd-green-box i { color: var(--deep-green); }
        .tbtd-orange-box i { color: var(--accent-orange); }

        .tbtd-optional-badge {
          font-size: 10px;
          background: #94a3b8;
          color: white;
          padding: 2px 6px;
          border-radius: 4px;
          margin-left: 5px;
          text-transform: uppercase;
        }

        @media (max-width: 900px) {
          .tbtd-grid { grid-template-columns: 1fr; }
        }

        /* ============================================================
           SECTION 2: Tugas Belajar Mandiri Diberhentikan
           (prefix: tbd-)
        ============================================================ */
        .tbd-wrapper {
          --bg-light-green: #f2fcf6;
          --tbd-deep-green: #1b4332;
          --soft-peach: #ffeadb;
          --peach-accent: #ff9d42;

          font-family: 'Poppins', sans-serif;
          max-width: 1100px;
          margin: 40px auto;
          padding: 0 20px;
        }

        .tbd-main-title { text-align: center; margin-bottom: 40px; }
        .tbd-main-title h1 {
          color: var(--tbd-deep-green);
          font-weight: 800;
          font-size: 28px;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 10px;
        }
        .tbd-title-underline {
          width: 100px;
          height: 5px;
          background: var(--peach-accent);
          margin: 0 auto;
          border-radius: 5px;
        }

        .tbd-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 25px; }

        .tbd-card {
          background: #ffffff;
          border: 2px solid #e0f2e9;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.03);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
        }
        .tbd-card:hover {
          transform: translateY(-10px);
          filter: brightness(1.02);
          border-color: var(--peach-accent);
          box-shadow: 0 15px 35px rgba(255, 157, 66, 0.15);
        }

        .tbd-header {
          background: var(--soft-peach);
          color: var(--peach-accent);
          padding: 12px 20px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 15px;
          margin-bottom: 25px;
          display: flex;
          align-items: center;
          gap: 10px;
          border-left: 5px solid var(--peach-accent);
        }

        .tbd-list { list-style: none; padding: 0; margin: 0; }
        .tbd-list li {
          padding: 10px 10px 10px 35px;
          position: relative;
          font-size: 13px;
          line-height: 1.6;
          color: #444;
          border-bottom: 1px solid #f7f7f7;
          transition: 0.3s;
        }
        .tbd-list li:last-child { border-bottom: none; }
        .tbd-list li::before {
          content: "\\f15c";
          font-family: "Font Awesome 6 Free";
          font-weight: 900;
          position: absolute;
          left: 5px;
          color: #52b788;
          font-size: 16px;
        }
        .tbd-list-pernyataan li::before {
          content: "\\f058";
          color: var(--peach-accent);
        }
        .tbd-list li:hover { background-color: var(--bg-light-green); padding-left: 40px; }

        .tbd-footer-note {
          grid-column: 1 / -1;
          background: #eef7f2;
          color: var(--tbd-deep-green);
          text-align: center;
          padding: 15px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          margin-top: 10px;
          border: 1px dashed var(--tbd-deep-green);
        }

        @media (max-width: 900px) {
          .tbd-grid { grid-template-columns: 1fr; }
          .tbd-main-title h1 { font-size: 22px; }
        }

        /* ============================================================
           SECTION 3: Tombol Usulan TB
           (prefix: btn-)
        ============================================================ */
        .btn-container {
          --bg-peach: #fff5ed;
          --gradient-orange: linear-gradient(90deg, #ff9d42 0%, #ff6b6b 100%);
          --shadow-orange: rgba(255, 107, 107, 0.4);

          font-family: 'Poppins', sans-serif;
          background-color: var(--bg-peach);
          padding: 60px 20px;
          text-align: center;
          border-radius: 20px;
          max-width: 800px;
          margin: 40px auto;
        }

        .btn-instruction-text {
          font-size: 16px;
          color: #444;
          margin-bottom: 25px;
          font-weight: 400;
        }

        .btn-gradient {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 40px;
          background: var(--gradient-orange);
          color: white;
          text-decoration: none;
          font-weight: 600;
          font-size: 16px;
          border-radius: 50px;
          box-shadow: 0 8px 20px var(--shadow-orange);
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: none;
          cursor: pointer;
        }
        .btn-gradient:hover {
          transform: translateY(-5px) scale(1.05);
          filter: brightness(1.1);
          box-shadow: 0 12px 25px var(--shadow-orange);
        }
        .btn-gradient:active { transform: translateY(0) scale(0.98); }
        .btn-gradient i { font-size: 18px; transition: transform 0.3s ease; }
        .btn-gradient:hover i { transform: rotate(-15deg) translate(2px, -2px); }
      `}</style>

      {/* ===== SECTION 1: Tugas Belajar Mandiri Tidak Diberhentikan ===== */}
      <div className="tbtd-container">
        <div className="tbtd-main-title">
          <h1>Tugas Belajar Mandiri Tidak Diberhentikan</h1>
          <div className="tbtd-title-line" />
        </div>

        <div className="tbtd-grid">
          <div className="tbtd-card tbtd-green-box">
            <div className="tbtd-card-header">
              <i className="fa-solid fa-folder-open" />
              <h3>Dokumen Kelengkapan</h3>
            </div>
            <ul className="tbtd-list">
              <li><i className="fa-solid fa-circle-check" /> SK PNS</li>
              <li><i className="fa-solid fa-circle-check" /> Surat Permohonan Tugas Belajar</li>
              <li><i className="fa-solid fa-circle-check" /> SK Pangkat Terakhir</li>
              <li><i className="fa-solid fa-circle-check" /> SKP 2 Tahun Terakhir</li>
              <li><i className="fa-solid fa-circle-check" /> Surat Keterangan Sehat Jasmani</li>
              <li><i className="fa-solid fa-circle-check" /> Surat Pernyataan sesuai Perban No.1 Tahun 2025 (uraian disamping)</li>
              <li><i className="fa-solid fa-circle-check" /> Rencana Studi dan Proposal Penelitian</li>
              <li><i className="fa-solid fa-circle-check" /> Kalender dan Jadwal Kuliah</li>
              <li><i className="fa-solid fa-circle-check" /> Sertifikat Akreditasi Program Studi</li>
              <li>
                <i className="fa-solid fa-circle-check" /> Ijin PJJ Program Studi{" "}
                <span className="tbtd-optional-badge">Opsional</span>
              </li>
              <li><i className="fa-solid fa-circle-check" /> Surat Pengantar dari Kepala Satker</li>
            </ul>
          </div>

          <div className="tbtd-card tbtd-orange-box">
            <div className="tbtd-card-header">
              <i className="fa-solid fa-file-signature" />
              <h3>Isi Surat Pernyataan</h3>
            </div>
            <ul className="tbtd-list">
              <li><i className="fa-solid fa-circle-exclamation" /> Tidak sedang menjalani tugas belajar</li>
              <li><i className="fa-solid fa-circle-exclamation" /> Tidak sedang dalam pemeriksaan pelanggaran disiplin dan/atau tindak pidana</li>
              <li><i className="fa-solid fa-circle-exclamation" /> Tidak sedang menjalani pidana penjara/kurungan dan/atau hukuman disiplin sedang/berat</li>
              <li><i className="fa-solid fa-circle-exclamation" /> Tidak sedang menjalani cuti di luar tanggungan negara atau pemberhentian sementara PNS</li>
              <li><i className="fa-solid fa-circle-exclamation" /> Tidak pernah dijatuhi hukuman disiplin minimal tingkat sedang dalam 1 tahun terakhir</li>
              <li><i className="fa-solid fa-circle-exclamation" /> Tidak pernah dijatuhi pidana penjara/kurungan berdasarkan putusan pengadilan tetap dalam 1 tahun terakhir</li>
              <li><i className="fa-solid fa-circle-exclamation" /> Tidak pernah dibatalkan atau dihentikan Tugas Belajarnya sesuai peraturan dalam waktu 2 tahun terakhir</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ===== SECTION 2: Tugas Belajar Mandiri Diberhentikan ===== */}
      <div className="tbd-wrapper">
        <div className="tbd-main-title">
          <h1>Tugas Belajar Mandiri Diberhentikan</h1>
          <div className="tbd-title-underline" />
        </div>

        <div className="tbd-grid">
          <div className="tbd-card">
            <div className="tbd-header">
              <i className="fa-solid fa-file-invoice" /> Dokumen Kelengkapan
            </div>
            <ul className="tbd-list">
              <li>Surat keputusan pengangkatan PNS;</li>
              <li>Surat keputusan kenaikan pangkat terakhir;</li>
              <li>Surat keputusan pengaktifan kembali unit kerja bagi PNS yang pernah menyelesaikan Tugas Belajar Dibiayai Diberhentikan atau Tugas Belajar Mandiri Diberhentikan;</li>
              <li>Penilaian SKP 2 tahun terakhir;</li>
              <li>Surat keterangan sehat dari dokter pemerintah;</li>
              <li>Surat Pernyataan (dijelaskan pada uraian disamping).</li>
              <li>Surat Pengantar dari Kepala Satker.</li>
            </ul>
          </div>

          <div className="tbd-card">
            <div className="tbd-header">
              <i className="fa-solid fa-pen-nib" /> Isi Surat Pernyataan
            </div>
            <ul className="tbd-list tbd-list-pernyataan">
              <li>Tidak sedang menjalani tugas belajar;</li>
              <li>Tidak sedang dalam pemeriksaan pelanggaran disiplin dan/atau tindak pidana;</li>
              <li>Tidak sedang menjalani pidana penjara atau kurungan dan/atau hukuman disiplin sedang atau hukuman disiplin berat;</li>
              <li>Tidak sedang menjalani cuti di luar tanggungan negara dan/atau menjalani pemberhentian sementara sebagai PNS;</li>
              <li>Tidak pernah dijatuhi hukuman disiplin paling kurang tingkat sedang dalam 1 (satu) tahun terakhir;</li>
              <li>Tidak pernah dijatuhi pidana penjara atau kurungan berdasarkan putusan pengadilan yang berkekuatan hukum tetap dalam 1 (satu) tahun terakhir;</li>
              <li>Tidak pernah dibatalkan atau dihentikan Tugas Belajarnya dalam waktu 2 (dua) tahun terakhir.</li>
            </ul>
          </div>

          <div className="tbd-footer-note">
            <i className="fa-solid fa-paper-plane" /> Dokumen persyaratan wajib disampaikan kepada Kepala UPSDM.
          </div>
        </div>
      </div>

      {/* ===== SECTION 3: Tombol Usulan TB ===== */}
      <div className="btn-container">
        <p className="btn-instruction-text">Kirim Usulan dengan klik tombol di bawah ini:</p>
        <a
          href="http://s.bps.go.id/SimpanSDM_sdmjateng"
          className="btn-submit btn-gradient"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fas fa-rocket" /> Ajukan Usulan TB
        </a>
      </div>
    </div>
  );
}
