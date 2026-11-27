const express = require('express');
const cors = require('cors');
const siswaRoutes = require('./routes/siswaRoutes');

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'API Siswa berjalan' }));
app.use('/api/siswa', siswaRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint tidak ditemukan' });
});

module.exports = app;
