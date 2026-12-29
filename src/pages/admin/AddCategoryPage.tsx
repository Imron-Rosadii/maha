import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import CategoryForm from "../../features/categories/components/CategoryForm";
import type { CategoryFormValues } from "../../features/categories/schemas/categorySchema";
import { createCategory } from "../../features/categories/services/categoryService";

function AddCategoryPage() {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (values: CategoryFormValues) => {
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await createCategory({
        ...values,
        imageUrl: values.imageUrl || null,
        description: values.description.trim() || null,
      });

      navigate("/admin/categories");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat menyimpan kategori.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <Link
          to="/admin/categories"
          className="mb-4 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#172B45]"
        >
          <ArrowLeft size={16} />
          Kembali ke Kategori
        </Link>

        <h1 className="text-2xl font-bold text-[#172B45]">
          Tambah Kategori
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Tambahkan kategori baru untuk katalog produk MAHA.
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage}
        </div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <CategoryForm
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Simpan Kategori"
        />
      </div>
    </section>
  );
}

export default AddCategoryPage;
