"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type TabKey = "reguler" | "fungsional" | "struktural" | "pi" | "tubel";

const tabContent: Record<TabKey, { title: string; desc: string; berkas: string[] }> = {
  reguler: {
    title: "Kenaikan Pangkat Reguler",
    desc: "Diberikan kepada PNS jabatan pelaksana/fungsional umum (tidak menduduki Jabatan Struktural atau Jabatan Fungsional tertentu) dengan ketentuan:",
    berkas: [
      "Minimal 4 tahun dalam pangkat terakhir.",
      'SKP 2 tahun terakhir bernilai minimal "Baik".',
      "Lulus Ujian Dinas (pindah gol II ke III).",
    ],
  },
  fungsional: {
    title: "Jabatan Fungsional",
    desc: "Diberikan kepada PNS yang menduduki Jabatan Fungsional Tertentu dengan ketentuan:",
    berkas: [
      "Minimal 2 tahun dalam pangkat terakhir.",
      "Memenuhi angka kredit kumulatif minimal.",
    ],
  },
  struktural: {
    title: "Jabatan Struktural",
    desc: "Diberikan kepada PNS yang menduduki Jabatan Struktural dengan ketentuan:",
    berkas: [
      "Minimal 4 tahun dalam pangkat terakhir.",
      'SKP 2 tahun terakhir bernilai minimal "Baik".',
    ],
  },
  pi: {
    title: "Penyesuaian Ijazah",
    desc: "Diberikan kepada PNS yang memperoleh/memiliki ijazah lebih tinggi yang tidak digunakan pada saat melamar menjadi Pegawai Negeri Sipil dan relevan dengan tugas tugas jabatan dengan ketentuan:",
    berkas: [
      "Minimal 1 tahun dalam pangkat terakhir.",
      "Memiliki Izin Belajar / Tugas Belajar.",
      "Lulus Ujian Kenaikan Pangkat PI.",
      'SKP 2 tahun terakhir bernilai minimal "Baik".',
    ],
  },
  tubel: {
    title: "Pilihan Tugas Belajar",
    desc: "Diberikan kepada PNS yang sedang melaksanakan Tugas Belajar dengan ketentuan:",
    berkas: [
      "Minimal 4 tahun dalam pangkat terakhir.",
      'SKP 2 tahun terakhir bernilai minimal "Baik".',
    ],
  },
};

