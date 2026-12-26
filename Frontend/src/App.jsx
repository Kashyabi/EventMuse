import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import TermsPage from "./pages/TermsPage";
import EventsPage from "./pages/EventsPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import PlanningTipsPage from "./pages/PlanningTipsPage";
import GuestsPage from "./pages/GuestsPage";
import VibeGeneratorPage from "./pages/VibeGeneratorPage";
import CategoriesPage from "./pages/CategoriesPage";
import TemplatesPage from "./pages/TemplatesPage";
import ProfilePage from "./pages/ProfilePage";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/terms" element={<TermsPage />} />

      {/* Logged-in pages */}
      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<ProfilePage />} />
        <Route element={<RoleRoute roles={["user"]} />}>
          <Route path="/dashboard" element={<UserDashboardPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/guests" element={<GuestsPage />} />
          <Route path="/vibe" element={<VibeGeneratorPage />} />
        </Route>
        <Route element={<RoleRoute roles={["admin"]} />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/tips" element={<PlanningTipsPage />} />
          <Route path="/admin/templates" element={<TemplatesPage />} />
          <Route path="/admin/categories" element={<CategoriesPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
