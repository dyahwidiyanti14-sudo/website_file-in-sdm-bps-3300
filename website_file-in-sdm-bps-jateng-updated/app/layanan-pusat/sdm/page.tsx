import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Layanan Pusat Analis SDM Aparatur",
  description:
    "Portal pembelajaran dan referensi kebijakan SDM Aparatur: BKN PEDIA, KLC, ASN Unggul, Pusbindiklat, JDIH, dan SIBANGKOM.",
};

export default function SdmAparaturPage() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&display=swap"
        rel="stylesheet"
      />

      <div className="sdm-dashboard-container">
        <h1 className="sdm-main-header-title">
          Layanan Pusat Analis SDM Aparatur
        </h1>

        <div className="sdm-intro-box">
          Dalam rangka mewujudkan transformasi manajemen Sumber Daya
          Manusia (SDM) yang unggul dan adaptif, setiap pegawai—khususnya
          para pejabat fungsional Analis SDM Aparatur—didorong untuk
          melakukan pengembangan kompetensi secara berkelanjutan. Berikut
          adalah daftar portal pembelajaran daring (e-learning) dan
          microlearning resmi yang dapat diakses guna mendukung
          peningkatan kapasitas profesionalisme ASN:
        </div>

        <div className="sdm-section-title">
          <i className="fas fa-graduation-cap"></i>
          <h3>Portal Pembelajaran Daring & Microlearning</h3>
        </div>

        <div className="sdm-learning-grid">
          <div className="sdm-card sdm-blue-theme">
            <div>
              <div className="sdm-icon-header sdm-icon-blue">
                <i className="fas fa-landmark"></i>
              </div>
              <h3>BKN PEDIA (Badan Kepegawaian Negara)</h3>
              <p>
                <strong>Fokus Utama:</strong> Regulasi dan Prosedur Teknis
                Kepegawaian. BKN menyediakan platform ini untuk
                memfasilitasi pemahaman mendalam mengenai aturan formal
                Manajemen ASN.
              </p>
              <div className="sdm-materi-box">
                <strong>Materi Relevan:</strong> Prosedur pengadaan,
                disiplin, mutasi, serta manajemen kinerja berbasis
                regulasi terbaru.
              </div>
            </div>
            <a
              href="https://bknpedia.bkn.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="sdm-btn-portal sdm-btn-blue"
            >
              Masuk LMS BKN <i className="fas fa-external-link-alt"></i>
            </a>
          </div>

          <div className="sdm-card sdm-orange-theme">
            <div>
              <div className="sdm-icon-header sdm-icon-orange">
                <i className="fas fa-play-circle"></i>
              </div>
              <h3>Kemenkeu Learning Center (KLC)</h3>
              <p>
                <strong>Fokus Utama:</strong> Human Capital dan Soft
                Skills. Portal pelopor pembelajaran berbasis video pendek
                (microlearning) untuk pengembangan profesionalitas.
              </p>
              <div className="sdm-materi-box">
                <strong>Materi Relevan:</strong> People Analytics,
                kepemimpinan digital, manajemen SDM, serta efektivitas
                perkantoran.
              </div>
            </div>
            <a
              href="https://klc2.kemenkeu.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="sdm-btn-portal sdm-btn-orange"
            >
              E-Learning KLC <i className="fas fa-video"></i>
            </a>
          </div>

          <div className="sdm-card sdm-green-theme">
            <div>
              <div className="sdm-icon-header sdm-icon-green">
                <i className="fas fa-user-graduate"></i>
              </div>
              <h3>ASN UNGGUL (LAN RI)</h3>
              <p>
                <strong>Fokus Utama:</strong> Kompetensi Manajerial. LAN
                RI melalui MOOC menyediakan pelatihan strategi kebijakan
                dan kepemimpinan ASN nasional.
              </p>
              <div className="sdm-materi-box">
                <strong>Materi Relevan:</strong> Analisis kebijakan,
                manajemen perubahan, dan implementasi nilai dasar ASN
                (BerAKHLAK).
              </div>
            </div>
            <a
              href="https://asnunggul.lan.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="sdm-btn-portal sdm-btn-green"
            >
              Akses MOOC LAN <i className="fas fa-graduation-cap"></i>
            </a>
          </div>

          <div className="sdm-card sdm-blue-theme">
            <div>
              <div className="sdm-icon-header sdm-icon-blue">
                <i className="fas fa-briefcase"></i>
              </div>
              <h3>Pusbindiklat SDM Aparatur</h3>
              <p>
                <strong>Fokus Utama:</strong> Pembinaan Teknis. Portal ini
                dirancang untuk memperkuat penguasaan teknis spesifik
                dalam jabatan fungsional.
              </p>
              <div className="sdm-materi-box">
                <strong>Materi Relevan:</strong> Diklat teknis
                administratif dan modul pembinaan jabatan fungsional
                tertentu.
              </div>
            </div>
            <a
              href="https://sippa.kemenperin.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="sdm-btn-portal sdm-btn-blue"
            >
              Akses Pusbindiklat <i className="fas fa-book"></i>
            </a>
          </div>
        </div>

        <div className="sdm-section-title">
          <i className="fas fa-search-plus"></i>
          <h3>Kanal Informasi Data & Riset Kebijakan SDM</h3>
        </div>

        <p className="sdm-riset-lead">
          Guna melengkapi kebutuhan data dalam menyusun kebijakan SDM,
          pantau kanal informasi berikut:
        </p>

        <div className="sdm-riset-grid">
          <div className="sdm-riset-card">
            <div className="sdm-riset-icon sdm-purple-theme sdm-icon-purple">
              <i className="fas fa-gavel"></i>
            </div>
            <div className="sdm-riset-info">
              <h4>JDIH BKN & Menpan RB</h4>
              <p>
                Dokumentasi resmi produk hukum kepegawaian (UU, PP,
                Peraturan Menteri).
              </p>
              <div className="sdm-badge-group">
                <a
                  href="https://jdih.bkn.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sdm-badge-item"
                >
                  <i className="fas fa-external-link-alt"></i> JDIH BKN
                </a>
                <a
                  href="https://jdih.menpan.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sdm-badge-item"
                >
                  <i className="fas fa-external-link-alt"></i> JDIH
                  Menpan
                </a>
              </div>
            </div>
          </div>

          <div className="sdm-riset-card">
            <div className="sdm-riset-icon sdm-blue-theme sdm-icon-blue">
              <i className="fas fa-check-double"></i>
            </div>
            <div className="sdm-riset-info">
              <h4>SIBANGKOM</h4>
              <p>
                Referensi standar kompetensi teknis, manajerial, dan
                sosiokultural setiap jabatan.
              </p>
              <div className="sdm-badge-group">
                <a
                  href="https://sibangkom.lan.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sdm-badge-item"
                >
                  Tautan SIBANGKOM <i className="fas fa-link"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        :global(.sdm-dashboard-container) {
          --soft-blue: #e3f2fd;
          --border-blue: #64b5f6;
          --btn-blue: #2196f3;
          --soft-green: #e8f5e9;
          --border-green: #81c784;
          --btn-green: #4caf50;
          --soft-orange: #fff3e0;
          --border-orange: #ffb74d;
          --btn-orange: #ff9800;
          --soft-purple: #f3e5f5;
          --border-purple: #ba68c8;
          --text-main: #2d3748;
          --text-muted: #4a5568;
        }

        .sdm-dashboard-container {
          font-family: "Poppins", "Segoe UI", Roboto, sans-serif;
          color: var(--text-main);
          line-height: 1.6;
          max-width: 1100px;
          margin: 0 auto;
          padding: 15px;
        }

        .sdm-main-header-title {
          text-align: center;
          font-size: 2.2rem;
          font-weight: 800;
          color: #1a202c;
          margin-bottom: 40px;
          margin-top: 20px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          position: relative;
          padding-bottom: 15px;
        }

        .sdm-main-header-title::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 5px;
          background: var(--btn-blue);
          border-radius: 10px;
        }

        .sdm-intro-box {
          background: #ffffff;
          padding: 25px;
          border-radius: 15px;
          border-left: 6px solid #cbd5e0;
          margin-bottom: 35px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);
          font-size: 1rem;
          text-align: justify;
        }

        .sdm-section-title {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 25px;
          color: #1a202c;
          border-bottom: 2px solid #edf2f7;
          padding-bottom: 10px;
        }

        .sdm-riset-lead {
          font-size: 0.95rem;
          margin-bottom: 20px;
          color: var(--text-muted);
        }

        .sdm-learning-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
          margin-bottom: 50px;
        }

        .sdm-card {
          background: white;
          border-radius: 20px;
          padding: 25px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.04);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .sdm-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
        }

        .sdm-icon-header {
          font-size: 40px;
          margin-bottom: 15px;
        }
        .sdm-card h3 {
          margin: 10px 0;
          font-size: 1.15rem;
          color: #1a202c;
          min-height: 50px;
        }
        .sdm-card p {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin-bottom: 10px;
          text-align: left;
        }

        .sdm-materi-box {
          font-size: 0.85rem;
          padding: 12px;
          border-radius: 10px;
          margin-bottom: 20px;
          background: rgba(255, 255, 255, 0.7);
          border: 1px solid rgba(0, 0, 0, 0.05);
          color: #2d3748;
        }

        .sdm-btn-portal {
          text-decoration: none;
          padding: 14px 20px;
          border-radius: 12px;
          text-align: center;
          font-weight: 700;
          font-size: 0.95rem;
          color: white;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .sdm-btn-portal:hover {
          filter: brightness(1.1);
          transform: scale(1.02);
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
        }

        .sdm-blue-theme {
          background-color: var(--soft-blue);
          border-top: 6px solid var(--border-blue);
        }
        .sdm-btn-blue {
          background-color: #2196f3;
        }
        .sdm-icon-blue {
          color: #2196f3;
        }

        .sdm-green-theme {
          background-color: var(--soft-green);
          border-top: 6px solid var(--border-green);
        }
        .sdm-btn-green {
          background-color: #4caf50;
        }
        .sdm-icon-green {
          color: #4caf50;
        }

        .sdm-orange-theme {
          background-color: var(--soft-orange);
          border-top: 6px solid var(--border-orange);
        }
        .sdm-btn-orange {
          background-color: #ff9800;
        }
        .sdm-icon-orange {
          color: #ff9800;
        }

        .sdm-purple-theme {
          background-color: var(--soft-purple);
          border-top: 6px solid var(--border-purple);
        }
        .sdm-icon-purple {
          color: #8e24aa;
        }

        .sdm-riset-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 20px;
        }
        .sdm-riset-card {
          background: #ffffff;
          border-radius: 18px;
          padding: 20px;
          border: 1px solid #edf2f7;
          display: flex;
          gap: 15px;
          transition: 0.3s;
          align-items: flex-start;
        }
        .sdm-riset-card:hover {
          transform: scale(1.02);
        }
        .sdm-riset-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
          flex-shrink: 0;
        }
        .sdm-badge-group {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .sdm-badge-item {
          text-decoration: none;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 20px;
          background: #f1f5f9;
          color: #475569;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        @media (max-width: 600px) {
          .sdm-main-header-title {
            font-size: 1.6rem;
          }
        }
      `}</style>
    </>
  );
}
