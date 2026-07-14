import Link from "next/link";

export default function SatyalancanaPage() {
  return (
    <div className="bg-[#f8fafc] w-full">
      <div className="max-w-[900px] mx-auto px-5 pt-6">
        <Link
          href="/syarat-administrasi"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bps-blue)] hover:underline"
        >
          <i className="fas fa-arrow-left" />
          Kembali ke Syarat Administrasi
        </Link>
      </div>

      <style>{`
        :root {
          --soft-green-main: #5cb85c;
          --soft-green-text: #2c6e2c;
          --soft-green-bg: #f5fdf5;
          --soft-orange-bg: #fffbf5;
          --soft-orange-accent: #e67e22;
          --white: #ffffff;
        }
        .sks-container {
          font-family: 'Poppins', sans-serif;
          background-color: #f8fafc;
          padding: 30px 20px 60px;
          max-width: 1000px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 25px;
        }
        .sks-hero-card {
          background: var(--white);
          padding: 35px;
          border-radius: 25px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          border-top: 6px solid #1976d2;
          transition: all 0.4s ease;
          text-align: center;
        }
        .sks-hero-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(25, 118, 210, 0.1);
        }
        .sks-hero-card h2 { color: #1976d2; font-size: 22px; margin-bottom: 15px; }
        .sks-hero-card p {
          font-size: 14.5px; line-height: 1.8; color: #2c3e50;
          max-width: 850px; margin: 0 auto;
        }
        .sks-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; }
        .sks-card {
          background: var(--white); padding: 30px; border-radius: 20px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.03);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 1px solid rgba(0,0,0,0.05);
        }
        .sks-card:hover { transform: translateY(-8px); filter: brightness(1.02); }
        .card-header {
          display: flex; align-items: center; gap: 12px; margin-bottom: 20px;
          font-weight: 700; font-size: 17px;
        }
        .blue-variant { border-left: 8px solid #1976d2; background-color: #e3f2fd; }
        .blue-variant i { color: #1976d2; }
        .peach-variant { border-left: 8px solid #ff9d42; background-color: var(--soft-orange-bg); }
        .peach-variant i { color: #ff9d42; }
        .sks-list { list-style: none; padding: 0; margin: 0; }
        .sks-list li {
          background: rgba(255, 255, 255, 0.8); margin-bottom: 10px; padding: 12px 15px;
          border-radius: 12px; font-size: 12.5px; display: flex; align-items: flex-start;
          gap: 12px; color: #2c3e50; line-height: 1.5; transition: 0.3s;
        }
        .sks-list li:hover { background: var(--white); transform: translateX(5px); }
        .sks-list i { margin-top: 3px; font-size: 15px; width: 20px; text-align: center; }
        .warning-text {
          font-size: 11px; color: #d32f2f; font-weight: 600; margin-top: 15px;
          display: flex; align-items: center; gap: 8px; background: #ffebee;
          padding: 8px; border-radius: 8px;
        }
        @media (max-width: 850px) { .sks-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div className="sks-container">
        <div className="sks-hero-card">
          <h2><i className="fa-solid fa-medal" /> Apa itu Satyalancana Karya Satya?</h2>
          <p>
            Tanda kehormatan kepada PNS yang menunjukkan kesetiaan, pengabdian,
            kecakapan, kejujuran, dan kedisiplinan selama <b>X (10 tahun)</b>,{" "}
            <b>XX (20 tahun)</b>, atau <b>XXX (30 tahun)</b>, sehingga dapat
            menjadi teladan bagi PNS lain.
          </p>
        </div>

        <div className="sks-grid">
          <div className="sks-card blue-variant">
            <div className="card-header"><i className="fa-solid fa-folder-open" /> Berkas Usulan</div>
            <ul className="sks-list">
              <li><i className="fa-solid fa-id-card" /> SK CPNS (Diambil dari SIMPEG)</li>
              <li><i className="fa-solid fa-id-card-clip" /> SK PNS (Diambil dari SIMPEG)</li>
              <li><i className="fa-solid fa-id-card" /> SK Kenaikan Pangkat Terakhir (SIMPEG)</li>
              <li><i className="fa-solid fa-chart-line" /> SKP-PPK PNS 2 Tahun Terakhir (SIMPEG)</li>
              <li><i className="fa-solid fa-file-signature" /> Surat Pernyataan Pidana (Template di Web SKS)</li>
              <li><i className="fa-solid fa-gavel" /> Surat Pernyataan Disiplin (Template di Web SKS)</li>
              <li><i className="fa-solid fa-address-book" /> Daftar Riwayat Hidup (Template di Web SKS)</li>
              <li><i className="fa-solid fa-certificate" /> Petikan Keppres SKS (SIMPEG)</li>
            </ul>
            <div className="warning-text">
              <i className="fa-solid fa-circle-exclamation" /> Pastikan data pegawai sudah update di SIMPEG
            </div>
          </div>

          <div className="sks-card peach-variant">
            <div className="card-header"><i className="fa-solid fa-clipboard-check" /> Persyaratan Peserta</div>
            <ul className="sks-list">
              <li><i className="fa-solid fa-clock-rotate-left" /> Telah bekerja 10, 20, atau 30 tahun secara terus menerus</li>
              <li><i className="fa-solid fa-star" /> Nilai SKP &amp; Perilaku Kerja minimal &quot;Baik&quot; dalam 2 tahun terakhir</li>
              <li><i className="fa-solid fa-scale-balanced" /> Tidak sedang/pernah terjerat pidana (Dibuktikan dengan Surat Pernyataan Bermaterai Rp. 10.000,-)</li>
              <li><i className="fa-solid fa-user-shield" /> Tidak sedang/pernah dijatuhi hukdis sedang/berat (Dibuktikan dengan Surat Pernyataan Bermaterai Rp. 10.000,-)</li>
              <li><i className="fa-solid fa-graduation-cap" /> Tidak sedang menjalani Tugas Belajar atau CLTN</li>
              <li><i className="fa-solid fa-user-clock" /> Tidak terlambat/pulang cepat tanpa keterangan yang sah selama &gt; 22 jam 30 menit dalam 2 tahun terakhir</li>
              <li><i className="fa-solid fa-calendar-xmark" /> Tidak alpa (tanpa keterangan) &gt; 11 hari kerja dalam 2 tahun terakhir</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
