import pool from "../config/db.js";

try {
  await pool.query("DROP TABLE IF EXISTS guests, vibes, users");
  console.log("users, guests and vibes dropped. Restart the server to create it again.");
} finally {
  await pool.end();
}
