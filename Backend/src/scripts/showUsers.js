import pool from "../config/db.js";

try {
  // password_hash is left out so it never shows on screen
  const result = await pool.query(
    "SELECT id, name, email, role, created_at FROM users ORDER BY id"
  );
  console.table(result.rows);
} finally {
  await pool.end();
}
