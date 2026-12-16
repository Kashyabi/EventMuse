// Authentication requests to the EventMuse backend.
import { request } from "./api";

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
