

const express = require('express');
const cors = require('cors');
const { router } = require('./routes');
const {
  globalLogger,
  authMiddleware,
  errorHandler
} = require('./middlewares');

const app = express();

// 🌐 Middleware de terceros
app.use(cors()); // Permite solicitudes desde cualquier origen

// 📦 Middleware integrado
app.use(express.json()); // Permite recibir datos JSON

// 🧾 Middleware global
app.use(globalLogger); // Registra cada solicitud

// 📚 Rutas públicas
app.use('/books', router);

// 🔐 Ruta protegida con token
app.get('/secure', authMiddleware, (req, res) => {
  res.status(200).json({ message: 'Acceso autorizado con token válido' });
});

// 🧯 Middleware de manejo de errores
app.use(errorHandler);

// 🚀 Servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
