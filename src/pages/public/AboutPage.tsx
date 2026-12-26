import Navbar from "../../components/organisms/Navbar";

function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* Hero */}
        <section className="bg-[#F5F3EF] px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A18B6B]">
              Tentang KokoStore
            </p>

            <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight text-[#172B45] md:text-6xl">
              Berpenampilan Rapi, Nyaman, dan Percaya Diri
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
              KokoStore hadir untuk menyediakan pilihan baju koko modern yang
              memadukan kenyamanan, kesederhanaan, dan gaya dalam setiap
              kesempatan.
            </p>
          </div>
        </section>

        {/* Cerita Kami */}
        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
            <div className="flex min-h-80 items-center justify-center rounded-2xl bg-[#F5F3EF] p-10">
              <div className="text-center">
                <p className="text-5xl font-bold tracking-wider text-[#172B45]">
                  KOKO
                </p>
                <p className="mt-2 text-sm tracking-[0.4em] text-[#A18B6B]">
                  STORE
                </p>
              </div>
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
                penampilan, tetapi juga tentang kenyamanan dan rasa percaya
                diri.
              </p>

              <p className="mt-4 leading-8 text-gray-600">
                Melalui KokoStore, kami ingin menghadirkan pilihan baju koko
                yang cocok digunakan untuk beribadah, berkumpul bersama
                keluarga, maupun aktivitas sehari-hari.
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
                  Menjadi pilihan terpercaya dalam menyediakan baju koko yang
                  nyaman, berkualitas, dan sesuai dengan kebutuhan gaya masa
                  kini.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-8">
                <h3 className="text-xl font-bold text-[#172B45]">Misi</h3>

                <ul className="mt-4 space-y-3 leading-7 text-gray-600">
                  <li>
                    Menyediakan pilihan baju koko dengan desain yang menarik.
                  </li>
                  <li>Mengutamakan kenyamanan dan kualitas produk.</li>
                  <li>Memberikan pelayanan yang ramah dan responsif.</li>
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
              Sederhana dalam Gaya, Utama dalam Kenyamanan
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Kami ingin setiap pelanggan mendapatkan pengalaman berbelanja yang
              mudah serta menemukan pakaian yang sesuai dengan gaya dan
              kebutuhannya.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#172B45] px-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-white">
            Temukan Koleksi KokoStore
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-300">
            Jelajahi koleksi baju koko pilihan kami dan temukan gaya yang sesuai
            denganmu.
          </p>

          <a
            href="/#produk"
            className="mt-8 inline-flex rounded-lg bg-white px-7 py-3 font-semibold text-[#172B45] transition hover:bg-[#F5F3EF]"
          >
            Lihat Koleksi
          </a>
        </section>
      </main>
    </>
  );
}

export default AboutPage;
