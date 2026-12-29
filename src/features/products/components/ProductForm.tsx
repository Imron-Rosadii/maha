import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  productSchema,
  type ProductFormValues,
} from "../schemas/productSchema";
import { getCategories } from "../../categories/services/categoryService";
import type { Category } from "../../categories/types/category.types";

interface ProductFormProps {
  onSubmit: (
    values: ProductFormValues,
    imageFiles: File[],
    retainedImageUrls: string[],
  ) => Promise<void>;
  isSubmitting: boolean;
  initialValues?: ProductFormValues;
  initialImages?: string[];
  submitLabel?: string;
}

const defaultValues: ProductFormValues = {
  name: "",
  slug: "",
  description: "",
  categoryId: "",
  price: 0,
  discountPrice: null,
  sizes: [],
  colors: [],
  stock: 0,
  isActive: true,
};

const availableSizes = ["S", "M", "L", "XL", "XXL"];

const availableColors = ["Navy", "Black", "White", "Cream", "Grey", "Brown"];

const formatNumber = (value: number | null): string => {
  if (value === null) return "";

  return new Intl.NumberFormat("id-ID").format(value);
};

const parseNumber = (value: string): number | null => {
  const digits = value.replace(/\D/g, "");

  return digits === "" ? null : Number(digits);
};

