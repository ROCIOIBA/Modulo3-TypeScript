// Middleware global
const globalLogger = (req, res, next) => {
  console.log('Middleware global: se recibió una solicitud');
  next();
};

// Middleware de autenticación
const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization'];
  if (token === '123456') {
    next();
  } else {
    res.status(401).json({ error: 'Token inválido o faltante' });
  }
};

// Middleware de manejo de errores
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ status: 'error', message: err.message });
};

module.exports = {
  globalLogger,
  authMiddleware,
  errorHandler
};
