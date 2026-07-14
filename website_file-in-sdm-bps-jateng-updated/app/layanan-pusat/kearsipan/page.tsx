type Variant = "anri" | "ppsdm" | "lms";

type ArchiveItem = {
  variant: Variant;
  icon: string;       // nama ikon Font Awesome, mis. "fa-landmark"
  title: string;
  description: string;
  functionTag: string;      // label singkat, mis. "PUSAT INFORMASI"
  functionIcon: string;     // ikon di sebelah label, mis. "fa-info-circle"
  url: string;
};

// GANTI / TAMBAH data di bawah ini sesuai daftar layanan kearsipan kamu.
const archives: ArchiveItem[] = [
  {
    variant: "anri",
    icon: "fa-landmark",
    title: "Arsip Nasional Republik Indonesia",
    description:
      "Portal utama kearsipan nasional yang berisi informasi kebijakan, layanan arsip, serta akses ke berbagai sistem kearsipan nasional.",
    functionTag: "FUNGSI: PUSAT INFORMASI",
    functionIcon: "fa-info-circle",
    url: "https://www.anri.go.id/",
  },
  {
    variant: "ppsdm",
    icon: "fa-user-graduate",
    title: "PPSDM ANRI",
    description:
      "Website pengelola program pelatihan kearsipan yang berisi informasi diklat, jadwal, dan prosedur pendaftaran bagi fungsional arsiparis.",
    functionTag: "FUNGSI: MANAJEMEN PELATIHAN",
    functionIcon: "fa-tasks",
    url: "https://ppsdm.anri.go.id/",
  },
  {
    variant: "lms",
    icon: "fa-laptop-house",
    title: "LMS KRING ANRI",
    description:
      "Platform e-learning kearsipan untuk mengikuti kelas online secara mandiri, akses materi pembelajaran, dan evaluasi pelatihan.",
    functionTag: "FUNGSI: MEDIA PEMBELAJARAN",
    functionIcon: "fa-book-reader",
    url: "https://kelasdaring.anri.go.id/",
  },
];

export default function LayananKearsipanPage() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
      />

      <div className="archive-section">
        <div className="section-header">
          <h2>Layanan Pusat Fungsional Arsiparis</h2>
        </div>

        <div className="archive-container">
          {archives.map((item) => (
            <div className={`archive-card card-${item.variant}`} key={item.title}>
              <div className="icon-circle">
                <i className={`fas ${item.icon}`} />
              </div>
              <h3 className="archive-title">{item.title}</h3>
              <p className="archive-desc">{item.description}</p>
              <div className="function-tag">
                <i className={`fas ${item.functionIcon}`} /> {item.functionTag}
              </div>
              <a href={item.url} className="btn-visit" target="_blank" rel="noopener noreferrer">
                KUNJUNGI WEB <i className="fas fa-external-link-alt" />
              </a>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        :root {
          --primary-blue: #0277bd;
          --soft-blue: #e1f5fe;
          --soft-green: #e8f5e9;
          --soft-orange: #fff3e0;
          --accent-orange: #f57c00;
          --accent-green: #2e7d32;
          --text-main: #37474f;
          --white: #ffffff;
        }

        .archive-section {
          font-family: "Poppins", sans-serif;
          background-color: #f0f4f8;
          padding: 60px 20px;
          color: var(--text-main);
        }

        .section-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .section-header h2 {
          font-size: 28px;
          font-weight: 800;
          color: var(--primary-blue);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin: 0;
          position: relative;
          display: inline-block;
          padding-bottom: 10px;
        }

        .section-header h2::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background-color: var(--accent-orange);
          border-radius: 2px;
        }

        .archive-container {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 30px;
        }

        .archive-card {
          background: var(--white);
          border-radius: 20px;
          padding: 35px;
          display: flex;
          flex-direction: column;
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
          position: relative;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .card-anri {
          background-color: var(--soft-blue);
          border-bottom: 6px solid var(--primary-blue);
        }
        .card-ppsdm {
          background-color: var(--soft-green);
          border-bottom: 6px solid var(--accent-green);
        }
        .card-lms {
          background-color: var(--soft-orange);
          border-bottom: 6px solid var(--accent-orange);
        }

        .archive-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
        }

        .icon-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          margin-bottom: 20px;
          background: var(--white);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
        }

        .card-anri .icon-circle {
          color: var(--primary-blue);
        }
        .card-ppsdm .icon-circle {
          color: var(--accent-green);
        }
        .card-lms .icon-circle {
          color: var(--accent-orange);
        }

        .archive-title {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 15px;
          line-height: 1.3;
        }

        .archive-desc {
          font-size: 14px;
          line-height: 1.7;
          margin-bottom: 25px;
          color: #546e7a;
          flex-grow: 1;
        }

        .function-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 600;
          padding: 6px 12px;
          border-radius: 50px;
          background: rgba(255, 255, 255, 0.6);
          margin-bottom: 25px;
          color: #455a64;
        }

        .btn-visit {
          text-decoration: none;
          padding: 14px 25px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 14px;
          text-align: center;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: var(--white);
        }

        .card-anri .btn-visit {
          background-color: var(--primary-blue);
        }
        .card-ppsdm .btn-visit {
          background-color: var(--accent-green);
        }
        .card-lms .btn-visit {
          background-color: var(--accent-orange);
        }

        .btn-visit:hover {
          filter: brightness(1.1);
          letter-spacing: 0.5px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        @media (max-width: 600px) {
          .archive-container {
            grid-template-columns: 1fr;
          }
          .section-header h2 {
            font-size: 22px;
          }
        }
      `}</style>
    </>
  );
}
