"use client";

import Link from "next/link";
import { useState } from "react";

type PensiunKey = "bup" | "meninggal" | "aps" | "tewas";

const dataPensiun: Record<PensiunKey, { judul: string; desc: string; req: [string, string][] }> = {
  bup: {
    judul: "Pensiun Batas Usia Pensiun (BUP)",
    desc: "Pensiun karena mencapai Batas Usia Pensiun (BUP). Berkas Usul Pensiun BUP dapat diusulkan 12 bulan sebelum Pensiun atau paling lambat 6 bulan sebelum TMT Pensiun.",
    req: [
      ["SK CPNS", "SKCPNS_Nama_UnitKerja.pdf"],
      ["SK Kenaikan Pangkat terakhir", "SKKP_Nama_UnitKerja.pdf"],
      ["SK Jabatan terakhir", "SKJAB_Nama_UnitKerja.pdf"],
      ["SKP 1 tahun terakhir (min. Baik)", "SKP2025_Nama_UnitKerja.pdf"],
      ["Pas Photo PNS berwarna 3x4 (3 lembar)", "-"],
      ["Surat Nikah / Akta Nikah", "AktaNikah_Nama_UnitKerja.pdf"],
      ["KTP yang bersangkutan", "KTP_Nama_UnitKerja.pdf"],
      ["NPWP (optional)", "NPWP_Nama_UnitKerja.pdf"],
      ["Buku Tabungan (optional)", "BukuTabungan_Nama_UnitKerja.pdf"],
    ],
  },
  meninggal: {
    judul: "Pensiun Karena Meninggal Dunia",
    desc: "Pensiun bagi PNS yang meninggal dunia.",
    req: [
      ["SK CPNS", "SKCPNS_Nama_UnitKerja.pdf"],
      ["SK Kenaikan Pangkat terakhir", "SKKP_Nama_UnitKerja.pdf"],
      ["Surat Pernyataan tidak sedang proses pidana", "SuratPidana_Nama_UnitKerja.pdf"],
      ["SKP 1 tahun terakhir (min. Baik)", "SKP2025_Nama_UnitKerja.pdf"],
      ["Pas Photo Janda/Duda/Ahli Waris 3x4 (3 lembar)", "-"],
      ["Surat Keterangan Kematian / Akta Kematian", "AktaKematian_Nama_UnitKerja.pdf"],
      ["Surat Keterangan janda/duda", "SuratJandaDuda_Nama_UnitKerja.pdf"],
    ],
  },
  aps: {
    judul: "Pensiun Atas Permintaan Sendiri (APS)",
    desc: "Pensiun bagi PNS yang mengajukan pengunduran diri secara sukarela (minimal usia 50 tahun dan masa kerja 20 tahun).",
    req: [
      ["SK CPNS", "SKCPNS_Nama_UnitKerja.pdf"],
      ["SK Kenaikan Pangkat terakhir", "SKKP_Nama_UnitKerja.pdf"],
      ["SK Jabatan terakhir", "SKJAB_Nama_UnitKerja.pdf"],
      ["SK Peninjauan Masa Kerja (jika memiliki)", "SKPMK_Nama_UnitKerja.pdf"],
      ["SK CLTN jika pernah mengambil CLTN", "SKCLTN_Nama_UnitKerja.pdf"],
    ],
  },
  tewas: {
    judul: "Pensiun Karena Tewas",
    desc: "Pensiun karena meninggal dunia pada saat menjalankan tugas kedinasan.",
    req: [
      ["Surat Keterangan Kronologis", "SuratKronologis_Nama_UnitKerja.pdf"],
      ["Surat Visum Kematian", "SuratVisum_Nama_UnitKerja.pdf"],
      ["Akta Kematian", "AktaKematian_Nama_UnitKerja.pdf"],
      ["Surat Pernyataan Ahli Waris", "SuratAhliWaris_Nama_UnitKerja.pdf"],
      ["SK Tugas", "SuratTugas_Nama_UnitKerja.pdf"],
      ["SKP 1 tahun terakhir", "SKP2025_Nama_UnitKerja.pdf"],
    ],
  },
};

const sidebarItems: { key: PensiunKey; label: string; icon: string }[] = [
  { key: "bup", label: "Pensiun BUP", icon: "fa-user-clock" },
  { key: "meninggal", label: "Karena Meninggal Dunia", icon: "fa-dove" },
  { key: "aps", label: "Atas Permintaan Sendiri", icon: "fa-handshake" },
  { key: "tewas", label: "Karena Tewas", icon: "fa-shield-heart" },
];

