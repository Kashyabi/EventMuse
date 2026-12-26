// Admin-only requests: dashboard stats and planning tips CRUD.
import { request } from "./client";

export function getAdminStats() {
  return request("/admin/dashboard");
}

export async function getTips() {
  const data = await request("/admin/tips");
  return data.tips;
}

export async function createTip({ title, tip }) {
  const data = await request("/admin/tips", { method: "POST", body: { title, tip } });
  return data.tip;
}

export async function updateTip(id, { title, tip }) {
  const data = await request(`/admin/tips/${id}`, { method: "PUT", body: { title, tip } });
  return data.tip;
}

export async function deleteTip(id) {
  await request(`/admin/tips/${id}`, { method: "DELETE" });
}
