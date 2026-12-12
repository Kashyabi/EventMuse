// Talks to the EventMuse backend. The login session is an httpOnly cookie set by the
// server, so every request is sent with credentials: "include".
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

async function request(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      credentials: "include",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Cannot reach the server. Please check that the backend is running.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || "Something went wrong. Please try again.");
    error.status = res.status;
    throw error;
  }
  return data;
}

export async function registerRequest({ role, fullName, email, password, confirmPassword }) {
  const data = await request("/auth/register", {
    method: "POST",
    body: { role, name: fullName, email, password, confirmPassword },
  });
  return data.user;
}

export async function loginRequest({ role, email, password }) {
  const data = await request("/auth/login", {
    method: "POST",
    body: { role, email, password },
  });
  return data.user;
}

export async function logoutRequest() {
  await request("/auth/logout", { method: "POST" });
}

export async function getMe() {
  const data = await request("/auth/me");
  return data.user;
}

export async function getAdminStats() {
  return request("/admin/dashboard");
}