const syaratBerkas: Record<TabKey, { label: string; file: string }[]> = {
  reguler: [
    { label: "SK Kenaikan Pangkat terakhir", file: "SKKP_Nama Pegawai_Unit Kerja.pdf" },
    { label: "SK CPNS dan/atau PNS bagi yang naik pangkat pertama", file: "SKCPNS_Nama Pegawai_Unit Kerja.pdf" },
    { label: "Surat Tanda Lulus Ujian Dinas Tk.1 bagi PNS yang pindah golongan", file: "STLUD_Nama Pegawai_Unit Kerja.pdf" },
    { label: "SK Tugas Belajar / SK Ijin belajar", file: "SKTB_Nama Pegawai_Unit Kerja.pdf" },
    { label: "SKP PPK 2 Tahun terakhir (contoh: 2024 dan 2025)", file: "SKP2024/2025_Nama Pegawai_Unit Kerja.pdf" },
  ],
  fungsional: [
    { label: "SK Kenaikan Pangkat terakhir", file: "SKKP_Nama Pegawai_Unit kerja.pdf" },
    { label: "SK CPNS dan/atau PNS bagi yang naik pangkat pertama", file: "SKCPNS_Nama Pegawai_Unit Kerja.pdf" },
    { label: "SK Jabatan Terakhir", file: "SKJAB_Nama Pegawai_Unit Kerja.pdf" },
    { label: "Riwayat SK Penetapan Angka Kredit (PAK)", file: "PAK_Nama Pegawai_Unit Kerja.pdf" },
    { label: "Berita Acara Pelantikan bagi pengangkatan pertama atau perpindahan jabatan", file: "BAP_Nama Pegawai_Unit Kerja.pdf" },
    { label: "Bukti Lulus Uji Kompetensi bagi pejabat fungsional yang naik jenjang jabatan", file: "STUKOM_Nama Pegawai_Unit Kerja.pdf" },
    { label: "SKP PPK 2 Tahun terakhir (contoh: 2024 dan 2025)", file: "SKP2024/2025_Nama Pegawai_Unit Kerja.pdf" },
  ],
  struktural: [
    { label: "SK Kenaikan Pangkat terakhir", file: "SKKP_Nama Pegawai_Unit Kerja.pdf" },
    { label: "SK Jabatan terakhir", file: "SKJAB_Nama Pegawai_Unit Kerja.pdf" },
    { label: "Surat Pernyataan pelantikan (SPP) atau Berita Acara Sumpah/Janji Pelantikan", file: "SPP/BASP_Nama Pegawai_Unit Kerja.pdf" },
    { label: "Sertifikat Diklat Pim / Ijazah S2 bagi Jabatan Administrator yang akan mengalami perpindahan Golongan", file: "STPKA/IJAZAH_Nama Pegawai_Unit Kerja.pdf" },
    { label: "SKP PPK 2 Tahun terakhir (contoh: 2024 dan 2025)", file: "SKP2024/2025_Nama Pegawai_Unit Kerja.pdf" },
  ],
  pi: [
    { label: "SK Kenaikan Pangkat terakhir", file: "SKKP_Nama Pegawai_Unit Kerja.pdf" },
    { label: "Ijazah & Transkrip Nilai (Asli/Legalisir)", file: "IJAZAH_Nama Pegawai_Unit Kerja.pdf" },
    { label: "Surat Keterangan Uraian Tugas yang dibebankan kepada PNS yang bersangkutan (Kecuali yang menduduki jabatan fungsional)", file: "SKUT_Nama Pegawai_Unit Kerja.pdf" },
    { label: "Surat Tanda Lulus Ujian PI", file: "STLPI_Nama Pegawai_Unit Kerja.pdf" },
    { label: "Riwayat SK Penetapan Angka Kredit (PAK) bagi pejabat fungsional", file: "PAK_Nama Pegawai_Unit Kerja.pdf" },
  ],
  tubel: [
    { label: "SK Kenaikan Pangkat terakhir", file: "SKKP_Nama Pegawai_Unit Kerja.pdf" },
    { label: "SK Tugas Belajar", file: "SKTB_Nama Pegawai_Unit Kerja.pdf" },
    { label: "SK Pemberhentian dari jabatan fungsional atau dari jabatan struktural", file: "SKPJFS_Nama Pegawai.pdf" },
  ],
};

const tabOrder: { key: TabKey; label: string }[] = [
  { key: "reguler", label: "Reguler" },
  { key: "fungsional", label: "Fungsional" },
  { key: "struktural", label: "Struktural" },
  { key: "pi", label: "Penyesuaian Ijasah" },
  { key: "tubel", label: "Tugas Belajar" },
];

const periodeData: { bln: string; tgl: string; s: [number, number, number]; e: [number, number, number] }[] = [
  { bln: "Februari", tgl: "11 November - 10 Desember", s: [2025, 10, 11], e: [2025, 11, 10] },
  { bln: "Maret", tgl: "11 Desember - 10 Januari", s: [2025, 11, 11], e: [2026, 0, 10] },
  { bln: "April", tgl: "11 Januari - 10 Februari", s: [2026, 0, 11], e: [2026, 1, 10] },
  { bln: "Mei", tgl: "11 Februari - 10 Maret", s: [2026, 1, 11], e: [2026, 2, 10] },
  { bln: "Juni", tgl: "11 Maret - 10 April", s: [2026, 2, 11], e: [2026, 3, 10] },
  { bln: "Juli", tgl: "11 April - 10 Mei", s: [2026, 3, 11], e: [2026, 4, 10] },
  { bln: "Agustus", tgl: "11 Mei - 10 Juni", s: [2026, 4, 11], e: [2026, 5, 10] },
  { bln: "September", tgl: "11 Juni - 10 Juli", s: [2026, 5, 11], e: [2026, 6, 10] },
  { bln: "Oktober", tgl: "11 Juli - 10 Agustus", s: [2026, 6, 11], e: [2026, 7, 10] },
  { bln: "November", tgl: "11 Agustus - 10 September", s: [2026, 7, 11], e: [2026, 8, 10] },
  { bln: "Desember", tgl: "11 September - 10 Oktober", s: [2026, 8, 11], e: [2026, 9, 10] },
];

