import { request } from "./client";

export const getGuests = async () => (await request("/user/guests")).guests;
export const createGuest = async (body) => (await request("/user/guests", { method: "POST", body })).guest;
export const updateGuest = async (id, body) => (await request(`/user/guests/${id}`, { method: "PUT", body })).guest;
export const deleteGuest = (id) => request(`/user/guests/${id}`, { method: "DELETE" });
