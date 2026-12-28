import Navbar from "../../components/organisms/Navbar";
import logoMaha from "../../assets/logo-maha-256.webp";
import Footer from "../../components/organisms/Footer";

function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* Hero */}
        <section className="bg-[#F5F3EF] px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A18B6B]">
              Tentang MAHA
            </p>

            <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight text-[#172B45] md:text-6xl">
              Tampil Rapi, Kompak, dan Percaya Diri
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
              MAHA hadir untuk menghadirkan pakaian berkualitas yang memadukan
              kenyamanan bahan, desain modern, dan ketelitian produksi—mulai
              dari kaos dan seragam custom hingga koleksi baju koko pilihan.
            </p>
          </div>
        </section>

        {/* Cerita Kami */}
        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
            <div className="flex min-h-80 items-center justify-center rounded-2xl bg-[#F5F3EF] p-6">
              <img
                src={logoMaha}
                alt="Logo MAHA"
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
                className="h-64 w-auto object-contain md:h-72"
              />
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#A18B6B]">
                Cerita Kami
              </p>

              <h2 className="mt-4 text-3xl font-bold text-[#172B45]">
                Lebih dari Sekadar Pakaian
              </h2>

              <p className="mt-6 leading-8 text-gray-600">
                Kami percaya bahwa pakaian yang baik bukan hanya tentang
                penampilan, tetapi juga tentang kenyamanan dan rasa percaya diri
                saat memakainya.
              </p>

              <p className="mt-4 leading-8 text-gray-600">
                Melalui{" "}
                <span className="font-semibold text-[#172B45]">MAHA</span>, kami
                menghadirkan dua kebutuhan berpakaian dalam satu tempat: layanan
                pembuatan kaos dan seragam custom dengan material serta sablon
                dan bordir presisi, sekaligus koleksi baju koko modern yang
                nyaman untuk beribadah, berkumpul bersama keluarga, maupun
                aktivitas sehari-hari.
              </p>
            </div>
          </div>
        </section>

        {/* Visi dan Misi */}
        <section className="bg-[#F5F3EF] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#A18B6B]">
                Tujuan Kami
              </p>

              <h2 className="mt-4 text-3xl font-bold text-[#172B45]">
                Visi dan Misi
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-white p-8">
                <h3 className="text-xl font-bold text-[#172B45]">Visi</h3>

                <p className="mt-4 leading-8 text-gray-600">
                  Menjadi merek pakaian dan mitra produksi custom terpercaya
                  yang mengutamakan kenyamanan, kualitas material, dan gaya masa
                  kini.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-8">
                <h3 className="text-xl font-bold text-[#172B45]">Misi</h3>

                <ul className="mt-4 space-y-3 leading-7 text-gray-600">
                  <li>
                    Menyediakan layanan kaos, polo, dan seragam custom dengan
                    bahan pilihan serta hasil sablon dan bordir yang presisi.
                  </li>
                  <li>
                    Menghadirkan koleksi baju koko modern dengan desain rapi,
                    sederhana, dan nyaman dipakai sehari-hari.
                  </li>
                  <li>
                    Mengutamakan kualitas jahitan, kenyamanan bahan, dan
                    ketelitian di setiap detail produksi.
                  </li>
                  <li>
                    Memberikan pelayanan konsultasi hingga pemesanan yang ramah
                    dan responsif.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Komitmen */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#A18B6B]">
              Komitmen Kami
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#172B45]">
              Kualitas di Setiap Detail, Nyaman di Setiap Aktivitas
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Baik saat Anda memesan seragam untuk komunitas dan kantor maupun
              memilih baju koko siap pakai, kami ingin setiap pelanggan
              mendapatkan pengalaman berbelanja yang mudah serta pakaian yang
              sesuai dengan kebutuhannya.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#493D32] px-6 py-20 text-center">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#B49B72]">
              Bersama MAHA
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              Temukan Koleksi & Layanan MAHA
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-white/75">
              Jelajahi pilihan material custom serta koleksi baju koko pilihan
              kami untuk menemukan gaya yang paling sesuai denganmu.
            </p>

            <a
              href="/#produk"
              className="mt-8 inline-flex rounded-lg bg-[#A18B6B] px-7 py-3 font-semibold text-white transition hover:bg-[#B49B72]"
            >
              Lihat Koleksi
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default AboutPage;
