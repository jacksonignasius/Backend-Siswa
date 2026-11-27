const db = require('../config/db');

const getAll = async () => {
  const [rows] = await db.query('SELECT * FROM siswa ORDER BY id DESC');
  return rows;
};

const getById = async (id) => {
  const [rows] = await db.query('SELECT * FROM siswa WHERE id = ?', [id]);
  return rows[0] || null;
};

const create = async ({ nis, nama, kelas, jenis_kelamin, alamat }) => {
  const [result] = await db.query(
    'INSERT INTO siswa (nis, nama, kelas, jenis_kelamin, alamat) VALUES (?, ?, ?, ?, ?)',
    [nis, nama, kelas, jenis_kelamin, alamat || null]
  );
  return result.insertId;
};

const update = async (id, { nis, nama, kelas, jenis_kelamin, alamat }) => {
  const [result] = await db.query(
    'UPDATE siswa SET nis = ?, nama = ?, kelas = ?, jenis_kelamin = ?, alamat = ? WHERE id = ?',
    [nis, nama, kelas, jenis_kelamin, alamat || null, id]
  );
  return result.affectedRows;
};

const remove = async (id) => {
  const [result] = await db.query('DELETE FROM siswa WHERE id = ?', [id]);
  return result.affectedRows;
};

module.exports = { getAll, getById, create, update, remove };
