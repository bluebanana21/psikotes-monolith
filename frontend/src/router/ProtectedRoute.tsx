import { Children } from "react";
import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactNode;
  allowedRoles: string[];
}

const ProtectedRoute = ({ children, allowedRoles }: Props) => {
  const role = localStorage.getItem("role");


  if (!role) {
    return <Navigate to="/" replace />
  }

  if (!role || !allowedRoles.includes(role)) {

    if (role === "admin") {
      return <Navigate to="/admin/dashboard" replace />
    }
    if (role === "super_admin") {
      return <Navigate to="/super-admin/super-dashboard" replace />
    }

  }

  return <>{children}</>
};

export default ProtectedRoute;
