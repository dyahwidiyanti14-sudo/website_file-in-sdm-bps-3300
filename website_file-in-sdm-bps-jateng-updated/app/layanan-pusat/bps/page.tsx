type ServiceItem = {
  title: string;
  description: string;
  icon: string;   // nama ikon Font Awesome, mis. "fa-chart-line"
  url: string;
  linkLabel: string;
};

// GANTI / TAMBAH data di bawah ini sesuai daftar layanan internal kamu.
const services: ServiceItem[] = [
  {
    title: "KipApp",
    description:
      "Aplikasi berbasis web untuk merencanakan, memantau, dan menilai kinerja ASN secara terintegrasi (SKP tahunan dan bulanan).",
    icon: "fa-chart-line",
    url: "https://kipapp.bps.go.id/#/auth/login",
    linkLabel: "Buka KipApp",
  },
  {
    title: "SIMPEG",
    description:
      "Platform pusat pengelolaan administrasi, data, dan proses kepegawaian ASN BPS secara daring dan terintegrasi.",
    icon: "fa-id-card",
    url: "https://simpeg.bps.go.id/data/",
    linkLabel: "Buka SIMPEG",
  },
  {
    title: "SIPECUT",
    description:
      "Layanan pengajuan dan persetujuan cuti online dengan data profil pegawai yang sudah terisi otomatis dari sistem.",
    icon: "fa-calendar-check",
    url: "https://sipecut.bps.go.id/",
    linkLabel: "Buka SIPECUT",
  },
  {
    title: "BOS (Back Office Selindo)",
    description:
      "Sistem pengelolaan anggaran dan operasional perkantoran yang diterapkan di seluruh lingkungan kerja BPS.",
    icon: "fa-briefcase",
    url: "https://backoffice.bps.go.id/",
    linkLabel: "Akses BOS",
  },
  {
    title: "SI IMUT",
    description:
      "Sistem Informasi Usul Terpadu untuk mengelola seluruh proses mutasi pegawai (PNS) di lingkungan internal BPS.",
    icon: "fa-exchange-alt",
    url: "https://sdm.bps.go.id/siimut/web/site/login",
    linkLabel: "Buka SI IMUT",
  },
  {
    title: "Warkop BPS",
    description:
      "Warung Kompetensi Pegawai: LMS penyedia menu pembelajaran digital untuk pengembangan kompetensi tanpa batas jarak.",
    icon: "fa-coffee",
    url: "https://lms.bps.go.id/login/index.php",
    linkLabel: "Masuk Warkop",
  },
  {
    title: "GOJAGS",
    description:
      "Portal Pusdiklat BPS untuk pengelolaan kegiatan pelatihan, pembelajaran mandiri, dan sertifikasi bagi pegawai.",
    icon: "fa-graduation-cap",
    url: "https://gojags.web.bps.go.id/",
    linkLabel: "Buka GOJAGS",
  },
  {
    title: "TK Online",
    description:
      "Sistem manajemen Tugas Kedinasan secara digital untuk administrasi perjalanan dinas dan tugas luar kantor.",
    icon: "fa-plane-departure",
    url: "https://tkonline.bps.go.id/",
    linkLabel: "Akses TK Online",
  },
  {
    title: "Counseling Center",
    description:
      "Layanan dukungan psikologis dan kesehatan mental khusus pegawai untuk menjaga produktivitas dan kesejahteraan mental.",
    icon: "fa-heartbeat",
    url: "https://counseling.web.bps.go.id/",
    linkLabel: "Konsultasi",
  },
];

export default function PortalLayananPage() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Segoe+UI:wght@400;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
      />

      <div className="portal-container">
        <div className="portal-header">
          <h1>Portal Layanan Internal BPS</h1>
          <p>Akses cepat ke berbagai aplikasi manajemen kepegawaian dan pengembangan kompetensi.</p>
        </div>

        <div className="portal-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="card-icon">
                <i className={`fas ${service.icon}`} />
              </div>
              <div className="card-title">{service.title}</div>
              <p className="card-desc">{service.description}</p>
              <a href={service.url} className="btn-link" target="_blank" rel="noopener noreferrer">
                {service.linkLabel} <i className="fas fa-external-link-alt" />
              </a>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        :root {
          --bps-blue: #00569c;
          --soft-blue: #e3f2fd;
          --soft-green: #e8f5e9;
          --soft-orange: #fff3e0;
          --accent-orange: #ff9800;
          --accent-green: #4caf50;
          --text-dark: #2c3e50;
          --text-gray: #546e7a;
          --white: #ffffff;
        }

        .portal-container {
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          background-color: #f5f7fa;
          padding: 50px 20px;
          color: var(--text-dark);
        }

        .portal-header {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 50px;
        }

        .portal-header h1 {
          color: var(--bps-blue);
          font-size: 28px;
          margin-bottom: 10px;
          text-transform: uppercase;
        }

        .portal-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 25px;
        }

        .service-card {
          background: var(--white);
          border-radius: 15px;
          padding: 25px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          border-top: 5px solid var(--bps-blue);
        }

        .service-card:nth-child(3n + 1) {
          border-top-color: var(--bps-blue);
          background-color: var(--soft-blue);
        }
        .service-card:nth-child(3n + 2) {
          border-top-color: var(--accent-green);
          background-color: var(--soft-green);
        }
        .service-card:nth-child(3n + 3) {
          border-top-color: var(--accent-orange);
          background-color: var(--soft-orange);
        }

        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 20px rgba(0, 0, 0, 0.1);
        }

        .card-icon {
          font-size: 30px;
          margin-bottom: 15px;
          color: var(--bps-blue);
        }

        .card-title {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 15px;
          color: var(--bps-blue);
        }

        .card-desc {
          font-size: 14px;
          line-height: 1.6;
          color: var(--text-gray);
          margin-bottom: 25px;
          flex-grow: 1;
          text-align: justify;
        }

        .btn-link {
          text-decoration: none;
          padding: 12px 20px;
          background-color: var(--accent-orange);
          color: var(--white);
          border-radius: 8px;
          text-align: center;
          font-weight: 600;
          font-size: 14px;
          transition: background 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .btn-link:hover {
          background-color: #e65100;
        }

        @media (max-width: 600px) {
          .portal-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
