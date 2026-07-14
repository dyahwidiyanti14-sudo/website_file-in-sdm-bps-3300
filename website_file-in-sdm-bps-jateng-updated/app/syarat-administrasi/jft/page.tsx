"use client";

import { useState } from "react";

type MainKey = "jenjang" | "pemberhentian" | "aktif";
type SubKey = "tubel" | "cuti" | "jabatanLain" | "aps";

const introItems: { title: string; desc: string }[] = [
  {
    title: "1. Kenaikan Jenjang JFT",
    desc: "Kenaikan jenjang adalah perpindahan ke tingkat jabatan fungsional yang lebih tinggi. Syarat utama: Angka kredit terpenuhi, kinerja baik (SKP), kompetensi jabatan, dan tersedianya formasi.",
  },
  {
    title: "2. Pemberhentian dari JFT",
    desc: "Dapat terjadi karena: Mengundurkan diri, tidak memenuhi angka kredit, hukuman disiplin berat, diangkat dalam jabatan lain, atau tidak lagi memenuhi syarat jabatan.",
  },
  {
    title: "3. Aktif Kembali dalam JFT",
    desc: "Pengangkatan kembali bagi yang pernah diberhentikan. Syarat: Masa pemberhentian atau pembebasan sementara telah selesai, Masih berstatus sebagai PNS aktif, Memenuhi kualifikasi, tersedianya formasi, persetujuan instansi, dan pemenuhan ketentuan angka kredit.",
  },
];

const jenjangSyarat: { label: string; file?: string }[] = [
  { label: "Salinan SK Pangkat Terakhir", file: "SKKP_Nama_UnitKerja.pdf" },
  { label: "Salinan SK Jabatan Terakhir", file: "SKJAB_Nama_UnitKerja.pdf" },
  { label: "Salinan Penetapan Angka Kredit (PAK) dari kenaikan pangkat terakhir hingga periode terakhir", file: "PAK_Nama_UnitKerja.pdf" },
  { label: "Bukti Lulus Uji Kompetensi", file: "STUKOM_Nama_UnitKerja.pdf" },
  { label: "Surat Usulan dari Pimpinan Unit Kerja", file: "SrtUsulan_Nama_UnitKerja.pdf" },
  { label: "SKP 1 (satu) tahun terakhir (Bernilai Baik)", file: "SKP_Nama_UnitKerja.pdf" },
  { label: "Dokumen khusus yang dipersyaratkan (Jika Ada)" },
];

const pemberhentianContent: Record<
  SubKey,
  { label: string; icon: string; title: string; items: string[] }
> = {
  tubel: {
    label: "Pemberhentian (Tugas Belajar > 6 Bln)",
    icon: "fa-solid fa-graduation-cap",
    title: "Syarat Pemberhentian (Tugas Belajar)",
    items: [
      "Surat Usulan dari Pimpinan Unit Kerja",
      "Salinan SK Tugas Belajar",
      "Salinan SK Jabatan Fungsional Terakhir",
      "Salinan SK Pangkat Terakhir",
      "Salinan PAK (Penetapan Angka Kredit) Terakhir",
    ],
  },
  cuti: {
    label: "Pemberhentian (Cuti Luar Negara)",
    icon: "fa-solid fa-umbrella-beach",
    title: "Syarat Pemberhentian Sementara (Cuti Luar Negara)",
    items: [
      "Surat Usulan dari pimpinan unit kerja",
      "Salinan SK Cuti di Luar Tanggungan Negara (CLTN)",
      "Salinan SK Jabatan Fungsional Terakhir",
      "Salinan SK Pangkat Terakhir",
      "Salinan PAK (Penetapan Angka Kredit) Terakhir",
    ],
  },
  jabatanLain: {
    label: "Pemberhentian (Jabatan Lain)",
    icon: "fa-solid fa-briefcase",
    title: "Syarat Pemberhentian (Jabatan Lain)",
    items: [
      "Surat Usulan dari pimpinan unit kerja",
      "Salinan SK Pengangkatan dalam Jabatan Lain (JPT/Administrator/Pengawas/Pelaksana)",
      "Salinan SK Jabatan Fungsional Terakhir",
      "Salinan SK Pangkat Terakhir",
      "Salinan PAK (Penetapan Angka Kredit) terakhir",
    ],
  },
  aps: {
    label: "Pemberhentian (Permintaan Sendiri)",
    icon: "fa-solid fa-hand-holding-medical",
    title: "Syarat Pemberhentian (Atas Permintaan Sendiri)",
    items: [
      "Surat Permohonan Pemberhentian",
      "Salinan SK Dasar Pemberhentian",
      "Salinan SK Jabatan terakhir",
      "Salinan SK Pangkat terakhir",
      "Surat Pengantar Unit Kerja",
      "Dokumen khusus yang dipersyaratkan (Jika Ada)",
    ],
  },
};

