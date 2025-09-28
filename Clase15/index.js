const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors)

const logger = require('./middlewares/logger');
const auth = require('./middlewares/auth');
const errorHandler = require('./middlewares/errorHandler');
const booksRouter = require('./routes/books');

// Middlewares globales
app.use(cors());
app.use(express.json());
app.use(logger);

// Rutas
app.use('/books', booksRouter);

// Ruta protegida de ejemplo
app.get('/libros-protegidos', auth, (req, res) => {
  res.json({ mensaje: 'Acceso autorizado a libros protegidos' });
});

// Middleware de manejo de errores
app.use(errorHandler);

// Inicio del servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
module.exports = app;