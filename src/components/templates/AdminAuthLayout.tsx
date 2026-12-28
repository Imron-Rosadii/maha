import type { ReactNode } from "react";
import { Outlet } from "react-router-dom";

import { AuthProvider } from "../../features/auth/context/AuthContext";

function AdminAuthLayout({ children }: { children?: ReactNode }) {
  return <AuthProvider>{children ?? <Outlet />}</AuthProvider>;
}

export default AdminAuthLayout;
