import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import HomePage from "./pages/public/HomePage";
import ProductDetailPage from "./pages/public/ProductDetailPage";
import AboutPage from "./pages/public/AboutPage";

import FloatingWhatsApp from "./components/organisms/FloatingWhatsApp";

import AdminLayout from "./components/templates/AdminLayout";
import ProtectedRoute from "./components/templates/ProtectedRoute";

import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AddProductPage from "./pages/admin/AddProductPage";
import EditProductPage from "./pages/admin/EditProductPage";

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
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
      </Route>

      {/* Admin Login */}
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Protected Admin Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="products/new" element={<AddProductPage />} />
          <Route path="products/:id/edit" element={<EditProductPage />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
