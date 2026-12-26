import { request } from "./client";

export const getCategories = async () => (await request("/admin/categories")).categories;
export const createCategory = async (name) => (await request("/admin/categories", { method: "POST", body: { name } })).category;
export const updateCategory = async (id, name) => (await request(`/admin/categories/${id}`, { method: "PUT", body: { name } })).category;
export const deleteCategory = (id) => request(`/admin/categories/${id}`, { method: "DELETE" });
