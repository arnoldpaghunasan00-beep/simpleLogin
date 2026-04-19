const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));

// MySQL Connection
const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'rencio', // Replace with your MySQL username
    password: 'Rencio@2026!', // Replace with your MySQL password
    database: 'rencio'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL Database!');
});

// Serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Handle Signup POST request
app.post('/signup', (req, res) => {
    const { username, password } = req.body;
    
    const query = 'INSERT INTO users (username, password) VALUES (?, ?)';
    db.query(query, [username, password], (err, result) => {
        if (err) {
            return res.status(500).send('Error saving user to database.');
        }
        res.send('<h1>Signup Successful!</h1><a href="/">Go back</a>');
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
