// 📁 src/routes/AppRoutes.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReservationPage from "@/features/reservations/page";
import OrderPage from "@/features/orders/page";
import MenuPage from "@/features/menu/page";
import OrderManagementPage from "@/features/orders/pages/OrderManagementPage";
import PaymentPage from "@/features/payments/services/pages/PaymentPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import MainLayout from "@/components/layouts/main-layout";
import HomePage from "@/features/home/HomePage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 🔒 Public Route */}
        <Route path="/login" element={<LoginPage />} />

        {/* 🧭 Protected Layout Route */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/dat-ban" element={<ReservationPage />} />
          <Route path="/tao-don-hang" element={<OrderPage />} />
          <Route path="/quan-ly-don-hang" element={<OrderManagementPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/thanh-toan" element={<PaymentPage />} />
          <Route path="*" element={<h1>404 - Không tìm thấy</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
