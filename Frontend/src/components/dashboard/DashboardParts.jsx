import { Link } from "react-router-dom";
import Icon from "../ui/Icon";

const format = (date) =>
  `${date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · ${date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;

export function DashHeader({ title, subtitle }) {
  const loginAt = localStorage.getItem("eventmuse_login_at");
  return (
    <header className="dash-top">
      <div className="page-head">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {loginAt && (
        <span className="login-time">
          <Icon name="clock" size={14} />
          Logged in: {format(new Date(loginAt))}
        </span>
      )}
    </header>
  );
}

export function StatCard({ label, value, note, tone, noteTone = "muted" }) {
  return (
    <article className={`metric metric--${tone}`}>
      <h2>{label}</h2>
      <div>
        <strong>{value}</strong>
        {note && <span className={`note note--${noteTone}`}>{note}</span>}
      </div>
    </article>
  );
}

export function Block({ title, aside, children }) {
  return (
    <section className="block">
      <div className="block-head">
        <h2>{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

// A quick action without "to" has no page yet.
export function Action({ to, icon, label, primary }) {
  const className = `action ${primary ? "action--primary" : ""}`;
  const content = (
    <>
      <span>
        {icon && <Icon name={icon} />}
        {label}
      </span>
      {!primary && <span aria-hidden="true">→</span>}
    </>
  );
  if (to) return <Link to={to} className={className}>{content}</Link>;
  return (
    <span className={className} aria-disabled="true" title="Coming soon">
      {content}
    </span>
  );
}
