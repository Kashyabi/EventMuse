import pool from "../config/db.js";

const COLUMNS = "id, name, occasion, description, pdf_path";

export async function findTemplates() {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM templates ORDER BY id`);
  return rows;
}

export async function findTemplate(id) {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM templates WHERE id = $1`, [id]);
  return rows[0];
}

export async function createTemplate({ name, occasion, description }) {
  const { rows } = await pool.query(
    `INSERT INTO templates (name, occasion, description) VALUES ($1, $2, $3) RETURNING ${COLUMNS}`,
    [name, occasion, description]
  );
  return rows[0];
}

export async function updateTemplate(id, { name, occasion, description }) {
  const { rows } = await pool.query(
    `UPDATE templates SET name = $1, occasion = $2, description = $3 WHERE id = $4 RETURNING ${COLUMNS}`,
    [name, occasion, description, id]
  );
  return rows[0];
}

export async function setPdf(id, pdfPath) {
  const { rows } = await pool.query(`UPDATE templates SET pdf_path = $1 WHERE id = $2 RETURNING ${COLUMNS}`, [pdfPath, id]);
  return rows[0];
}

export async function deleteTemplate(id) {
  await pool.query("DELETE FROM templates WHERE id = $1", [id]);
}
