import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import UsersPage from "./pages/admin/UsersPage";
import History from "./components/HistoryPages.js";
import TreatmentsPage from "./pages/admin/AdminTreatmentsPage";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Order from "./pages/Order";
import PaymentPage from "./pages/PaymentPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";
import MotherDashboard from "./pages/mothers/MotherDashboard";

import NurseDashboard from "./pages/nurse/NurseDashboard";
import MotherDetails from "./pages/nurse/MotherDetails";
import MothersListPage from "./pages/nurse/MothersListPage"; // ← נוסף
import MotherTreatmentsPage from "./pages/nurse/MotherTreatmentsPage";
import BabyPage from "./pages/babies/BabyPage";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AddUserPage from "./pages/admin/AddUserPage";
import AdminRoomsPage from "./pages/admin/AdminRoomsPage";
import { AuthProvider, useAuth } from "./context/AuthContext";
import "./App.css";

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) return <div>טוען...</div>;

  return (
    <>
      <Navbar />
      <History />  
      <Routes>

        {/* 🌍 ציבורי */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/order" element={<Order />} />
        <Route path="/payment" element={<PaymentPage />} />

        {/* 👩 Mother */}
        <Route
          path="/mother/:id"
          element={
            user?.role === "mother"
              ? <MotherDashboard />
              : <Navigate to="/login" />
          }
        />

        {/* 👩‍⚕️ Nurse */}
        <Route
          path="/nurse"
          element={
            user?.role === "nurse"
              ? <NurseDashboard />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/nurse/mothers"
          element={
            user?.role === "nurse"
              ? <MothersListPage />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/nurse/mother/:id"
          element={
            user?.role === "nurse"
              ? <MotherDetails />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/nurse/mother/:id/baby/:babyId"
          element={
            user?.role === "nurse" || user?.role === "mother"
              ? <BabyPage />
              : <Navigate to="/login" />
          }
        />
        <Route
          path="/nurse/mother/:id/treatments"
          element={
            user?.role === "nurse"
              ? <MotherTreatmentsPage />
              : <Navigate to="/login" />
          }
        />

        {/* 🧑‍💼 Admin */}
        <Route
          path="/admin"
          element={
            user?.role === "admin"
              ? <AdminDashboard />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/admin/add-user"
          element={<AddUserPage />}
        />

        <Route
          path="/admin/users"
          element={
            user?.role === "admin"
              ? <UsersPage />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/admin/rooms"
          element={
            user?.role === "admin"
              ? <AdminRoomsPage />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/admin/treatments"
          element={
            user?.role === "admin"
              ? <TreatmentsPage />
              : <Navigate to="/login" />
          }
        />
<Route
  path="/admin/orders"
  element={
    user?.role === "admin"
      ? <AdminOrdersPage />
      : <Navigate to="/login" />
  }
/>
        {/* 🔁 fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

