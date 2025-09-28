module.exports = (req, res, next) => {
  const token = req.headers['authorization'];
  if (token === '123456') {
    next();
  } else {
    res.status(401).json({ error: 'Token inválido o ausente' });
  }
};
