# Sistem Data Siswa

Aplikasi CRUD data siswa.

- **backend/**: REST API Express.js + MySQL (CRUD lengkap)
- **frontend/**: React (Vite) untuk menampilkan dan menghapus data siswa lewat API backend

---

## 1. Prasyarat/Tools yang digunakan

| Perangkat lunak | Versi | Cek dengan |
|-----------------|-------|------------|
| Node.js         | 18+   | `node -v`  |
| npm             | 9+    | `npm -v`   |
| MySQL / MariaDB | 8+    | `mysql --version` |
| Git             | bebas | `git --version` |

## 2. Ambil Proyek

```bash
git clone https://github.com/<username>/<nama-repo>.git
cd <nama-repo>
```

## 3. Siapkan Database

Pastikan service MySQL sudah menyala, lalu pilih salah satu cara.

**Cara A: satu perintah dari terminal** (jalankan di folder utama proyek)

```bash
mysql -u root -p < backend/database/schema.sql
mysql -u root -p < backend/database/seed.sql
```

**Cara B: dari dalam konsol MySQL**

```bash
mysql -u root -p
```

```sql
source backend/database/schema.sql;
source backend/database/seed.sql;
```

Perintah `source` memakai lokasi file relatif terhadap folder tempat Anda menjalankan `mysql`. Jika gagal, tulis path lengkapnya.

Keterangan:
- `schema.sql` membuat database `db_siswa` dan tabel `siswa`.
- `seed.sql` mengisi 4 data contoh (opsional).
- `bisa juga langsung menambahkan dengan cara salin backend/database/schema.sql dan seed.sql`

Verifikasi:

```sql
USE db_siswa;
SELECT * FROM siswa;
```

## 4. Jalankan Backend

Buka **terminal pertama**:

```bash
cd backend
cp .env.example .env
```

Buka file `.env` lalu sesuaikan dengan MySQL Anda:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=        # isi dengan password root MySQL Anda (kosong jika tidak ada)
DB_NAME=db_siswa
CORS_ORIGIN=http://localhost:5173
```

Pasang dependensi dan jalankan:

```bash
npm install
npm run dev
```

Berhasil jika muncul:

```
Terhubung ke database MySQL
Server berjalan di http://localhost:5000
```

Biarkan terminal ini tetap terbuka.


## 5. Jalankan Frontend

Buka **terminal kedua**:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Berhasil jika muncul alamat `http://localhost:5173`. Biarkan terminal ini tetap terbuka.

> Di Windows (Command Prompt), ganti `cp` dengan `copy`.

## 6. Cek Hasil


1. Buka `http://localhost:5000/api/siswa` di browser. Data siswa tampil sebagai JSON.
2. Buka `http://localhost:5173`. Data siswa tampil dalam tabel.
3. Klik **Hapus** pada salah satu baris, lalu **Ya, hapus**. Baris hilang dari tabel dan dari database.


## 7. Dokumentasi API

Base URL: `http://localhost:5000/api`

| Method | URL            | Keterangan         |
|--------|----------------|--------------------|
| GET    | /siswa         | Daftar semua siswa |
| GET    | /siswa/:id     | Detail satu siswa  |
| POST   | /siswa         | Tambah siswa       |
| PUT    | /siswa/:id     | Ubah siswa         |
| DELETE | /siswa/:id     | Hapus siswa        |

Body untuk POST dan PUT:

```json
{
  "nis": "2024010",
  "nama": "Budi Santoso",
  "kelas": "X IPA 1",
  "jenis_kelamin": "L",
  "alamat": "Jl. Contoh No. 1"
}
```

`nis`, `nama`, `kelas`, dan `jenis_kelamin` (`L` atau `P`) wajib diisi. NIS harus unik.

Contoh dengan curl:

```bash
curl http://localhost:5000/api/siswa
curl -X POST http://localhost:5000/api/siswa \
  -H "Content-Type: application/json" \
  -d '{"nis":"2024010","nama":"Budi Santoso","kelas":"X IPA 1","jenis_kelamin":"L"}'
curl -X DELETE http://localhost:5000/api/siswa/1
```

Kode status: `200` berhasil, `201` dibuat, `400` input tidak valid, `404` tidak ditemukan, `409` NIS sudah terdaftar, `500` kesalahan server.


## 8. Struktur Proyek

```
backend/
  database/         schema.sql, seed.sql
  src/config/       koneksi MySQL
  src/models/       query database
  src/controllers/  logika dan validasi
  src/routes/       definisi endpoint
  server.js
frontend/
  src/api.js        pemanggil API
  src/components/   SiswaTable.jsx
  src/App.jsx
```
