import {
  ArrowRight,
  CheckCircle2,
  Layers3,
  Shirt,
  Wind,
  Waves,
  Printer,
  Scissors,
} from "lucide-react";

import cottonCombedImage from "../../assets/cotton-combed.webp";
import cottonCardedImage from "../../assets/cotton-carded.webp";
import dryFitImage from "../../assets/dry-fit.webp";
import lacosteImage from "../../assets/lacoste.jpg";
import dtfImage from "../../assets/Dtf-640.webp";
import embroideryImage from "../../assets/Bordir-komputer-640.webp";

const materials = [
  {
    name: "Cotton Combed",
    category: "COTTON SERIES",
    image: cottonCombedImage,
    description:
      "Kain berbahan dasar katun dengan tekstur lembut, nyaman, dan menyerap keringat. Cocok untuk kaos harian.",
    icon: Shirt,
    features: ["Lembut dan nyaman", "Menyerap keringat"],
  },
  {
    name: "Cotton Carded",
    category: "COTTON SERIES",
    image: cottonCardedImage,
    description:
      "Pilihan bahan katun dengan tekstur khas dan harga lebih ekonomis untuk berbagai kebutuhan kaos.",
    icon: Layers3,
    features: ["Pilihan ekonomis", "Nyaman digunakan"],
  },
  {
    name: "Dry Fit",
    category: "SPORT SERIES",
    image: dryFitImage,
    description:
      "Material ringan dengan karakteristik cepat kering, cocok untuk jersey, olahraga, dan aktivitas outdoor.",
    icon: Wind,
    features: ["Ringan dan fleksibel", "Cepat kering"],
  },
  {
    name: "Lacoste / Pique",
    category: "POLO SERIES",
    image: lacosteImage,
    description:
      "Kain dengan tekstur rajut berpori yang memberikan tampilan rapi dan berkarakter untuk polo shirt.",
    icon: Waves,
    features: ["Tekstur berpori", "Tampilan profesional"],
  },
];

const productionMethods = [
  {
    name: "DTF Printing",
    subtitle: "DIRECT TO FILM",
    image: dtfImage,
    description:
      "Teknologi transfer desain menggunakan film khusus untuk menghasilkan cetakan full color dengan detail yang baik.",
    icon: Printer,
    features: [
      "Mendukung desain full color",
      "Detail gambar lebih kompleks",
      "Cocok untuk logo dan ilustrasi",
    ],
  },
  {
    name: "Bordir Komputer",
    subtitle: "COMPUTERIZED EMBROIDERY",
    image: embroideryImage,
    description:
      "Teknologi bordir menggunakan mesin komputer untuk menghasilkan jahitan logo dan desain yang presisi serta konsisten.",
    icon: Scissors,
    features: [
      "Jahitan rapi dan presisi",
      "Tampilan eksklusif",
      "Cocok untuk logo dan identitas perusahaan",
    ],
  },
];

function UniqueSellingPoint() {
  return (
    <section id="keunggulan" className="bg-[#F8F7F4] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#A18B6B]">
            Material & Production Excellence
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#172B45] md:text-5xl">
            Kualitas Dimulai dari Material dan Proses Produksi.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-gray-500 md:text-base">
            Temukan berbagai pilihan bahan dan teknologi produksi untuk
            mewujudkan kaos, seragam, dan kebutuhan custom sesuai karakter serta
            identitas Anda.
          </p>
        </div>

        {/* Material Category */}
        <div className="mb-16">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A18B6B]">
                01 / Material Selection
              </p>

              <h3 className="text-2xl font-bold text-[#172B45] md:text-3xl">
                Pilihan Jenis Bahan
              </h3>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-gray-500">
              Beragam material dengan karakteristik berbeda untuk kebutuhan
              pakaian dan seragam Anda.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {materials.map((material, index) => {
              const Icon = material.icon;

              return (
                <article
                  key={material.name}
                  className="group relative min-h-[420px] overflow-hidden rounded-2xl border border-[#EAE7E1] transition duration-500 hover:-translate-y-1 hover:shadow-xl"
                >
                  <img
                    src={material.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  {/* Background Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#172B45] via-[#172B45]/75 to-[#172B45]/20 transition duration-500 group-hover:via-[#172B45]/85" />

                  {/* Background Decoration */}
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#D6C6A8]/20 blur-3xl" />

                  {/* Content */}
                  <div className="relative z-10 flex min-h-[420px] flex-col p-6 text-white">
                    <div className="mb-auto flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-widest text-[#D6C6A8]">
                        0{index + 1}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#D6C6A8] backdrop-blur-sm">
                        <Icon size={23} strokeWidth={1.6} />
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#D6C6A8]">
                        {material.category}
                      </p>

                      <h4 className="text-xl font-bold">{material.name}</h4>

                      <p className="mt-3 text-sm leading-relaxed text-gray-200">
                        {material.description}
                      </p>

                      <div className="mt-5 space-y-3 border-t border-white/20 pt-5">
                        {material.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-2"
                          >
                            <CheckCircle2
                              size={15}
                              className="shrink-0 text-[#D6C6A8]"
                            />

                            <span className="text-xs text-gray-200">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Production Technology */}
        <div>
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A18B6B]">
                02 / Production Technology
              </p>

              <h3 className="text-2xl font-bold text-[#172B45] md:text-3xl">
                Teknologi Printing & Bordir
              </h3>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-gray-500">
              Didukung teknologi produksi untuk menghasilkan desain custom yang
              detail dan berkualitas.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {productionMethods.map((method, index) => {
              const Icon = method.icon;

              return (
                <article
                  key={method.name}
                  className="group relative min-h-[460px] overflow-hidden rounded-2xl border border-[#EAE7E1] bg-cover bg-center transition duration-500 hover:-translate-y-1 hover:shadow-xl"
                >
                  <img
                    src={method.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  {/* Background Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#172B45] via-[#172B45]/80 to-[#172B45]/30 transition duration-500 group-hover:via-[#172B45]/90" />

                  {/* Background Decoration */}
                  <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#D6C6A8]/20 blur-3xl" />

                  {/* Content */}
                  <div className="relative z-10 flex min-h-[460px] flex-col p-8 text-white md:p-10">
                    <div className="mb-auto flex items-center justify-between">
                      <span className="text-sm font-semibold tracking-widest text-[#D6C6A8]">
                        0{index + 1}
                      </span>

                      <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#D6C6A8] backdrop-blur-sm transition duration-300 group-hover:bg-[#D6C6A8] group-hover:text-[#172B45]">
                        <Icon size={27} strokeWidth={1.5} />
                      </div>
                    </div>

                    <div>
                      <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#D6C6A8]">
                        {method.subtitle}
                      </p>

                      <h4 className="text-2xl font-bold md:text-3xl">
                        {method.name}
                      </h4>

                      <p className="mt-4 max-w-lg text-sm leading-relaxed text-gray-200">
                        {method.description}
                      </p>

                      <div className="mt-8 space-y-4">
                        {method.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-3"
                          >
                            <CheckCircle2
                              size={17}
                              className="shrink-0 text-[#D6C6A8]"
                            />

                            <span className="text-sm text-gray-200">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-10 border-t border-white/20 pt-6">
                        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D6C6A8]">
                          Quality in Every Detail
                          <ArrowRight size={15} />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default UniqueSellingPoint;
