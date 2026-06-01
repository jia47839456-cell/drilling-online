const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const DATA_FILE = path.join(__dirname, 'data.json');
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');

let version = Date.now();

app.get('/api/data', (req, res) => {
    try {
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        res.json({ data: JSON.parse(raw), version });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.post('/api/data', (req, res) => {
    try {
        const arr = req.body.data;
        if (!Array.isArray(arr)) return res.status(400).json({ error: 'data must be array' });
        fs.writeFileSync(DATA_FILE, JSON.stringify(arr, null, 2));
        version = Date.now();
        res.json({ ok: true, version });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/api/ping', (req, res) => {
    res.json({ version });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log('钻探管理系统在线版已启动');
    console.log('地址: http://localhost:' + PORT);
});
