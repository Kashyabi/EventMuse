import pool, { ensureDatabase, testConnection } from "./db.js";

// Only the users table is needed for sign-up and login (user + admin).
export async function initDb() {
  await ensureDatabase();
  await testConnection();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id            SERIAL PRIMARY KEY,
      name          VARCHAR(100) NOT NULL,
      email         VARCHAR(150) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role          VARCHAR(10) NOT NULL DEFAULT 'user'
                      CHECK (role IN ('user', 'admin')),
      created_at    TIMESTAMP DEFAULT NOW()
    );
  `);

  console.log("Users table ready");
}
