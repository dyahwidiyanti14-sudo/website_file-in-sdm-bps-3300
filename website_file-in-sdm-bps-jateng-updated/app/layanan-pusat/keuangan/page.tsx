import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Layanan Pusat Fungsional Analis Keuangan",
  description:
    "Portal layanan pembelajaran untuk Fungsional Analis Keuangan: KLC, BPPK Kemenkeu, dan ASN Unggul (LAN).",
};

export default function Page() {
  return (
    <>
      {/* Font eksternal - Next.js akan otomatis meng-hoist <link> ini ke <head> */}
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
      />

      <div className="learning-section">
        <div className="header-wrapper">
          <h2 className="main-title">
            Layanan Pusat Fungsional Analis Keuangan
          </h2>
        </div>

        <div className="container">
          <a
            href="https://klc2.kemenkeu.go.id/"
            className="portal-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon-wrapper">
              <i className="fas fa-video"></i>
            </div>
            <div className="portal-title">KLC (Kemenkeu Learning Center)</div>
            <p className="portal-desc">
              Platform pusat keunggulan pembelajaran keuangan negara.
              Menyediakan video <i>microlearning</i> dan e-learning
              terstruktur yang dapat diakses kapan saja.
            </p>
            <div className="materi-tag">
              <strong>Fokus:</strong> Analisis Laporan, APBN, & Perpajakan.
            </div>
            <div className="btn-visit">
              Buka Portal KLC <i className="fas fa-external-link-alt"></i>
            </div>
          </a>

          <a
            href="https://bppk.kemenkeu.go.id/"
            className="portal-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon-wrapper">
              <i className="fas fa-university"></i>
            </div>
            <div className="portal-title">BPPK Kemenkeu</div>
            <p className="portal-desc">
              Portal resmi Badan Pendidikan dan Pelatihan Keuangan untuk
              administrasi pelatihan formal dan sertifikasi kompetensi
              bendahara negara.
            </p>
            <div className="materi-tag">
              <strong>Fokus:</strong> Diklat Teknis & Sertifikasi Bendahara.
            </div>
            <div className="btn-visit">
              Buka Portal BPPK <i className="fas fa-external-link-alt"></i>
            </div>
          </a>

          <a
            href="https://asnunggul.lan.go.id/"
            className="portal-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon-wrapper">
              <i className="fas fa-user-graduate"></i>
            </div>
            <div className="portal-title">ASN Unggul (LAN)</div>
            <p className="portal-desc">
              Platform integrasi dari LAN RI yang menyediakan modul
              pengayaan kompetensi manajerial dan kepemimpinan untuk
              meningkatkan profesionalisme ASN.
            </p>
            <div className="materi-tag">
              <strong>Fokus:</strong> Manajerial & Kepemimpinan ASN.
            </div>
            <div className="btn-visit">
              Buka ASN Unggul <i className="fas fa-external-link-alt"></i>
            </div>
          </a>
        </div>
      </div>

      <style>{`
        :root {
          --primary-blue: #0d47a1;
          --secondary-blue: #1976d2;
          --light-bg: #f8f9fa;
          --accent-gold: #ffc107;
          --text-dark: #2c3e50;
          --white: #ffffff;
        }

        .learning-section {
          font-family: "Poppins", sans-serif;
          background-color: var(--light-bg);
          padding: 50px 20px;
        }

        .header-wrapper {
          text-align: center;
          margin-bottom: 50px;
        }

        .main-title {
          font-size: 32px;
          font-weight: 800;
          color: var(--primary-blue);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin: 0 auto;
          line-height: 1.2;
          display: inline-block;
        }

        .main-title::after {
          content: "";
          display: block;
          width: 80px;
          height: 5px;
          background: var(--accent-gold);
          margin: 10px auto 0;
          border-radius: 3px;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 30px;
        }

        .portal-card {
          background: var(--white);
          border-radius: 20px;
          padding: 35px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
          border-top: 6px solid var(--primary-blue);
          text-decoration: none;
          color: inherit;
        }

        .portal-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(13, 71, 161, 0.15);
        }

        .icon-wrapper {
          width: 55px;
          height: 55px;
          background: #e3f2fd;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 25px;
          color: var(--primary-blue);
          font-size: 26px;
        }

        .portal-title {
          font-size: 19px;
          font-weight: 700;
          color: var(--primary-blue);
          margin-bottom: 15px;
        }

        .portal-desc {
          font-size: 13.5px;
          line-height: 1.7;
          color: #546e7a;
          margin-bottom: 25px;
          flex-grow: 1;
          text-align: justify;
        }

        .materi-tag {
          font-size: 12px;
          background: #f1f8fe;
          color: var(--secondary-blue);
          padding: 10px 15px;
          border-radius: 8px;
          border-left: 4px solid var(--secondary-blue);
          margin-bottom: 10px;
        }

        .btn-visit {
          margin-top: 15px;
          background: var(--primary-blue);
          color: var(--white);
          text-align: center;
          padding: 14px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 14px;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .portal-card:hover .btn-visit {
          background: var(--secondary-blue);
          letter-spacing: 0.5px;
        }

        @media (max-width: 768px) {
          .main-title {
            font-size: 24px;
          }
        }
      `}</style>
    </>
  );
}
