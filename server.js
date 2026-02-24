const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Koneksi MySQL langsung ke Railway
const db = mysql.createPool({
    host: "metro.proxy.rlwy.net",        // host Railway
    user: "root",                         // username
    password: "HZXgciZwOChVOWJHqqYknaKxCmmbmQPe", // password
    database: "railway",                  // ganti sesuai nama database-mu
    port: 46548,                          // port Railway
    connectTimeout: 10000
});

// Test route GET
app.get('/api/ucapan', (req, res) => {
    db.query('SELECT * FROM ucapan ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Test route POST
app.post('/api/ucapan', (req, res) => {
    const { nama, ucapan } = req.body;
    db.query('INSERT INTO ucapan (nama, ucapan) VALUES (?, ?)', [nama, ucapan], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server berjalan di port ${port}`));