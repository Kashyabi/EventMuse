// Temporary stand-in for a real backend: accounts live in this browser's localStorage.
// Replace the two functions below with real API calls when the backend exists.
import { ADMIN } from "../utils/validators";

const USERS_KEY = "eventmuse_users";
const SESSION_KEY = "eventmuse_session";

const readUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
};

const hash = async (text) => {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
};

export async function registerRequest({ role, fullName, email, password }) {
  if (role === "admin" && email.toLowerCase() !== ADMIN.email) {
    throw new Error("Invalid admin account.");
  }
  const users = readUsers();
  if (users.some((u) => u.role === role && u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("An account with this email already exists.");
  }
  users.push({ role, fullName, email, passwordHash: await hash(email.toLowerCase() + password) });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { role, fullName, email };
}

export async function loginRequest({ role, email, password }) {
  const passwordHash = await hash(email.toLowerCase() + password);
  const user = readUsers().find(
    (u) => u.role === role && u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === passwordHash
  );
  if (!user) throw new Error("Incorrect email or password.");
  const session = { role: user.role, fullName: user.fullName, email: user.email };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}
