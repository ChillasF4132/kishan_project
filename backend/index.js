
require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const db = require('./config/db');

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

app.get('/test-db', (req, res) => {
    db.query('SELECT 1', (err, results) => {
        if (err) {
            res.status(500).send('Database connection error');
            return;
        }
        res.send('Database connection successful');
    });
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
