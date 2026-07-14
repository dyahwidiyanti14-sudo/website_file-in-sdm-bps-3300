import Script from "next/script";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "lord-icon": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        trigger?: string;
        delay?: string;
        colors?: string;
        target?: string;
      };
    }
  }
}

type Variant = "blue" | "orange" | "green" | "mixed";

const variantStyles: Record<
  Variant,
  { bg: string; btn: string }
> = {
  blue: { bg: "from-white to-[#e0f2fe]", btn: "bg-[#3b82f6]" },
  orange: { bg: "from-white to-[#ffedd5]", btn: "bg-[#fb923c]" },
  green: { bg: "from-white to-[#dcfce7]", btn: "bg-[#22c55e]" },
  mixed: { bg: "from-[#e0f2fe] to-[#dcfce7]", btn: "bg-[#3b82f6]" },
};

const cards: {
  variant: Variant;
  title: string;
  url: string;
  iconSrc: string;
  iconColors: string;
}[] = [
  {
    variant: "blue",
    title: "Jabatan Fungsional",
    url: "https://drive.google.com/file/d/1zbMMpaPZVebQo38P3TCtzim-FHrhh6Mp/view?usp=drive_link",
    iconSrc: "https://cdn.lordicon.com/lsrcesku.json",
    iconColors: "primary:#3b82f6,secondary:#60a5fa",
  },
  {
    variant: "orange",
    title: "Manajemen PNS",
    url: "https://drive.google.com/file/d/1KHjvJpdszmL3Poo59UzL13Kib2oXypRy/view?usp=drive_link",
    iconSrc: "https://cdn.lordicon.com/bhfjfgqz.json",
    iconColors: "primary:#fb923c,secondary:#fdba74",
  },
  {
    variant: "green",
    title: "Manajemen PPPK",
    url: "https://drive.google.com/file/d/1eKyB4RERCO5NLrE6Dzrg4twBz8oSI4M-/view?usp=drive_link",
    iconSrc: "https://cdn.lordicon.com/puvaffet.json",
    iconColors: "primary:#22c55e,secondary:#4ade80",
  },
  {
    variant: "mixed",
    title: "Undang-Undang ASN",
    url: "https://drive.google.com/file/d/1kr2rZsJBSGrDJBFxx2rmNggHruzUGo8F/view?usp=drive_link",
    iconSrc: "https://cdn.lordicon.com/nocovwne.json",
    iconColors: "primary:#1e40af,secondary:#3b82f6",
  },
];

export default function TentangAsnPage() {
  return (
    <>
      <Script src="https://cdn.lordicon.com/lordicon.js" strategy="afterInteractive" />

      <div className="bg-[#f8fafc] min-h-screen flex items-center justify-center p-3">
        <div className="w-full max-w-[1200px] text-center">
          <p className="text-[#1e40af] font-semibold mb-8 text-[1.2rem] tracking-wide">
            &quot; ASN BerAKHLAK, Bangga Melayani Bangsa &quot;
          </p>

          <div className="flex flex-col sm:flex-row items-stretch justify-center gap-3 md:gap-4 p-2">
            {cards.map((card) => {
              const style = variantStyles[card.variant];
              return (
                <div
                  key={card.title}
                  className={`flex-1 min-w-0 flex flex-col items-center bg-gradient-to-br ${style.bg} rounded-[20px] p-4 md:p-5 border border-white/80 shadow-[0_8px_20px_-5px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.1)]`}
                >
                  <div className="w-[90px] h-[90px] flex items-center justify-center bg-white rounded-2xl shadow-[inset_0_2px_8px_rgba(0,0,0,0.02)]">
                    <lord-icon
                      src={card.iconSrc}
                      trigger="loop"
                      delay="2000"
                      colors={card.iconColors}
                      style={{ width: "65px", height: "65px" }}
                    />
                  </div>

                  <h3 className="text-[0.95rem] text-[#1e293b] font-semibold my-4 h-10 flex items-center text-center leading-tight">
                    {card.title}
                  </h3>

                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto w-full py-2.5 rounded-[10px] text-white font-semibold text-[0.85rem] text-center transition-all hover:brightness-110 ${style.btn}`}
                  >
                    Download
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
