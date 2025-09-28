
// index.ts

import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Middleware global
app.use((req, res, next) => {
  console.log('Middleware global: se recibió una solicitud');
  next();
});


// base de datos simulada

let books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin' },
  { id: 2, title: 'You Dont Know JS', author: 'Kyle Simpson' },
];

// get all books

app.get('/books', (req, res) => {
  const { author } = req.query;
  if (author) {
    const filtered = books.filter(b => b.author === author);
    return res.status(200).json(filtered);
  }
  res.status(200).json(books);
});

// get book by id

app.get('/books/:id', (req, res) => {
  const { id } = req.params;
  const book = books.find(b => b.id === Number(id));
  if (!book) return res.status(404).json({ error: 'Libro no encontrado' });
  res.status(200).json(book);
});

// create a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) return res.status(400).json({ error: 'Datos incompletos' });

  const newBook = { id: Date.now(), title, author };
  books.push(newBook);
  res.status(201).json(newBook);
});

// Actualizar un libro
app.put('/books/:id', (req, res) => {
  const { id } = req.params;
  const { title, author } = req.body;
  const index = books.findIndex(b => b.id === Number(id));
  if (index === -1) return res.status(404).json({ error: 'Libro no encontrado' });

  books[index] = { ...books[index], title, author };
  res.status(200).json(books[index]);
});

// delete a book

app.delete('/books/:id', (req, res) => {
  const { id } = req.params;
  const index = books.findIndex(b => b.id === Number(id));
  if (index === -1) return res.status(404).json({ error: 'Libro no encontrado' });

  const deleted = books.splice(index, 1);
  res.status(200).json(deleted[0]);
});

//Midddleware de autenticacion

const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization'];
  if (token === '123456') {
    next();
  } else {
    res.status(401).json({ error: 'Token inválido o faltante' });
  }
};

// Middleware de manejo de errores
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ status: 'error', message: err.message });
});


// Aplica solo a rutas protegidas
app.get('/protected', authMiddleware, (req, res) => {
  res.status(200).json({ message: 'Acceso autorizado' });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
