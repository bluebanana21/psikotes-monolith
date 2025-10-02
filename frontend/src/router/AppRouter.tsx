import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import authorizeRole from "../../../backend/src/middleware/role.middleware";
import authenticateToken from "../../../backend/src/middleware/token.middleware";
import Login from "@/pages/auth/login";
import AdminLayout from "@/layout/AdminLayout";
import SuperAdminLayout from "@/layout/SuperAdminLayout";
import Dashboard from "@/pages/admin/dashboard";
import SuperDashboard from "@/pages/super-admin/Super-dashboard";
import SuperUser from "@/pages/super-admin/Super-user";
import ProtectedRoute from "./ProtectedRoute";

function AppRouter() {
  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="dashboard"
            element={
              <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Super Admin */}
        <Route
          path="/super-admin"
          element={
            <ProtectedRoute allowedRoles={["super_admin"]}>
              <SuperAdminLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="super-dashboard"
            element={
              <ProtectedRoute allowedRoles={["super_admin"]}>
                <SuperDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="super-user"
            element={
              <ProtectedRoute allowedRoles={["super_admin"]}>
                <SuperUser />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRouter;
