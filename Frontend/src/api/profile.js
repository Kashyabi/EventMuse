import { API_URL_BASE, request } from "./client";

export const uploadUrl = (path) => `${API_URL_BASE.replace(/\/api\/?$/, "")}/uploads/${path}`;

export function uploadAvatar(file) {
  const form = new FormData();
  form.append("avatar", file);
  return request("/profile/avatar", { method: "PUT", body: form });
}
export const removeAvatar = () => request("/profile/avatar", { method: "DELETE" });
export const updateProfile = (name) => request("/profile", { method: "PUT", body: { name } });
