import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout, { RoleToggle, PasswordField } from "../components/auth/AuthLayout";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import { ADMIN, validateRegister } from "../utils/validators";
import { registerRequest } from "../services/auth";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState("user");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const isAdmin = role === "admin";

  const changeRole = (next) => {
    setRole(next);
    setFullName(next === "admin" ? ADMIN.name : "");
    setEmail(next === "admin" ? ADMIN.email : "");
    setPassword("");
    setConfirm("");
    setAgree(false);
    setError("");
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const name = isAdmin ? ADMIN.name : fullName.trim();
    const mail = isAdmin ? ADMIN.email : email.trim();

    const found = validateRegister({
      name,
      email: mail,
      password,
      confirmPassword: confirm,
      agree,
    });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      setLoading(true);
      await registerRequest({
        role,
        fullName: name,
        email: mail,
        password,
        confirmPassword: confirm,
      });
      navigate("/login", { state: { registered: true } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      heading={<>Plan it all.<br />Enjoy the day.</>}
      tagline="Guests, tasks, budgets and services in one calm place, for every event."
      title="Create your account"
      subtitle="Sign up to plan, organise and enjoy your events."
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <RoleToggle role={role} onChange={changeRole} />

        {error && <Alert type="error">{error}</Alert>}

        <Input
          label="Full name"
          type="text"
          value={isAdmin ? ADMIN.name : fullName}
          onChange={(e) => setFullName(e.target.value)}
          readOnly={isAdmin}
          error={errors.name}
          autoComplete="name"
        />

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
          autoComplete="new-password"
        />

        <PasswordField
          label="Confirm password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <Link to="/forgot-password" className="auth-forgot">Forgot password?</Link>

        <label className="terms-label">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <span>
            I agree to the <Link to="/terms">Terms &amp; Conditions</Link>
          </span>
        </label>
        {errors.agree && <p className="field-error">{errors.agree}</p>}

        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? "Creating account…" : "Sign up"}
        </button>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </AuthLayout>
  );
}