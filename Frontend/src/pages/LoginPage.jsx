import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout, { RoleToggle, PasswordField } from "../components/auth/AuthLayout";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import { ADMIN } from "../utils/validators";
import { loginRequest } from "../services/auth";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isAdmin = role === "admin";

  const changeRole = (next) => {
    setRole(next);
    setEmail(next === "admin" ? ADMIN.email : "");
    setPassword("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const loginEmail = isAdmin ? ADMIN.email : email.trim();
    if (!loginEmail || !password) {
      setError("Enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      await loginRequest({ role, email: loginEmail, password });
      navigate("/dashboard");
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
          autoComplete="email"
        />

        <PasswordField
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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
