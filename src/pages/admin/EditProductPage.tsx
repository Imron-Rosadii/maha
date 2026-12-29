import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, RefreshCw } from "lucide-react";

import ProductForm from "../../features/products/components/ProductForm";
import type { Product } from "../../features/products/types/product.types";
import type { ProductFormValues } from "../../features/products/schemas/productSchema";
import {
  getProductById,
  updateProduct,
} from "../../features/products/services/productService";
import {
  deleteProductImage,
  uploadProductImages,
} from "../../features/products/services/productImageService";

function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadProduct = async () => {
      if (!id) {
        setErrorMessage("ID produk tidak ditemukan.");
        setIsLoading(false);
        return;
      }

      try {
        const data = await getProductById(id);

        if (!isMounted) return;

        if (!data) {
          setErrorMessage("Produk tidak ditemukan.");
          return;
        }

        setProduct(data);
      } catch (error) {
        if (!isMounted) return;

        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Gagal mengambil data produk.",
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSubmit = async (
    values: ProductFormValues,
    imageFiles: File[],
    retainedImageUrls: string[],
  ) => {
    if (!id || !product) return;

    setIsSubmitting(true);
    setErrorMessage("");

    let uploadedImageUrls: string[] = [];

    try {
      uploadedImageUrls = await uploadProductImages(imageFiles, id);

      const finalImageUrls = [...retainedImageUrls, ...uploadedImageUrls];

      await updateProduct(id, {
        ...values,
        imageUrls: finalImageUrls,
      });

      const removedImageUrls = product.imageUrls.filter(
        (url) => !retainedImageUrls.includes(url),
      );

      const deletionResults = await Promise.allSettled(
        removedImageUrls.map((url) => deleteProductImage(url)),
      );

      const failedDeletions = deletionResults.filter(
        (result) => result.status === "rejected",
      );

      if (failedDeletions.length > 0) {
        setErrorMessage(
          "Produk berhasil diperbarui, tetapi beberapa gambar lama gagal dihapus dari Storage.",
        );
        setIsSubmitting(false);
        return;
      }

      navigate("/admin/products");
    } catch (error) {
      if (uploadedImageUrls.length > 0) {
        await Promise.allSettled(
          uploadedImageUrls.map((url) => deleteProductImage(url)),
        );
      }

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat memperbarui produk.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <RefreshCw size={24} className="animate-spin text-[#A18B6B]" />
      </div>
    );
  }

  if (!product) {
    return (
      <section className="space-y-4">
        <p className="text-red-600">
          {errorMessage || "Produk tidak ditemukan."}
        </p>
        <Link
          to="/admin/products"
          className="inline-flex items-center gap-2 text-sm text-[#172B45]"
        >
          <ArrowLeft size={16} />
          Kembali ke Produk
        </Link>
      </section>
    );
  }

  const initialValues: ProductFormValues = {
    name: product.name,
    slug: product.slug,
    description: product.description,
    categoryId: product.categoryId ?? "",
    price: product.price,
    discountPrice: product.discountPrice,
    sizes: product.sizes,
    colors: product.colors,
    stock: product.stock,
    isActive: product.isActive,
  };

  return (
    <section className="space-y-6">
      <div>
        <Link
          to="/admin/products"
          className="mb-4 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#172B45]"
        >
          <ArrowLeft size={16} />
          Kembali ke Produk
        </Link>

        <h1 className="text-2xl font-bold text-[#172B45]">Edit Produk</h1>

        <p className="mt-1 text-sm text-gray-500">
          Perbarui informasi produk {product.name}.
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
        <ProductForm
          key={product.id}
          initialValues={initialValues}
          initialImages={product.imageUrls}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Simpan Perubahan"
        />
      </div>
    </section>
  );
}

export default EditProductPage;
