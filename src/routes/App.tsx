import React, { useEffect, useMemo } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ConfigProvider, theme } from "antd";
import { load_auth } from "../lib/storage";
import { set_auth_token } from "../lib/api";

import Login from "../ui/shared/Login";
import AdminLayout from "../ui/admin/AdminLayout";
import AdminDashboard from "../ui/admin/pages/Dashboard";
import AdminProducts from "../ui/admin/pages/Products";
import AdminCategories from "../ui/admin/pages/Categories";
import AdminOrders from "../ui/admin/pages/Orders";

function RequireAdmin({ children }: { children: React.ReactNode }) {
  const auth = load_auth();
  if (!auth) return <Navigate to="/login" replace />;
  if (auth.user.role !== "admin") return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  useEffect(() => {
    const auth = load_auth();
    set_auth_token(auth?.token || null);
  }, []);

  const ant_theme = useMemo(() => ({
    algorithm: theme.darkAlgorithm,
    token: {
      colorPrimary: "#7C5CFF",
      borderRadius: 14,
      colorBgBase: "#070A12",
      colorBgContainer: "rgba(255,255,255,.06)",
      colorText: "rgba(255,255,255,.92)",
      colorTextSecondary: "rgba(255,255,255,.65)",
      colorBorder: "rgba(255,255,255,.14)"
    }
  }), []);

  return (
    <ConfigProvider theme={ant_theme}>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ConfigProvider>
  );
}
