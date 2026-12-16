import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

// Only the pages that exist are links. The rest are shown greyed out, as in the design.
const NAV = {
  user: [
    { label: "Events & Plan B", to: "/events" },
    { label: "Guests & RSVP" },
    { label: "Budget" },
    { label: "Vendors" },
    { label: "Schedule & Readiness" },
    { label: "Vibe generator" },
  ],
  admin: [
    { label: "Dashboard & Tips", to: "/admin" },
    { label: "Templates" },
    { label: "Categories" },
  ],
};

const ROLE_TAG = { user: "Event planner", admin: "Admin" };
const ROLE_LABEL = { user: "Planner", admin: "Admin" };

function initials(name = "") {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? words[0][0] + words[1][0] : (words[0] || "?").slice(0, 2);
  return letters.toUpperCase();
}

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const items = NAV[user.role] ?? NAV.user;

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="logo">
          <span className="logo-mark" aria-hidden="true">✦</span>
          <span className="logo-text">Event<span className="logo-muse">Muse</span></span>
        </span>
        <span className="role-tag">{ROLE_TAG[user.role]}</span>
      </div>

      <nav className="sidebar-nav" aria-label="Main">
        {items.map((item) =>
          item.to ? (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) => `sidebar-link ${isActive ? "is-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ) : (
            <span key={item.label} className="sidebar-link is-soon" aria-disabled="true">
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
          <span className="avatar" aria-hidden="true">{initials(user.name)}</span>
          <span>
            <strong>{user.name}</strong>
            <small>{ROLE_LABEL[user.role]}</small>
          </span>
        </div>
      </div>
    </aside>
  );
}
