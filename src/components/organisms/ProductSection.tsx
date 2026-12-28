import { useEffect, useRef, useState } from "react";

import ProductGrid from "../../features/products/components/ProductGrid";
import type { Product } from "../../features/products/types/product.types";

function ProductSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    let isMounted = true;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();
        setIsLoading(true);

        try {
          const { getProducts } =
            await import("../../features/products/services/productService");

          const data = await getProducts();

          if (!isMounted) return;

          setProducts(data.filter((product) => product.isActive));
        } catch (err: unknown) {
          if (!isMounted) return;

          setError(
            err instanceof Error ? err.message : "Gagal mengambil data produk.",
          );
        } finally {
          if (isMounted) {
            setIsLoading(false);
          }
        }
      },
      {
        rootMargin: "300px",
      },
    );

    observer.observe(section);

    return () => {
      isMounted = false;
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} id="koleksi" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#B49B72]">
              Pilihan Terbaik
            </p>

            <h2 className="text-3xl font-bold text-[#172B45] md:text-4xl">
              Koleksi Baju Koko
            </h2>

            <p className="mt-3 max-w-xl text-gray-500">
              Temukan pilihan baju koko modern yang nyaman, elegan, dan cocok
              untuk aktivitas sehari-hari.
            </p>
          </div>

          <p className="text-sm font-medium text-gray-500">
            {isLoading
              ? "Memuat produk..."
              : `${products.length} Produk tersedia`}
          </p>
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-gray-500">
            Memuat koleksi produk...
          </div>
        ) : error ? (
          <div className="py-12 text-center text-red-600">{error}</div>
        ) : products.length === 0 ? (
          <div className="py-12 text-center text-gray-500">
            Belum ada produk tersedia.
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </section>
  );
}

export default ProductSection;
