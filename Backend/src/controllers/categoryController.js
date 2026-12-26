import { AppError } from "../utils/AppError.js";
import { parseId } from "../utils/parseId.js";
import { validateCategory } from "../utils/validator.js";
import * as Category from "../models/categoryModel.js";

function readName(body) {
  const error = validateCategory(body);
  if (error) throw new AppError(error, 400);
  return body.name.trim();
}

export async function listCategories(req, res) {
  res.json({ categories: await Category.findCategories() });
}

export async function addCategory(req, res) {
  const category = await Category.createCategory(readName(req.body));
  res.status(201).json({ message: "Category added", category });
}

export async function editCategory(req, res) {
  const id = parseId(req.params.id, "category");
  const category = await Category.updateCategory(id, readName(req.body));
  if (!category) throw new AppError("Category not found", 404);
  res.json({ message: "Category updated", category });
}

export async function removeCategory(req, res) {
  const deleted = await Category.deleteCategory(parseId(req.params.id, "category"));
  if (!deleted) throw new AppError("Category not found", 404);
  res.json({ message: "Category deleted" });
}
