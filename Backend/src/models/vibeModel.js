import pool from "../config/db.js";

const COLUMNS = "id, title, event_type, colours, setting, decorations, dress_code, cake, music";

export async function findVibes(userId) {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM vibes WHERE user_id = $1 ORDER BY id`, [userId]);
  return rows;
}

export async function createVibe(userId, idea) {
  const { rows } = await pool.query(
    `INSERT INTO vibes (user_id, title, event_type, colours, setting, decorations, dress_code, cake, music)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING ${COLUMNS}`,
    [userId, idea.title, idea.event_type, idea.colours, idea.setting, idea.decorations, idea.dress_code, idea.cake, idea.music]
  );
  return rows[0];
}

export async function renameVibe(id, userId, title) {
  const { rows } = await pool.query(
    `UPDATE vibes SET title = $1 WHERE id = $2 AND user_id = $3 RETURNING ${COLUMNS}`,
    [title, id, userId]
  );
  return rows[0];
}

export async function deleteVibe(id, userId) {
  const { rowCount } = await pool.query("DELETE FROM vibes WHERE id = $1 AND user_id = $2", [id, userId]);
  return rowCount > 0;
}
