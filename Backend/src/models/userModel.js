import pool from "../config/db.js";

const PUBLIC_COLUMNS = "id, name, email, role, avatar_path, created_at";

export async function createUser(name, email, passwordHash, role = "user") {
  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, role]
  );
  return rows[0];
}

export async function findByEmail(email) {
  const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
  return rows[0];
}

export async function findById(id) {
  const { rows } = await pool.query(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`, [id]);
  return rows[0];
}

export async function updateName(id, name) {
  const { rows } = await pool.query(
    `UPDATE users SET name = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [name, id]
  );
  return rows[0];
}

export async function setAvatar(id, avatarPath) {
  const { rows } = await pool.query(
    `UPDATE users SET avatar_path = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [avatarPath, id]
  );
  return rows[0];
}

