import { supabase } from "../../../lib/supabase";

const BUCKET_NAME = "product-images";

/**
 * Upload satu gambar produk ke Supabase Storage.
 * Mengembalikan URL publik gambar.
 */
export async function uploadProductImage(
  file: File,
  productId: string,
): Promise<string> {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "jpg";

  const filePath = `${productId}/${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);

  return data.publicUrl;
}

/**
 * Menghapus gambar produk dari Supabase Storage
 * berdasarkan URL publiknya.
 */
export async function deleteProductImage(imageUrl: string): Promise<void> {
  const marker = `/storage/v1/object/public/${BUCKET_NAME}/`;
  const markerIndex = imageUrl.indexOf(marker);

  if (markerIndex === -1) {
    throw new Error("URL gambar bukan berasal dari bucket product-images.");
  }

  const filePath = decodeURIComponent(
    imageUrl.slice(markerIndex + marker.length),
  );

  const { error } = await supabase.storage.from(BUCKET_NAME).remove([filePath]);

  if (error) {
    throw error;
  }
}

export async function uploadProductImages(
  files: File[],
  productId: string,
): Promise<string[]> {
  const uploadedUrls: string[] = [];

  try {
    for (const file of files) {
      const imageUrl = await uploadProductImage(file, productId);
      uploadedUrls.push(imageUrl);
    }

    return uploadedUrls;
  } catch (error) {
    await Promise.allSettled(
      uploadedUrls.map((url) => deleteProductImage(url)),
    );

    throw error;
  }
}
