import { seedAdmin } from "./seedAdmin.js";
import pool, { ensureDatabase, testConnection } from "./db.js";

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

  // Sprint 5: profile picture. Safe on a database that already has users.
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_path TEXT");

  console.log("Users table ready");

  await seedAdmin();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS planning_tips (
      id         SERIAL PRIMARY KEY,
      title      VARCHAR(100) NOT NULL,
      tip        VARCHAR(500) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);

  console.log("Planning tips table ready");

  await pool.query(`
    CREATE TABLE IF NOT EXISTS guests (
      id         SERIAL PRIMARY KEY,
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name       VARCHAR(100) NOT NULL,
      email      VARCHAR(150) NOT NULL,
      group_name VARCHAR(50) NOT NULL,
      rsvp       VARCHAR(10) NOT NULL CHECK (rsvp IN ('Confirmed', 'Invited', 'Pending', 'Declined')),
      plus_one   BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS vibes (
      id          SERIAL PRIMARY KEY,
      user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title       VARCHAR(100) NOT NULL,
      event_type  VARCHAR(50) NOT NULL,
      colours     VARCHAR(100) NOT NULL,
      setting     VARCHAR(50) NOT NULL,
      decorations VARCHAR(200) NOT NULL,
      dress_code  VARCHAR(100) NOT NULL,
      cake        VARCHAR(100) NOT NULL,
      music       VARCHAR(100) NOT NULL,
      created_at  TIMESTAMP DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS categories (
      id         SERIAL PRIMARY KEY,
      name       VARCHAR(50) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
  await pool.query("CREATE UNIQUE INDEX IF NOT EXISTS categories_name_key ON categories (LOWER(name))");
  await pool.query(`
    INSERT INTO categories (name)
    SELECT unnest(ARRAY['Birthday', 'Party', 'Photoshoot', 'Graduation', 'Wedding'])
    WHERE NOT EXISTS (SELECT 1 FROM categories)
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS templates (
      id          SERIAL PRIMARY KEY,
      name        VARCHAR(100) NOT NULL,
      occasion    VARCHAR(50) NOT NULL,
      description VARCHAR(300) NOT NULL,
      pdf_path    TEXT,
      created_at  TIMESTAMP DEFAULT NOW()
    );
  `);
  console.log("Guests, vibes, categories and templates tables ready");
}
