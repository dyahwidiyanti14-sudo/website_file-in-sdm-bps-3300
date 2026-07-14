"use client";

export default function PengangkatanPnsPage() {
  return (
    <div className="w-full">
      <style>{`
        /* ============================================================
           Pengangkatan PNS
           (prefix: pns-)
        ============================================================ */
        .pns-container {
          --bg-main: #f0f7ff;
          --card-blue: #ffffff;
          --pns-white: #ffffff;
          --soft-blue-accent: #3498db;
          --soft-orange: #ff9d42;
          --peach-light: #fff5ed;
          --text-dark: #2c3e50;
          --text-muted: #546e7a;

          font-family: 'Poppins', sans-serif;
          background-color: var(--bg-main);
          padding: 40px 20px;
          display: flex;
          flex-direction: column;
          gap: 30px;
          align-items: center;
        }

        .pns-card {
          background: var(--card-blue);
          width: 100%;
          max-width: 900px;
          border-radius: 20px;
          padding: 35px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
          border-left: 8px solid var(--soft-blue-accent);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
        }
        .pns-card:hover {
          transform: translateY(-10px) scale(1.01);
          filter: brightness(1.03);
          box-shadow: 0 20px 40px rgba(52, 152, 219, 0.15);
          border-left-color: var(--soft-orange);
        }

        .pns-card h2 {
          color: var(--text-dark);
          font-size: 20px;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .pns-card h2 i {
          color: var(--soft-orange);
          background: var(--peach-light);
          padding: 10px;
          border-radius: 12px;
        }

        .pns-intro-text {
          font-size: 14px;
          line-height: 1.6;
          color: var(--text-muted);
          margin-bottom: 20px;
          border-bottom: 1px dashed #d1e3f8;
          padding-bottom: 15px;
        }

        .pns-doc-list {
          list-style: none;
          padding: 0;
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
        }
        .pns-doc-list li {
          background: #f8fbff;
          padding: 12px 18px;
          border-radius: 10px;
          font-size: 13.5px;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          transition: 0.3s;
          border: 1px solid transparent;
        }
        .pns-doc-list li:hover {
          background: var(--pns-white);
          border-color: var(--soft-blue-accent);
          transform: translateX(5px);
        }
        .pns-doc-list li i {
          color: var(--soft-blue-accent);
          margin-top: 4px;
          font-size: 16px;
        }

        /* Warna khusus untuk card CPNS agar bervariasi */
        .pns-cpns-card { border-left-color: var(--soft-orange); }
        .pns-cpns-card:hover { border-left-color: var(--soft-blue-accent); }
        .pns-cpns-card h2 i { color: var(--soft-blue-accent); background: #e1f0ff; }
        .pns-cpns-card .pns-doc-list li i { color: var(--soft-orange); }

        @media (max-width: 600px) {
          .pns-card { padding: 20px; }
        }
      `}</style>

      <div className="pns-container">
        <div className="pns-card">
          <h2>
            <i className="fa-solid fa-chart-line" /> Pengangkatan PNS dalam Jabatan Fungsional Statistisi Melalui
            Penyesuaian/Inpassing
          </h2>
          <p className="pns-intro-text">
            Merupakan proses penyesuaian jabatan PNS non Statistisi menjadi Jabatan Fungsional Statistisi yang
            ketentuannya diatur dalam Peraturan BPS Nomor 6 Tahun 2019, memuat diantaranya persyaratan kelengkapan
            dokumen sebagai berikut:
          </p>
          <ul className="pns-doc-list">
            <li>
              <i className="fa-solid fa-file-signature" /> Pernyataan dari Kepala satuan kerja paling rendah Pejabat
              Pimpinan Tinggi Pratama yang menyatakan bahwa yang bersangkutan telah dan/atau masih menjalankan tugas
              di bidang statistik paling singkat 2 (dua) tahun berdasarkan keputusan pejabat yang berwenang, dibuat
              sesuai dengan format dalam peraturan a quo.
            </li>
            <li>
              <i className="fa-solid fa-graduation-cap" /> Fotokopi Ijazah Pendidikan terakhir yang sudah diakui
              secara kedinasan atau tercantum dalam surat keputusan kenaikan pangkat terakhir yang telah dilegalisasi
              oleh pejabat yang berwenang beserta transkrip nilai;
            </li>
            <li><i className="fa-solid fa-id-card-clip" /> Fotokopi surat keputusan pengangkatan CPNS;</li>
            <li>
              <i className="fa-solid fa-arrow-up-right-dots" /> Fotokopi surat keputusan kenaikan pangkat terakhir
              yang telah dilegalisasi oleh pejabat yang berwenang;
            </li>
            <li><i className="fa-solid fa-briefcase" /> Fotokopi Surat Keputusan pengangkatan dalam jabatan terakhir yang diduduki.</li>
          </ul>
        </div>

        <div className="pns-card pns-cpns-card">
          <h2><i className="fa-solid fa-user-check" /> Pengangkatan CPNS menjadi PNS</h2>
          <p className="pns-intro-text">
            Untuk dapat diangkat menjadi PNS, seorang CPNS harus memenuhi beberapa dokumen persyaratan berikut:
          </p>
          <ul className="pns-doc-list">
            <li><i className="fa-solid fa-file-contract" /> Fotokopi SK Pengangkatan CPNS;</li>
            <li><i className="fa-solid fa-certificate" /> Fotokopi STPP Prajabatan;</li>
            <li><i className="fa-solid fa-clipboard-check" /> Surat pernyataan melaksanakan tugas;</li>
            <li><i className="fa-solid fa-file-medical" /> Medical check up dari RS Pemerintah;</li>
            <li><i className="fa-solid fa-star" /> SKP;</li>
            <li><i className="fa-solid fa-folder-plus" /> Dokumen pendukung lainnya.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
