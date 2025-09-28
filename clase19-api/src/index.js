const express = require('express');
const cors = require('cors');
const { usersRouter } = require('./users');
const {
  loggerMiddleware,
  authMiddleware,
  errorHandler
} = require('./middlewares');

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

// Actividad 1: Endpoint de prueba
app.get('/api/message', (req, res) => {
  res.json({ message: '¡Hola desde la API!' });
});

// Actividad 2: CRUD de usuarios
app.use('/api/users', usersRouter);

// Actividad 5: Ruta protegida
app.get('/api/secure-data', authMiddleware, (req, res) => {
  res.json({ secret: 'Este es un dato confidencial 🔐' });
});

// Manejo de errores
app.use(errorHandler);

// Servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
