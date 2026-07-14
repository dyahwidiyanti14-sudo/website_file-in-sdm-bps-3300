"use client";

export default function UjiKompetensiPage() {
  return (
    <div className="w-full">
      <style>{`
        /* ============================================================
           SECTION 1: Uji Kompetensi (definisi, PJL, Kenaikan Jenjang)
           (prefix: ukom-)
        ============================================================ */
        .ukom-container {
          --bg-main: #f4f7f9;
          --soft-blue: #e3f2fd;
          --deep-blue: #1565c0;
          --ukom-soft-orange: #fff3e0;
          --accent-orange: #ff9800;
          --soft-green: #e8f5e9;
          --accent-green: #2e7d32;
          --ukom-white: #ffffff;
          --text-dark: #333;
          --text-muted: #555;

          font-family: 'Poppins', sans-serif;
          background-color: var(--bg-main);
          padding: 30px;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .ukom-header-card {
          background: var(--ukom-white);
          padding: 25px 35px;
          border-radius: 20px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
          border-top: 5px solid var(--deep-blue);
        }
        .ukom-header-card h2 { color: var(--deep-blue); font-size: 20px; margin-bottom: 10px; }
        .ukom-header-card p { font-size: 14px; line-height: 1.6; color: var(--text-dark); }

        .ukom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

        .ukom-card {
          background: var(--ukom-white);
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
          display: flex;
          flex-direction: column;
          transition: 0.3s ease;
        }
        .ukom-card:hover { transform: translateY(-5px); }

        .ukom-card-header {
          font-weight: 700;
          font-size: 16px;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ukom-orange-variant { border-top: 5px solid var(--accent-orange); }
        .ukom-orange-variant .ukom-card-header { color: var(--accent-orange); }
        .ukom-blue-variant { border-top: 5px solid var(--deep-blue); }
        .ukom-blue-variant .ukom-card-header { color: var(--deep-blue); }

        .ukom-section-title {
          font-size: 14px;
          font-weight: 700;
          margin: 10px 0 15px 0;
          padding-bottom: 5px;
          border-bottom: 2px solid #eee;
          color: var(--text-dark);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ukom-orange-variant .ukom-section-title { border-color: var(--ukom-soft-orange); }
        .ukom-blue-variant .ukom-section-title { border-color: var(--soft-blue); }

        .ukom-quote-box {
          background: #fdfae6;
          border-radius: 10px;
          padding: 12px;
          font-size: 13px;
          font-style: italic;
          margin-bottom: 15px;
          border-left: 4px solid #fbc02d;
          line-height: 1.5;
        }

        .ukom-example-box {
          background: var(--soft-green);
          border-radius: 12px;
          padding: 15px;
          margin-bottom: 20px;
          border: 1px dashed var(--accent-green);
        }
        .ukom-example-title {
          display: inline-block;
          background: var(--accent-green);
          color: white;
          padding: 2px 12px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
          margin-bottom: 10px;
          text-transform: uppercase;
        }
        .ukom-example-content { font-size: 12.5px; color: var(--accent-green); list-style: none; padding: 0; margin: 0; }
        .ukom-example-content li { margin-bottom: 8px; display: flex; gap: 8px; line-height: 1.4; }

        .ukom-list { list-style: none; padding: 0; font-size: 12px; color: var(--text-muted); }
        .ukom-list li { margin-bottom: 10px; display: flex; gap: 10px; line-height: 1.5; text-align: justify; }
        .ukom-list i { margin-top: 3px; font-size: 13px; flex-shrink: 0; }

        .ukom-orange-variant i { color: var(--accent-orange); }
        .ukom-blue-variant i { color: var(--deep-blue); }

        /* Badge angka pengganti icon fa-1..fa-7 (tidak tergantung versi CDN Font Awesome) */
        .ukom-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          font-size: 11px;
          font-weight: 700;
          color: white;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .ukom-orange-variant .ukom-num { background: var(--accent-orange); }
        .ukom-blue-variant .ukom-num { background: var(--deep-blue); }

        .ukom-warning-footer {
          margin-top: auto;
          font-size: 11px;
          font-weight: 600;
          color: #d32f2f;
          padding-top: 15px;
          border-top: 1px dashed #ddd;
        }

        @media (max-width: 900px) { .ukom-grid { grid-template-columns: 1fr; } }

        /* ============================================================
           SECTION 2: Catatan Kelulusan Uji Kompetensi
           (prefix: info-)
        ============================================================ */
        .info-container {
          --info-bg-light: #f8fbff;
          --navy-blue: #1a4066;
          --info-soft-orange: #fff4e6;
          --vivid-orange: #ff9800;
          --info-text-dark: #333;
          --info-white: #ffffff;

          font-family: 'Poppins', sans-serif;
          background-color: var(--info-bg-light);
          padding: 20px;
          display: flex;
          justify-content: center;
        }

        .info-card {
          background: var(--info-white);
          width: 100%;
          max-width: 1100px;
          padding: 30px 40px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          border-top: 6px solid var(--navy-blue);
          transition: all 0.3s ease;
          position: relative;
        }
        .info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.12);
        }

        .info-text { font-size: 15px; color: var(--info-text-dark); line-height: 1.8; }

        .info-highlight-red { color: #ff0000; font-weight: 700; }

        .info-list { list-style: none; padding: 0; margin: 10px 0 0 0; }
        .info-list li { padding-left: 5px; margin-bottom: 5px; }
      `}</style>

      {/* ===== SECTION 1: Uji Kompetensi ===== */}
      <div className="ukom-container">
        <div className="ukom-header-card">
          <h2>Apa itu Uji Kompetensi ??</h2>
          <p>
            Uji Kompetensi adalah proses yang dilakukan untuk mengukur dan menilai kompetensi ASN guna memastikan
            kelayakan dalam kenaikan jabatan, pengembangan karir, dan sebagai persyaratan untuk mengisi jabatan
            tertentu.
          </p>
        </div>

        <div className="ukom-grid">
          <div className="ukom-card ukom-orange-variant">
            <div className="ukom-card-header"><i className="fa-solid fa-right-left" /> Perpindahan dari Jabatan Lain (PJL)</div>
            <div className="ukom-quote-box">
              &quot;Perpindahan dari Jabatan Pelaksana ke dalam Jabatan Fungsional Keterampilan dan Jabatan
              Fungsional Keahlian.&quot;
            </div>

            <div className="ukom-example-box">
              <div className="ukom-example-title">Contoh Perpindahan</div>
              <ul className="ukom-example-content">
                <li>
                  <i className="fa-solid fa-check-double" />
                  <span>
                    <b>Dari Jabatan Administrasi ke Jabatan Fungsional Tertentu:</b>
                    <br />
                    Kasubbag menjadi Analis Pengelola Keuangan Muda
                  </span>
                </li>
                <li>
                  <i className="fa-solid fa-check-double" />
                  <span>
                    <b>Dari Jabatan Fungsional Tertentu ke Jabatan Fungsional Tertentu lainnya:</b>
                    <br />
                    Statistisi Muda menjadi Analis Pengelola Keuangan Muda
                  </span>
                </li>
              </ul>
            </div>

            <div className="ukom-section-title"><i className="fa-solid fa-file-signature" /> Syarat Pengajuan Berkas</div>

            <ul className="ukom-list">
              <li><span className="ukom-num">1</span> Surat Usulan Untuk peserta BPS Kabupaten/Kota surat usulan dari eselon 3 dan untuk peserta BPS Provinsi surat usulan dari ketua tim/kabag umum;</li>
              <li><span className="ukom-num">2</span> Salinan Hasil evaluasi kinerja pegawai (PPK/SKP) dengan predikat minimal &quot;Baik&quot; selama 2 (dua) tahun terakhir;</li>
              <li><span className="ukom-num">3</span> Dokumen Penetapan Angka Kredit (PAK) sesuai dengan Peraturan BKN Nomor 3 Tahun 2023 tentang Angka Kredit, Kenaikan Pangkat, dan Jenjang Jabatan Fungsional meliputi dokumen Konversi, Akumulasi (mencakup riwayat AK dari KP atau KJ terakhir). Bahan yang dinilaikan dihitung mulai TMT di golongan terakhir sampai dengan penilaian kinerja terakhir;</li>
              <li><span className="ukom-num">4</span> Salinan Ijazah dan Transkrip nilai;</li>
              <li><span className="ukom-num">5</span> Surat pernyataan yang ditandatangani oleh atasan langsung yang menyatakan bahwa yang bersangkutan memiliki pengalaman dalam pelaksanaan tugas di bidang Teknologi Informasi untuk JF Pranata Komputer dan pengalaman dalam pelaksanaan tugas di bidang Statistik untuk JF Statistisi atau Asisten Statistisi paling kurang 2 (dua) tahun;</li>
              <li><span className="ukom-num">6</span> Salinan SK Jabatan Administrator/Jabatan Pengawas/Jabatan Fungsional Tertentu bagi pengusul Perpindahan Antar Kelompok Jabatan Fungsional; dan</li>
              <li><span className="ukom-num">7</span> Salinan SK Kenaikan Pangkat terakhir.</li>
            </ul>
            <div className="ukom-warning-footer">⚠ Pastikan data pegawai sudah update di SIMPEG</div>
          </div>

          <div className="ukom-card ukom-blue-variant">
            <div className="ukom-card-header"><i className="fa-solid fa-arrow-up-right-dots" /> Kenaikan Jenjang Jabatan</div>
            <div className="ukom-quote-box">&quot;Jika telah memenuhi Angka Kredit Kumulatif untuk Kenaikan Jenjang Jabatan.&quot;</div>
            <div className="ukom-quote-box" style={{ background: "#e3f2fd", borderColor: "#2196f3" }}>
              &quot;Bagi Pegawai yang mengikuti seleksi Ahli Madya, diwajibkan menyertakan bukti dokumen hasil
              penilaian kompetensi manajerial dan sosial kultural metode assessment center, saat akan mendaftar Uji
              Kompetensi.
            </div>

            <div className="ukom-section-title"><i className="fa-solid fa-file-circle-check" /> Syarat Pengajuan Berkas</div>

            <ul className="ukom-list">
              <li><span className="ukom-num">1</span> Surat Usulan Untuk peserta BPS Kabupaten/Kota surat usulan dari eselon 3 dan untuk peserta BPS Provinsi surat usulan dari ketua tim/kabag umum;</li>
              <li><span className="ukom-num">2</span> Salinan ijazah dan transkrip nilai;</li>
              <li>
                <span className="ukom-num">3</span>
                <span>
                  Dokumen Angka Kredit meliputi dokumen Konversi, Akumulasi (mencakup riwayat AK dari KP atau KJ
                  terakhir), dan Penetapan Angka Kredit (PAK), dengan ketentuan:
                  <br />• Pranata Komputer Terampil atau Asisten Statistisi Terampil angka kredit minimal 40 (AK pola integrasi);
                  <br />• Pranata Komputer Mahir atau Asisten Statistisi Mahir angka kredit minimal 100 (AK pola integrasi);
                  <br />• Pranata Komputer Ahli Pertama atau Statistisi Ahli Pertama angka kredit minimal 100 (AK pola integrasi);
                  <br />• Pranata Komputer Ahli Muda atau Statistisi Ahli Muda angka kredit minimal 200 (AK pola integrasi); dan
                  <br />• PAK yang dilampirkan telah mengikuti ketentuan maksimal capaian kinerja 150 persen dari capaian target tahunan.
                </span>
              </li>
              <li><span className="ukom-num">4</span> Salinan SK Kenaikan Pangkat terakhir;</li>
              <li><span className="ukom-num">5</span> Salinan SK Jabatan Fungsional terakhir;</li>
              <li>
                <span className="ukom-num">6</span>
                <span>
                  Salinan Hasil evaluasi kinerja pegawai (PPK/SKP) dengan predikat minimal &quot;Baik&quot; sesuai
                  dengan periode penetapan angka kredit dan sudah ditanda tangani oleh Pejabat Penilai Kinerja (PPK)
                  serta di stempel. Sebagai contoh: Akumulasi (mencakup riwayat AK dari KP atau KJ terakhir) yang
                  dilampirkan adalah dari 2023-2025 maka hasil evaluasi kinerja pegawai yang dilampirkan adalah dari
                  tahun 2023-2025. Hasil evaluasi kinerja digabung dalam satu file pdf.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ===== SECTION 2: Catatan Kelulusan Uji Kompetensi ===== */}
      <div className="info-container">
        <div className="info-card">
          <div className="info-text">
            Peserta yang lulus Uji Kompetensi <span className="info-highlight-red">tidak otomatis</span> akan naik
            jabatan, tergantung pada :
            <ul className="info-list">
              <li>1. Ketersediaan Formasi</li>
              <li>2. Rekom Kepala Satker</li>
              <li>3. Pertimbangan Tim Baperjakat (Badan Pertimbangan Jabatan dan Kepangkatan)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
