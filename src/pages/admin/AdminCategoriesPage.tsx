import { useEffect, useMemo, useState } from "react";
import {
  Tags,
  Search,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";

import {
  deleteCategory,
  getCategories,
} from "../../features/categories/services/categoryService";
import type { Category } from "../../features/categories/types/category.types";

function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);
  const [categoryToDelete, setCategoryToDelete] =
    useState<Category | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    getCategories()
      .then((data) => {
        if (!isMounted) return;

        setCategories(data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;

        setError(
          err instanceof Error
            ? err.message
            : "Gagal mengambil data kategori.",
        );
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleDelete() {
    if (!categoryToDelete) return;

    const category = categoryToDelete;

    setIsDeletingId(category.id);
    setError(null);
    setSuccessMessage(null);

    try {
      await deleteCategory(category.id);

      setCategories((currentCategories) =>
        currentCategories.filter((item) => item.id !== category.id),
      );

      setSuccessMessage(
        `Kategori "${category.name}" berhasil dihapus.`,
      );
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Gagal menghapus kategori.",
      );
    } finally {
      setIsDeletingId(null);
      setCategoryToDelete(null);
    }
  }

  const filteredCategories = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return categories;

    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(keyword) ||
        category.slug.toLowerCase().includes(keyword),
    );
  }, [categories, search]);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#B49B72]">
            KATALOG TOKO
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#172B45]">
            Manajemen Kategori
          </h1>

          <p className="mt-2 text-gray-500">
            Kelola kategori produk MAHA.
          </p>
        </div>

        <Link
          to="/admin/categories/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#172B45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263F60]"
        >
          <Plus size={18} />
          Tambah Kategori
        </Link>
      </div>

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-[#172B45]">
              Daftar Kategori
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {isLoading
                ? "Memuat kategori..."
                : `${filteredCategories.length} kategori ditemukan`}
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
              placeholder="Cari nama atau slug kategori..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pr-4 pl-10 text-sm outline-none transition focus:border-[#A18B6B]"
            />
          </div>
        </div>

        {successMessage && (
          <div className="m-5 rounded-lg border border-green-200 bg-green-50 p-4">
            <p className="font-medium text-green-700">
              {successMessage}
            </p>
          </div>
        )}

        {error && (
          <div className="m-5 rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="font-medium text-red-700">
              Gagal memproses kategori
            </p>
            <p className="mt-1 text-sm text-red-600">{error}</p>
          </div>
        )}

        {isLoading ? (
          <div className="flex min-h-64 items-center justify-center">
            <RefreshCw
              size={24}
              className="animate-spin text-[#A18B6B]"
            />
          </div>
        ) : !error && filteredCategories.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <Tags size={40} className="text-gray-300" />

            <h3 className="mt-4 font-semibold text-[#172B45]">
              {search ? "Kategori tidak ditemukan" : "Belum ada kategori"}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {search
                ? "Coba gunakan kata kunci pencarian lain."
                : "Tambahkan kategori pertama MAHA."}
            </p>
          </div>
        ) : !error ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-160 text-left">
              <thead className="bg-[#F8F7F4] text-xs font-semibold uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4">Kategori</th>
                  <th className="px-5 py-4">Slug</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredCategories.map((category) => (
                  <tr key={category.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#172B45]">
                        {category.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {category.description || "Tidak ada deskripsi"}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {category.slug}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          category.isActive
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {category.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/categories/${category.id}/edit`}
                          title="Edit kategori"
                          className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#172B45]"
                        >
                          <Pencil size={17} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setCategoryToDelete(category)}
                          disabled={isDeletingId !== null}
                          title="Hapus kategori"
                          className="rounded-lg border border-red-200 p-2 text-red-500 transition hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isDeletingId === category.id ? (
                            <RefreshCw
                              size={17}
                              className="animate-spin"
                            />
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

      {categoryToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B45]/50 p-4 backdrop-blur-sm"
          onClick={() => {
            if (isDeletingId === null) {
              setCategoryToDelete(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-category-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
              <Trash2 size={25} className="text-red-600" />
            </div>

            <div className="text-center">
              <h2
                id="delete-category-title"
                className="text-xl font-semibold text-[#172B45]"
              >
                Hapus Kategori?
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Apakah kamu yakin ingin menghapus kategori{" "}
                <span className="font-semibold text-[#172B45]">
                  {categoryToDelete.name}
                </span>
                ?
              </p>

              <p className="mt-3 rounded-xl bg-amber-50 px-4 py-3 text-left text-xs leading-5 text-amber-700">
                Produk yang menggunakan kategori ini tidak akan terhapus,
                tetapi hubungan kategorinya akan dikosongkan.
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setCategoryToDelete(null)}
                disabled={isDeletingId !== null}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={() => void handleDelete()}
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
                    Hapus Kategori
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

export default AdminCategoriesPage;
