import type { Product } from "../types/product.types";
import { storeConfig } from "../../../config/store.config";

interface WhatsAppOrderInput {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function createWhatsAppOrderUrl({
  product,
  size,
  color,
  quantity,
}: WhatsAppOrderInput): string {
  const unitPrice = product.discountPrice ?? product.price;
  const totalPrice = unitPrice * quantity;

  const message = [
    `Halo ${storeConfig.name}, saya ingin memesan:`,
    "",
    `Produk: ${product.name}`,
    `Ukuran: ${size}`,
    `Warna: ${color}`,
    `Jumlah: ${quantity} pcs`,
    `Harga satuan: ${formatRupiah(unitPrice)}`,
    `Total: ${formatRupiah(totalPrice)}`,
    "",
    "Apakah produk masih tersedia?",
  ].join("\n");

  return `https://wa.me/${storeConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
