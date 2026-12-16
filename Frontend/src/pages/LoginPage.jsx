import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout, { RoleToggle, PasswordField } from "../components/auth/AuthLayout";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import { ADMIN, validateLogin } from "../utils/validators";
import { useAuth } from "../hooks/useAuth";
import { homePathFor } from "../utils/roles";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const location = useLocation();
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const isAdmin = role === "admin";

  const changeRole = (next) => {
    setRole(next);
    setEmail(next === "admin" ? ADMIN.email : "");
    setPassword("");
    setError("");
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const loginEmail = isAdmin ? ADMIN.email : email.trim();
    const found = validateLogin({ email: loginEmail, password });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      setLoading(true);
      const user = await login({ role, email: loginEmail, password });
      navigate(homePathFor(user.role), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      heading={<>Welcome<br />back.</>}
      tagline="Pick up where you left off. Your events are waiting."
      title="Welcome back"
      subtitle="Log in to continue planning your events."
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <RoleToggle role={role} onChange={changeRole} />

        {location.state?.registered && !error && (
          <Alert type="success">Account created. Log in to continue.</Alert>
        )}
        {error && <Alert type="error">{error}</Alert>}

        <Input
          label="Email"
          type="email"
          value={isAdmin ? ADMIN.email : email}
          onChange={(e) => setEmail(e.target.value)}
          readOnly={isAdmin}
          error={errors.email}
          autoComplete="email"
        />

        <PasswordField
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="current-password"
        />

        <Link to="/forgot-password" className="auth-forgot">Forgot password?</Link>

        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? "Logging in…" : "Log in"}
        </button>

        <p className="auth-switch">
          New to EventMuse? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
