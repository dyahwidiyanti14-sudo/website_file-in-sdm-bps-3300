import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arsip SK Mitra Statistik Sensus Ekonomi 2026 — BPS Provinsi Jawa Tengah",
  description:
    "Kumpulan Surat Keputusan (SK) Kepala BPS Provinsi Jawa Tengah beserta lampiran daftar mitra Sensus Ekonomi 2026, disusun berurutan dari perubahan pertama hingga terbaru.",
};

// -----------------------------------------------------------------------
// Sumber data diambil dari file HTML asli (arsip Google Sites).
// Setiap dokumen hanya menyimpan Google Drive file ID; URL view/download/
// preview dibangun otomatis lewat helper di bawah agar tidak ada link
// yang salah ketik atau tidak sinkron satu sama lain.
// -----------------------------------------------------------------------

type ArsipDoc = {
  tag: string;
  name: string;
  driveId: string;
};

type ArsipStage = {
  badge: string;
  label: string;
  title: string;
  meta: string;
  docs: ArsipDoc[];
};

const driveViewUrl = (id: string) =>
  `https://drive.google.com/file/d/${id}/view`;
const driveDownloadUrl = (id: string) =>
  `https://drive.google.com/uc?export=download&id=${id}`;
const drivePreviewUrl = (id: string) =>
  `https://drive.google.com/file/d/${id}/preview`;

const JUDUL_INDUK =
  "atas Keputusan Kepala BPS Provinsi Jawa Tengah Nomor 1231021/33/KPG Tahun 2025 tentang Mitra Statistik BPS Provinsi Jawa Tengah Tahun 2026";

