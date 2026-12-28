import {
  ArrowUpRight,
  Camera,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

import logoMaha from "../../assets/logo-maha-256.webp";
import { storeConfig } from "../../config/store.config";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const whatsappUrl = `https://wa.me/${storeConfig.whatsappNumber}?text=${encodeURIComponent(
    `Halo ${storeConfig.name}, saya ingin bertanya mengenai produk Anda.`,
  )}`;

  const fullAddress = [
    storeConfig.address.street,
    storeConfig.address.city,
    storeConfig.address.province,
    storeConfig.address.postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <footer className="border-t border-[#EAE7E1] bg-[#F8F7F4]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="/" className="inline-flex items-center gap-3">
              <img
                src={logoMaha}
                alt="Logo MAHA"
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 object-contain"
              />

              <div>
                <p className="text-2xl font-bold tracking-[0.12em] text-[#172B45]">
                  {storeConfig.name}
                </p>

                <p className="mt-1 text-[9px] font-medium tracking-[0.3em] text-[#A18B6B]">
                  {storeConfig.tagline}
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-500">
              Wujudkan penampilan terbaik dengan produk berkualitas dan desain
              yang mencerminkan karakter Anda.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#172B45]">
              Navigasi
            </h3>

            <ul className="mt-5 space-y-4 text-sm text-gray-500">
              <li>
                <a href="/" className="transition-colors hover:text-[#A18B6B]">
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="/#koleksi"
                  className="transition-colors hover:text-[#A18B6B]"
                >
                  Koleksi
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="transition-colors hover:text-[#A18B6B]"
                >
                  Tentang Kami
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#172B45]">
              Hubungi Kami
            </h3>

            <ul className="mt-5 space-y-4 text-sm text-gray-500">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-[#A18B6B]"
                >
                  <MessageCircle size={17} />
                  WhatsApp
                  <ArrowUpRight size={14} />
                </a>
              </li>

              {storeConfig.email && (
                <li>
                  <a
                    href={`mailto:${storeConfig.email}`}
                    className="flex items-center gap-3 transition-colors hover:text-[#A18B6B]"
                  >
                    <Mail size={17} />
                    Email
                  </a>
                </li>
              )}

              {storeConfig.socialMedia.instagram && (
                <li>
                  <a
                    href={`https://instagram.com/${storeConfig.socialMedia.instagram.replace(/^@/, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 transition-colors hover:text-[#A18B6B]"
                  >
                    <Camera size={17} />
                    Instagram
                    <ArrowUpRight size={14} />
                  </a>
                </li>
              )}

              {fullAddress && (
                <li className="flex items-start gap-3">
                  <MapPin size={17} className="mt-0.5 shrink-0" />
                  <span>{fullAddress}</span>
                </li>
              )}

              {storeConfig.googleMapsUrl && (
                <li>
                  <a
                    href={storeConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 transition-colors hover:text-[#A18B6B]"
                  >
                    <MapPin size={17} />
                    Lihat Lokasi
                    <ArrowUpRight size={14} />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-14 border-t border-[#EAE7E1] pt-7">
          <p className="text-center text-xs text-gray-400">
            © {CURRENT_YEAR} {storeConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
