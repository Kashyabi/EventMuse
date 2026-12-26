const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(body) {
  const { name, email, password, confirmPassword } = body ?? {};
  const nameError = validateName(body);
  if (nameError) return nameError;
  if (typeof email !== "string" || !emailRegex.test(email.trim())) return "Please enter a valid email address";
  if (typeof password !== "string" || password.length < 8) return "Password must be at least 8 characters";
  if (password.length > 72) return "Password must be at most 72 characters";
  if (password !== confirmPassword) return "Passwords do not match";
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

function checkText(value, label, min, max) {
  if (typeof value !== "string" || value.trim().length < min) return `${label} must be at least ${min} characters`;
  if (value.trim().length > max) return `${label} must be at most ${max} characters`;
  return null;
}

export function validateName(body) {
  return checkText(body?.name, "Full name", 2, 100);
}

export const RSVP_STATUSES = ["Confirmed", "Invited", "Pending", "Declined"];

export function validateGuest(body) {
  const { name, email, group_name, rsvp, plus_one } = body ?? {};
  return (
    checkText(name, "Guest name", 2, 100) ||
    (typeof email === "string" && email.length <= 150 && emailRegex.test(email.trim()) ? null : "Please enter a valid email address") ||
    checkText(group_name, "Group", 2, 50) ||
    (RSVP_STATUSES.includes(rsvp) ? null : "Choose an RSVP status") ||
    (typeof plus_one === "boolean" ? null : "Plus one must be true or false")
  );
}

export function validateVibe(body) {
  const { event_type, budget, mood, setting, colours } = body ?? {};
  return (
    checkText(event_type, "Event type", 2, 50) ||
    checkText(budget, "Budget", 1, 20) ||
    checkText(mood, "Mood", 2, 30) ||
    checkText(setting, "Setting", 2, 50) ||
    checkText(colours, "Colours", 2, 100)
  );
}

export const validateTitle = (body) => checkText(body?.title, "Title", 2, 100);
export const validateCategory = (body) => checkText(body?.name, "Category name", 2, 50);

export function validateTemplate(body) {
  return (
    checkText(body?.name, "Template name", 2, 100) ||
    checkText(body?.occasion, "Occasion", 2, 50) ||
    checkText(body?.description, "Description", 5, 300)
  );
}
