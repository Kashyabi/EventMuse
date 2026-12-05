import { findById } from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";

export async function getProfile(req, res) {
  const user = await findById(req.user.id);
  if (!user) throw new AppError("User not found", 404);
  res.json({ user });
}
