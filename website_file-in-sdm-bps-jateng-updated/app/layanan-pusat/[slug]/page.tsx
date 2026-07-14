import Link from "next/link";
import { notFound } from "next/navigation";
import { layananPusatItems } from "@/lib/layanan-pusat-data";

export async function generateStaticParams() {
  return layananPusatItems.map((item) => ({ slug: item.slug }));
}

const colorMap: Record<string, string> = {
  blue: "bg-[var(--blue-soft)] text-[var(--blue-primary)] border-[var(--blue-primary)]",
  orange: "bg-[#fff3e0] text-[var(--orange-accent)] border-[var(--orange-accent)]",
  green: "bg-[var(--green-soft)] text-[var(--green-dark)] border-[var(--green-dark)]",
};

export default async function LayananPusatDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = layananPusatItems.find((i) => i.slug === slug);

  if (!item) {
    notFound();
  }

  const colorClass = colorMap[item.color];

  return (
    <div className="bg-[#fafafa] w-full px-5 py-9">
      <div className="max-w-[900px] mx-auto">
        <Link
          href="/layanan-pusat"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--blue-primary)] hover:underline mb-6"
        >
          <i className="fas fa-arrow-left" />
          Kembali ke Layanan Pusat
        </Link>

        <div className="bg-white rounded-[20px] shadow-[0_5px_15px_rgba(0,0,0,0.05)] border-t-[6px] border-[var(--blue-primary)] px-6 md:px-10 py-9">
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-[60px] h-[60px] rounded-full flex items-center justify-center text-2xl border ${colorClass}`}>
              <i className={`fas ${item.icon}`} />
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-[var(--text-dark)]">
              {item.title}
            </h1>
          </div>

          <p className="text-[var(--text-dark)] text-[15px] md:text-base leading-7 mb-6">
            {item.deskripsi}
          </p>

          <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--blue-primary)] mb-3">
            Informasi Layanan
          </h2>
          <ul className="flex flex-col gap-3">
            {item.layanan.map((poin, idx) => (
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
