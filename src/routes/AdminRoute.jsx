import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const admin = localStorage.getItem("adminUser");
  return admin ? children : <Navigate to="/admin/login" replace />;
}
