"use client";

export default function PeninjauanMasaKerjaPage() {
  return (
    <div className="w-full">
      <style>{`
        /* ============================================================
           SECTION 1: Peninjauan Masa Kerja (syarat & ketentuan)
           (prefix: pmk-)
        ============================================================ */
        .pmk-wrapper {
          --bg-light: #f9fdfb;
          --soft-green: #e8f5e9;
          --deep-green: #2d6a4f;
          --pmk-soft-orange: #fff3e0;
          --accent-orange: #fb8c00;
          --list-border-red: #ff8a80;
          --white: #ffffff;
          --text-dark: #2c3e50;

          font-family: 'Poppins', sans-serif;
          background-color: var(--bg-light);
          padding: 30px;
          display: flex;
          justify-content: center;
        }

        .pmk-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
          max-width: 1100px;
          width: 100%;
        }

        .pmk-card {
          background: var(--white);
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.03);
          border: 1px solid #eee;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
        }
        .pmk-card:hover {
          transform: translateY(-12px);
          filter: brightness(1.03);
          box-shadow: 0 20px 40px rgba(45, 106, 79, 0.12);
        }

        .pmk-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 2px solid var(--pmk-soft-orange);
        }
        .pmk-header i {
          font-size: 22px;
          color: var(--accent-orange);
          background: var(--pmk-soft-orange);
          padding: 10px;
          border-radius: 12px;
        }
        .pmk-header h2 {
          font-size: 18px;
          margin: 0;
          color: var(--deep-green);
          font-weight: 700;
        }

        .pmk-description {
          font-size: 13.5px;
          line-height: 1.6;
          color: #555;
          margin-bottom: 20px;
          background: var(--soft-green);
          padding: 15px;
          border-radius: 12px;
          border-left: 4px solid var(--deep-green);
        }

        .pmk-list {
          list-style: none;
          padding: 0;
          margin-top: 15px;
        }
        .pmk-list li {
          font-size: 13px;
          padding: 10px 15px;
          margin-bottom: 8px;
          background: #fff;
          border: 1px solid var(--list-border-red);
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: 0.3s;
        }
        .pmk-list li:hover {
          background: var(--pmk-soft-orange);
          transform: translateX(5px);
        }
        .pmk-list li i {
          color: var(--accent-orange);
          font-size: 16px;
          width: 25px;
          text-align: center;
          flex-shrink: 0;
        }

        .pmk-sub-title {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-dark);
          margin: 20px 0 10px 0;
          display: block;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        @media (max-width: 850px) {
          .pmk-grid { grid-template-columns: 1fr; }
        }

        /* ============================================================
           SECTION 2: Alur Pengajuan Peninjauan Masa Kerja
           (prefix: alur-)
        ============================================================ */
        .alur-wrapper {
          --navy-blue: #001f3f;
          --step-blue: #e3f2fd;
          --step-blue-text: #1976d2;
          --step-green: #e8f5e9;
          --step-green-text: #2e7d32;
          --step-orange: #fff3e0;
          --step-orange-text: #ef6c00;
          --alur-soft-orange: #ffcc80;

          font-family: 'Poppins', sans-serif;
          max-width: 1400px;
          margin: 40px auto;
          padding: 20px;
          text-align: center;
        }

        .alur-title-container {
          margin-bottom: 50px;
          display: inline-block;
        }
        .alur-title {
          color: var(--navy-blue);
          font-weight: 700;
          font-size: 26px;
          margin-bottom: 8px;
          text-transform: uppercase;
        }
        .alur-title-line {
          width: 80px;
          height: 5px;
          background-color: var(--alur-soft-orange);
          margin: 0 auto;
          border-radius: 10px;
        }

        .alur-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 15px;
          align-items: stretch;
        }

        .alur-step-card {
          border-radius: 20px;
          padding: 25px 12px;
          text-align: center;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 4px 15px rgba(0,0,0,0.02);
          display: flex;
          flex-direction: column;
          align-items: center;
          border: 1px solid rgba(0,0,0,0.05);
          background: #fff;
          position: relative;
        }
        .alur-step-card:hover {
          transform: translateY(-12px);
          filter: brightness(1.05);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1);
          z-index: 5;
        }

        .alur-step-number {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
          margin-bottom: 15px;
          color: white;
          flex-shrink: 0;
        }

        .alur-step-card i {
          font-size: 28px;
          margin-bottom: 15px;
          display: block;
          height: 35px;
          flex-shrink: 0;
        }

        .alur-step-text {
          font-size: 11px;
          line-height: 1.5;
          color: #4a5568;
          font-weight: 500;
        }

        .alur-blue-step { background-color: var(--step-blue); color: var(--step-blue-text); }
        .alur-blue-step .alur-step-number { background-color: var(--step-blue-text); }

        .alur-green-step { background-color: var(--step-green); color: var(--step-green-text); }
        .alur-green-step .alur-step-number { background-color: var(--step-green-text); }

        .alur-orange-step { background-color: var(--step-orange); color: var(--step-orange-text); }
        .alur-orange-step .alur-step-number { background-color: var(--step-orange-text); }

        @media (max-width: 1100px) {
          .alur-grid { grid-template-columns: repeat(3, 1fr); gap: 20px; }
        }
        @media (max-width: 650px) {
          .alur-grid { grid-template-columns: 1fr; }
          .alur-title { font-size: 20px; }
        }
      `}</style>

      {/* ===== SECTION 1: Peninjauan Masa Kerja ===== */}
      <div className="pmk-wrapper">
        <div className="pmk-grid">
          <div className="pmk-card">
            <div className="pmk-header">
              <i className="fa-solid fa-briefcase" />
              <h2>Peninjauan Masa Kerja</h2>
            </div>

            <div className="pmk-description">
              Penghitungan masa kerja PNS yang telah mempunyai masa kerja sebelum diangkat menjadi calon PNS maka
              masa kerjanya dapat diperhitungkan untuk penetapan gaji pokok menurut Peraturan BKN RI No. 14 Tahun
              2018.
            </div>

            <span className="pmk-sub-title">Persyaratan Umum :</span>
            <ul className="pmk-list">
              <li><i className="fa-solid fa-file-invoice" /> SK CPNS</li>
              <li><i className="fa-solid fa-id-card" /> SK PNS</li>
              <li><i className="fa-solid fa-graduation-cap" /> Ijazah yang dipakai saat melamar CPNS</li>
              <li><i className="fa-solid fa-folder-open" /> Data dukung dari pengalaman kerja sebelumnya</li>
            </ul>
          </div>

          <div className="pmk-card">
            <div className="pmk-header">
              <i className="fa-solid fa-file-shield" />
              <h2>Data Dukung & Ketentuan</h2>
            </div>

            <span className="pmk-sub-title">Data Dukung :</span>
            <ul className="pmk-list">
              <li><i className="fa-solid fa-address-book" /> SK pengangkatan dan pemberhentian</li>
              <li><i className="fa-solid fa-file-signature" /> Kontrak kerja lengkap tidak terputus</li>
              <li><i className="fa-solid fa-money-check-dollar" /> Slip gaji</li>
              <li><i className="fa-solid fa-city" /> Surat keterangan kerja</li>
            </ul>

            <span className="pmk-sub-title" style={{ color: "#c62828" }}>Ketentuan - ketentuan :</span>
            <ul className="pmk-list" style={{ borderTop: "1px dashed #ddd", paddingTop: "10px" }}>
              <li style={{ borderColor: "#eee" }}>
                <i className="fa-solid fa-landmark" /> Instansi pemerintah dihitung 1 (penuh) & 1/2 untuk swasta
              </li>
              <li style={{ borderColor: "#eee" }}>
                <i className="fa-solid fa-hourglass-start" /> Masa kerja yang dihitung maksimal 8 tahun
              </li>
              <li style={{ borderColor: "#eee" }}>
                <i className="fa-solid fa-calendar-check" /> Masa kerja swasta minimal diperhitungkan 1 tahun
              </li>
              <li style={{ borderColor: "#eee", background: "#fff8f8" }}>
                <i className="fa-solid fa-ban" style={{ color: "#e57373" }} /> Magang, sukarela, lepas/proyek harian tidak dihitung
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ===== SECTION 2: Alur Pengajuan Peninjauan Masa Kerja ===== */}
      <div className="alur-wrapper">
        <div className="alur-title-container">
          <h2 className="alur-title">ALUR PENGAJUAN PENINJAUAN MASA KERJA</h2>
          <div className="alur-title-line" />
        </div>

        <div className="alur-grid">
          <div className="alur-step-card alur-blue-step">
            <div className="alur-step-number">01</div>
            <i className="fas fa-paper-plane" />
            <div className="alur-step-text">Masing-masing satker mengajukan ke bagian kepegawaian instansi masing-masing</div>
          </div>

          <div className="alur-step-card alur-green-step">
            <div className="alur-step-number">02</div>
            <i className="fas fa-file-signature" />
            <div className="alur-step-text">Bagian kepegawaian instansi mengumpulkan dan memverifikasi semua persyaratan</div>
          </div>

          <div className="alur-step-card alur-orange-step">
            <div className="alur-step-number">03</div>
            <i className="fas fa-edit" />
            <div className="alur-step-text">Bagian kepegawaian instansi mengonsepkan Nota Pertimbangan Teknis PMK</div>
          </div>

          <div className="alur-step-card alur-blue-step">
            <div className="alur-step-number">04</div>
            <i className="fas fa-share-square" />
            <div className="alur-step-text">Bagian kepegawaian instansi mengirimkan berkas usulan ke BKN</div>
          </div>

          <div className="alur-step-card alur-green-step">
            <div className="alur-step-number">05</div>
            <i className="fas fa-user-shield" />
            <div className="alur-step-text">BKN memverifikasi dan mengesahkan Nota Pertek yang sudah lengkap</div>
          </div>

          <div className="alur-step-card alur-orange-step">
            <div className="alur-step-number">06</div>
            <i className="fas fa-file-import" />
            <div className="alur-step-text">BKN mengirimkan Nota Pertek yang sah untuk dibuatkan SK oleh instansi</div>
          </div>
        </div>
      </div>
    </div>
  );
}
