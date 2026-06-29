import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function DashboardRedirect() {
  const { user, loading } = useAuth();

  console.log("DASHBOARD REDIRECT");
  console.log("LOADING:", loading);
  console.log("USER:", user);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  if (user.role === "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  if (user.role === "employee") {
    return <Navigate to="/dashboard/me" replace />;
  }

  return <Navigate to="/signin" replace />;
}