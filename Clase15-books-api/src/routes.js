const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dbPath = path.join(__dirname, 'database.json');

const readBooks = () => JSON.parse(fs.readFileSync(dbPath));
const writeBooks = (books) => fs.writeFileSync(dbPath, JSON.stringify(books, null, 2));

// GET /books + filtrado
router.get('/', (req, res) => {
  const books = readBooks();
  const { author } = req.query;
  if (author) {
    const filtered = books.filter(b => b.author.toLowerCase() === author.toLowerCase());
    return res.status(200).json(filtered);
  }
  res.status(200).json(books);
});

// GET /books/:id
router.get('/:id', (req, res) => {
  const books = readBooks();
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Libro no encontrado' });
  res.status(200).json(book);
});

// POST /books
router.post('/', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) return res.status(400).json({ error: 'Datos incompletos' });

  const books = readBooks();
  const newBook = { id: Date.now(), title, author };
  books.push(newBook);
  writeBooks(books);
  res.status(201).json(newBook);
});

// PUT /books/:id
router.put('/:id', (req, res) => {
  const books = readBooks();
  const index = books.findIndex(b => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Libro no encontrado' });

  books[index] = { ...books[index], ...req.body };
  writeBooks(books);
  res.status(200).json(books[index]);
});

// DELETE /books/:id
router.delete('/:id', (req, res) => {
  const books = readBooks();
  const index = books.findIndex(b => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Libro no encontrado' });

  const deleted = books.splice(index, 1);
  writeBooks(books);
  res.status(200).json(deleted[0]);
});

module.exports = { router };
