import Link from "next/link";
import { notFound } from "next/navigation";
import { syaratAdministrasiItems } from "@/lib/syarat-administrasi-data";

// Memberitahu Next.js semua slug yang valid, supaya tiap halaman
// di-generate saat build (statis, jadi cepat & tidak butuh server).
export async function generateStaticParams() {
  return syaratAdministrasiItems.map((item) => ({ slug: item.slug }));
}

const colorMap: Record<string, string> = {
  blue: "bg-[var(--blue-soft)] text-[var(--bps-blue)] border-[var(--bps-blue)]",
  orange: "bg-[#fff3e0] text-[var(--orange-accent)] border-[var(--orange-accent)]",
  green: "bg-[var(--green-soft)] text-[var(--green-accent)] border-[var(--green-accent)]",
};

export default async function SyaratAdministrasiDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = syaratAdministrasiItems.find((i) => i.slug === slug);

  if (!item) {
    notFound();
  }

  const colorClass = colorMap[item.color];

  return (
    <div className="bg-[#f4f7f9] w-full px-5 py-9">
      <div className="max-w-[900px] mx-auto">
        <Link
          href="/syarat-administrasi"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bps-blue)] hover:underline mb-6"
        >
          <i className="fas fa-arrow-left" />
          Kembali ke Syarat Administrasi
        </Link>

        <div className="bg-white rounded-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border-t-[6px] border-[var(--bps-blue)] px-6 md:px-10 py-9">
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-[60px] h-[60px] rounded-2xl flex items-center justify-center text-2xl border ${colorClass}`}>
              <i className={`fas ${item.icon}`} />
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-[var(--text-dark)]">
              {item.title}
            </h1>
          </div>

          <p className="text-[var(--text-dark)] text-[15px] md:text-base leading-7 mb-6">
            {item.deskripsi}
          </p>

          <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--bps-blue)] mb-3">
            Persyaratan
          </h2>
          <ul className="flex flex-col gap-3">
            {item.syarat.map((poin, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[15px] leading-6 text-[var(--text-dark)]">
                <i className="fas fa-check-circle text-[var(--green-accent)] mt-1" />
                <span>{poin}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
