import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Layanan Pusat Pengadaan Barang/Jasa",
  description:
    "Portal layanan LKPP untuk Pengadaan Barang/Jasa: E-Learning LKPP, PPSDM, E-Katalog INAPROC, SPSE, SIRUP, dan MOOC PBJ.",
};

export default function PbjPage() {
  return (
    <>
      {/* Font eksternal - Next.js akan otomatis meng-hoist <link> ini ke <head> */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
      />

      <div className="pbj-wrapper">
        <div className="pbj-header">
          <h2>Layanan Pusat Pengadaan Barang/Jasa</h2>
        </div>

        <div className="pbj-grid">
          <a
            href="https://elearning.lkpp.go.id/"
            className="pbj-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon-area">
              <i className="fas fa-chalkboard-teacher"></i>
            </div>
            <div className="pbj-title">E-Learning LKPP</div>
            <p className="pbj-desc">
              Platform pembelajaran daring resmi Pusdiklat PBJ di bawah
              naungan LKPP untuk pengembangan kompetensi pengelola
              pengadaan secara digital.
            </p>
            <div className="materi-info">
              <strong>Materi:</strong> PBJ Dasar, Sertifikasi Kompetensi, &
              Diklat Jabfung.
            </div>
            <div className="btn-action">
              Akses E-Learning <i className="fas fa-arrow-right"></i>
            </div>
          </a>

          <a
            href="https://ppsdm.lkpp.go.id/"
            className="pbj-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon-area">
              <i className="fas fa-user-check"></i>
            </div>
            <div className="pbj-title">PPSDM LKPP</div>
            <p className="pbj-desc">
              Portal wajib bagi ASN/Praktisi PBJ untuk pendataan riwayat
              pelatihan, pendaftaran ujian sertifikasi, dan verifikasi
              profil peserta.
            </p>
            <div className="materi-info">
              <strong>Fungsi:</strong> Akun Portal, Pendaftaran Ujian, &
              Verifikasi Data.
            </div>
            <div className="btn-action">
              Akses PPSDM <i className="fas fa-arrow-right"></i>
            </div>
          </a>

          <a
            href="https://katalog.inaproc.id/"
            className="pbj-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon-area">
              <i className="fas fa-shopping-cart"></i>
            </div>
            <div className="pbj-title">E-Katalog INAPROC</div>
            <p className="pbj-desc">
              Aplikasi belanja online (Marketplace Pemerintah) yang
              dikelola LKPP untuk pembelian langsung barang/jasa secara
              cepat dan transparan.
            </p>
            <div className="materi-info">
              <strong>Fitur:</strong> Pengadaan Langsung, Katalog Nasional
              & Lokal.
            </div>
            <div className="btn-action">
              Buka Katalog <i className="fas fa-arrow-right"></i>
            </div>
          </a>

          <a
            href="https://spse.inaproc.id/bps"
            className="pbj-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon-area">
              <i className="fas fa-file-signature"></i>
            </div>
            <div className="pbj-title">SPSE INAPROC</div>
            <p className="pbj-desc">
              Sistem Pengadaan Secara Elektronik untuk tender atau seleksi
              online, mulai dari pengumuman hingga penetapan pemenang.
            </p>
            <div className="materi-info">
              <strong>Fungsi:</strong> Proses Tender, Seleksi Vendor, &
              Lelang Online.
            </div>
            <div className="btn-action">
              Buka SPSE <i className="fas fa-arrow-right"></i>
            </div>
          </a>

          <a
            href="http://sirup.inaproc.id/sirup/loginctr/index"
            className="pbj-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon-area">
              <i className="fas fa-project-diagram"></i>
            </div>
            <div className="pbj-title">SIRUP</div>
            <p className="pbj-desc">
              Sistem Informasi Rencana Umum Pengadaan untuk menginput
              daftar belanja atau rencana proyek instansi sebelum anggaran
              dimulai.
            </p>
            <div className="materi-info">
              <strong>Tujuan:</strong> Transparansi Rencana Belanja & Proyek
              Tahunan.
            </div>
            <div className="btn-action">
              Buka SIRUP <i className="fas fa-arrow-right"></i>
            </div>
          </a>

          <a
            href="https://pbj.asnunggul.lan.go.id/"
            className="pbj-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="icon-area">
              <i className="fas fa-microchip"></i>
            </div>
            <div className="pbj-title">MOOC PBJ</div>
            <p className="pbj-desc">
              Platform microlearning mandiri yang fleksibel untuk
              pengayaan materi pengadaan khusus dan kebijakan terbaru bagi
              pelaksana di lapangan.
            </p>
            <div className="materi-info">
              <strong>Materi:</strong> PBJ Desa, P3DN, & Certificate
              Programme (CPPP).
            </div>
            <div className="btn-action">
              Buka MOOC <i className="fas fa-arrow-right"></i>
            </div>
          </a>
        </div>
      </div>

      <style>{`
        :root {
          --lkpp-red: #d32f2f;
          --lkpp-dark: #1a1a1a;
          --bg-gray: #f8f9fa;
          --text-main: #333333;
          --text-muted: #666666;
          --white: #ffffff;
        }

        .pbj-wrapper {
          font-family: "Inter", sans-serif;
          background-color: var(--bg-gray);
          padding: 40px 20px;
        }

        .pbj-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .pbj-header h2 {
          color: var(--lkpp-dark);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .pbj-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 25px;
        }

        .pbj-card {
          background: var(--white);
          border-radius: 16px;
          padding: 30px;
          display: flex;
          flex-direction: column;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid #e0e0e0;
          position: relative;
        }

        .pbj-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
          border-color: var(--lkpp-red);
        }

        .icon-area {
          width: 55px;
          height: 55px;
          background: #fff5f5;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          color: var(--lkpp-red);
          font-size: 24px;
        }

        .pbj-title {
          font-size: 18px;
          font-weight: 700;
          color: var(--lkpp-dark);
          margin-bottom: 12px;
        }

        .pbj-desc {
          font-size: 14px;
          line-height: 1.6;
          color: var(--text-muted);
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .materi-info {
          font-size: 12.5px;
          background: #f1f3f5;
          padding: 10px 15px;
          border-radius: 8px;
          border-left: 4px solid var(--lkpp-red);
          color: var(--text-main);
        }

        .btn-action {
          margin-top: 25px;
          padding: 12px;
          background: var(--lkpp-dark);
          color: var(--white);
          text-align: center;
          border-radius: 8px;
          font-weight: 600;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: background 0.3s;
        }

        .pbj-card:hover .btn-action {
          background: var(--lkpp-red);
        }

        @media (max-width: 768px) {
          .pbj-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
