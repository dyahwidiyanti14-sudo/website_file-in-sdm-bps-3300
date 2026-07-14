import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Layanan Pusat Penata Laksana Barang",
  description:
    "Portal layanan untuk Penata Laksana Barang: Kemenkeu Learning Center, JDIH Kemenkeu, PPSDM LKPP, dan SWIPe AP (DJPb).",
};

export default function PenataLaksanaBarangPage() {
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

      <h2 className="plb-section-title">Layanan Pusat Penata Laksana Barang</h2>

      <div className="plb-dashboard-wrapper">
        <div className="plb-info-card plb-card-klc">
          <div>
            <div className="plb-icon-box plb-icon-klc">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <h3>Kemenkeu Learning Center</h3>
            <p>
              Pusat pembelajaran digital komprehensif dari BPPK yang
              menyediakan modul interaktif dan video teknis pengelolaan BMN
              serta persiapan uji kompetensi fungsional.
            </p>
            <span className="plb-kegunaan-tag plb-tag-blue">
              <i className="fas fa-check-circle"></i> Teknis BMN & Simulasi
              Ujian
            </span>
          </div>
          <a
            href="https://klc2.kemenkeu.go.id"
            target="_blank"
            rel="noopener noreferrer"
            className="plb-action-btn plb-btn-blue"
          >
            Akses Platform <i className="fas fa-external-link-alt"></i>
          </a>
        </div>

        <div className="plb-info-card plb-card-jdih">
          <div>
            <div className="plb-icon-box plb-icon-jdih">
              <i className="fas fa-book-reader"></i>
            </div>
            <h3>JDIH Kemenkeu</h3>
            <p>
              Dokumentasi hukum resmi yang menyediakan basis data peraturan
              lengkap (UU hingga PMK) sebagai landasan legalitas
              operasional pengelolaan barang negara.
            </p>
            <span className="plb-kegunaan-tag plb-tag-green">
              <i className="fas fa-check-circle"></i> Referensi Hukum & PMK
              Aset
            </span>
          </div>
          <a
            href="https://jdih.kemenkeu.go.id"
            target="_blank"
            rel="noopener noreferrer"
            className="plb-action-btn plb-btn-green"
          >
            Cari Regulasi <i className="fas fa-gavel"></i>
          </a>
        </div>

        <div className="plb-info-card plb-card-lkpp">
          <div>
            <div className="plb-icon-box plb-icon-lkpp">
              <i className="fas fa-certificate"></i>
            </div>
            <h3>PPSDM LKPP</h3>
            <p>
              Portal pengembangan kompetensi pengadaan pemerintah yang
              menyediakan materi microlearning dan informasi sertifikasi
              keahlian PBJ bagi pengelola barang.
            </p>
            <span className="plb-kegunaan-tag plb-tag-orange">
              <i className="fas fa-check-circle"></i> Sertifikasi PBJ &
              e-Katalog
            </span>
          </div>
          <a
            href="https://ppsdm.lkpp.go.id"
            target="_blank"
            rel="noopener noreferrer"
            className="plb-action-btn plb-btn-orange"
          >
            E-Learning PBJ <i className="fas fa-shopping-cart"></i>
          </a>
        </div>

        <div className="plb-info-card plb-card-swipe">
          <div>
            <div className="plb-icon-box plb-icon-swipe">
              <i className="fas fa-desktop"></i>
            </div>
            <h3>SWIPe AP (DJPb)</h3>
            <p>
              Portal informasi perbendaharaan untuk panduan teknis
              operasional aplikasi SAKTI (Modul Aset/Persediaan) serta
              ringkasan akuntansi aset tetap secara cepat.
            </p>
            <span className="plb-kegunaan-tag plb-tag-cyan">
              <i className="fas fa-check-circle"></i> Tutorial SAKTI &
              Pelaporan
            </span>
          </div>
          <a
            href="https://bit.ly/SWIPe-AP"
            target="_blank"
            rel="noopener noreferrer"
            className="plb-action-btn plb-btn-cyan"
          >
            Buka Tutorial <i className="fas fa-bolt"></i>
          </a>
        </div>
      </div>

      <style>{`
        :global(.plb-section-title),
        :global(.plb-dashboard-wrapper) {
          --soft-blue: #63b3ed;
          --soft-green: #68d391;
          --soft-orange: #f6ad55;
          --soft-cyan: #4fd1c5;
          --text-dark: #2d3748;
          --text-muted: #4a5568;
          --primary-blue: #2b6cb0;
        }

        .plb-section-title {
          font-family: "Poppins", sans-serif;
          text-align: center;
          color: var(--text-dark);
          font-size: 28px;
          font-weight: 800;
          margin-bottom: 40px;
          margin-top: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          padding-bottom: 15px;
        }

        .plb-section-title::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 5px;
          background: var(--soft-blue);
          border-radius: 10px;
        }

        .plb-dashboard-wrapper {
          font-family: "Segoe UI", Roboto, Arial, sans-serif;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
          padding: 10px;
        }

        .plb-info-card {
          background: #ffffff;
          border-radius: 18px;
          padding: 30px;
          text-align: center;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border: 1px solid rgba(0, 0, 0, 0.05);
          position: relative;
          overflow: hidden;
        }

        .plb-info-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
        }

        .plb-card-klc {
          border-top: 6px solid var(--soft-blue);
        }
        .plb-card-jdih {
          border-top: 6px solid var(--soft-green);
        }
        .plb-card-lkpp {
          border-top: 6px solid var(--soft-orange);
        }
        .plb-card-swipe {
          border-top: 6px solid var(--soft-cyan);
        }

        .plb-icon-box {
          font-size: 45px;
          margin-bottom: 20px;
        }

        .plb-icon-klc {
          color: var(--soft-blue);
        }
        .plb-icon-jdih {
          color: var(--soft-green);
        }
        .plb-icon-lkpp {
          color: var(--soft-orange);
        }
        .plb-icon-swipe {
          color: var(--soft-cyan);
        }

        .plb-info-card h3 {
          font-size: 1.2rem;
          color: var(--text-dark);
          margin-bottom: 15px;
          font-weight: 700;
        }

        .plb-info-card p {
          font-size: 0.92rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 20px;
          text-align: justify;
        }

        .plb-kegunaan-tag {
          font-size: 0.8rem;
          font-weight: 600;
          display: block;
          margin-bottom: 25px;
          padding: 8px;
          border-radius: 8px;
          text-align: left;
        }

        .plb-tag-blue {
          background: #ebf8ff;
          color: #2b6cb0;
          border-left: 4px solid #2b6cb0;
        }
        .plb-tag-green {
          background: #f0fff4;
          color: #2f855a;
          border-left: 4px solid #2f855a;
        }
        .plb-tag-orange {
          background: #fffaf0;
          color: #c05621;
          border-left: 4px solid #c05621;
        }
        .plb-tag-cyan {
          background: #e6fffa;
          color: #2c7a7b;
          border-left: 4px solid #2c7a7b;
        }

        .plb-action-btn {
          text-decoration: none;
          padding: 12px 20px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 0.85rem;
          transition: 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .plb-btn-blue {
          background-color: var(--soft-blue);
          color: white;
        }
        .plb-btn-blue:hover {
          background-color: #4299e1;
        }

        .plb-btn-green {
          background-color: var(--soft-green);
          color: white;
        }
        .plb-btn-green:hover {
          background-color: #48bb78;
        }

        .plb-btn-orange {
          background-color: var(--soft-orange);
          color: white;
        }
        .plb-btn-orange:hover {
          background-color: #ed8936;
        }

        .plb-btn-cyan {
          background-color: var(--soft-cyan);
          color: white;
        }
        .plb-btn-cyan:hover {
          background-color: #38b2ac;
        }

        @media (max-width: 600px) {
          .plb-section-title {
            font-size: 20px;
          }
        }
      `}</style>
    </>
  );
}
