const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // Serves your index.html if it's in a /public folder

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'rencio', 
    password: 'Rencio@2026!', 
    database: 'rencio'
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL Database.');
});

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// --- API ROUTES ---

// 1. GET all posts (Read)
app.get('/api/posts', (req, res) => {
    const sql = "SELECT * FROM posts ORDER BY created_at DESC";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// 2. POST a new post (Create)
app.post('/api/posts', (req, res) => {
    const { content } = req.body;
    const sql = "INSERT INTO posts (content) VALUES (?)";
    db.query(sql, [content], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ id: result.insertId, content });
    });
});

// 3. PUT to update a post (Update)
app.put('/api/posts/:id', (req, res) => {
    const { id } = req.params;
    const { content } = req.body;
    const sql = "UPDATE posts SET content = ? WHERE id = ?";
    db.query(sql, [content, id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ message: "Post updated successfully" });
    });
});

// 4. DELETE a post (Delete)
app.delete('/api/posts/:id', (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM posts WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ message: "Post deleted successfully" });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});