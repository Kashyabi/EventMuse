import { AppError } from "../utils/AppError.js";
import { parseId } from "../utils/parseId.js";
import { validateGuest } from "../utils/validator.js";
import * as Guest from "../models/guestModel.js";

function readGuest(body) {
  const error = validateGuest(body);
  if (error) throw new AppError(error, 400);
  return {
    name: body.name.trim(),
    email: body.email.trim().toLowerCase(),
    group_name: body.group_name.trim(),
    rsvp: body.rsvp,
    plus_one: body.plus_one,
  };
}

export async function listGuests(req, res) {
  res.json({ guests: await Guest.findGuests(req.user.id) });
}

export async function addGuest(req, res) {
  const guest = await Guest.createGuest(req.user.id, readGuest(req.body));
  res.status(201).json({ message: "Guest added", guest });
}

export async function editGuest(req, res) {
  const id = parseId(req.params.id, "guest");
  const guest = await Guest.updateGuest(id, req.user.id, readGuest(req.body));
  if (!guest) throw new AppError("Guest not found", 404);
  res.json({ message: "Guest updated", guest });
}

export async function removeGuest(req, res) {
  const deleted = await Guest.deleteGuest(parseId(req.params.id, "guest"), req.user.id);
  if (!deleted) throw new AppError("Guest not found", 404);
  res.json({ message: "Guest deleted" });
}
