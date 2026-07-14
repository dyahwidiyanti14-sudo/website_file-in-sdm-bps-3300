import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Layanan Pusat ASN Pranata Humas",
  description:
    "Referensi microlearning untuk ASN Pranata Humas: Digital Talent Scholarship, IPRAHUMAS, KLC, Indonesia Baik, Google Digital Garage, Coursera, HubSpot Academy, dan Skillshare.",
};

export default function HumasPage() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div className="hms-container">
        <div className="hms-intro-header">
          <h2>Selamat Datang, ASN Pranata Humas</h2>
          <p>
            {" "}
            Platform ini disusun khusus untuk mendukung peningkatan
            kompetensi komunikasi publik secara fleksibel melalui metode{" "}
            <strong>microlearning</strong> (pembelajaran berbasis konten
            singkat). Berikut referensi yang dapat digunakan untuk
            mendukung pengembangan skill dan pengetahuan teman-teman ASN
            Pranata Humas:
          </p>
        </div>

        <div className="hms-note-box">
          <i className="fas fa-info-circle"></i>
          <span>
            <strong>Catatan:</strong> Beberapa platform global mungkin
            memerlukan pendaftaran akun secara mandiri. Gunakan email
            dinas untuk mendapatkan akses khusus jika instansi telah
            menjalin kemitraan.
          </span>
        </div>

        <div className="hms-pillar-section">
          <div className="hms-pillar-title hms-blue-pillar">
            <i className="fas fa-certificate"></i>
            <h3>1. Pilar Kompetensi Teknis & Sertifikasi</h3>
          </div>
          <div className="hms-grid">
            <div className="hms-card hms-blue-card">
              <div>
                <h3>Digital Talent Scholarship (Komdigi)</h3>
                <p className="hms-desc">
                  Platform resmi Kementerian Komunikasi dan Digital untuk
                  pelatihan intensif kemahiran digital ASN.
                </p>
                <div className="hms-materi-list">
                  <strong>Materi:</strong> Govt Digital Transformation,
                  Social Media Analyst, & Keamanan Informasi.
                </div>
              </div>
              <a
                href="https://digitalent.komdigi.go.id"
                target="_blank"
                rel="noopener noreferrer"
                className="hms-btn-visit hms-btn-blue"
              >
                Daftar Pelatihan{" "}
                <i className="fas fa-external-link-alt"></i>
              </a>
            </div>

            <div className="hms-card hms-blue-card">
              <div>
                <h3>Portal IPRAHUMAS</h3>
                <p className="hms-desc">
                  Wadah resmi organisasi profesi untuk informasi jenjang
                  karier dan standar kompetensi humas pemerintah.
                </p>
                <div className="hms-materi-list">
                  <strong>Materi:</strong> Pemutakhiran butir kegiatan,
                  webinar praktik, & etika profesi.
                </div>
              </div>
              <a
                href="https://iprahumas.id"
                target="_blank"
                rel="noopener noreferrer"
                className="hms-btn-visit hms-btn-blue"
              >
                Buka Portal <i className="fas fa-users"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="hms-pillar-section">
          <div className="hms-pillar-title hms-orange-pillar">
            <i className="fas fa-palette"></i>
            <h3>2. Pilar Keterampilan Visual & Kreatif</h3>
          </div>
          <div className="hms-grid">
            <div className="hms-card hms-orange-card">
              <div>
                <h3>KLC 2 (Kemenkeu)</h3>
                <p className="hms-desc">
                  Platform belajar video pendek yang sangat praktis dan
                  bisa diakses oleh seluruh ASN secara gratis.
                </p>
                <div className="hms-materi-list">
                  <strong>Materi:</strong> Public Speaking, Videografi
                  Ponsel, Desain Infografis, & Copywriting.
                </div>
              </div>
              <a
                href="https://klc2.kemenkeu.go.id"
                target="_blank"
                rel="noopener noreferrer"
                className="hms-btn-visit hms-btn-orange"
              >
                Mulai Belajar <i className="fas fa-play-circle"></i>
              </a>
            </div>

            <div className="hms-card hms-orange-card">
              <div>
                <h3>Indonesia Baik (Kanal E-book)</h3>
                <p className="hms-desc">
                  Portal penyedia buku saku digital yang menyajikan
                  kebijakan pemerintah dalam format visual populer.
                </p>
                <div className="hms-materi-list">
                  <strong>Manfaat:</strong> Referensi copywriting & tata
                  letak visual materi sosialisasi instansi.
                </div>
              </div>
              <a
                href="https://indonesiabaik.id/ebook"
                target="_blank"
                rel="noopener noreferrer"
                className="hms-btn-visit hms-btn-orange"
              >
                Unduh E-book <i className="fas fa-book-open"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="hms-pillar-section">
          <div className="hms-pillar-title hms-green-pillar">
            <i className="fas fa-chart-line"></i>
            <h3>3. Pilar Literasi Digital & Analitik</h3>
          </div>
          <div className="hms-grid">
            <div className="hms-card hms-green-card">
              <div>
                <h3>Google Digital Garage</h3>
                <p className="hms-desc">
                  Referensi standar dunia untuk memahami cara kerja
                  internet dan pemasaran konten di era digital.
                </p>
                <div className="hms-materi-list">
                  <strong>Materi:</strong> Dasar pemasaran digital & cara
                  mengukur keberhasilan konten media sosial.
                </div>
              </div>
              <a
                href="https://learndigital.withgoogle.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hms-btn-visit hms-btn-green"
              >
                Buka Google Garage <i className="fab fa-google"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="hms-pillar-section">
          <div className="hms-pillar-title hms-blue-pillar">
            <i className="fas fa-globe"></i>
            <h3>4. Pilar Sertifikasi & Global Skill</h3>
          </div>
          <div className="hms-grid">
            <div className="hms-card hms-blue-card">
              <div>
                <h3>Coursera / LinkedIn Learning</h3>
                <p className="hms-desc">
                  Platform pendidikan dunia yang menyediakan akses
                  pembelajaran formal dari universitas ternama.
                </p>
                <div className="hms-materi-list">
                  <strong>Materi:</strong> PR Strategy, Reputasi
                  Manajemen, & Penggunaan AI untuk Humas.
                </div>
              </div>
              <a
                href="https://coursera.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hms-btn-visit hms-btn-blue"
              >
                Akses Global <i className="fas fa-graduation-cap"></i>
              </a>
            </div>

            <div className="hms-card hms-blue-card">
              <div>
                <h3>HubSpot Academy</h3>
                <p className="hms-desc">
                  Pemimpin dunia pelatihan pemasaran digital dengan
                  sertifikasi resmi yang diakui secara global.
                </p>
                <div className="hms-materi-list">
                  <strong>Materi:</strong> Content Marketing, Social Media
                  Strategy, & Inbound Communication.
                </div>
              </div>
              <a
                href="https://academy.hubspot.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hms-btn-visit hms-btn-blue"
              >
                Ambil Sertifikasi <i className="fas fa-award"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="hms-pillar-section">
          <div className="hms-pillar-title hms-orange-pillar">
            <i className="fas fa-lightbulb"></i>
            <h3>5. Pilar Kreatif & Praktis</h3>
          </div>
          <div className="hms-grid">
            <div className="hms-card hms-orange-card">
              <div>
                <h3>Skillshare / Udemy</h3>
                <p className="hms-desc">
                  Komunitas belajar global yang fokus pada keterampilan
                  praktis produksi konten komunikasi kreatif.
                </p>
                <div className="hms-materi-list">
                  <strong>Materi:</strong> Editing Video (TikTok/Reels),
                  Desain Canva/Adobe, & Fotografi Kreatif.
                </div>
              </div>
              <a
                href="https://skillshare.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hms-btn-visit hms-btn-orange"
              >
                Eksplorasi Skill <i className="fas fa-pencil-alt"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="hms-motivation-quote">
          <i className="fas fa-quote-left"></i>
          <p>
            &ldquo;Mari jadikan referensi pilihan di atas sebagai langkah
            awal untuk terus bertumbuh dan mengembangkan potensi
            profesional Anda, mulai dari standar nasional hingga keahlian
            global.&rdquo;
          </p>
        </div>
      </div>

      <style>{`
        :global(.hms-container) {
          --bg-light: #f8fafc;
          --soft-orange: #fff3e0;
          --border-orange: #ffb74d;
          --btn-orange: #ff9800;
          --soft-green: #e8f5e9;
          --border-green: #81c784;
          --btn-green: #4caf50;
          --soft-blue: #e3f2fd;
          --border-blue: #64b5f6;
          --btn-blue: #2196f3;
          --soft-red: #fff5f5;
          --text-red: #e53e3e;
          --border-red: #feb2b2;
          --text-main: #2d3748;
          --text-muted: #4a5568;
        }

        .hms-container {
          font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          color: var(--text-main);
          max-width: 1100px;
          margin: 0 auto;
          padding: 20px;
          background-color: var(--bg-light);
        }

        .hms-intro-header {
          background: white;
          padding: 30px;
          border-radius: 20px;
          border-left: 8px solid var(--btn-blue);
          margin-bottom: 25px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
        }

        .hms-intro-header h2 {
          margin-top: 0;
          color: var(--btn-blue);
          font-size: 1.5rem;
        }

        .hms-intro-header p {
          line-height: 1.8;
          margin-bottom: 0;
          text-align: justify;
        }

        .hms-note-box {
          background-color: var(--soft-red);
          border: 1px solid var(--border-red);
          color: var(--text-red);
          padding: 15px 20px;
          border-radius: 12px;
          margin-bottom: 40px;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .hms-pillar-section {
          margin-bottom: 50px;
        }

        .hms-pillar-title {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
          padding-bottom: 10px;
          border-bottom: 2px solid #e2e8f0;
        }

        .hms-pillar-title i {
          font-size: 1.5rem;
        }

        .hms-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 25px;
        }

        .hms-card {
          background: white;
          border-radius: 20px;
          padding: 25px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);
        }

        .hms-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .hms-card h3 {
          margin: 0 0 12px 0;
          font-size: 1.2rem;
        }

        .hms-card .hms-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin-bottom: 15px;
          line-height: 1.5;
        }

        .hms-materi-list {
          background: rgba(255, 255, 255, 0.6);
          padding: 12px;
          border-radius: 12px;
          font-size: 0.85rem;
          margin-bottom: 20px;
          border: 1px solid rgba(0, 0, 0, 0.03);
        }

        .hms-btn-visit {
          text-decoration: none;
          padding: 12px 20px;
          border-radius: 12px;
          text-align: center;
          font-weight: 700;
          font-size: 0.9rem;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s ease;
        }

        .hms-btn-visit:hover {
          filter: brightness(1.15);
          transform: scale(1.03);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .hms-blue-pillar {
          color: var(--btn-blue);
        }
        .hms-blue-card {
          background-color: var(--soft-blue);
          border-top: 6px solid var(--border-blue);
        }
        .hms-btn-blue {
          background-color: var(--btn-blue);
        }

        .hms-green-pillar {
          color: var(--btn-green);
        }
        .hms-green-card {
          background-color: var(--soft-green);
          border-top: 6px solid var(--border-green);
        }
        .hms-btn-green {
          background-color: var(--btn-green);
        }

        .hms-orange-pillar {
          color: var(--btn-orange);
        }
        .hms-orange-card {
          background-color: var(--soft-orange);
          border-top: 6px solid var(--border-orange);
        }
        .hms-btn-orange {
          background-color: var(--btn-orange);
        }

        .hms-motivation-quote {
          margin-top: 60px;
          padding: 40px;
          text-align: center;
          background: linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%);
          border-radius: 25px;
          position: relative;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }

        .hms-motivation-quote i {
          font-size: 2rem;
          color: var(--btn-blue);
          opacity: 0.3;
          margin-bottom: 15px;
          display: block;
        }

        .hms-motivation-quote p {
          font-style: italic;
          font-size: 1.1rem;
          color: var(--text-main);
          line-height: 1.6;
          font-weight: 500;
        }
      `}</style>
    </>
  );
}
