import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { homePathFor } from "../utils/roles";


export default function RoleRoute({ roles }) {
  const { user } = useAuth();
  if (!user || !roles.includes(user.role)) {
    return <Navigate to={user ? homePathFor(user.role) : "/login"} replace />;
  }
  return <Outlet />;
}
