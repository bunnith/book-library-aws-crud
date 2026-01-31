const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'YOUR_RDS_ENDPOINT',
  user: 'admin',
  password: 'password',
  database: 'library_db'
});

// CREATE
app.post('/books', (req, res) => {
  const { title, author, year } = req.body;
  db.query(
    'INSERT INTO books (title, author, year) VALUES (?, ?, ?)',
    [title, author, year],
    () => res.send('Book added')
  );
});

// READ
app.get('/books', (req, res) => {
  db.query('SELECT * FROM books', (err, results) => {
    res.json(results);
  });
});

// DELETE
app.delete('/books/:id', (req, res) => {
  db.query(
    'DELETE FROM books WHERE id = ?',
    [req.params.id],
    () => res.send('Book deleted')
  );
});

app.listen(3000, () => {
  console.log('Backend running on port 3000');
});
