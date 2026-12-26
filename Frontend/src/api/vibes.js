import { request } from "./client";

export const generateIdea = async (body) => (await request("/user/vibes/generate", { method: "POST", body })).idea;
export const getMoodboard = async () => (await request("/user/vibes")).vibes;
export const saveVibe = async (body) => (await request("/user/vibes", { method: "POST", body })).vibe;
export const renameVibe = async (id, title) => (await request(`/user/vibes/${id}`, { method: "PUT", body: { title } })).vibe;
export const deleteVibe = (id) => request(`/user/vibes/${id}`, { method: "DELETE" });
