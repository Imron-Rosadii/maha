import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import logoMaha from "../../assets/logo-maha-256.webp";
import { storeConfig } from "../../config/store.config";

const NAV_ITEMS = [
  { label: "Beranda", to: "/" },
  { label: "Koleksi", to: "/#koleksi" },
  { label: "Tentang Kami", to: "/about" },
] as const;

const whatsappConsultationUrl = `https://wa.me/${storeConfig.whatsappNumber}?text=${encodeURIComponent(
  `Halo ${storeConfig.name}, saya ingin bertanya mengenai layanan dan produk MAHA.`,
)}`;

function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const checkIsActive = (to: string): boolean => {
    if (to === "/") {
      return location.pathname === "/" && location.hash !== "#koleksi";
    }

    if (to === "/#koleksi") {
      return location.pathname === "/" && location.hash === "#koleksi";
    }

    return location.pathname === to;
  };

  const linkClass = (isActive: boolean): string =>
    `relative py-1 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-[#172B45] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#A18B6B]"
        : "text-gray-500 hover:text-[#172B45]"
    }`;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#EAE7E1] bg-[#F8F7F4]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
        >
          <img
            src={logoMaha}
            alt="Logo MAHA"
            width={256}
            height={256}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="h-20 w-20 object-contain"
          />

          <div>
            <span className="block text-2xl font-bold tracking-[0.12em] text-[#172B45]">
              MAHA
            </span>

            <span className="mt-0.5 block text-[9px] font-medium tracking-[0.3em] text-[#A18B6B]">
              Create Your Own Look
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={linkClass(checkIsActive(item.to))}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href={whatsappConsultationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group hidden items-center gap-3 rounded-lg bg-[#172B45] px-6 py-3 text-xs font-semibold tracking-wider text-white transition-all duration-300 hover:bg-[#A18B6B] md:inline-flex"
        >
          <span>Konsultasi</span>

          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center text-[#172B45] transition-colors hover:bg-[#EAE7E1] md:hidden"
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#EAE7E1] bg-[#F8F7F4] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col items-start gap-5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={linkClass(checkIsActive(item.to))}
              >
                {item.label}
              </Link>
            ))}

            <a
              href={whatsappConsultationUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-2 flex w-full items-center justify-center gap-3 rounded-lg bg-[#172B45] px-5 py-3.5 text-xs font-semibold tracking-wider text-white transition-all duration-300 hover:bg-[#A18B6B]"
            >
              <span>Konsultasi</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
