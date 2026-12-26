import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import ProductForm from "../../features/products/components/ProductForm";
import type { ProductFormValues } from "../../features/products/schemas/productSchema";
import { createProduct } from "../../features/products/services/productService";
import {
  deleteProductImage,
  uploadProductImages,
} from "../../features/products/services/productImageService";
import { supabase } from "../../lib/supabase";

function AddProductPage() {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (
    values: ProductFormValues,
    imageFiles: File[],
  ) => {
    setIsSubmitting(true);
    setErrorMessage("");

    let createdProductId: string | null = null;
    let uploadedImageUrls: string[] = [];

    try {
      // 1. Simpan data produk terlebih dahulu.
      const product = await createProduct({
        ...values,
        imageUrls: [],
      });

      createdProductId = product.id;

      // 2. Upload gambar jika admin memilih gambar.
      if (imageFiles.length > 0) {
        uploadedImageUrls = await uploadProductImages(imageFiles, product.id);

        // 3. Simpan URL gambar ke tabel products.
        const { error: updateError } = await supabase
          .from("products")
          .update({
            image_urls: uploadedImageUrls,
          })
          .eq("id", product.id);

        if (updateError) {
          throw updateError;
        }
      }

      // 4. Kembali ke daftar produk.
      navigate("/admin/products");
    } catch (error) {
      // Bersihkan gambar jika proses penyimpanan gagal.
      if (uploadedImageUrls.length > 0) {
        await Promise.allSettled(
          uploadedImageUrls.map((imageUrl) => deleteProductImage(imageUrl)),
        );
      }

      // Hapus produk jika proses pembuatan tidak selesai.
      if (createdProductId) {
        await supabase.from("products").delete().eq("id", createdProductId);
      }

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat menyimpan produk.",
      );
    } finally {
      setIsSubmitting(false);
    }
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

        <h1 className="text-2xl font-bold text-[#172B45]">Tambah Produk</h1>

        <p className="mt-1 text-sm text-gray-500">
          Tambahkan produk baju koko baru ke katalog KokoStore.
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
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Simpan Produk"
        />
      </div>
    </section>
  );
}

export default AddProductPage;
