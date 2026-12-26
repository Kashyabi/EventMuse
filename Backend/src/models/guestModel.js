import pool from "../config/db.js";

const COLUMNS = "id, name, email, group_name, rsvp, plus_one";

export async function findGuests(userId) {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM guests WHERE user_id = $1 ORDER BY id`, [userId]);
  return rows;
}

export async function createGuest(userId, { name, email, group_name, rsvp, plus_one }) {
  const { rows } = await pool.query(
    `INSERT INTO guests (user_id, name, email, group_name, rsvp, plus_one)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING ${COLUMNS}`,
    [userId, name, email, group_name, rsvp, plus_one]
  );
  return rows[0];
}

export async function updateGuest(id, userId, { name, email, group_name, rsvp, plus_one }) {
  const { rows } = await pool.query(
    `UPDATE guests SET name = $1, email = $2, group_name = $3, rsvp = $4, plus_one = $5
     WHERE id = $6 AND user_id = $7 RETURNING ${COLUMNS}`,
    [name, email, group_name, rsvp, plus_one, id, userId]
  );
  return rows[0];
}

export async function deleteGuest(id, userId) {
  const { rowCount } = await pool.query("DELETE FROM guests WHERE id = $1 AND user_id = $2", [id, userId]);
  return rowCount > 0;
}
