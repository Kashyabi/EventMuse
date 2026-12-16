import pool from "../config/db.js";

export async function findAllTips() {
  const { rows } = await pool.query(
    "SELECT id, title, tip, created_at FROM planning_tips ORDER BY id"
  );
  return rows;
}

export async function createTip(title, tip) {
  const { rows } = await pool.query(
    `INSERT INTO planning_tips (title, tip)
     VALUES ($1, $2)
     RETURNING id, title, tip, created_at`,
    [title, tip]
  );
  return rows[0];
}

export async function updateTip(id, title, tip) {
  const { rows } = await pool.query(
    `UPDATE planning_tips SET title = $1, tip = $2
     WHERE id = $3
     RETURNING id, title, tip, created_at`,
    [title, tip, id]
  );
  return rows[0];
}

export async function deleteTip(id) {
  const { rowCount } = await pool.query("DELETE FROM planning_tips WHERE id = $1", [id]);
  return rowCount > 0;
}
