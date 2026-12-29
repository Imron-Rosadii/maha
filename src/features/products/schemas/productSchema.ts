import { z } from "zod";

export const productSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Nama produk minimal 3 karakter.")
      .max(100, "Nama produk maksimal 100 karakter."),

    slug: z
      .string()
      .trim()
      .min(3, "Slug minimal 3 karakter.")
      .max(120, "Slug maksimal 120 karakter.")
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.",
      ),

    description: z.string().max(2000, "Deskripsi maksimal 2000 karakter."),

    categoryId: z
      .string()
      .min(1, "Kategori produk wajib dipilih."),

    price: z
      .number({ error: "Harga wajib diisi." })
      .min(0, "Harga tidak boleh negatif."),

    discountPrice: z
      .number()
      .min(0, "Harga diskon tidak boleh negatif.")
      .nullable(),

    sizes: z.array(z.string()).min(1, "Pilih minimal satu ukuran."),

    colors: z.array(z.string()).min(1, "Pilih minimal satu warna."),

    stock: z
      .number({ error: "Stok wajib diisi." })
      .int("Stok harus berupa bilangan bulat.")
      .min(0, "Stok tidak boleh negatif."),

    isActive: z.boolean(),
  })
  .refine(
    (data) => data.discountPrice === null || data.discountPrice < data.price,
    {
      message: "Harga diskon harus lebih rendah dari harga normal.",
      path: ["discountPrice"],
    },
  );

export type ProductFormValues = z.infer<typeof productSchema>;
