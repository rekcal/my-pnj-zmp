/**
 * MyPNJ — Zalo Mini App Entry Point
 * Bootstraps React app with all providers and router
 */

import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProfileProvider } from "@/contexts/ProfileContext";
import { Layout } from "@/components/layout";
import { BottomNavigation } from "@/components/home/bottom-navigation";
import { ProtectedRoute } from "@/components/ProtectedRoute";

// Pages
import HomePage from "@/pages/index";
import AccountPage from "@/pages/account";
import AccountEditPage from "@/pages/account-edit";
import OrdersPage from "@/pages/orders";
import OrderDetailPage from "@/pages/order-detail";
import DiscountsPage from "@/pages/discounts";
import VouchersPage from "@/pages/vouchers";
import BenefitsPage from "@/pages/benefits";
import GuaranteePage from "@/pages/guarantee";
import GuaranteeDetailPage from "@/pages/guarantee-detail";

// Styles
import "@/css/tailwind.css";
import "@/css/app.scss";

// ============================================================
// App Component
// ============================================================

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProfileProvider>
          <Layout>
            <ProtectedRoute>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="/account-edit" element={<AccountEditPage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/order-detail" element={<OrderDetailPage />} />
                <Route path="/discounts" element={<DiscountsPage />} />
                <Route path="/vouchers" element={<VouchersPage />} />
                <Route path="/benefits" element={<BenefitsPage />} />
                <Route path="/guarantee" element={<GuaranteePage />} />
                <Route path="/guarantee-detail" element={<GuaranteeDetailPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </ProtectedRoute>
            <BottomNavigation />
          </Layout>
        </ProfileProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

// ============================================================
// Mount
// ============================================================

const container = document.getElementById("app");
if (!container) throw new Error("Root element #app not found");
createRoot(container).render(<App />);
