import { ArrowRight } from "lucide-react";
import heroImage from "../../assets/Custom-Seragam-960.webp";

function HeroSection() {
  return (
    <section id="beranda" className="overflow-hidden bg-white text-[#172B45]">
      <div className="mx-auto grid max-w-360 items-center gap-10 px-6 py-12 md:grid-cols-[0.85fr_1.15fr] md:py-16 lg:gap-14">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#B8A17B]">
            Kaos &amp; Seragam Custom
          </p>

          <h1 className="max-w-xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Spesial Custom Untuk Penampilan.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-600 md:text-lg">
            Tampil keren dan kompak dengan kaos &amp; seragam custom. Temukan
            kenyamanan maksimal untuk aktivitas harian, event, hingga kebutuhan
            komunitas Anda dengan bahan sejuk dan potongan modern yang pas di
            badan.
          </p>

          <a
            href="#koleksi"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#D6C6A8] px-6 py-3.5 font-semibold text-[#172B45] transition hover:bg-[#c5b392]"
          >
            Lihat Koleksi
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="relative w-full">
          <img
            src={heroImage}
            alt="Kaos Sablon Satuan & Grosir - Bikin Seragam Komunitas & Kantor"
            width={960}
            height={540}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="h-auto w-full rounded-2xl object-cover shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
