import { useEffect, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  categorySchema,
  type CategoryFormValues,
} from "../schemas/categorySchema";

interface CategoryFormProps {
  onSubmit: (values: CategoryFormValues) => Promise<void>;
  isSubmitting: boolean;
  initialValues?: CategoryFormValues;
  submitLabel?: string;
}

const defaultValues: CategoryFormValues = {
  name: "",
  slug: "",
  description: "",
  imageUrl: "",
  isActive: true,
};

function generateSlug(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function CategoryForm({
  onSubmit,
  isSubmitting,
  initialValues,
  submitLabel = "Simpan Kategori",
}: CategoryFormProps) {
  const lastGeneratedSlug = useRef("");

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: initialValues ?? defaultValues,
  });

  const categoryName = useWatch({
    control,
    name: "name",
  });

  const categorySlug = useWatch({
    control,
    name: "slug",
  });

  useEffect(() => {
    const generatedSlug = generateSlug(categoryName ?? "");

    if (
      !categorySlug ||
      categorySlug === lastGeneratedSlug.current
    ) {
      setValue("slug", generatedSlug, {
        shouldValidate: true,
      });

      lastGeneratedSlug.current = generatedSlug;
    }
  }, [categoryName, categorySlug, setValue]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-medium text-[#172B45]"
        >
          Nama Kategori <span className="text-red-500">*</span>
        </label>

        <input
          id="name"
          type="text"
          placeholder="Contoh: Baju Koko Premium"
          disabled={isSubmitting}
          {...register("name")}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#A18B6B] disabled:bg-gray-100"
        />

        {errors.name && (
          <p className="mt-2 text-sm text-red-600">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="slug"
          className="mb-2 block text-sm font-medium text-[#172B45]"
        >
          Slug <span className="text-red-500">*</span>
        </label>

        <input
          id="slug"
          type="text"
          placeholder="baju-koko-premium"
          disabled={isSubmitting}
          {...register("slug")}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#A18B6B] disabled:bg-gray-100"
        />

        <p className="mt-1 text-xs text-gray-400">
          Dibuat otomatis dari nama kategori, tetapi bisa diedit manual.
        </p>

        {errors.slug && (
          <p className="mt-2 text-sm text-red-600">
            {errors.slug.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-2 block text-sm font-medium text-[#172B45]"
        >
          Deskripsi
        </label>

        <textarea
          id="description"
          rows={4}
          placeholder="Jelaskan kategori produk ini..."
          disabled={isSubmitting}
          {...register("description")}
          className="w-full resize-y rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#A18B6B] disabled:bg-gray-100"
        />

        {errors.description && (
          <p className="mt-2 text-sm text-red-600">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="imageUrl"
          className="mb-2 block text-sm font-medium text-[#172B45]"
        >
          URL Gambar Kategori
        </label>

        <input
          id="imageUrl"
          type="url"
          placeholder="https://example.com/gambar-kategori.webp"
          disabled={isSubmitting}
          {...register("imageUrl")}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#A18B6B] disabled:bg-gray-100"
        />

        <p className="mt-1 text-xs text-gray-400">
          Opsional. Masukkan URL gambar jika kategori memiliki gambar.
        </p>

        {errors.imageUrl && (
          <p className="mt-2 text-sm text-red-600">
            {errors.imageUrl.message}
          </p>
        )}
      </div>

      <div className="rounded-lg border border-gray-200 p-4">
        <label
          htmlFor="isActive"
          className="flex cursor-pointer items-start gap-3"
        >
          <input
            id="isActive"
            type="checkbox"
            disabled={isSubmitting}
            {...register("isActive")}
            className="mt-1 h-4 w-4 accent-[#172B45]"
          />

          <span>
            <span className="block text-sm font-medium text-[#172B45]">
              Kategori Aktif
            </span>

            <span className="mt-1 block text-xs text-gray-500">
              Kategori aktif dapat ditampilkan pada katalog dan dipilih
              ketika menambahkan produk.
            </span>
          </span>
        </label>
      </div>

      <div className="flex justify-end border-t border-gray-100 pt-5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-[#172B45] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263F60] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Menyimpan..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default CategoryForm;
