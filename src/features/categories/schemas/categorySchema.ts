import { z } from "zod";

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Nama kategori minimal 3 karakter.")
    .max(100, "Nama kategori maksimal 100 karakter."),

  slug: z
    .string()
    .trim()
    .min(3, "Slug minimal 3 karakter.")
    .max(120, "Slug maksimal 120 karakter.")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.",
    ),

  description: z
    .string()
    .max(1000, "Deskripsi maksimal 1000 karakter."),

  imageUrl: z
    .string()
    .trim()
    .url("URL gambar tidak valid.")
    .or(z.literal("")),

  isActive: z.boolean(),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;
