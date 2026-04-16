import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

// Layouts
import DashboardLayout from "./components/layout/DashboardLayout";
import UserDashboardLayout from './pages/UserDashboardLayout';

// Pages
import Dashboard from "./pages/Dashboard";
import Logs from "./pages/Logs";
import DataBrowser from "./pages/DataBrowser";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import AdminUsers from "./pages/AdminUsers";
import Api from "./pages/Api";
import Docs from './pages/Docs';
import Pricing from './pages/Pricing'

interface ProtectedRouteProps {
  isAllowed: boolean;
  redirectPath?: string;
  children?: React.ReactNode;
}
const ProtectedRoute = ({ 
  isAllowed, 
  redirectPath = "/signin" 
}: ProtectedRouteProps) => {
  if (!isAllowed) {
    return <Navigate to={redirectPath} replace />;
  }
  return <Outlet />;
};
export default function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role")?.toLowerCase();
  const isAuthenticated = !!token;

  return (
    <BrowserRouter>
      <Routes>
        {/* ROOT REDIRECT */}
        <Route
          path="/"
          element={
            !isAuthenticated ? (
              <Navigate to="/signin" />
            ) : role === "admin" ? (
              <Navigate to="/admin/dashboard" />
            ) : (
              <Navigate to="/user/dashboard" />
            )
          }
        />

        {/* PUBLIC ROUTES */}
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/docs" element={<Docs />} />

        {/* 👑 ADMIN ROUTES */}
        <Route 
          element={
            <ProtectedRoute isAllowed={isAuthenticated && role === "admin"} />
          }
        >
          <Route path="/admin" element={<DashboardLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="logs" element={<Logs />} />
            <Route path="data" element={<DataBrowser />} />
            <Route path="keys" element={<Api />} />

          </Route>
        </Route>

        {/* 👤 USER ROUTES */}
        <Route 
          element={
            <ProtectedRoute isAllowed={isAuthenticated && role !== "admin"} />
          }
        >
          <Route path="/user" element={<UserDashboardLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="logs" element={<Logs />} />
            <Route path="data" element={<DataBrowser />} />
            <Route path="keys" element={<Api />} />
            <Route path="Pricing" element={<Pricing />} />

          </Route>
        </Route>

        {/* 404 NOT FOUND (Optional) */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}