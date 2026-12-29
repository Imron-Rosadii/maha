import {
  LayoutDashboard,
  Package,
  Tags,
  Settings,
  Store,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";

import { signOut } from "../../features/auth/services/authService";

const menuItems = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Produk",
    path: "/admin/products",
    icon: Package,
  },
  {
    label: "Kategori",
    path: "/admin/categories",
    icon: Tags,
  },
  {
    label: "Pengaturan Toko",
    path: "/admin/settings",
    icon: Settings,
  },
];

function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const navigate = useNavigate();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await signOut();
      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("Gagal logout:", error);
      setLogoutError("Gagal keluar. Silakan coba kembali.");
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] md:flex">
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Tutup sidebar"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform md:static md:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-gray-200 px-6">
          <Link
            to="/admin"
            className="flex items-center gap-3 text-xl font-bold text-[#172B45]"
          >
            <Store size={25} />
            MAHA
          </Link>

          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setIsSidebarOpen(false)}
            className="text-gray-500 md:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-6 py-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Menu Utama
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/admin"}
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-[#172B45] text-white"
                        : "text-gray-600 hover:bg-[#F8F7F4] hover:text-[#172B45]"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-gray-200 p-6">
          {logoutError && (
            <p role="alert" className="mb-3 text-xs text-red-600">
              {logoutError}
            </p>
          )}

          <button
            type="button"
            onClick={() => void handleLogout()}
            disabled={isLoggingOut}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut size={19} />
            {isLoggingOut ? "Sedang keluar..." : "Keluar"}
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Buka menu"
              onClick={() => setIsSidebarOpen(true)}
              className="text-[#172B45] md:hidden"
            >
              <Menu size={24} />
            </button>

            <div>
              <p className="font-semibold text-[#172B45]">
                Panel Administrator
              </p>
              <p className="text-xs text-gray-500">Kelola toko MAHA</p>
            </div>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#172B45] text-sm font-bold text-white">
            A
          </div>
        </header>

        <main className="p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
