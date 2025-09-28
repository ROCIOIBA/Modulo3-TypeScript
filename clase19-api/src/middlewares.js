// Logger: método y URL
const loggerMiddleware = (req, res, next) => {
  console.log(`Solicitud: ${req.method} ${req.url}`);
  next();
};

// Autenticación básica
const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization'];
  if (token === '123456') {
    next();
  } else {
    res.status(401).json({ error: 'Token inválido o faltante' });
  }
};

// Validación de datos
const validateUser = (req, res, next) => {
  const { name, email } = req.body;
  const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  if (!name || !email) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Email inválido' });
  }

  next();
};

// Manejo de errores
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ status: 'error', message: err.message });
};

module.exports = {
  loggerMiddleware,
  authMiddleware,
  validateUser,
  errorHandler
};
