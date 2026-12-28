import { storeConfig } from "../../config/store.config";

function FloatingWhatsApp() {
  const message = `Halo ${storeConfig.name}, saya ingin bertanya mengenai produk dan layanan Anda.`;

  const whatsappUrl = `https://wa.me/${storeConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi MAHA melalui WhatsApp"
      title="Hubungi kami melalui WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/15 transition-transform duration-300 hover:scale-110 hover:bg-[#20BA5A]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-8 w-8"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.01 3.2A12.76 12.76 0 0 0 5.02 22.45L3.12 28.8l6.6-1.73a12.7 12.7 0 0 0 6.28 1.65h.01a12.76 12.76 0 1 0 0-25.52Zm0 23.37h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.92 1.03 1.05-3.82-.25-.39a10.57 10.57 0 0 1-1.63-5.71c0-5.83 4.75-10.57 10.57-10.57 2.82 0 5.47 1.1 7.46 3.1a10.5 10.5 0 0 1 3.1 7.47c0 5.83-4.74 10.6-10.58 10.6Z" />
        <path d="M22.1 18.3c-.34-.17-2.01-.99-2.32-1.1-.31-.12-.54-.17-.77.17-.23.35-.88 1.1-1.08 1.33-.2.23-.4.26-.74.09-.34-.17-1.44-.53-2.75-1.7-1.02-.9-1.71-2.01-1.91-2.35-.2-.35-.02-.53.15-.7.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.09-.17-.77-1.85-1.05-2.53-.28-.66-.56-.57-.77-.58h-.66c-.23 0-.6.09-.91.43-.31.35-1.19 1.16-1.19 2.83 0 1.67 1.22 3.29 1.39 3.52.17.23 2.4 3.67 5.81 5.14.81.35 1.44.56 1.93.72.81.26 1.55.22 2.13.13.65-.1 2.01-.82 2.29-1.62.28-.8.28-1.48.2-1.62-.09-.14-.31-.23-.65-.4Z" />
      </svg>
    </a>
  );
}

export default FloatingWhatsApp;
