// Authentication requests to the EventMuse backend.
import { request } from "./client";

export async function registerRequest({ fullName, email, password, confirmPassword }) {
  const data = await request("/auth/register", {
    method: "POST",
    body: { name: fullName, email, password, confirmPassword },
  });
  return data.user;
}

export async function loginRequest({ email, password }) {
  const data = await request("/auth/login", {
    method: "POST",
    body: { email, password },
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
