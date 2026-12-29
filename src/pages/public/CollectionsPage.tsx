import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import Navbar from "../../components/organisms/Navbar";
import Footer from "../../components/organisms/Footer";
import ProductGrid from "../../features/products/components/ProductGrid";
import { getProducts } from "../../features/products/services/productService";
import { getCategories } from "../../features/categories/services/categoryService";
import type { Product } from "../../features/products/types/product.types";
import type { Category } from "../../features/categories/types/category.types";

type SortOption = "newest" | "price-low" | "price-high";

function CollectionsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadCollections() {
      try {
        const [productData, categoryData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);

        if (!isMounted) return;

        setProducts(productData.filter((product) => product.isActive));
        setCategories(categoryData.filter((category) => category.isActive));
      } catch (err: unknown) {
        if (!isMounted) return;

        setError(
          err instanceof Error
            ? err.message
            : "Gagal mengambil data koleksi.",
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadCollections();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(normalizedSearch);

      const matchesCategory =
        selectedCategory === "all" ||
        product.categoryId === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    return result.sort((a, b) => {
      if (sortBy === "price-low") {
        const priceA = a.discountPrice ?? a.price;
        const priceB = b.discountPrice ?? b.price;
        return priceA - priceB;
      }

      if (sortBy === "price-high") {
        const priceA = a.discountPrice ?? a.price;
        const priceB = b.discountPrice ?? b.price;
        return priceB - priceA;
      }

      return (
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
      );
    });
  }, [products, search, selectedCategory, sortBy]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F7F4]">
        <section className="border-b border-[#EAE7E1] bg-white px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#A18B6B]">
              Discover Your Style
            </p>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-[#172B45] md:text-5xl">
              Temukan Gaya Terbaikmu
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
              Jelajahi koleksi MAHA yang dirancang untuk menghadirkan
              kenyamanan, karakter, dan kesan elegan dalam setiap penampilan.
            </p>
          </div>
        </section>

        <section className="px-6 py-12 md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A18B6B]">
                  Explore MAHA
                </p>

                <h2 className="text-2xl font-bold text-[#172B45] md:text-3xl">
                  Koleksi Produk
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  {isLoading
                    ? "Memuat produk..."
                    : `${filteredProducts.length} produk ditemukan`}
                </p>
              </div>
            </div>

            <div className="mb-8 space-y-5">
              <div className="flex flex-col gap-3 lg:flex-row">
                <div className="relative flex-1">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Cari nama produk..."
                    aria-label="Cari nama produk"
                    className="w-full rounded-lg border border-[#E5E1D9] bg-white py-3 pl-11 pr-4 text-sm text-[#172B45] outline-none transition placeholder:text-gray-400 focus:border-[#A18B6B] focus:ring-2 focus:ring-[#A18B6B]/10"
                  />
                </div>

                <div className="relative lg:w-64">
                  <SlidersHorizontal
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <select
                    value={sortBy}
                    onChange={(event) =>
                      setSortBy(event.target.value as SortOption)
                    }
                    aria-label="Urutkan produk"
                    className="w-full appearance-none rounded-lg border border-[#E5E1D9] bg-white py-3 pl-11 pr-4 text-sm text-[#172B45] outline-none transition focus:border-[#A18B6B] focus:ring-2 focus:ring-[#A18B6B]/10"
                  >
                    <option value="newest">Produk Terbaru</option>
                    <option value="price-low">Harga Terendah</option>
                    <option value="price-high">Harga Tertinggi</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  aria-pressed={selectedCategory === "all"}
                  className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition ${
                    selectedCategory === "all"
                      ? "border-[#172B45] bg-[#172B45] text-white"
                      : "border-[#E5E1D9] bg-white text-gray-600 hover:border-[#A18B6B] hover:text-[#172B45]"
                  }`}
                >
                  Semua Produk
                </button>

                {categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategory(category.id)}
                    aria-pressed={selectedCategory === category.id}
                    className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition ${
                      selectedCategory === category.id
                        ? "border-[#172B45] bg-[#172B45] text-white"
                        : "border-[#E5E1D9] bg-white text-gray-600 hover:border-[#A18B6B] hover:text-[#172B45]"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {isLoading ? (
              <div className="py-20 text-center">
                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#EAE7E1] border-t-[#A18B6B]" />
                <p className="mt-4 text-sm text-gray-500">
                  Menyiapkan koleksi MAHA...
                </p>
              </div>
            ) : error ? (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-5 py-8 text-center text-sm text-red-700"
              >
                {error}
              </div>
            ) : filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} />
            ) : (
              <div className="rounded-xl border border-dashed border-[#D8D2C8] bg-white px-6 py-20 text-center">
                <Search
                  size={32}
                  strokeWidth={1.4}
                  className="mx-auto text-[#A18B6B]"
                />

                <h3 className="mt-4 font-semibold text-[#172B45]">
                  Produk Tidak Ditemukan
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Coba gunakan kata kunci atau kategori yang berbeda.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("all");
                  }}
                  className="mt-5 text-sm font-semibold text-[#A18B6B] underline underline-offset-4"
                >
                  Reset Filter
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default CollectionsPage;
