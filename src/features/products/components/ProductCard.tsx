import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

import type { Product } from "../types/product.types";

interface ProductCardProps {
  product: Product;
}

{
  /*
function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
  */
}

function ProductCard({ product }: ProductCardProps) {
  {
    /*
  const displayPrice = product.discountPrice ?? product.price;
  */
  }
  const hasDiscount =
    product.discountPrice !== null && product.discountPrice < product.price;

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      <article>
        <div className="relative aspect-4/5 overflow-hidden bg-[#F1EFEA]">
          {product.imageUrls[0] ? (
            <img
              src={product.imageUrls[0]}
              alt={product.name}
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[#172B45]">
              <ShoppingBag size={56} strokeWidth={1.2} />
            </div>
          )}

          {hasDiscount && (
            <span className="absolute left-3 top-3 rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white">
              Diskon
            </span>
          )}

          {product.stock === 0 && (
            <span className="absolute inset-0 flex items-center justify-center bg-black/50 font-semibold text-white">
              Stok Habis
            </span>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-[#172B45]">{product.name}</h3>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {/*
<div className="mt-3 flex flex-wrap items-center gap-2">
  <span className="text-lg font-bold text-[#172B45]">
    {formatRupiah(displayPrice)}
  </span>

  {hasDiscount && (
    <span className="text-sm text-gray-400 line-through">
      {formatRupiah(product.price)}
    </span>
  )}
</div>
*/}
          </div>
          {/*
          <p className="mt-2 text-sm text-gray-500">
            {product.stock > 0
              ? `Stok tersedia: ${product.stock}`
              : "Produk sedang tidak tersedia"}
          </p>
          */}
        </div>
      </article>
    </Link>
  );
}

export default ProductCard;
