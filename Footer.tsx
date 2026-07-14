export default function Footer() {
  return (
    <>
      <div className="bg-[var(--paper-2)] border-t-[3px] border-[var(--brand-orange)] py-5">
        <div className="max-w-[1300px] mx-auto px-5 flex items-center gap-4 flex-wrap">
          <a
            href="http://s.bps.go.id/waQnA"
            target="_blank"
            rel="noopener noreferrer"
            className="w-[100px] h-[100px] bg-white rounded-md shrink-0 flex items-center justify-center p-1.5 border border-black/5"
            aria-label="Scan untuk hubungi admin via WhatsApp"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=http://s.bps.go.id/waQnA"
              alt="QR Code hubungi admin via WhatsApp"
              className="w-full h-full object-contain"
            />
          </a>
          <p className="text-sm text-[var(--ink)]">
            QnA: jika ada pertanyaan lebih lanjut silakan{" "}
            <a
              href="http://s.bps.go.id/waQnA"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--navy-2)] hover:underline"
            >
              hubungi admin
            </a>{" "}
            atau scan barcode di samping.
          </p>
        </div>
      </div>

      <footer className="bg-[var(--navy)] text-[#B8C6D4] py-12 mt-auto">
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://github.com/dyahwidiyanti14-sudo/file-in_sdm/blob/c5b0d8f0fc651bcb4867dceb91430a4defd4dd5d/file-in_sdm/Logo_Provinsi_Jateng.png?raw=true"
                  alt="Logo Provinsi Jawa Tengah"
                  className="w-12 h-12 object-contain shrink-0"
                />
                <h6 className="text-white font-bold">
                  Kepegawaian BPS Provinsi Jawa Tengah
                </h6>
              </div>
              <p className="text-sm mb-1">Kantor BPS Provinsi Jawa Tengah</p>
              <p className="text-sm mb-1">
                (Kepala Bagian Umum Badan Pusat Statistik Provinsi Jawa Tengah)
              </p>
              <p className="text-sm mb-1">Jln. Pahlawan No. 6, Semarang 50241</p>
              <p className="text-sm mb-1">T. (024) 8412802, 8412804, 8412805</p>
              <p className="text-sm mb-1">F. (024) 8311195</p>
              <p className="text-sm mb-4">
                e-mail:{" "}
                <a href="mailto:jateng@bps.go.id" className="hover:text-white transition">
                  jateng@bps.go.id
                </a>
              </p>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-bold tracking-wide bg-red-600/90 text-white px-2.5 py-1 rounded-full">
                  #BerAKHLAK
                </span>
                <span className="text-[11px] font-bold tracking-wide bg-white/10 text-white px-2.5 py-1 rounded-full">
                  #BanggaMelayaniBangsa
                </span>
              </div>

              <div className="flex items-center gap-4 mt-4 text-lg">
                <a href="https://www.facebook.com/bpsprovjateng/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-white transition">
                  <i className="fab fa-facebook-f" />
                </a>
                <a href="https://www.youtube.com/@BPSProvinsiJawaTengah" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-white transition">
                  <i className="fab fa-youtube" />
                </a>
                <a href="https://www.instagram.com/bpsprovjateng?igsh=cTAwMXd1ZGZnb2Zm" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white transition">
                  <i className="fab fa-instagram" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <iframe
                src="https://www.google.com/maps?q=Jl.+Pahlawan+No.6,+Pleburan,+Kec.+Semarang+Sel.,+Kota+Semarang,+Jawa+Tengah+50241&output=embed"
                width="100%"
                height="230"
                style={{ border: 0, borderRadius: "0.6rem" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta lokasi Kantor BPS Provinsi Jawa Tengah"
              />
            </div>
          </div>
          <hr className="my-8 border-white/10" />
          <p className="text-sm text-center">
            &copy; {new Date().getFullYear()} FILE-IN SDM &mdash; BPS Provinsi Jawa Tengah
          </p>
        </div>
      </footer>
    </>
  );
}
