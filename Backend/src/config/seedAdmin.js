import bcrypt from "bcryptjs";
import pool from "./db.js";

// Role-based fixed admin: one admin account whose email and password come from .env.
// It is created (or kept in sync) every time the server starts. Nobody can sign up as admin.
export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "admin@eventmuse.com").trim().toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_NAME = "EventMuse Admin";

export async function seedAdmin() {
  if (!ADMIN_PASSWORD) {
    throw new Error("ADMIN_PASSWORD is not set in .env");
  }
  const hash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email)
     DO UPDATE SET password_hash = EXCLUDED.password_hash, role = 'admin'`,
    [ADMIN_NAME, ADMIN_EMAIL, hash]
  );
  console.log(`Admin account ready (${ADMIN_EMAIL})`);
}
