const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(body) {
  const { name, email, password, confirmPassword, role } = body ?? {};
  if (!name || name.trim().length < 2) return "Full name must be at least 2 characters";
  if (!email || !emailRegex.test(email.trim())) return "Please enter a valid email address";
  if (!password || password.length < 8) return "Password must be at least 8 characters";
  if (password.length > 72) return "Password must be at most 72 characters";
  if (password !== confirmPassword) return "Passwords do not match";
  if (role && !["user", "admin"].includes(role)) return "Role must be user or admin";
  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (!email || !emailRegex.test(email.trim())) return "Please enter a valid email address";
  if (!password) return "Password is required";
  return null;
}

export function validateTip(body) {
  const { title, tip } = body ?? {};
  if (typeof title !== "string" || title.trim().length < 2) return "Title must be at least 2 characters";
  if (title.trim().length > 100) return "Title must be at most 100 characters";
  if (typeof tip !== "string" || tip.trim().length < 5) return "Tip must be at least 5 characters";
  if (tip.trim().length > 500) return "Tip must be at most 500 characters";
  return null;
}
