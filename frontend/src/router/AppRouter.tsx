import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "@/pages/auth/login";
import AdminLayout from "@/layout/AdminLayout";
import SuperAdminLayout from "@/layout/SuperAdminLayout";
import Dashboard from "@/pages/admin/dashboard";
import SuperDashboard from "@/pages/super-admin/Super-dashboard";
import SuperUser from "@/pages/super-admin/Super-user";
import Modul from "@/pages/super-admin/Modul";
import ProtectedRoute from "./ProtectedRoute";
import { AlertProvider } from "@/components/alert";
import GetImage from "@/pages/test/get-image";
import Survey from "@/pages/test/getSurvey";

function AppRouter() {
  return (
    <AlertProvider>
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
            <Route
              path="Modul"
              element={
                <ProtectedRoute allowedRoles={["super_admin"]}>
                  <Modul />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Route buat testing */}
          <Route
            path="getImage"
            element={
              <GetImage />
            }
          />
          <Route
            path="getSurvey/:surveyId"
            element={
              <Survey />
            }
          />
        </Routes>
      </Router>
    </AlertProvider>
  );
}

export default AppRouter;
