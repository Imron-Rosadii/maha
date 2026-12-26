import ProductCard from "./ProductCard";
import type { Product } from "../types/product.types";

interface ProductGridProps {
  products: Product[];
}

function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg font-semibold text-[#172B45]">Belum Ada Produk</p>

        <p className="mt-2 text-sm text-gray-500">
          Koleksi produk akan segera tersedia.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;