const jenjangReguler = [
  ["1", "SD", "I/a", "II/a"],
  ["2", "SLTP", "I/c", "II/c"],
  ["3", "SLTP Kejuruan", "I/c", "II/d"],
  ["4", "SLTA / Diploma I", "II/a", "III/b"],
  ["5", "Diploma II", "II/b", "III/b"],
  ["6", "Sarjana Muda / D-III", "II/c", "III/c"],
  ["7", "Sarjana (S1) / D-IV", "III/a", "III/d"],
  ["8", "Magister (S2) / Dokter", "III/b", "IV/a"],
  ["9", "Doktor (S3)", "III/c", "IV/b"],
];

const jenjangStruktural = [
  ["1", "PIMPINAN TINGGI", "I.a", "IV/d", "IV/e"],
  ["2", "PIMPINAN TINGGI", "I.b", "IV/c", "IV/e"],
  ["3", "PIMPINAN TINGGI", "II.a", "IV/c", "IV/d"],
  ["4", "PIMPINAN TINGGI", "II.b", "IV/b", "IV/c"],
  ["5", "ADMINISTRATOR", "III.a", "IV/a", "IV/b"],
  ["6", "ADMINISTRATOR", "III.b", "III/d", "IV/a"],
  ["7", "PENGAWAS", "IV.a", "III/c", "III/d"],
  ["8", "PENGAWAS", "IV.b", "III/b", "III/d"],
];

const dataJabatanFungsional = [
  { jab: "Terampil", gol: "II/c", full: "II/c Keterampilan", kat: "keterampilan" },
  { jab: "Terampil", gol: "II/d", full: "II/d Keterampilan", kat: "keterampilan" },
  { jab: "Mahir", gol: "III/a", full: "III/a Keterampilan", kat: "keterampilan" },
  { jab: "Mahir", gol: "III/b", full: "III/b Keterampilan", kat: "keterampilan" },
  { jab: "Penyelia", gol: "III/c", full: "III/c Keterampilan", kat: "keterampilan" },
  { jab: "Penyelia", gol: "III/d", full: "III/d Keterampilan", kat: "keterampilan" },
  { jab: "Ahli Pertama", gol: "III/a", full: "III/a Keahlian", kat: "keahlian" },
  { jab: "Ahli Pertama", gol: "III/b", full: "III/b Keahlian", kat: "keahlian" },
  { jab: "Ahli Muda", gol: "III/c", full: "III/c Keahlian", kat: "keahlian" },
  { jab: "Ahli Muda", gol: "III/d", full: "III/d Keahlian", kat: "keahlian" },
  { jab: "Ahli Madya", gol: "IV/a", full: "IV/a Keahlian", kat: "keahlian" },
  { jab: "Ahli Madya", gol: "IV/b", full: "IV/b Keahlian", kat: "keahlian" },
  { jab: "Ahli Madya", gol: "IV/c", full: "IV/c Keahlian", kat: "keahlian" },
  { jab: "Ahli Utama", gol: "IV/d", full: "IV/d Keahlian", kat: "keahlian" },
  { jab: "Ahli Utama", gol: "IV/e", full: "IV/e Keahlian", kat: "keahlian" },
];

