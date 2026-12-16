import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { homePathFor } from "../utils/roles";

// Needs one of the given roles. A logged-in user with the wrong role is sent
// back to their own home page (a user cannot open /admin and vice versa).
export default function RoleRoute({ roles }) {
  const { user } = useAuth();
  if (!user || !roles.includes(user.role)) {
    return <Navigate to={user ? homePathFor(user.role) : "/login"} replace />;
  }
  return <Outlet />;
}
