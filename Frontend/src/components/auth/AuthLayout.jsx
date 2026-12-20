import AuthCard from "./AuthCard";
import PasswordInput from "../ui/PasswordInput";

export const PasswordField = PasswordInput;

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
