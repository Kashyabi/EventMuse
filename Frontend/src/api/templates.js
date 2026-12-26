import { API_URL_BASE, request } from "./client";

export const getTemplates = async () => (await request("/admin/templates")).templates;
export const createTemplate = async (body) => (await request("/admin/templates", { method: "POST", body })).template;
export const updateTemplate = async (id, body) => (await request(`/admin/templates/${id}`, { method: "PUT", body })).template;
export const deleteTemplate = (id) => request(`/admin/templates/${id}`, { method: "DELETE" });
export async function uploadPdf(id, file) {
  const form = new FormData();
  form.append("file", file);
  return (await request(`/admin/templates/${id}/pdf`, { method: "PUT", body: form })).template;
}
export const removePdf = async (id) => (await request(`/admin/templates/${id}/pdf`, { method: "DELETE" })).template;
export const pdfUrl = (id) => `${API_URL_BASE}/admin/templates/${id}/pdf`;