export default function KenaikanPangkatPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("reguler");
  const [filterKat, setFilterKat] = useState<"semua" | "keterampilan" | "keahlian">("semua");
  const [periodeStatus, setPeriodeStatus] = useState<boolean[]>([]);

  useEffect(() => {
    const now = new Date();
    setPeriodeStatus(
      periodeData.map((p) => {
        const start = new Date(p.s[0], p.s[1], p.s[2]);
        const end = new Date(p.e[0], p.e[1], p.e[2]);
        return now >= start && now <= end;
      })
    );
  }, []);

  const filteredJabatan =
    filterKat === "semua" ? dataJabatanFungsional : dataJabatanFungsional.filter((d) => d.kat === filterKat);

  const t = tabContent[activeTab];
  const berkas = syaratBerkas[activeTab];

  return (
    <div className="bg-[#f8fafc] w-full">
      <div className="max-w-[1100px] mx-auto px-5 pt-6">
        <Link
          href="/syarat-administrasi"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bps-blue)] hover:underline"
        >
          <i className="fas fa-arrow-left" />
          Kembali ke Syarat Administrasi
        </Link>
      </div>

      <style>{`
        .kp-container { font-family: 'Poppins', sans-serif; max-width: 98%; margin: 0 auto; padding: 20px 10px 60px; color: #333; }
        .kp-main-header { text-align: center; margin-bottom: 40px; border-bottom: 3px solid #f39c12; padding-bottom: 15px; }
        .kp-main-header h1 { color: #f39c12; margin: 0; font-size: 26px; letter-spacing: 1px; text-transform: uppercase; }
        .kp-section-card { background: white; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); padding: 25px; margin-bottom: 30px; }
        .kp-section-title { color: #3498db; font-weight: 700; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; font-size: 18px; }
        .kp-table { width: 100%; border-collapse: collapse; border-radius: 8px; overflow: hidden; }
        .kp-table th { background-color: #3498db; color: white; padding: 12px; text-align: left; font-size: 14px; }
        .kp-table td { padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 13px; }
        .kp-row-active { background-color: #f0f7ff; font-weight: 600; }
        .kp-status-badge { padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; text-transform: uppercase; }
        .kp-open { background: #d4edda; color: #27ae60; }
        .kp-close { background: #f8d7da; color: #e74c3c; }
        .kp-tabs-container { display: flex; gap: 10px; margin-bottom: 25px; flex-wrap: wrap; justify-content: center; }
        .kp-tab-btn { padding: 10px 25px; border-radius: 30px; background: #eee; cursor: pointer; font-size: 13px; border: none; transition: all 0.3s ease; font-weight: 500; color: #555; }
        .kp-tab-btn:hover { transform: translateY(-3px); filter: brightness(1.1); background: #e0e0e0; }
        .kp-tab-btn.active { background: #FB8C00; color: white; box-shadow: 0 4px 12px rgba(251, 140, 0, 0.3); transform: translateY(-2px); }
        .kp-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .kp-card { background: white; padding: 25px; border-radius: 20px; position: relative; box-shadow: 0 5px 15px rgba(0,0,0,0.05); transition: 0.3s; }
        .kp-card:hover { transform: translateY(-5px); filter: brightness(1.02); }
        .kp-card.left { border-top: 6px solid #FB8C00; background: #fff5e6; }
        .kp-card.right { border-top: 6px solid #16a085; background: #e8f8f5; }
        .kp-title-box { background: white; padding: 5px 15px; border-radius: 8px; font-size: 14px; font-weight: 700; display: inline-block; margin-bottom: 15px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
        .kp-card.left .kp-title-box { color: #FB8C00; }
        .kp-card.right .kp-title-box { color: #16a085; }
        .kp-syarat-list { padding-left: 0; margin: 0; list-style: none; }
        .kp-syarat-list li { position: relative; font-size: 13px; margin-bottom: 12px; padding-left: 20px; }
        .kp-syarat-list li::before { content: "•"; position: absolute; left: 0; color: #333; font-weight: bold; }
        .kp-file-label { background: rgba(255,255,255,0.7); color: #555; padding: 4px 10px; border-radius: 6px; font-size: 11px; display: block; margin-top: 5px; font-family: monospace; border: 1px dashed #ccc; }
        .kp-footer-container { text-align: center; margin-top: 40px; padding: 30px; background-color: #fff1e6; border-radius: 20px; border: 1px solid #ffd8b1; }
        .kp-btn-submit { background: linear-gradient(135deg, #ff9f43, #ee5253); color: white; padding: 16px 45px; border-radius: 50px; text-decoration: none; font-weight: 700; display: inline-flex; align-items: center; gap: 10px; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(238, 82, 83, 0.3); }
        .kp-btn-submit:hover { transform: translateY(-5px) scale(1.03); filter: brightness(1.1); box-shadow: 0 8px 25px rgba(238, 82, 83, 0.4); }
        @media (max-width: 768px) { .kp-grid-2 { grid-template-columns: 1fr; } }

        .jj-info-box { background: white; border-radius: 20px; padding: 25px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border: 1px solid #eef2ef; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .jj-info-box:hover { transform: translateY(-10px) scale(1.01); filter: brightness(1.05); box-shadow: 0 15px 35px rgba(92, 184, 92, 0.1); border-color: #5cb85c; }
        .jj-box-header { background: #fffbf5; color: #e67e22; padding: 15px; border-radius: 15px; text-align: center; font-weight: 700; font-size: 15px; margin-bottom: 20px; line-height: 1.4; border: 1px dashed rgba(230, 126, 34, 0.2); }
        .jj-table { width: 100%; border-collapse: collapse; font-size: 12px; }
        .jj-table th { background-color: #5cb85c; color: white; padding: 12px 8px; text-align: center; text-transform: uppercase; }
        .jj-table td { padding: 10px 8px; border-bottom: 1px solid #f0f0f0; text-align: center; color: #444; }
        .jj-table tr:nth-child(even) { background-color: #f5fdf5; }
        .jj-table tr:hover td { background-color: #fffbf5; color: #e67e22; font-weight: 600; }
        .jj-col-no { width: 30px; font-weight: 700; color: #e67e22 !important; }
        .jj-text-left { text-align: left !important; padding-left: 15px !important; }
        @media (max-width: 992px) { .jj-grid { grid-template-columns: 1fr !important; } }

        .jf-card { background: white; border-radius: 20px; padding: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border: 1px solid #eef2ef; }
        .jf-title-box { background: #fffbf5; color: #e67e22; padding: 12px 25px; border-radius: 12px; text-align: center; font-weight: 700; font-size: 18px; margin-bottom: 25px; border: 1px dashed rgba(230, 126, 34, 0.2); }
        .jf-filter-tabs { display: flex; justify-content: center; gap: 15px; margin-bottom: 25px; flex-wrap: wrap; }
        .jf-filter-btn { padding: 10px 25px; border-radius: 10px; font-size: 14px; font-weight: 600; border: 1px solid #ddd; cursor: pointer; background: #f8f8f8; color: #666; transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .jf-filter-btn:hover { filter: brightness(1.1); transform: translateY(-3px); border-color: #e67e22; }
        .jf-filter-btn.active { background: #e67e22; color: white; border-color: #e67e22; box-shadow: 0 5px 15px rgba(230, 126, 34, 0.3); }
        .jf-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .jf-table th { background-color: #5cb85c; color: white; padding: 15px; text-align: center; }
        .jf-table td { padding: 12px 15px; border-bottom: 1px solid #f0f0f0; text-align: center; color: #444; }
        .jf-table tr:nth-child(even) { background-color: #f5fdf5; }
        .jf-table tr:hover td { background-color: #fffbf5; color: #e67e22; font-weight: 600; }

        .al-section-card-alur { background: white; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); padding: 30px; border: 1px solid #e1e8ed; transition: all 0.3s ease; }
        .al-section-card-alur:hover { transform: translateY(-5px); filter: brightness(1.03); box-shadow: 0 8px 25px rgba(52, 152, 219, 0.15); }
        .al-section-title-alur { color: #3498db; font-weight: 700; margin-bottom: 25px; display: flex; align-items: center; gap: 12px; font-size: 18px; }
        .al-list { list-style: none; padding: 0; margin-bottom: 30px; }
        .al-list li { margin-bottom: 15px; padding-left: 35px; position: relative; font-size: 14px; color: #444; line-height: 1.6; }
        .al-list li::before { content: "\\f00c"; font-family: "Font Awesome 6 Free"; font-weight: 900; position: absolute; left: 0; color: #3498db; }
        .al-catatan-box { background: #fff5f5; border-radius: 10px; padding: 20px; border-left: 5px solid #e74c3c; transition: all 0.3s ease; }
        .al-catatan-box:hover { filter: brightness(1.05); transform: scale(1.01); }
        .al-catatan-title { color: #e74c3c; font-weight: 800; font-size: 15px; display: flex; align-items: center; gap: 10px; margin-bottom: 12px; text-transform: uppercase; }
        .al-catatan-list { padding-left: 20px; margin: 0; color: #555; font-size: 13.5px; }
        .al-catatan-list li { margin-bottom: 8px; }
        .al-highlight-blue { color: #3498db; font-weight: 600; }
        .al-highlight-red { color: #e74c3c; font-weight: 600; }
      `}</style>

      <div className="kp-container">
        {/* ===== CSS1: Info utama, periode, tabs ===== */}
        <div className="kp-main-header">
          <h1>Informasi Kenaikan Pangkat 2026</h1>
        </div>

        <div className="kp-section-card">
          <div className="kp-section-title">📅 Periode Pengajuan Berkas</div>
          <table className="kp-table">
            <thead>
              <tr>
                <th>Periode KP</th>
                <th>Batas Waktu Pengajuan</th>
                <th style={{ textAlign: "center" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {periodeData.map((p, idx) => (
                <tr key={p.bln} className={periodeStatus[idx] ? "kp-row-active" : ""}>
                  <td>{p.bln} 2026</td>
                  <td>{p.tgl}</td>
                  <td style={{ textAlign: "center" }}>
                    <span className={`kp-status-badge ${periodeStatus[idx] ? "kp-open" : "kp-close"}`}>
                      {periodeStatus[idx] ? "OPEN" : "CLOSE"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="kp-tabs-container">
          {tabOrder.map((tab) => (
            <button
              key={tab.key}
              className={`kp-tab-btn ${activeTab === tab.key ? "active" : ""}`}
              onClick={() => setActiveTab(tab.key)}
            >
              <strong>{tab.label}</strong>
            </button>
          ))}
        </div>

        <div className="kp-grid-2">
          <div className="kp-card left">
            <div className="kp-title-box">{t.title}</div>
            <p style={{ fontSize: "13px" }}>{t.desc}</p>
            <ul className="kp-syarat-list">
              {t.berkas.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="kp-card right">
            <div className="kp-title-box">Syarat Berkas</div>
            <ul className="kp-syarat-list">
              {berkas.map((b, i) => (
                <li key={i}>
                  {b.label} <span className="kp-file-label">{b.file}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="kp-footer-container">
          <p style={{ margin: 0, color: "#444", fontSize: "14px", fontWeight: 500 }}>
            Kirim Usulan melalui tombol dibawah ini :
          </p>
          <div style={{ margin: "10px 0", color: "#e67e22", fontSize: "12px" }}>
            ⚠️ Pastikan file berupa hasil scan berkas <strong>Asli</strong> atau Fotocopy <strong>Legalisir</strong> (Max 1 MB)
          </div>
          <div style={{ marginTop: "20px" }}>
            <a href="http://s.bps.go.id/SimpanSDM_sdmjateng" className="kp-btn-submit" target="_blank" rel="noopener noreferrer">
              🚀 Form Usulan Berkas
            </a>
          </div>
        </div>

        {/* ===== Alur Pengajuan (bagian dari CSS4) ===== */}
        <div className="al-section-card-alur" style={{ marginTop: "30px" }}>
          <div className="al-section-title-alur">
            <i className="fa-solid fa-rocket" /> Alur Pengajuan Kenaikan Pangkat
          </div>
          <ul className="al-list">
            <li>Siapkan kelengkapan dokumen sesuai <span className="al-highlight-blue">Jenis Kenaikan Pangkat</span> yang diusulkan.</li>
            <li>Pastikan penamaan dan ukuran file sudah sesuai dengan ketentuan pada tabel diatas <span className="al-highlight-red">(Max 1MB)</span>.</li>
            <li>Upload dokumen pada <span className="al-highlight-blue">Google Drive / Drive BPS</span> (pastikan link drive bisa diakses oleh Subtim SDM &amp; Hukum BPS Provinsi Jawa Tengah).</li>
            <li>SK yang telah terbit akan dikirimkan softcopy via email dan hardcopy ke alamat kantor.</li>
          </ul>
          <div className="al-catatan-box">
            <div className="al-catatan-title">
              <i className="fa-solid fa-thumbtack" /> Catatan Penting:
            </div>
            <ul className="al-catatan-list">
              <li>Pastikan dokumen/berkas sudah lengkap dan sesuai sebelum diajukan.</li>
              <li>Jika dokumen tidak lengkap / tidak sesuai akan <b>dikembalikan</b>.</li>
              <li>Pastikan mengisi <b>Form Usulan</b> sesuai dengan periode tanggal pengajuan berkas.</li>
              <li>Jika ada kendala atau pertanyaan bisa menghubungi <b>PIC terkait Kenaikan Pangkat</b> BPS Provinsi Jawa Tengah.</li>
            </ul>
          </div>
        </div>

        {/* ===== CSS2: Jenjang Kenaikan Pangkat ===== */}
        <h2 style={{ textAlign: "center", color: "#2c6e2c", fontWeight: 700, fontSize: "22px", margin: "50px 0 25px" }}>
          Informasi Jenjang Kenaikan Pangkat
        </h2>
        <div className="jj-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "20px" }}>
          <div className="jj-info-box">
            <div className="jj-box-header">Jenjang Kenaikan Pangkat Reguler<br />Berdasarkan Jenjang Pendidikan</div>
            <table className="jj-table">
              <thead>
                <tr><th>No.</th><th>STTP/Ijazah</th><th>Gol. Terendah</th><th>Gol. Tertinggi</th></tr>
              </thead>
              <tbody>
                {jenjangReguler.map((row) => (
                  <tr key={row[0]}>
                    <td className="jj-col-no">{row[0]}</td>
                    <td className="jj-text-left">{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="jj-info-box">
            <div className="jj-box-header">Jenjang Kenaikan Pangkat Pilihan<br />Jabatan Struktural</div>
            <table className="jj-table">
              <thead>
                <tr><th>No.</th><th>Jabatan</th><th>Eselon</th><th>Gol. Terendah</th><th>Gol. Tertinggi</th></tr>
              </thead>
              <tbody>
                {jenjangStruktural.map((row) => (
                  <tr key={row[0]}>
                    <td className="jj-col-no">{row[0]}</td>
                    <td style={{ fontWeight: 600 }}>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                    <td>{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===== CSS3: Jenjang Jabatan Fungsional ===== */}
        <div className="jf-card" style={{ marginTop: "40px" }}>
          <div className="jf-title-box">Jenjang Jabatan Fungsional</div>
          <div className="jf-filter-tabs">
            <button className={`jf-filter-btn ${filterKat === "semua" ? "active" : ""}`} onClick={() => setFilterKat("semua")}>Semua</button>
            <button className={`jf-filter-btn ${filterKat === "keterampilan" ? "active" : ""}`} onClick={() => setFilterKat("keterampilan")}>Keterampilan</button>
            <button className={`jf-filter-btn ${filterKat === "keahlian" ? "active" : ""}`} onClick={() => setFilterKat("keahlian")}>Keahlian</button>
          </div>
          <table className="jf-table">
            <thead>
              <tr><th>Jabatan</th><th>Gol. Ruang</th><th>Jab - Gol. Ruang</th><th>Kategori Jabatan</th></tr>
            </thead>
            <tbody>
              {filteredJabatan.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.jab}</td>
                  <td>{item.gol}</td>
                  <td>{item.full}</td>
                  <td style={{ textTransform: "capitalize" }}>{item.kat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
