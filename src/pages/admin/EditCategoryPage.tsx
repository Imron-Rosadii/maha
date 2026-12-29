import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import CategoryForm from "../../features/categories/components/CategoryForm";
import type { Category } from "../../features/categories/types/category.types";
import type { CategoryFormValues } from "../../features/categories/schemas/categorySchema";
import {
  getCategories,
  updateCategory,
} from "../../features/categories/services/categoryService";

function EditCategoryPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [category, setCategory] = useState<Category | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadCategory() {
      try {
        const categories = await getCategories();
        const foundCategory = categories.find((item) => item.id === id);

        if (!foundCategory) {
          setErrorMessage("Kategori tidak ditemukan.");
          return;
        }

        setCategory(foundCategory);
      } catch (error) {
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Gagal mengambil data kategori.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    if (id) {
      void loadCategory();
    }
  }, [id]);

  const handleSubmit = async (values: CategoryFormValues) => {
    if (!id) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await updateCategory(id, {
        ...values,
        imageUrl: values.imageUrl || null,
        description: values.description.trim() || null,
      });

      navigate("/admin/categories");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat memperbarui kategori.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const initialValues: CategoryFormValues | undefined = category
    ? {
        name: category.name,
        slug: category.slug,
        description: category.description ?? "",
        imageUrl: category.imageUrl ?? "",
        isActive: category.isActive,
      }
    : undefined;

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
          Edit Kategori
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Perbarui informasi kategori produk MAHA.
        </p>
      </div>

      {(errorMessage || !id) && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage || "ID kategori tidak valid."}
        </div>
      )}

      {id && isLoading ? (
        <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
          Memuat data kategori...
        </div>
      ) : category && initialValues ? (
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <CategoryForm
            key={category.id}
            initialValues={initialValues}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            submitLabel="Simpan Perubahan"
          />
        </div>
      ) : null}
    </section>
  );
}

export default EditCategoryPage;
