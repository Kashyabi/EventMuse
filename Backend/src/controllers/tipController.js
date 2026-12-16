import { AppError } from "../utils/AppError.js";
import { validateTip } from "../utils/validator.js";
import { findAllTips, createTip, updateTip, deleteTip } from "../models/tipModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) throw new AppError("Invalid tip id", 400);
  return id;
}

export async function getTips(req, res) {
  const tips = await findAllTips();
  res.json({ tips });
}

export async function addTip(req, res) {
  const error = validateTip(req.body);
  if (error) throw new AppError(error, 400);

  const tip = await createTip(req.body.title.trim(), req.body.tip.trim());
  res.status(201).json({ message: "Tip added", tip });
}

export async function editTip(req, res) {
  const id = parseId(req.params.id);
  const error = validateTip(req.body);
  if (error) throw new AppError(error, 400);

  const tip = await updateTip(id, req.body.title.trim(), req.body.tip.trim());
  if (!tip) throw new AppError("Tip not found", 404);
  res.json({ message: "Tip updated", tip });
}

export async function removeTip(req, res) {
  const id = parseId(req.params.id);
  const deleted = await deleteTip(id);
  if (!deleted) throw new AppError("Tip not found", 404);
  res.json({ message: "Tip deleted" });
}
