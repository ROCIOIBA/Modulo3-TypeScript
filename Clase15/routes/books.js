const express = require('express');
const router = express.Router();
const { libros, nextId } = require('../database');

// GET /books
router.get('/', (req, res) => {
  const { author } = req.query;
  if (author) {
    const filtrados = libros.filter(b => b.author.toLowerCase().includes(author.toLowerCase()));
    return res.json(filtrados);
  }
  res.json(libros);
});

// GET /books/:id
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const libro = libros.find(b => b.id === id);
  if (!libro) return res.status(404).json({ error: 'Libro no encontrado' });
  res.json(libro);
});

// POST /books
router.post('/', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) return res.status(400).json({ error: 'Faltan campos' });

  const nuevoLibro = { id: nextId++, title, author };
  libros.push(nuevoLibro);
  res.status(201).json(nuevoLibro);
});

// PUT /books/:id
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const libro = libros.find(b => b.id === id);
  if (!libro) return res.status(404).json({ error: 'Libro no encontrado' });

  const { title, author } = req.body;
  if (!title || !author) return res.status(400).json({ error: 'Faltan campos' });

  libro.title = title;
  libro.author = author;
  res.json(libro);
});

// DELETE /books/:id
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = libros.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ error: 'Libro no encontrado' });

  const eliminado = libros.splice(index, 1)[0];
  res.json({ mensaje: 'Libro eliminado', eliminado });
});

module.exports = router;