export default function PensiunPage() {
  const [activeKey, setActiveKey] = useState<PensiunKey>("bup");
  const item = dataPensiun[activeKey];

  return (
    <div className="bg-[#f0f7ff] w-full">
      <div className="max-w-[1200px] mx-auto px-5 pt-6">
        <Link
          href="/syarat-administrasi"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bps-blue)] hover:underline"
        >
          <i className="fas fa-arrow-left" />
          Kembali ke Syarat Administrasi
        </Link>
      </div>

      <style>{`
        .pensiun-page { font-family: 'Poppins', sans-serif; padding: 30px 20px 60px; color: #2c3e50; }

        .mpp-container { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; max-width: 1200px; margin: 0 auto 30px; }
        .mpp-card { background: #fff; border-radius: 20px; padding: 30px; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); display: flex; flex-direction: column; }
        .mpp-card:hover { transform: translateY(-10px); filter: brightness(1.02); box-shadow: 0 15px 35px rgba(25, 118, 210, 0.1); border-color: #1976d2; }
        .mpp-header { background: #fff7ed; color: #f97316; padding: 12px 20px; border-radius: 12px; font-weight: 700; font-size: 16px; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; border: 1px dashed rgba(249, 115, 22, 0.2); }
        .mpp-content { line-height: 1.7; font-size: 14px; text-align: justify; }
        .mpp-content p { margin-bottom: 15px; }
        .legal-reference { font-size: 13px; font-style: italic; color: #1976d2; margin-top: auto; padding-top: 10px; }
        .mpp-list { list-style: none; padding: 0; margin: 0; }
        .mpp-list li { position: relative; padding-left: 35px; margin-bottom: 15px; font-size: 13.5px; line-height: 1.5; }
        .mpp-list li::before { content: "\\f058"; font-family: "Font Awesome 6 Free"; font-weight: 900; position: absolute; left: 0; top: 2px; color: #1976d2; font-size: 18px; }
        @media (max-width: 850px) { .mpp-container { grid-template-columns: 1fr; } }

        .pensiun-container { display: grid; grid-template-columns: 350px 1fr; gap: 25px; max-width: 1200px; margin: 0 auto; }
        .pensiun-sidebar { background: #fff; padding: 25px; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); border: 1px solid #dce9f5; }
        .sidebar-title { background: #fff4e6; color: #f39c12; padding: 12px; border-radius: 10px; font-weight: 700; margin-bottom: 20px; text-align: center; }
        .pensiun-btn { width: 100%; padding: 15px; margin-bottom: 12px; border: none; border-radius: 12px; background: #e1f0ff; color: #3498db; font-weight: 600; text-align: left; cursor: pointer; transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); display: flex; align-items: center; gap: 10px; }
        .pensiun-btn:hover { filter: brightness(1.1); transform: translateX(10px); background: #3498db; color: white; }
        .pensiun-btn.active { background: #3498db; color: white; }
        .pensiun-content { background: #fff; padding: 35px; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); border-top: 5px solid #e74c3c; min-height: 400px; transition: all 0.4s ease; }
        .pensiun-content:hover { transform: translateY(-8px); filter: brightness(1.02); box-shadow: 0 15px 35px rgba(52, 152, 219, 0.15); }
        .section-title { background: #fff4e6; color: #f39c12; padding: 8px 18px; border-radius: 8px; display: inline-block; font-weight: 700; margin-bottom: 15px; font-size: 14px; }
        .desc-text { font-size: 14.5px; line-height: 1.8; margin-bottom: 25px; color: #555; }
        .req-list { list-style: none; padding: 0; }
        .req-list li { background: #fdfdfd; padding: 12px 15px; margin-bottom: 8px; border-radius: 8px; border-left: 4px solid #3498db; font-size: 13.5px; display: flex; justify-content: space-between; align-items: center; transition: background 0.2s; flex-wrap: wrap; gap: 6px; }
        .req-list li:hover { background: #f5faff; }
        .file-format { font-family: 'Courier New', monospace; background: #eeeeee; padding: 3px 10px; border-radius: 5px; font-size: 11px; color: #d35400; font-weight: 600; }
        @media (max-width: 900px) { .pensiun-container { grid-template-columns: 1fr; } }

        .submission-wrapper { background-color: #fff5eb; border: 1.5px solid #ffd8b1; border-radius: 25px; padding: 40px 20px; text-align: center; max-width: 900px; margin: 30px auto 0; box-shadow: 0 10px 20px rgba(255, 157, 66, 0.05); }
        .bridging-text { color: #333; font-size: 17px; font-weight: 500; margin-bottom: 15px; }
        .btn-submit-pensiun { display: inline-flex; align-items: center; gap: 12px; padding: 16px 50px; background: linear-gradient(to right, #ff9d42, #f56056); color: white; text-decoration: none; border-radius: 50px; font-weight: 700; font-size: 18px; box-shadow: 0 8px 20px rgba(245, 96, 86, 0.3); transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); border: none; cursor: pointer; }
        .btn-submit-pensiun:hover { transform: translateY(-6px) scale(1.02); filter: brightness(1.1); box-shadow: 0 12px 25px rgba(245, 96, 86, 0.45); }
        .btn-submit-pensiun:active { transform: translateY(-2px); }
        .btn-submit-pensiun i { transition: transform 0.4s ease; }
        .btn-submit-pensiun:hover i { transform: translate(5px, -5px) rotate(15deg); }
      `}</style>

      <div className="pensiun-page">
        {/* ===== CSS6: Masa Persiapan Pensiun ===== */}
        <div className="mpp-container">
          <div className="mpp-card">
            <div className="mpp-header">
              <i className="fa-solid fa-circle-info" /> Masa Persiapan Pensiun (MPP)
            </div>
            <div className="mpp-content">
              <p>
                PNS yang akan mencapai Batas Usia Pensiun sebelum diberhentikan
                dengan hormat sebagai PNS dengan hak pensiun, dapat mengambil
                masa persiapan pensiun dan dibebaskan dari Jabatan ASN untuk
                jangka waktu paling lama 1 tahun.
              </p>
              <p>
                Dalam hal ini PNS yang bersangkutan mendapat uang masa
                persiapan pensiun setiap bulan sebesar 1 kali penghasilan PNS
                terakhir yang diterima.
              </p>
              <div className="legal-reference">
                (Peraturan BKN Nomor 2 Tahun 2019 tentang Tata Cara Masa Persiapan Pensiun)
              </div>
            </div>
          </div>

          <div className="mpp-card">
            <div className="mpp-header">
              <i className="fa-solid fa-file-signature" /> Persyaratan Dokumen (MPP)
            </div>
            <ul className="mpp-list">
              <li>Fotokopi sah keputusan pengangkatan pertama sebagai Calon PNS/PNS;</li>
              <li>Fotokopi sah keputusan dalam pangkat dan jabatan terakhir;</li>
              <li>Surat Keterangan tidak sedang dalam proses pemeriksaan pelanggaran disiplin dan tidak sedang menjalani hukuman disiplin tingkat sedang atau tingkat berat;</li>
              <li>Surat Keterangan tidak sedang dalam proses peradilan karena diduga melakukan tindak pidana kejahatan;</li>
              <li>Surat Keterangan telah menyelesaikan pekerjaannya atau tidak terdapat kepentingan dinas mendesak yang harus dilaksanakan;</li>
              <li>Dokumen lainnya yang dipersyaratkan.</li>
            </ul>
          </div>
        </div>

        {/* ===== CSS7: Jenis Pensiun interaktif ===== */}
        <div className="pensiun-container">
          <div className="pensiun-sidebar">
            <div className="sidebar-title">Jenis Pensiun</div>
            {sidebarItems.map((s) => (
              <button
                key={s.key}
                className={`pensiun-btn ${activeKey === s.key ? "active" : ""}`}
                onClick={() => setActiveKey(s.key)}
              >
                <i className={`fa-solid ${s.icon}`} /> {s.label}
              </button>
            ))}
          </div>

          <div className="pensiun-content">
            <div className="section-title">Penjelasan</div>
            <div className="desc-text">
              <strong>{item.judul}</strong>: {item.desc}
            </div>
            <div className="section-title">Persyaratan Berkas</div>
            <ul className="req-list">
              {item.req.map(([label, file], idx) => (
                <li key={idx}>
                  {label} {file !== "-" && <span className="file-format">{file}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===== Tombol Ajukan Usul Pensiun ===== */}
        <div className="submission-wrapper">
          <p className="bridging-text">Kirim usulan pensiun melalui tombol berikut:</p>
          <a href="http://s.bps.go.id/SimpanSDM_sdmjateng" className="btn-submit-pensiun" target="_blank" rel="noopener noreferrer">
            <i className="fa-solid fa-rocket" />
            Ajukan Usul Pensiun
          </a>
        </div>
      </div>
    </div>
  );
}
