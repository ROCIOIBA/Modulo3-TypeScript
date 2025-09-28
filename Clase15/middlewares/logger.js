module.exports = (req, res, next) => {
  console.log(`Middleware global: se recibió una solicitud a ${req.method} ${req.url}`);
  next();
};
