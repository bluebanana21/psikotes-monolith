import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "@/pages/auth/login";
import AdminLayout from "@/layout/AdminLayout";
import SuperAdminLayout from "@/layout/SuperAdminLayout";
import Dashboard from "@/pages/admin/dashboard";
import SuperDashboard from "@/pages/super-admin/Super-dashboard";
import SuperUser from "@/pages/super-admin/Super-user";
import Modul from "@/pages/super-admin/Modul";
import Survey from "@/pages/super-admin/Survey";
import SurveyDetail from "@/pages/super-admin/survey_detail";
import ProtectedRoute from "./ProtectedRoute";
import { AlertProvider } from "@/components/alert";
import GetImage from "@/pages/test/get-image";
import GetSurvey from "@/pages/test/getSurvey";
import { BreadcrumbProvider } from "@/context/breadcrumbContext";
import UserRegister from "@/pages/user/user_register";
import UserModul from "@/pages/user/user_modul";
import UserLayout from "@/layout/UserLayout";
import kostick from "@/pages/test/kostick";
import Kostick from "@/pages/test/kostick";
import User from "@/pages/test/getUsers";
import CIFT from "@/pages/test/getCIFT";
import Modul1 from "@/pages/user/modul1";
import Modul2 from "@/pages/user/modul2";
import ModulDeskripsi from "@/pages/user/modulDeskripsi";
import TableExport from "@/pages/test/tableForExport";

function AppRouter() {
  return (
    <AlertProvider>
      <BreadcrumbProvider>
        <Router>
          <Routes>
            {/* Login */}
            <Route path="/" element={<Login />} />
            <Route path="user_register" element={<UserRegister />} />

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
                path="modul"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <Modul />
                  </ProtectedRoute>
                }
              />
              <Route
                path="survey"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <Survey />
                  </ProtectedRoute>
                }
              />
              <Route
                path="survey/:id"
                element={
                  <ProtectedRoute allowedRoles={["super_admin"]}>
                    <SurveyDetail />
                  </ProtectedRoute>
                }
              />
            </Route>

            {/* User */}

            <Route
              path="user"
              element={
                <ProtectedRoute allowedRoles={["user", "super_admin", "admin"]}>
                  <UserLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/user/modul"
                element={
                  <ProtectedRoute allowedRoles={["user", "super_admin", "admin"]}>
                    <UserModul />
                  </ProtectedRoute>
                }
              />

              <Route path="/user/modul-deskripsi/:id"
                element={
                  <ProtectedRoute allowedRoles={["user", "super_admin", "admin"]}>
                    <ModulDeskripsi />
                  </ProtectedRoute>
                }
              />

              <Route path="/user/modul1"
                element={
                  <ProtectedRoute allowedRoles={["user", "super_admin", "admin"]}>
                    <Modul1 />
                  </ProtectedRoute>
                }
              />

              <Route path="/user/modul2"
                element={
                  <ProtectedRoute allowedRoles={["user", "super_admin", "admin"]}>
                    <Modul2 />
                  </ProtectedRoute>
                }
              />


            </Route>

            {/* Route buat testing */}
            <Route path="getImage" element={<GetImage />} />
            <Route path="getSurvey/:surveyId" element={<GetSurvey />} />
            <Route path="/user/register/:token?/:email?" element={<UserRegister />} />
            <Route path="/modul2" element={<Modul2 />} />
            <Route path="getKostick" element={<Kostick />} />
            <Route path="getUsers" element={<User />} />
            <Route path="getCIFT" element={<CIFT />} />
            <Route path="TableForExp" element={<TableExport />} />

          </Routes>
        </Router>
      </BreadcrumbProvider>
    </AlertProvider >
  );
}

export default AppRouter;
