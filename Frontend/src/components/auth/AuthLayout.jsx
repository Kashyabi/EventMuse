import AuthCard from "./AuthCard";
import PasswordInput from "../ui/PasswordInput";

export const PasswordField = PasswordInput;

export function RoleToggle({ role, onChange }) {
  return (
    <div className="tabs" role="tablist" aria-label="Account type">
      {["user", "admin"].map((r) => (
        <button
          key={r}
          type="button"
          role="tab"
          aria-selected={role === r}
          className={`tab ${role === r ? "is-active" : ""}`}
          onClick={() => onChange(r)}
        >
          {r === "user" ? "User" : "Admin"}
        </button>
      ))}
    </div>
  );
}

export default function AuthLayout({ heading, tagline, title, subtitle, children }) {
  return (
    <AuthCard headline={heading} subtext={tagline}>
      <div className="auth-form">
        <h2>{title}</h2>
        <p className="auth-sub">{subtitle}</p>
        {children}
      </div>
    </AuthCard>
  );
}
