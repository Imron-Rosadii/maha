import { supabase } from "../../../lib/supabase";
import type { Product, ProductInput } from "../types/product.types";

export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Gagal mengambil produk: ${error.message}`);
  }

  return data.map((product) => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    price: product.price,
    discountPrice: product.discount_price,
    imageUrls: product.image_urls,
    sizes: product.sizes,
    colors: product.colors,
    stock: product.stock,
    isActive: product.is_active,
    createdAt: product.created_at,
    updatedAt: product.updated_at,
  }));
}

export async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Gagal mengambil produk: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description,
    price: data.price,
    discountPrice: data.discount_price,
    imageUrls: data.image_urls,
    sizes: data.sizes,
    colors: data.colors,
    stock: data.stock,
    isActive: data.is_active,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    throw new Error(`Gagal mengambil detail produk: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description,
    price: data.price,
    discountPrice: data.discount_price,
    imageUrls: data.image_urls,
    sizes: data.sizes,
    colors: data.colors,
    stock: data.stock,
    isActive: data.is_active,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
}

export async function createProduct(product: ProductInput): Promise<Product> {
  const { data, error } = await supabase
    .from("products")
    .insert({
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      discount_price: product.discountPrice,
      image_urls: product.imageUrls,
      sizes: product.sizes,
      colors: product.colors,
      stock: product.stock,
      is_active: product.isActive,
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Gagal menyimpan produk: ${error.message}`);
  }

  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description,
    price: data.price,
    discountPrice: data.discount_price,
    imageUrls: data.image_urls,
    sizes: data.sizes,
    colors: data.colors,
    stock: data.stock,
    isActive: data.is_active,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
}

export async function updateProduct(
  id: string,
  product: ProductInput,
): Promise<Product> {
  const { data, error } = await supabase
    .from("products")
    .update({
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      discount_price: product.discountPrice,
      image_urls: product.imageUrls,
      sizes: product.sizes,
      colors: product.colors,
      stock: product.stock,
      is_active: product.isActive,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(`Gagal memperbarui produk: ${error.message}`);
  }

  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description,
    price: data.price,
    discountPrice: data.discount_price,
    imageUrls: data.image_urls,
    sizes: data.sizes,
    colors: data.colors,
    stock: data.stock,
    isActive: data.is_active,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
}
