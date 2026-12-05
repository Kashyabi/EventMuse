import pool from "../config/db.js";

export async function getDashboard(req, res) {
  const { rows } = await pool.query(
    "SELECT COUNT(*)::int AS n FROM users WHERE role = 'user'"
  );
  res.json({ registered_users: rows[0].n });
}
