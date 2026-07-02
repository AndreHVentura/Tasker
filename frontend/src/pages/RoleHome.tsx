import { Navigate } from "react-router-dom";
import Dashboard from "@/pages/Dashboard/Dashboard";
import { useAuth } from "@/hooks/useAuth";

export default function RoleHome() {
  const { user } = useAuth();

  if (user?.role === "TECHNICIAN") {
    return <Navigate to="/technician" replace />;
  }

  if (user?.role === "DEVELOPER" || user?.role === "OWNER") {
    return <Navigate to="/development" replace />;
  }

  if (user?.role === "MANAGER") {
    return <Navigate to="/manager" replace />;
  }

  return <Dashboard />;
}
