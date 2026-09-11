import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/auth/login";
import AdminLayout from "../layout/AdminLayout";
import SuperAdminLayout from "../layout/SuperAdminLayout";
import SuperDashboard from "../pages/super-admin/Super-dashboard";
import SuperUser from "../pages/super-admin/Super-user";
import SuperClient from "../pages/super-admin/super-client";
import PositionDetail from "../pages/super-admin/position-detail";
import SuperQuestion from "../pages/super-admin/super-questions";
import SuperPosition from "../pages/super-admin/super-position";
import Survey from "../pages/super-admin/Report";
import SurveyDetail from "../pages/super-admin/report-detail";
import QuestionDetail from "../pages/super-admin/question-detail";
import ProtectedRoute from "./ProtectedRoute";
import { AlertProvider } from "../components/alert";
import TakeQuizPage from "../pages/user/quiz/pages/TakeQuizPage";
import { BreadcrumbProvider } from "../context/breadcrumbContext";
import UserRegister from "../pages/user/quiz/pages/user_register";
import UserModul from "../pages/user/quiz/pages/user_modul";
import UserLayout from "../layout/UserLayout";
import ModulDeskripsi from "../pages/user/quiz/pages/modulDeskripsi";
import TableExport from "../pages/test/tableForExport";
import { QuizProvider } from "../pages/user/quiz/context/QuizProvider";
import UploadExcelPage from "../pages/test/uploadExcelPage";
import { ModalProvider } from "../components/modal/Modal_alert";
import ForgotPassword from "../pages/auth/forgot-password";
import Profile from "../components/ProfileView";
import ProfileEdit from "../components/ProfileEdit";
import SuperQuiz from "../pages/super-admin/super-quiz";
import ModulDetail from "../pages/super-admin/quiz-detail";
import Page404 from "../pages/404/Page404";
import WebcamCapture from "../pages/test/WebcamCapture";
import Board from "../pages/test/tictactoe";
import AddQuiz from "../pages/test/addQuiz";
import ViewAltQuiz from "../pages/test/altViewQuiz";
import { AltQuizProvider } from "../pages/test/altQuizProvider";
import TestTable from "../pages/test/testTable";
import QuizList from "../pages/test/quizList";
import TestUserModul from "../pages/test/testUserModul";

function AppRouter() {
  return (
    <AlertProvider>
      <ModalProvider>
        <BreadcrumbProvider>
          <Router>
            <Routes>
              {/* Login */}
              <Route path="/" element={<Login />} />
              <Route path="user_register" element={<UserRegister />} />
              <Route path="forgot_password" element={<ForgotPassword />} />

              {/* Admin */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              />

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
                  path="super-client"
                  element={
                    <ProtectedRoute allowedRoles={["super_admin"]}>
                      <SuperClient />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="super-quiz/:modulId/quizInstructions/:quizId"
                  element={
                    <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
                      <SuperQuestion />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="super-quiz/:modulId/quizInstructions/:quizId/question/:questionId"
                  element={
                    <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
                      <QuestionDetail />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="super-quiz"
                  element={
                    <ProtectedRoute allowedRoles={["super_admin", "admin"]}>
                      <SuperQuiz />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="super-quiz/:modulId"
                  element={
                    <ProtectedRoute allowedRoles={["super_admin", "admin"]}>
                      <ModulDetail />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="profile/:userId"
                  element={
                    <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
                      <Profile />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="profileEdit/:userId"
                  element={
                    <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
                      <ProfileEdit />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="super-position"
                  element={
                    <ProtectedRoute allowedRoles={["super_admin"]}>
                      <SuperPosition />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="position-detail/:positionId"
                  element={
                    <ProtectedRoute allowedRoles={["super_admin"]}>
                      <PositionDetail />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="report"
                  element={
                    <ProtectedRoute allowedRoles={["super_admin"]}>
                      <Survey />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="report/:id"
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
                  <ProtectedRoute
                    allowedRoles={["user", "super_admin", "admin"]}
                  >
                    <UserLayout />
                  </ProtectedRoute>
                }
              >
                <Route
                  path="/user/modul"
                  element={
                    <ProtectedRoute
                      allowedRoles={["user", "super_admin", "admin"]}
                    >
                      <UserModul />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/user/modul-deskripsi/:id"
                  element={
                    <ProtectedRoute
                      allowedRoles={["user", "super_admin", "admin"]}
                    >
                      <ModulDeskripsi />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/user/quiz"
                  element={
                    <ProtectedRoute
                      allowedRoles={["user", "super_admin", "admin"]}
                    >
                      <UserModul />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/user/quiz-deskripsi/:id"
                  element={
                    <ProtectedRoute
                      allowedRoles={["user", "super_admin", "admin"]}
                    >
                      <ModulDeskripsi />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/user/modul"
                  element={
                    <ProtectedRoute
                      allowedRoles={["user", "super_admin", "admin"]}
                    >
                      <UserModul />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/user/modul-deskripsi/:id"
                  element={
                    <ProtectedRoute
                      allowedRoles={["user", "super_admin", "admin"]}
                    >
                      <ModulDeskripsi />
                    </ProtectedRoute>
                  }
                />
              </Route>

              <Route
                path="Quiz/:quizId"
                element={
                  // <ProtectedRoute
                  //   allowedRoles={["user", "super_admin", "admin"]}
                  // >
                  <QuizProvider>
                    <TakeQuizPage />
                  </QuizProvider>
                  // </ProtectedRoute>
                }
              />

              <Route
                path="alt-quiz/:quizId"
                element={
                  <AltQuizProvider>
                    <TakeQuizPage />
                  </AltQuizProvider>
                }
              />

              {/* Route buat testing */}
              <Route
                path="/user/register/:token?/:email?/:role?"
                element={<UserRegister />}
              />

              <Route path="/404" element={<Page404 />} />

              {/* <Route path="/modul2" element={<Modul2 />} /> */}

              <Route path="/TableForExp/:userId" element={<TableExport />} />
              <Route path="/TestTable/" element={<TestTable />} />

              <Route path="/uploadExcel" element={<UploadExcelPage />} />
              {/* <Route path="/super-admin/profile/:userId" element={<Profile />} /> */}
              <Route
                path="/super-admin/profile/:userId"
                element={<Profile />}
              />

              <Route path="/quiz-list" element={<QuizList />} />

              <Route path="/test-user-modul" element={<TestUserModul />} />

              <Route path="/camera-verif" element={<WebcamCapture />} />
              <Route path="/tictactoe-test" element={<Board />} />
              <Route path="/add-quiz" element={<AddQuiz />} />
            </Routes>
          </Router>
        </BreadcrumbProvider>
      </ModalProvider>
    </AlertProvider>
  );
}

export default AppRouter;
