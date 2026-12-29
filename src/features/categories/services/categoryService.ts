import { supabase } from "../../../lib/supabase";
import type { Category, CategoryInput } from "../types/category.types";

function mapCategory(data: {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
}): Category {
  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description,
    imageUrl: data.image_url,
    isActive: data.is_active,
    createdAt: data.created_at,
  };
}

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Gagal mengambil kategori: ${error.message}`);
  }

  return data.map(mapCategory);
}

export async function createCategory(
  category: CategoryInput,
): Promise<Category> {
  const { data, error } = await supabase
    .from("categories")
    .insert({
      name: category.name,
      slug: category.slug,
      description: category.description,
      image_url: category.imageUrl,
      is_active: category.isActive,
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Gagal menyimpan kategori: ${error.message}`);
  }

  return mapCategory(data);
}

export async function updateCategory(
  id: string,
  category: CategoryInput,
): Promise<Category> {
  const { data, error } = await supabase
    .from("categories")
    .update({
      name: category.name,
      slug: category.slug,
      description: category.description,
      image_url: category.imageUrl,
      is_active: category.isActive,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(`Gagal memperbarui kategori: ${error.message}`);
  }

  return mapCategory(data);
}

export async function deleteCategory(id: string): Promise<void> {
  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) {
    throw new Error(`Gagal menghapus kategori: ${error.message}`);
  }
}
