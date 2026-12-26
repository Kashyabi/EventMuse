import { AppError } from "../utils/AppError.js";
import { parseId } from "../utils/parseId.js";
import { validateTitle, validateVibe } from "../utils/validator.js";
import { buildIdea } from "../utils/vibeIdeas.js";
import * as Vibe from "../models/vibeModel.js";

function readIdea(body) {
  const error = validateVibe(body);
  if (error) throw new AppError(error, 400);
  return buildIdea(body);
}

// Returns an idea without saving it.
export function generateVibe(req, res) {
  res.json({ idea: readIdea(req.body) });
}

export async function listVibes(req, res) {
  res.json({ vibes: await Vibe.findVibes(req.user.id) });
}

export async function saveVibe(req, res) {
  const vibe = await Vibe.createVibe(req.user.id, readIdea(req.body));
  res.status(201).json({ message: "Saved to moodboard", vibe });
}

export async function renameVibe(req, res) {
  const id = parseId(req.params.id, "vibe");
  const error = validateTitle(req.body);
  if (error) throw new AppError(error, 400);
  const vibe = await Vibe.renameVibe(id, req.user.id, req.body.title.trim());
  if (!vibe) throw new AppError("Moodboard item not found", 404);
  res.json({ message: "Moodboard item updated", vibe });
}

export async function removeVibe(req, res) {
  const deleted = await Vibe.deleteVibe(parseId(req.params.id, "vibe"), req.user.id);
  if (!deleted) throw new AppError("Moodboard item not found", 404);
  res.json({ message: "Removed from moodboard" });
}
