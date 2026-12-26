import { AppError } from "../utils/AppError.js";
import { setAvatar, updateName } from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";
import { validateName } from "../utils/validator.js";

export function getProfile(req, res) {
  res.json({ user: req.user });
}

export async function updateProfile(req, res) {
  const error = validateName(req.body);
  if (error) throw new AppError(error, 400);
  const user = await updateName(req.user.id, req.body.name.trim());
  res.json({ message: "Profile updated", user });
}

export async function updateAvatar(req, res) {
  if (!req.file) throw new AppError("Choose an image to upload", 400);

  const newPath = `avatars/${req.file.filename}`;
  try {
    const user = await setAvatar(req.user.id, newPath);
    await removeUpload(req.user.avatar_path);
    res.json({ message: "Profile picture updated", user });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

export async function deleteAvatar(req, res) {
  const user = await setAvatar(req.user.id, null);
  await removeUpload(req.user.avatar_path);
  res.json({ message: "Profile picture removed", user });
}
