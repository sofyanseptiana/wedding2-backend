const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Koneksi MySQL pakai env variables Railway
const db = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

// Ambil semua ucapan
app.get('/api/ucapan', (req, res) => {
    db.query('SELECT * FROM ucapan ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Tambah ucapan baru
app.post('/api/ucapan', (req, res) => {
    const { nama, ucapan } = req.body;
    db.query('INSERT INTO ucapan (nama, ucapan) VALUES (?, ?)', [nama, ucapan], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server berjalan di port ${port}`));