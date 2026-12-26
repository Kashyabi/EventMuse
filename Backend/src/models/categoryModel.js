import pool from "../config/db.js";

export async function findCategories() {
  const { rows } = await pool.query("SELECT id, name FROM categories ORDER BY id");
  return rows;
}

export async function createCategory(name) {
  const { rows } = await pool.query("INSERT INTO categories (name) VALUES ($1) RETURNING id, name", [name]);
  return rows[0];
}

export async function updateCategory(id, name) {
  const { rows } = await pool.query("UPDATE categories SET name = $1 WHERE id = $2 RETURNING id, name", [name, id]);
  return rows[0];
}

export async function deleteCategory(id) {
  const { rowCount } = await pool.query("DELETE FROM categories WHERE id = $1", [id]);
  return rowCount > 0;
}