function ProductForm({
  onSubmit,
  isSubmitting,
  initialValues,
  initialImages,
  submitLabel = "Simpan Produk",
}: ProductFormProps) {
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [existingImageUrls, setExistingImageUrls] = useState<string[]>(
    initialImages ?? [],
  );
  const [imageError, setImageError] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [categoryError, setCategoryError] = useState("");

  const imagePreviewsRef = useRef<string[]>([]);

  useEffect(() => {
    let isMounted = true;

    const fetchCategories = async () => {
      try {
        setIsLoadingCategories(true);
        setCategoryError("");

        const result = await getCategories();

        if (isMounted) {
          setCategories(result.filter((category) => category.isActive));
        }
      } catch (error) {
        if (isMounted) {
          setCategoryError(
            error instanceof Error
              ? error.message
              : "Gagal mengambil daftar kategori.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoadingCategories(false);
        }
      }
    };

    void fetchCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    imagePreviewsRef.current = imagePreviews;
  }, [imagePreviews]);

  useEffect(() => {
    return () => {
      imagePreviewsRef.current.forEach((preview) => {
        URL.revokeObjectURL(preview);
      });
    };
  }, []);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: initialValues ?? defaultValues,
  });

  const selectedSizes =
    useWatch({
      control,
      name: "sizes",
    }) ?? [];

  const selectedColors =
    useWatch({
      control,
      name: "colors",
    }) ?? [];

  const selectedPrice = useWatch({
    control,
    name: "price",
  });

  const selectedDiscountPrice = useWatch({
    control,
    name: "discountPrice",
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    if (existingImageUrls.length + imageFiles.length + files.length > 3) {
      setImageError("Maksimal 3 gambar produk.");
      event.target.value = "";
      return;
    }

    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    const maxSize = 5 * 1024 * 1024;

    for (const file of files) {
      if (!validTypes.includes(file.type)) {
        setImageError("Format gambar harus JPEG, PNG, atau WebP.");
        event.target.value = "";
        return;
      }

      if (file.size > maxSize) {
        setImageError("Ukuran setiap gambar maksimal 5 MB.");
        event.target.value = "";
        return;
      }
    }

    setImageError("");
    setImageFiles((previous) => [...previous, ...files]);

    setImagePreviews((previous) => [
      ...previous,
      ...files.map((file) => URL.createObjectURL(file)),
    ]);

    event.target.value = "";
  };

  const removeNewImage = (index: number) => {
    URL.revokeObjectURL(imagePreviews[index]);

    setImageFiles((previous) =>
      previous.filter((_, currentIndex) => currentIndex !== index),
    );

    setImagePreviews((previous) =>
      previous.filter((_, currentIndex) => currentIndex !== index),
    );

    setImageError("");
  };

  const removeExistingImage = (url: string) => {
    setExistingImageUrls((previous) =>
      previous.filter((imageUrl) => imageUrl !== url),
    );

    setImageError("");
  };

  const generateSlug = (value: string) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const toggleArrayValue = (
    field: "sizes" | "colors",
    value: string,
    selectedValues: string[],
  ) => {
    const nextValues = selectedValues.includes(value)
      ? selectedValues.filter((item) => item !== value)
      : [...selectedValues, value];

    setValue(field, nextValues, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleNameChange = (value: string) => {
    setValue("name", value, { shouldValidate: true });

    if (!initialValues) {
      setValue("slug", generateSlug(value), {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  };

  const handlePriceChange = (
    field: "price" | "discountPrice",
    value: string,
  ) => {
    const parsedValue = parseNumber(value);

    setValue(field, parsedValue ?? (field === "price" ? 0 : null), {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  return (
    <form
      onSubmit={handleSubmit((values) =>
        onSubmit(values, imageFiles, existingImageUrls),
      )}
      className="space-y-6"
    >
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-2 text-lg font-bold text-[#172B45]">Gambar Produk</h2>

        <p className="mb-5 text-sm text-gray-500">
          Upload maksimal 3 gambar. Format JPEG, PNG, atau WebP. Maksimal 5 MB
          per gambar.
        </p>

        <label
          htmlFor="product-images"
          className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-8 text-center transition hover:border-[#A18B6B]"
        >
          <span className="mb-2 text-3xl">+</span>

          <span className="text-sm font-semibold text-[#172B45]">
            Pilih Gambar Produk
          </span>

          <span className="mt-1 text-xs text-gray-500">
            JPEG, PNG, WebP (maksimal 5 MB)
          </span>

          <input
            id="product-images"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            disabled={
              existingImageUrls.length + imageFiles.length >= 3 || isSubmitting
            }
            onChange={handleImageChange}
            className="hidden"
          />
        </label>

        {imageError && (
          <p className="mt-3 text-sm text-red-500">{imageError}</p>
        )}

        {(existingImageUrls.length > 0 || imagePreviews.length > 0) && (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {existingImageUrls.map((url, index) => (
              <div key={url} className="relative">
                <img
                  src={url}
                  alt={`Gambar produk ${index + 1}`}
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-36 w-full rounded-lg border border-gray-200 object-cover"
                />

                <button
                  type="button"
                  onClick={() => removeExistingImage(url)}
                  disabled={isSubmitting}
                  className="absolute right-2 top-2 rounded-full bg-red-500 px-2 py-1 text-xs font-semibold text-white hover:bg-red-600"
                >
                  Hapus
                </button>

                <span className="mt-1 block text-xs text-gray-500">
                  Gambar tersimpan
                </span>
              </div>
            ))}

            {imagePreviews.map((preview, index) => (
              <div key={preview} className="relative">
                <img
                  src={preview}
                  alt={`Preview gambar baru ${index + 1}`}
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-36 w-full rounded-lg border border-gray-200 object-cover"
                />

                <button
                  type="button"
                  onClick={() => removeNewImage(index)}
                  disabled={isSubmitting}
                  className="absolute right-2 top-2 rounded-full bg-red-500 px-2 py-1 text-xs font-semibold text-white hover:bg-red-600"
                >
                  Hapus
                </button>

                <span className="mt-1 block text-xs text-gray-500">
                  Gambar baru
                </span>
              </div>
            ))}
          </div>
        )}

        <p className="mt-3 text-xs text-gray-500">
          {existingImageUrls.length + imageFiles.length}/3 gambar dipilih
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-5 text-lg font-bold text-[#172B45]">
          Informasi Produk
        </h2>

        <div className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-[#172B45]"
            >
              Nama Produk *
            </label>
            <input
              id="name"
              {...register("name")}
              onChange={(event) => handleNameChange(event.target.value)}
              placeholder="Contoh: Koko Premium Navy"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A18B6B]"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="slug"
              className="mb-2 block text-sm font-medium text-[#172B45]"
            >
              Slug Produk *
            </label>
            <input
              id="slug"
              {...register("slug")}
              placeholder="koko-premium-navy"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A18B6B]"
            />
            {errors.slug && (
              <p className="mt-1 text-xs text-red-500">{errors.slug.message}</p>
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
              {...register("description")}
              rows={4}
              placeholder="Jelaskan detail produk..."
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A18B6B]"
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="categoryId"
              className="mb-2 block text-sm font-medium text-[#172B45]"
            >
              Kategori Produk *
            </label>
            <select
              id="categoryId"
              {...register("categoryId")}
              disabled={
                isLoadingCategories ||
                categories.length === 0 ||
                isSubmitting
              }
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#A18B6B] disabled:cursor-not-allowed disabled:bg-gray-100"
            >
              <option value="">
                {isLoadingCategories
                  ? "Memuat kategori..."
                  : categories.length === 0
                    ? "Belum ada kategori aktif"
                    : "Pilih kategori produk"}
              </option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors.categoryId && (
              <p className="mt-1 text-xs text-red-500">
                {errors.categoryId.message}
              </p>
            )}
            {categoryError && (
              <p className="mt-1 text-xs text-red-500">{categoryError}</p>
            )}
            {!isLoadingCategories &&
              !categoryError &&
              categories.length === 0 && (
                <p className="mt-1 text-xs text-gray-500">
                  Tambahkan kategori aktif terlebih dahulu sebelum membuat produk.
                </p>
              )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-5 text-lg font-bold text-[#172B45]">
          Harga dan Stok
        </h2>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="price"
              className="mb-2 block text-sm font-medium text-[#172B45]"
            >
              Harga Normal *
            </label>
            <input
              id="price"
              type="text"
              inputMode="numeric"
              value={formatNumber(selectedPrice)}
              onChange={(event) =>
                handlePriceChange("price", event.target.value)
              }
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A18B6B]"
            />
            {errors.price && (
              <p className="mt-1 text-xs text-red-500">
                {errors.price.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="discountPrice"
              className="mb-2 block text-sm font-medium text-[#172B45]"
            >
              Harga Diskon
            </label>
            <input
              id="discountPrice"
              type="text"
              inputMode="numeric"
              value={formatNumber(selectedDiscountPrice)}
              onChange={(event) =>
                handlePriceChange("discountPrice", event.target.value)
              }
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A18B6B]"
            />
            {errors.discountPrice && (
              <p className="mt-1 text-xs text-red-500">
                {errors.discountPrice.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="stock"
              className="mb-2 block text-sm font-medium text-[#172B45]"
            >
              Stok *
            </label>
            <input
              id="stock"
              type="number"
              min="0"
              {...register("stock", { valueAsNumber: true })}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A18B6B]"
            />
            {errors.stock && (
              <p className="mt-1 text-xs text-red-500">
                {errors.stock.message}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-5 text-lg font-bold text-[#172B45]">
          Variasi Produk
        </h2>

        <div>
          <p className="mb-3 text-sm font-medium text-[#172B45]">
            Pilih Ukuran *
          </p>
          <div className="flex flex-wrap gap-3">
            {availableSizes.map((size) => (
              <label
                key={size}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm ${
                  selectedSizes.includes(size)
                    ? "border-[#172B45] bg-[#172B45] text-white"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedSizes.includes(size)}
                  onChange={() =>
                    toggleArrayValue("sizes", size, selectedSizes)
                  }
                  className="sr-only"
                />
                {size}
              </label>
            ))}
          </div>
          {errors.sizes && (
            <p className="mt-2 text-xs text-red-500">{errors.sizes.message}</p>
          )}
        </div>

        <div className="mt-6">
          <p className="mb-3 text-sm font-medium text-[#172B45]">
            Pilih Warna *
          </p>
          <div className="flex flex-wrap gap-3">
            {availableColors.map((color) => (
              <label
                key={color}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm ${
                  selectedColors.includes(color)
                    ? "border-[#172B45] bg-[#172B45] text-white"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedColors.includes(color)}
                  onChange={() =>
                    toggleArrayValue("colors", color, selectedColors)
                  }
                  className="sr-only"
                />
                {color}
              </label>
            ))}
          </div>
          {errors.colors && (
            <p className="mt-2 text-xs text-red-500">{errors.colors.message}</p>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-5 text-lg font-bold text-[#172B45]">Status Produk</h2>

        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            {...register("isActive")}
            className="h-4 w-4 accent-[#172B45]"
          />
          <span className="text-sm text-gray-700">
            Produk aktif dan ditampilkan di katalog.
          </span>
        </label>
      </div>

      <div className="flex justify-end">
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

export default ProductForm;
