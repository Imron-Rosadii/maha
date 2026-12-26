import { useEffect, useState } from "react";
import {
  Package,
  CheckCircle,
  AlertTriangle,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

import { getProducts } from "../../features/products/services/productService";
import type { Product } from "../../features/products/types/product.types";

function AdminDashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  const statistics = [
    {
      label: "Total Produk",
      value: products.length,
      icon: Package,
      description: "Semua produk toko",
    },
    {
      label: "Produk Aktif",
      value: products.filter((product) => product.isActive).length,
      icon: CheckCircle,
      description: "Produk ditampilkan",
    },
    {
      label: "Stok Habis",
      value: products.filter((product) => product.stock === 0).length,
      icon: AlertTriangle,
      description: "Perlu restock",
    },
    {
      label: "Stok Menipis",
      value: products.filter(
        (product) => product.stock > 0 && product.stock <= 5,
      ).length,
      icon: ShoppingBag,
      description: "Stok 1–5 produk",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-medium text-[#B49B72]">OVERVIEW</p>

        <h1 className="mt-2 text-3xl font-bold text-[#172B45]">Dashboard</h1>

        <p className="mt-2 text-gray-500">
          Selamat datang di panel administrator KokoStore.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="font-medium text-red-700">
            Gagal memuat statistik produk
          </p>
          <p className="mt-1 text-sm text-red-600">{error}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 bg-white p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F1EFEA] text-[#172B45]">
                <Icon size={23} />
              </div>

              <p className="mt-5 text-sm text-gray-500">{item.label}</p>

              <h2 className="mt-1 text-3xl font-bold text-[#172B45]">
                {isLoading ? "..." : error ? "-" : item.value}
              </h2>

              <p className="mt-2 text-xs text-gray-400">{item.description}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-bold text-[#172B45]">Aktivitas Toko</h2>

          <p className="mt-2 text-sm text-gray-500">
            Kelola katalog produk dan informasi toko.
          </p>

          <Link
            to="/admin/products"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#172B45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263F60]"
          >
            Kelola Produk
            <ArrowRight size={17} />
          </Link>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-bold text-[#172B45]">Informasi Toko</h2>

          <p className="mt-2 text-sm text-gray-500">
            Pengaturan nama toko dan nomor WhatsApp pemesanan.
          </p>

          <Link
            to="/admin/settings"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-[#172B45] transition hover:bg-[#F8F7F4]"
          >
            Pengaturan Toko
            <ArrowRight size={17} />
          </Link>
        </section>
      </div>
    </div>
  );
}

export default AdminDashboardPage;
