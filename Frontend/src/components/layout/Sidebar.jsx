import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Icon from "../ui/Icon";
import Logo from "../ui/Logo";

// Items without "to" have no page yet.
const NAV = {
  user: [
    { label: "Dashboard", icon: "home", to: "/dashboard" },
    { label: "Events & Planner", icon: "events", to: "/events" },
    { label: "Guests & RSVP", icon: "guests" },
    { label: "Budget Planner", icon: "budget" },
    { label: "Schedule", icon: "schedule" },
    { label: "Vendors", icon: "vendors" },
    { label: "AI Vibe Generator", icon: "vibe" },
  ],
  admin: [
    { label: "Dashboard", icon: "grid", to: "/admin" },
    { label: "Planning Tips", icon: "tips", to: "/admin/tips" },
    { label: "Templates", icon: "templates" },
    { label: "Categories", icon: "categories" },
  ],
};

function initials(name = "") {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? words[0][0] + words[1][0] : (words[0] || "?").slice(0, 2);
  return letters.toUpperCase();
}

export default function Sidebar() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const items = NAV[user.role] ?? NAV.user;
  const name = isAdmin ? "Admin" : user.name;

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="logo">
          <Logo />
        </span>
        <span className={`role-tag ${isAdmin ? "role-tag--admin" : ""}`}>{isAdmin ? "Admin" : "Planner"}</span>
      </div>

      <nav className="sidebar-nav" aria-label="Main">
        {items.map((item) =>
          item.to ? (
            <NavLink
              key={item.label}
              to={item.to}
              end
              className={({ isActive }) => `sidebar-link ${isActive ? "is-active" : ""}`}
            >
              <Icon name={item.icon} />
              {item.label}
            </NavLink>
          ) : (
            <span key={item.label} className="sidebar-link is-soon" aria-disabled="true" title="Coming soon">
              <Icon name={item.icon} />
              {item.label}
            </span>
          )
        )}
      </nav>

      <div className="sidebar-foot">
        <button type="button" className="sidebar-logout" onClick={handleLogout}>
          Log out
        </button>
        <div className="sidebar-user">
          <span className={`avatar ${isAdmin ? "avatar--admin" : ""}`} aria-hidden="true">
            {initials(name)}
          </span>
          <span>
            <strong>{name}</strong>
            <small>{isAdmin ? "Platform Lead" : "Event Host"}</small>
          </span>
        </div>
      </div>
    </aside>
  );
}
