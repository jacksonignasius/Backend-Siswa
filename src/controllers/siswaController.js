const Siswa = require('../models/siswaModel');

const WAJIB = ['nis', 'nama', 'kelas', 'jenis_kelamin'];

const validasi = (body) => {
  const kosong = WAJIB.filter((f) => !body[f] || String(body[f]).trim() === '');
  if (kosong.length) return `Field wajib diisi: ${kosong.join(', ')}`;
  if (!['L', 'P'].includes(body.jenis_kelamin)) return "jenis_kelamin harus 'L' atau 'P'";
  return null;
};

const tanganiError = (err, res) => {
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ success: false, message: 'NIS sudah terdaftar' });
  }
  console.error(err);
  return res.status(500).json({ success: false, message: 'Terjadi kesalahan pada server' });
};

exports.getAllSiswa = async (req, res) => {
  try {
    const data = await Siswa.getAll();
    res.json({ success: true, data });
  } catch (err) {
    tanganiError(err, res);
  }
};

exports.getSiswaById = async (req, res) => {
  try {
    const siswa = await Siswa.getById(req.params.id);
    if (!siswa) return res.status(404).json({ success: false, message: 'Siswa tidak ditemukan' });
    res.json({ success: true, data: siswa });
  } catch (err) {
    tanganiError(err, res);
  }
};

exports.createSiswa = async (req, res) => {
  const pesan = validasi(req.body);
  if (pesan) return res.status(400).json({ success: false, message: pesan });
  try {
    const id = await Siswa.create(req.body);
    const siswa = await Siswa.getById(id);
    res.status(201).json({ success: true, message: 'Siswa berhasil ditambahkan', data: siswa });
  } catch (err) {
    tanganiError(err, res);
  }
};

exports.updateSiswa = async (req, res) => {
  const pesan = validasi(req.body);
  if (pesan) return res.status(400).json({ success: false, message: pesan });
  try {
    const diubah = await Siswa.update(req.params.id, req.body);
    if (!diubah) return res.status(404).json({ success: false, message: 'Siswa tidak ditemukan' });
    const siswa = await Siswa.getById(req.params.id);
    res.json({ success: true, message: 'Siswa berhasil diperbarui', data: siswa });
  } catch (err) {
    tanganiError(err, res);
  }
};

exports.deleteSiswa = async (req, res) => {
  try {
    const dihapus = await Siswa.remove(req.params.id);
    if (!dihapus) return res.status(404).json({ success: false, message: 'Siswa tidak ditemukan' });
    res.json({ success: true, message: 'Siswa berhasil dihapus' });
  } catch (err) {
    tanganiError(err, res);
  }
};
