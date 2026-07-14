type ServiceItem = {
  icon: string;        // nama ikon Font Awesome, mis. "fa-laptop-code"
  title: string;
  descriptionHtml: string; // boleh mengandung <b> / <i> untuk penekanan, sama seperti kode asli
  url: string;
};

// GANTI / TAMBAH data di bawah ini sesuai daftar layanan penyuluh hukum kamu.
const services: ServiceItem[] = [
  {
    icon: "fa-laptop-code",
    title: "MOOC KEMENKUMHAM",
    descriptionHtml:
      "<b>Massive Open Online Course</b> yang paling relevan untuk Analis Hukum dan HAM. Platform ini menyediakan materi pembelajaran singkat (<i>microlearning</i>) yang bisa diakses secara mandiri. Modul tentang regulasi terbaru, teknik penyusunan peraturan perundang-undangan, dan materi HAM.",
    url: "http://mooc.kemenkumham.go.id/",
  },
  {
    icon: "fa-book-scale",
    title: "JDIHN",
    descriptionHtml:
      "<b>Jaringan Dokumentasi dan Informasi Hukum Nasional</b>, portal ini menyediakan modul edukasi dan webinar terkait pengelolaan dokumentasi hukum yang sangat penting bagi Analis Hukum. Akses database peraturan nasional yang terintegrasi dan valid.",
    url: "https://jdihn.go.id/",
  },
  {
    icon: "fa-users-gear",
    title: "BPSDM KEMENKUMHAM",
    descriptionHtml:
      "Dashboard pengembangan karir dan kompetensi spesifik analis. Platform ini sering digunakan untuk manajemen kompetensi yang mengintegrasikan hasil pembelajaran dari berbagai kanal <i>microlearning</i> guna mendukung kemajuan profesionalisme pegawai.",
    url: "https://bpsdm.kemenkum.go.id/",
  },
];

export default function LayananPenyuluhHukumPage() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
      />

      <div className="phh-wrapper">
        <h2 className="main-title">Layanan Pusat Fungsional Penyuluh Hukum &amp; HAM</h2>

        <div className="service-container">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div>
                <div className="icon-box">
                  <i className={`fas ${service.icon}`} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p
                  className="service-description"
                  dangerouslySetInnerHTML={{ __html: service.descriptionHtml }}
                />
              </div>
              <a href={service.url} className="btn-link" target="_blank" rel="noopener noreferrer">
                Kunjungi Portal <i className="fas fa-external-link-alt" />
              </a>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        :root {
          --primary-blue: #1a237e;
          --accent-gold: #ffd700;
          --text-dark: #2c3e50;
          --text-muted: #546e7a;
          --bg-light: #f4f7f9;
          --white: #ffffff;
        }

        .phh-wrapper {
          background-color: var(--bg-light);
          font-family: "Poppins", sans-serif;
          padding: 40px 20px;
        }

        .main-title {
          text-align: center;
          color: var(--primary-blue);
          font-weight: 800;
          font-size: 28px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 50px;
          position: relative;
          padding-bottom: 15px;
        }

        .main-title::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 4px;
          background: var(--accent-gold);
          border-radius: 2px;
        }

        .service-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }

        .service-card {
          background: var(--white);
          border-radius: 20px;
          padding: 35px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 1px solid #e1e8ed;
          position: relative;
          overflow: hidden;
        }

        .service-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 5px;
          background: var(--primary-blue);
        }

        .service-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(26, 35, 126, 0.1);
          border-color: var(--primary-blue);
        }

        .icon-box {
          width: 60px;
          height: 60px;
          background: #e8eaf6;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          color: var(--primary-blue);
          font-size: 28px;
        }

        .service-title {
          font-size: 18px;
          font-weight: 700;
          color: var(--primary-blue);
          margin-bottom: 15px;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 2px solid var(--accent-gold);
          display: inline-block;
          padding-bottom: 5px;
        }

        .service-description {
          font-size: 13.5px;
          line-height: 1.7;
          color: var(--text-muted);
          margin-bottom: 30px;
        }

        .service-description :global(b) {
          color: var(--text-dark);
          font-style: italic;
        }

        .btn-link {
          background-color: var(--primary-blue);
          color: var(--white);
          text-decoration: none;
          padding: 14px 20px;
          border-radius: 12px;
          font-weight: 600;
          font-size: 14px;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s ease;
        }

        .btn-link:hover {
          background-color: #0d144d;
          gap: 15px;
          box-shadow: 0 8px 15px rgba(26, 35, 126, 0.2);
        }

        @media (max-width: 600px) {
          .service-container {
            grid-template-columns: 1fr;
          }
          .main-title {
            font-size: 20px;
          }
        }
      `}</style>
    </>
  );
}
