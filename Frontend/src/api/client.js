// Shared fetch helper. The login session is an httpOnly cookie set by the server,
// so every request is sent with credentials: "include".
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export const API_URL_BASE = API_URL;

export async function request(path, { method = "GET", body } = {}) {
  const isForm = body instanceof FormData; // the browser sets the header for files
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      credentials: "include",
      headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
      body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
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
