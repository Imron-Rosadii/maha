import { lazy, Suspense } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import FloatingWhatsApp from "./components/organisms/FloatingWhatsApp";

// Lazy-loaded public pages
const HomePage = lazy(() => import("./pages/public/HomePage"));
const CollectionsPage = lazy(
  () => import("./pages/public/CollectionsPage"),
);
const ProductDetailPage = lazy(
  () => import("./pages/public/ProductDetailPage"),
);
const AboutPage = lazy(() => import("./pages/public/AboutPage"));

// Lazy-loaded admin components
const AdminAuthLayout = lazy(
  () => import("./components/templates/AdminAuthLayout"),
);
const AdminLayout = lazy(() => import("./components/templates/AdminLayout"));
const ProtectedRoute = lazy(
  () => import("./components/templates/ProtectedRoute"),
);

// Lazy-loaded admin pages
const AdminDashboardPage = lazy(
  () => import("./pages/admin/AdminDashboardPage"),
);
const AdminProductsPage = lazy(() => import("./pages/admin/AdminProductsPage"));
const AdminCategoriesPage = lazy(
  () => import("./pages/admin/AdminCategoriesPage"),
);
const AddCategoryPage = lazy(
  () => import("./pages/admin/AddCategoryPage"),
);
const EditCategoryPage = lazy(
  () => import("./pages/admin/EditCategoryPage"),
);
const AdminLoginPage = lazy(() => import("./pages/admin/AdminLoginPage"));
const AddProductPage = lazy(() => import("./pages/admin/AddProductPage"));
const EditProductPage = lazy(() => import("./pages/admin/EditProductPage"));

function PublicLayout() {
  return (
    <>
      <Outlet />
      <FloatingWhatsApp />
    </>
  );
}

function App() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F8F7F4]">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#EAE7E1] border-t-[#A18B6B]" />
        </div>
      }
    >
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/koleksi" element={<CollectionsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
        </Route>

        {/* Admin Routes - Auth Provider */}
        <Route element={<AdminAuthLayout />}>
          <Route path="/admin/login" element={<AdminLoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboardPage />} />
              <Route path="products" element={<AdminProductsPage />} />
              <Route path="categories" element={<AdminCategoriesPage />} />
              <Route path="categories/new" element={<AddCategoryPage />} />
              <Route path="categories/:id/edit" element={<EditCategoryPage />} />
              <Route path="products/new" element={<AddProductPage />} />
              <Route path="products/:id/edit" element={<EditProductPage />} />
            </Route>
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
