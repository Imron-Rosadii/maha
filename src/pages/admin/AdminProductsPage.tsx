import { useEffect, useMemo, useState } from "react";
import {
  Package,
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";

import {
  deleteProduct,
  getProducts,
} from "../../features/products/services/productService";
import type { Product } from "../../features/products/types/product.types";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    getProducts()
      .then((data) => {
        if (!isMounted) return;

        setProducts(data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;

        setError(
          err instanceof Error ? err.message : "Gagal mengambil data produk.",
        );
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleDelete() {
    if (!productToDelete) return;

    const product = productToDelete;

    setIsDeletingId(product.id);
    setError(null);
    setSuccessMessage(null);

    try {
      const result = await deleteProduct(product.id);

      setProducts((currentProducts) =>
        currentProducts.filter((item) => item.id !== product.id),
      );

      setSuccessMessage(
        result.warning ??
          `Produk "${product.name}" berhasil dihapus.`,
      );
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Gagal menghapus produk.",
      );
    } finally {
      setIsDeletingId(null);
      setProductToDelete(null);
    }
  }

  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return products;

    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(keyword) ||
        product.slug.toLowerCase().includes(keyword),
    );
  }, [products, search]);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#B49B72]">KATALOG TOKO</p>

          <h1 className="mt-2 text-3xl font-bold text-[#172B45]">
            Manajemen Produk
          </h1>

          <p className="mt-2 text-gray-500">Kelola seluruh produk MAHA.</p>
        </div>

        <Link
          to="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#172B45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263F60]"
        >
          <Plus size={18} />
          Tambah Produk
        </Link>
      </div>

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-[#172B45]">Daftar Produk</h2>
            <p className="mt-1 text-sm text-gray-500">
              {isLoading
                ? "Memuat produk..."
                : `${filteredProducts.length} produk ditemukan`}
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari nama atau slug produk..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pr-4 pl-10 text-sm outline-none transition focus:border-[#A18B6B]"
            />
          </div>
        </div>

        {successMessage && (
          <div className="m-5 rounded-lg border border-green-200 bg-green-50 p-4">
            <p className="font-medium text-green-700">{successMessage}</p>
          </div>
        )}

        {error && (
          <div className="m-5 rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="font-medium text-red-700">Gagal memuat produk</p>
            <p className="mt-1 text-sm text-red-600">{error}</p>
          </div>
        )}

        {isLoading ? (
          <div className="flex min-h-64 items-center justify-center">
            <RefreshCw size={24} className="animate-spin text-[#A18B6B]" />
          </div>
        ) : !error && filteredProducts.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <Package size={40} className="text-gray-300" />
            <h3 className="mt-4 font-semibold text-[#172B45]">
              {search ? "Produk tidak ditemukan" : "Belum ada produk"}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {search
                ? "Coba gunakan kata kunci pencarian lain."
                : "Tambahkan produk pertama MAHA."}
            </p>
          </div>
        ) : !error ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-212 text-left">
              <thead className="bg-[#F8F7F4] text-xs font-semibold uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4">Produk</th>
                  <th className="px-5 py-4">Harga</th>
                  <th className="px-5 py-4">Stok</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#F1EFEA]">
                          {product.imageUrls[0] ? (
                            <img
                              src={product.imageUrls[0]}
                              alt={product.name}
                              width={400}
                              height={400}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Package size={22} className="text-gray-400" />
                          )}
                        </div>

                        <div>
                          <p className="font-semibold text-[#172B45]">
                            {product.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {product.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-[#172B45]">
                        {formatCurrency(product.discountPrice ?? product.price)}
                      </p>
                      {product.discountPrice !== null && (
                        <p className="mt-1 text-xs text-gray-400 line-through">
                          {formatCurrency(product.price)}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`text-sm font-medium ${
                          product.stock === 0
                            ? "text-red-600"
                            : product.stock <= 5
                              ? "text-amber-600"
                              : "text-gray-600"
                        }`}
                      >
                        {product.stock} pcs
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          product.isActive
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {product.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/products/${product.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          title="Lihat produk"
                          className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#172B45]"
                        >
                          <Eye size={17} />
                        </Link>

                        <Link
                          to={`/admin/products/${product.id}/edit`}
                          title="Edit produk"
                          className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#172B45]"
                        >
                          <Pencil size={17} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setProductToDelete(product)}
                          disabled={isDeletingId !== null}
                          title="Hapus produk"
                          className="rounded-lg border border-red-200 p-2 text-red-500 transition hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isDeletingId === product.id ? (
                            <RefreshCw size={17} className="animate-spin" />
                          ) : (
                            <Trash2 size={17} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>

      {productToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B45]/50 p-4 backdrop-blur-sm"
          onClick={() => {
            if (isDeletingId === null) {
              setProductToDelete(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-product-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
              <Trash2 size={25} className="text-red-600" />
            </div>

            <div className="text-center">
              <h2
                id="delete-product-title"
                className="text-xl font-semibold text-[#172B45]"
              >
                Hapus Produk?
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Apakah kamu yakin ingin menghapus produk{" "}
                <span className="font-semibold text-[#172B45]">
                  {productToDelete.name}
                </span>
                ?
              </p>

              <p className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-left text-xs leading-5 text-red-700">
                Produk dan seluruh gambar terkait akan dihapus secara permanen.
                Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                disabled={isDeletingId !== null}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeletingId !== null}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isDeletingId !== null ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    Menghapus...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Hapus Produk
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProductsPage;
