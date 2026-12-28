import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag } from "lucide-react";

import Navbar from "../../components/organisms/Navbar";
import { getProductBySlug } from "../../features/products/services/productService";
import { createWhatsAppOrderUrl } from "../../features/products/services/whatsappOrderService";
import type { Product } from "../../features/products/types/product.types";

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    let isMounted = true;

    if (!slug) {
      return () => {
        isMounted = false;
      };
    }

    getProductBySlug(slug)
      .then((data) => {
        if (!isMounted) return;

        setProduct(data);
        setSelectedSize("");
        setSelectedColor("");
        setQuantity(1);
        setSelectedImageIndex(0);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;

        setError(
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat mengambil produk.",
        );
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (isLoading) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-screen items-center justify-center bg-[#F8F7F4]">
          <p className="text-gray-500">Memuat detail produk...</p>
        </main>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F8F7F4] px-6">
          <p className="text-center text-red-600">{error}</p>
          <Link
            to="/#koleksi"
            className="font-semibold text-[#172B45] hover:underline"
          >
            Kembali ke koleksi
          </Link>
        </main>
      </>
    );
  }

  if (!product) {
    return <Navigate to="/" replace />;
  }

  const currentProduct = product;

  const stock = product.stock;
  const displayPrice = product.discountPrice ?? product.price;

  const hasDiscount =
    product.discountPrice !== null && product.discountPrice < product.price;

  const totalPrice = displayPrice * quantity;

  function decreaseQuantity() {
    setQuantity((current) => Math.max(1, current - 1));
  }

  function increaseQuantity() {
    setQuantity((current) => Math.min(stock, current + 1));
  }

  function handleOrder() {
    if (!selectedSize || !selectedColor) {
      window.alert("Silakan pilih ukuran dan warna terlebih dahulu.");
      return;
    }

    if (quantity < 1 || quantity > stock) {
      window.alert("Jumlah pesanan tidak valid.");
      return;
    }

    const whatsappUrl = createWhatsAppOrderUrl({
      product: currentProduct,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F7F4] px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/#koleksi"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#172B45]"
          >
            <ArrowLeft size={18} />
            Kembali ke koleksi
          </Link>

          <div className="grid gap-12 md:grid-cols-2">
            <div>
              {/* Main Product Image */}
              <div className="flex aspect-4/5 items-center justify-center overflow-hidden rounded-2xl bg-[#F1EFEA]">
                {product.imageUrls.length > 0 ? (
                  <img
                    src={
                      product.imageUrls[selectedImageIndex] ??
                      product.imageUrls[0]
                    }
                    alt={`${product.name} - Foto ${selectedImageIndex + 1}`}
                    width={800}
                    height={1000}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition-opacity duration-300"
                  />
                ) : (
                  <ShoppingBag
                    size={96}
                    strokeWidth={1}
                    className="text-[#172B45]"
                  />
                )}
              </div>

              {/* Product Thumbnails */}
              {product.imageUrls.length > 1 && (
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {product.imageUrls.map((imageUrl, index) => (
                    <button
                      key={imageUrl}
                      type="button"
                      onClick={() => setSelectedImageIndex(index)}
                      aria-label={`Lihat foto produk ${index + 1}`}
                      aria-pressed={selectedImageIndex === index}
                      className={`aspect-square overflow-hidden rounded-lg border-2 transition ${
                        selectedImageIndex === index
                          ? "border-[#172B45]"
                          : "border-transparent hover:border-[#A18B6B]"
                      }`}
                    >
                      <img
                        src={imageUrl}
                        alt={`${product.name} - Thumbnail ${index + 1}`}
                        width={400}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="py-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B49B72]">
                KokoStore Collection
              </p>

              <h1 className="mt-4 text-3xl font-bold text-[#172B45] md:text-4xl">
                {product.name}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="text-2xl font-bold text-[#172B45]">
                  {formatRupiah(displayPrice)}
                </span>

                {hasDiscount && (
                  <span className="text-lg text-gray-400 line-through">
                    {formatRupiah(product.price)}
                  </span>
                )}
              </div>

              <p className="mt-6 leading-relaxed text-gray-600">
                {product.description}
              </p>

              <div className="mt-8">
                <h2 className="font-semibold text-[#172B45]">Pilihan Ukuran</h2>

                <div className="mt-3 flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-lg border px-5 py-2 text-sm font-medium transition ${
                        selectedSize === size
                          ? "border-[#172B45] bg-[#172B45] text-white"
                          : "border-gray-300 bg-white text-gray-700 hover:border-[#172B45]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <h2 className="font-semibold text-[#172B45]">Pilihan Warna</h2>

                <div className="mt-3 flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`rounded-lg border px-5 py-2 text-sm font-medium transition ${
                        selectedColor === color
                          ? "border-[#172B45] bg-[#172B45] text-white"
                          : "border-gray-300 bg-white text-gray-700 hover:border-[#172B45]"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <h2 className="font-semibold text-[#172B45]">Jumlah Pesanan</h2>

                <div className="mt-3 inline-flex items-center overflow-hidden rounded-lg border border-gray-300 bg-white">
                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1 || stock === 0}
                    aria-label="Kurangi jumlah"
                    className="p-3 text-[#172B45] transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
                  >
                    <Minus size={18} />
                  </button>

                  <span className="min-w-12 text-center font-semibold text-[#172B45]">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={increaseQuantity}
                    disabled={quantity >= stock || stock === 0}
                    aria-label="Tambah jumlah"
                    className="p-3 text-[#172B45] transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <p className="mt-2 text-sm text-gray-500">
                  {stock > 0 ? `Stok tersedia: ${stock}` : "Stok sedang habis"}
                </p>
              </div>

              <div className="mt-7 border-t border-gray-200 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Harga</span>

                  <span className="text-2xl font-bold text-[#172B45]">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleOrder}
                disabled={stock === 0}
                className="mt-8 w-full rounded-lg bg-[#172B45] px-6 py-4 font-semibold text-white transition hover:bg-[#263F60] disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                Pesan Sekarang
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default ProductDetailPage;