const STAGES: ArsipStage[] = [
  {
    badge: "I",
    label: "Perubahan Kesatu · No. 0526051 (Revisi Lampiran)",
    title: `SK Perubahan Kesatu ${JUDUL_INDUK}`,
    meta: "1 dokumen · SK & Lampiran Daftar Mitra (versi revisi, 26 Mei 2026)",
    docs: [
      {
        tag: "SK + Lampiran",
        name: "Perubahan Kesatu — No. 0526051 (Revisi Lampiran)",
        driveId: "1Yc6AZbpNEIzrF9-jQwwtEQeuaAmV97xK",
      },
    ],
  },
  {
    badge: "II",
    label: "Perubahan Kedua · No. 0602033",
    title: `SK Perubahan Kedua ${JUDUL_INDUK}`,
    meta: "1 dokumen · SK & Lampiran Daftar Mitra",
    docs: [
      {
        tag: "SK + Lampiran",
        name: "Perubahan Kedua — No. 0602033",
        driveId: "19rmoVq8CmyGV7P9ZJyVf4Gcxa02ZVQFC",
      },
    ],
  },
  {
    badge: "III",
    label: "Perubahan Ketiga · No. 0604041",
    title: `SK Perubahan Ketiga ${JUDUL_INDUK}`,
    meta: "2 dokumen · SK & Lampiran Daftar Mitra",
    docs: [
      {
        tag: "SK",
        name: "Perubahan Ketiga — 4 Juni 2026",
        driveId: "1hxs0nNAeTdJbDZ-78R7y4_9hFiI5UNsE",
      },
      {
        tag: "Lampiran",
        name: "Daftar Mitra — No. 0604041",
        driveId: "1G6wzBt1n23sPes55-VqqAtplsP9868nR",
      },
    ],
  },
  {
    badge: "IV",
    label: "Perubahan Keempat · No. 0704006",
    title: `SK Perubahan Keempat ${JUDUL_INDUK}`,
    meta: "1 dokumen · SK & Lampiran Daftar Mitra",
    docs: [
      {
        tag: "SK + Lampiran",
        name: "Perubahan Keempat — No. 0704006",
        driveId: "1KqBZS5TTxbkgP0HV442QBvHpvAncoqaP",
      },
    ],
  },
  {
    badge: "V",
    label: "Perubahan Kelima · No. 0706010",
    title: `SK Perubahan Kelima ${JUDUL_INDUK}`,
    meta: "1 dokumen · SK",
    docs: [
      {
        tag: "SK + Lampiran",
        name: "Perubahan Kelima — No. 0706010",
        driveId: "1K8z981Tzsvepfdzc86Imxpd_GqeYKhPh",
      },
    ],
  },
  {
    badge: "VI",
    label: "Perubahan Keenam",
    title: `SK Perubahan Keenam ${JUDUL_INDUK}`,
    meta: "1 dokumen · SK & Lampiran Daftar Mitra",
    docs: [
      {
        tag: "SK + Lampiran",
        name: "Perubahan Keenam",
        driveId: "1U2tI4D0ZsNsEmIUUIkPlW8iRVZtyjEkK",
      },
    ],
  },
  {
    badge: "VII",
    label: "Perubahan Ketujuh",
    title: `SK Perubahan Ketujuh ${JUDUL_INDUK}`,
    meta: "1 dokumen · SK & Lampiran Daftar Mitra",
    docs: [
      {
        tag: "SK + Lampiran",
        name: "Perubahan Ketujuh",
        driveId: "1wz1e0cHb5kOVvFBj-oxZ0U6kMpJcRKYP",
      },
    ],
  },
  {
    badge: "VIII",
    label: "Perubahan Kedelapan · No. 0713026 · Terbaru",
    title: `SK Perubahan Kedelapan ${JUDUL_INDUK}`,
    meta: "1 dokumen · SK & Lampiran Daftar Mitra (Lanjutan IV) · 13 Juli 2026",
    docs: [
      {
        tag: "SK + Lampiran",
        name: "Perubahan Kedelapan — No. 0713026",
        driveId: "1DPOkBULHa89NB5LEUF7qRGmaPrl_HWga",
      },
    ],
  },
];

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg className="ask-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function ArsipSkPage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        href="https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@600;700&family=PT+Sans:wght@400;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
        rel="stylesheet"
      />

      <div id="arsip-sk-root">
        <header className="ask-header">
          <p className="ask-eyebrow">
            Badan Pusat Statistik &middot; Provinsi Jawa Tengah
          </p>
          <h1 className="ask-title">
            Arsip SK Mitra Statistik
            <br />
            Sensus Ekonomi 2026
          </h1>
          <p className="ask-subtitle">
            Kumpulan Surat Keputusan (SK) Kepala BPS Provinsi Jawa Tengah
            beserta lampiran daftar mitra, disusun berurutan dari perubahan
            pertama hingga terbaru.
          </p>
          <div className="ask-header-rule">DOKUMEN RESMI &middot; FORMAT ASLI PDF</div>
        </header>

        <div className="ask-intro">
          Seluruh berkas di bawah ini merupakan <strong>salinan asli</strong>{" "}
          dalam format PDF dan ditampilkan apa adanya, tanpa perubahan isi.
          Klik judul setiap tahap untuk melipat/membuka pratinjau dokumen.
        </div>

        <div className="ask-body">
          {STAGES.map((stage) => (
            <div className="ask-stage" key={stage.badge}>
              <div className="ask-badge">{stage.badge}</div>
              <details className="ask-card" open>
                <summary>
                  <div>
                    <span className="ask-stage-label">{stage.label}</span>
                    <p className="ask-stage-title">{stage.title}</p>
                    <p className="ask-stage-meta">{stage.meta}</p>
                  </div>
                  <ChevronIcon />
                </summary>
                <div className="ask-card-body">
                  {stage.docs.map((doc) => (
                    <div className="ask-doc" key={doc.driveId}>
                      <div className="ask-doc-head">
                        <span className="ask-doc-name">
                          <span className="ask-tag">{doc.tag}</span>
                          {doc.name}
                        </span>
                        <div className="ask-doc-actions">
                          <a
                            className="ask-doc-link"
                            href={driveViewUrl(doc.driveId)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Buka di tab baru ↗
                          </a>
                          <a
                            className="ask-btn-download"
                            href={driveDownloadUrl(doc.driveId)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <DownloadIcon />
                            Unduh
                          </a>
                        </div>
                      </div>
                      <div className="ask-frame-wrap">
                        <iframe
                          src={drivePreviewUrl(doc.driveId)}
                          loading="lazy"
                          allow="autoplay"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          ))}
        </div>

        <div className="ask-footer">
          Arsip disusun otomatis dari berkas Surat Keputusan Kepala BPS
          Provinsi Jawa Tengah &middot; Mitra Statistik Sensus Ekonomi 2026
        </div>
      </div>

      <style>{`
        #arsip-sk-root {
          --navy-900: #0f2036;
          --navy-800: #16324f;
          --navy-700: #1e4064;
          --gold-600: #a9812f;
          --gold-500: #c9a227;
          --paper-50: #faf7ef;
          --paper-100: #f3ede0;
          --ink-900: #1c2430;
          --ink-600: #4a5568;
          --ink-400: #7c8798;
          --line: #ded3b8;
          --white: #ffffff;
          --radius: 3px;

          font-family: "PT Sans", "Segoe UI", Arial, sans-serif;
          color: var(--ink-900);
          background: var(--paper-50);
          line-height: 1.55;
          -webkit-font-smoothing: antialiased;
        }

        #arsip-sk-root * {
          box-sizing: border-box;
        }

        #arsip-sk-root a {
          color: var(--navy-700);
        }

        .ask-header {
          background: linear-gradient(
            180deg,
            var(--navy-900) 0%,
            var(--navy-800) 100%
          );
          color: var(--paper-50);
          padding: 40px 32px 32px;
          border-bottom: 4px solid var(--gold-500);
          position: relative;
        }
        .ask-eyebrow {
          font-family: "IBM Plex Mono", "Courier New", monospace;
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--gold-500);
          margin: 0 0 14px;
        }
        .ask-title {
          font-family: "Source Serif 4", "Georgia", serif;
          font-weight: 600;
          font-size: clamp(22px, 3.4vw, 34px);
          margin: 0 0 10px;
          letter-spacing: 0.2px;
        }
        .ask-subtitle {
          font-size: 14.5px;
          color: #cfd8e3;
          max-width: 640px;
          margin: 0;
        }
        .ask-header-rule {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 22px;
          color: var(--gold-500);
          font-family: "IBM Plex Mono", monospace;
          font-size: 11.5px;
          letter-spacing: 0.08em;
        }
        .ask-header-rule::before,
        .ask-header-rule::after {
          content: "";
          height: 1px;
          flex: 1;
          background: rgba(201, 162, 39, 0.35);
        }

        .ask-intro {
          background: var(--paper-100);
          padding: 20px 32px;
          border-bottom: 1px solid var(--line);
          font-size: 14px;
          color: var(--ink-600);
        }
        .ask-intro strong {
          color: var(--ink-900);
        }

        .ask-body {
          padding: 36px 32px 56px;
          max-width: 980px;
          margin: 0 auto;
        }

        .ask-stage {
          position: relative;
          padding-left: 56px;
          margin-bottom: 30px;
        }
        .ask-stage::before {
          content: "";
          position: absolute;
          left: 19px;
          top: 40px;
          bottom: -30px;
          width: 1px;
          background: var(--line);
        }
        .ask-stage:last-child::before {
          display: none;
        }

        .ask-badge {
          position: absolute;
          left: 0;
          top: 0;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--white);
          border: 2px solid var(--gold-500);
          color: var(--navy-900);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: "Source Serif 4", serif;
          font-weight: 700;
          font-size: 15px;
          box-shadow: 0 1px 3px rgba(15, 32, 54, 0.15);
        }

        .ask-card {
          background: var(--white);
          border: 1px solid var(--line);
          border-radius: var(--radius);
          box-shadow: 0 1px 2px rgba(15, 32, 54, 0.06);
        }

        .ask-card summary {
          list-style: none;
          cursor: pointer;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 14px;
          border-bottom: 1px solid transparent;
        }
        .ask-card[open] summary {
          border-bottom-color: var(--line);
        }
        .ask-card summary::-webkit-details-marker {
          display: none;
        }

        .ask-chevron {
          margin-left: auto;
          width: 20px;
          height: 20px;
          flex: none;
          color: var(--ink-400);
          transition: transform 0.2s ease;
        }
        .ask-card[open] .ask-chevron {
          transform: rotate(180deg);
        }

        .ask-stage-label {
          font-family: "IBM Plex Mono", monospace;
          font-size: 10.5px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gold-600);
          display: block;
          margin-bottom: 3px;
        }
        .ask-stage-title {
          font-family: "Source Serif 4", serif;
          font-weight: 600;
          font-size: 16.5px;
          color: var(--navy-900);
          margin: 0;
        }
        .ask-stage-meta {
          font-size: 12.5px;
          color: var(--ink-400);
          margin-top: 2px;
        }

        .ask-card-body {
          padding: 4px 20px 20px;
        }

        .ask-doc {
          margin-top: 16px;
        }
        .ask-doc:first-child {
          margin-top: 6px;
        }

        .ask-doc-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 8px;
        }
        .ask-doc-name {
          font-size: 13.5px;
          font-weight: 600;
          color: var(--ink-900);
        }
        .ask-doc-name .ask-tag {
          font-family: "IBM Plex Mono", monospace;
          font-weight: 400;
          font-size: 10.5px;
          color: var(--white);
          background: var(--navy-700);
          padding: 2px 7px;
          border-radius: 20px;
          margin-right: 8px;
          letter-spacing: 0.03em;
        }
        .ask-doc-link {
          font-size: 12px;
          text-decoration: none;
          color: var(--navy-700);
          white-space: nowrap;
          border-bottom: 1px solid rgba(30, 64, 100, 0.35);
        }
        .ask-doc-link:hover {
          color: var(--gold-600);
          border-color: var(--gold-600);
        }

        .ask-doc-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          flex: none;
        }

        .ask-btn-download {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-family: "IBM Plex Mono", monospace;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.02em;
          padding: 5px 11px;
          border-radius: 20px;
          background: var(--navy-700);
          color: var(--white) !important;
          text-decoration: none;
          white-space: nowrap;
          border: 1px solid var(--navy-700);
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .ask-btn-download:hover {
          background: var(--gold-600);
          border-color: var(--gold-600);
        }
        .ask-btn-download svg {
          width: 12px;
          height: 12px;
          flex: none;
        }

        .ask-frame-wrap {
          border: 1px solid var(--line);
          border-radius: var(--radius);
          overflow: hidden;
          background: var(--paper-100);
        }
        .ask-frame-wrap iframe {
          display: block;
          width: 100%;
          height: 620px;
          border: 0;
        }

        .ask-footer {
          text-align: center;
          padding: 22px 20px 34px;
          font-size: 11.5px;
          color: var(--ink-400);
          border-top: 1px solid var(--line);
        }

        @media (max-width: 640px) {
          .ask-header,
          .ask-intro,
          .ask-body {
            padding-left: 18px;
            padding-right: 18px;
          }
          .ask-stage {
            padding-left: 44px;
          }
          .ask-badge {
            width: 32px;
            height: 32px;
            font-size: 13px;
          }
          .ask-frame-wrap iframe {
            height: 460px;
          }
        }
      `}</style>
    </>
  );
}
