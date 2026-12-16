import Sidebar from "./Sidebar";
import "../../styles/dashboard.css";

// Sidebar + page area shared by the user and admin pages.
export default function DashboardLayout({ title, subtitle, children }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main">
        <header className="page-head">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </header>
        {children}
      </main>
    </div>
  );
}
