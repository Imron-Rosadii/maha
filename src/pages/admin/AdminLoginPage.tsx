import { Navigate, Link } from "react-router-dom";
import { ShieldCheck, ArrowLeft } from "lucide-react";

import LoginForm from "../../features/auth/components/LoginForm";
import { useAuth } from "../../features/auth/hooks/useAuth";

function AdminLoginPage() {
  const { user, isAdmin, isLoading } = useAuth();

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F7F4]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#E8E2D8] border-t-[#172B45]" />
      </main>
    );
  }

  if (user && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  if (user && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F7F4] px-4 py-10">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#6B7280] transition hover:text-[#172B45]"
        >
          <ArrowLeft size={16} />
          Kembali ke Beranda
        </Link>

        <div className="rounded-2xl border border-[#EAE5DC] bg-white p-8 shadow-sm sm:p-10">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#172B45] text-[#D6C3A5]">
              <ShieldCheck size={28} />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#172B45]">
              KokoStore
            </h1>

            <p className="mt-2 text-sm text-[#A18B6B]">Administrator Panel</p>

            <p className="mt-5 text-sm leading-relaxed text-[#6B7280]">
              Masuk untuk mengelola produk dan pengaturan toko KokoStore.
            </p>
          </div>

          <LoginForm />

          <div className="mt-8 border-t border-[#F0EDE7] pt-5 text-center">
            <p className="text-xs text-[#9CA3AF]">KokoStore Admin Panel</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default AdminLoginPage;