const subOrder: SubKey[] = ["tubel", "cuti", "jabatanLain", "aps"];

const aktifSyarat: string[] = [
  "Surat Usulan dari unit kerja",
  "Salinan SK Pembebasan/Pemberhentian sementara dari Jabatan Fungsional",
  "Salinan PAK Terakhir",
  "Salinan SK Jabatan Fungsional terakhir",
  "Salinan SK Pangkat terakhir",
];

export default function JftPage() {
  const [activeMain, setActiveMain] = useState<MainKey | null>(null);
  const [activeSub, setActiveSub] = useState<SubKey>("tubel");

  function handleMainClick(key: MainKey) {
    setActiveMain(key);
    if (key === "pemberhentian") {
      setActiveSub("tubel");
    }
  }

  const sub = pemberhentianContent[activeSub];

  return (
    <div className="jft-page">
      <style>{`
        .jft-page { font-family: 'Poppins', sans-serif; background-color: #f8fafc; color: #2c3e50; margin: 0; padding: 20px; line-height: 1.6; }
        .jft-container { max-width: 1100px; margin: 0 auto; }

        .jft-intro-section { background: #ffffff; border-radius: 20px; padding: 30px; margin-bottom: 30px; border-top: 6px solid #ff9800; box-shadow: 0 4px 15px rgba(0,0,0,0.05); }
        .jft-intro-section h2 { color: #ff9800; margin-top: 0; font-size: 22px; border-bottom: 2px solid #fff5e6; padding-bottom: 10px; }
        .jft-intro-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-top: 15px; }
        .jft-intro-item { font-size: 13px; background: #fff5e6; padding: 15px; border-radius: 12px; border-left: 4px solid #ff9800; }
        .jft-intro-item b { color: #e67e22; display: block; margin-bottom: 5px; font-size: 14px; }
        .jft-intro-note { font-size: 12px; margin-top: 15px; font-style: italic; color: #7f8c8d; }

        .jft-dashboard-grid { display: grid; grid-template-columns: 320px 1fr; gap: 25px; margin-top: 40px; }

        .jft-menu-sidebar { display: flex; flex-direction: column; gap: 15px; }
        .jft-main-btn {
          padding: 15px 20px; border-radius: 15px; border: none; cursor: pointer; text-align: left;
          font-weight: 600; transition: 0.3s; font-size: 14px; display: flex; align-items: center; gap: 12px;
          background: #ffffff; box-shadow: 0 4px 10px rgba(0,0,0,0.05); color: #2c3e50; width: 100%;
        }
        .jft-main-btn.active { background: #ff9800; color: white; transform: translateX(10px); }

        .jft-sub-menu-container {
          margin-left: 20px; display: flex; flex-direction: column; gap: 8px; margin-top: 10px;
          padding-left: 15px; border-left: 2px dashed #2ecc71;
        }
        .jft-sub-btn {
          padding: 10px 15px; border-radius: 10px; border: 1px solid #e8f8f5; cursor: pointer;
          font-size: 12px; background: #ffffff; transition: 0.2s; text-align: left;
        }
        .jft-sub-btn.active { background: #2ecc71; color: white; border-color: #2ecc71; }

        .jft-content-display {
          background: #ffffff; border-radius: 20px; padding: 30px; min-height: 400px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05); position: relative;
          border-bottom: 6px solid #3498db;
        }
        .jft-content-pane { animation: jftFadeIn 0.4s ease; }

        .jft-content-title {
          font-weight: 700; font-size: 18px; margin-bottom: 20px; padding-bottom: 10px;
          border-bottom: 2px solid #f0f7ff; color: #3498db;
          display: flex; align-items: center; gap: 10px;
        }

        .jft-syarat-list { list-style: none; padding: 0; margin: 0; }
        .jft-syarat-list li {
          background: #f0f7ff; margin-bottom: 12px; padding: 12px 18px;
          border-radius: 12px; font-size: 13px; display: flex; align-items: flex-start; gap: 10px;
        }
        .jft-syarat-list li i { color: #3498db; margin-top: 4px; }
        .jft-file-format {
          display: block; margin-top: 5px; font-family: monospace; font-size: 11px;
          color: #7f8c8d; background: rgba(255,255,255,0.6); padding: 2px 8px; border-radius: 4px;
        }

        .jft-placeholder-text { text-align: center; color: #bdc3c7; margin-top: 150px; font-style: italic; }

        @keyframes jftFadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 850px) {
          .jft-dashboard-grid { grid-template-columns: 1fr; }
          .jft-main-btn.active { transform: none; }
        }
      `}</style>

      <div className="jft-container">
        <div className="jft-intro-section">
          <h2>Informasi Jabatan Fungsional Tertentu (JFT)</h2>
          <div className="jft-intro-grid">
            {introItems.map((item) => (
              <div className="jft-intro-item" key={item.title}>
                <b>{item.title}</b>
                {item.desc}
              </div>
            ))}
          </div>
          <p className="jft-intro-note">
            *JFT sangat bergantung pada kinerja (angka kredit), kompetensi, dan kebutuhan organisasi.
          </p>
        </div>

        <div className="jft-dashboard-grid">
          <div className="jft-menu-sidebar">
            <button
              className={`jft-main-btn ${activeMain === "jenjang" ? "active" : ""}`}
              onClick={() => handleMainClick("jenjang")}
            >
              <i className="fa-solid fa-arrow-trend-up" /> Kenaikan Jenjang
            </button>

            <button
              className={`jft-main-btn ${activeMain === "pemberhentian" ? "active" : ""}`}
              onClick={() => handleMainClick("pemberhentian")}
            >
              <i className="fa-solid fa-user-minus" /> Pemberhentian JFT
            </button>

            {activeMain === "pemberhentian" && (
              <div className="jft-sub-menu-container">
                {subOrder.map((key) => (
                  <button
                    key={key}
                    className={`jft-sub-btn ${activeSub === key ? "active" : ""}`}
                    onClick={() => setActiveSub(key)}
                  >
                    {pemberhentianContent[key].label}
                  </button>
                ))}
              </div>
            )}

            <button
              className={`jft-main-btn ${activeMain === "aktif" ? "active" : ""}`}
              onClick={() => handleMainClick("aktif")}
            >
              <i className="fa-solid fa-user-check" /> Aktif Kembali JFT
            </button>
          </div>

          <div className="jft-content-display">
            {activeMain === null && (
              <div className="jft-placeholder-text">
                Silahkan pilih menu di samping untuk melihat syarat berkas...
              </div>
            )}

            {activeMain === "jenjang" && (
              <div className="jft-content-pane">
                <div className="jft-content-title">
                  <i className="fa-solid fa-file-export" /> Syarat Kenaikan Jenjang
                </div>
                <ul className="jft-syarat-list">
                  {jenjangSyarat.map((item, idx) => (
                    <li key={idx}>
                      <i className="fa-solid fa-circle-check" />
                      <span>
                        {item.label}
                        {item.file && <span className="jft-file-format">{item.file}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeMain === "pemberhentian" && (
              <div className="jft-content-pane">
                <div className="jft-content-title">
                  <i className={sub.icon} /> {sub.title}
                </div>
                <ul className="jft-syarat-list">
                  {sub.items.map((item, idx) => (
                    <li key={idx}>
                      <i className="fa-solid fa-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeMain === "aktif" && (
              <div className="jft-content-pane">
                <div className="jft-content-title">
                  <i className="fa-solid fa-user-check" /> Syarat Aktif Kembali JFT
                </div>
                <ul className="jft-syarat-list">
                  {aktifSyarat.map((item, idx) => (
                    <li key={idx}>
                      <i className="fa-solid fa-circle-dot" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
