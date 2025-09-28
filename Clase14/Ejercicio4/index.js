/*Ejercicio 4: Contar usuarios con un dominio específico en su correo Crea un endpoint GET que reciba un parámetro de consulta (query parameter) llamado domain. El endpoint debe contar cuántos usuarios tienen un correo electrónico que pertenezca a ese dominio (por ejemplo, @example.com) y devolver el resultado. • Si no se proporciona el parámetro domain, responde con un error 400. • Si
 ningún usuario tiene un correo con ese dominio, devuelve 0.*/


 const express = require('express');
const app = express();
app.use(express.json());

// 🧪 Simulación de base de datos en memoria
let usuarios = [
  { id: 1, name: 'Ana', email: 'ana@example.com' },
  { id: 2, name: 'Luis', email: 'luis@correo.com' },
  { id: 3, name: 'María', email: 'maria@example.com' }
];

// 📊 Endpoint GET para contar usuarios por dominio
app.get('/users/count', (req, res) => {
  const { domain } = req.query;

  // ⚠️ Validación: parámetro obligatorio
  if (!domain) {
    return res.status(400).json({ error: 'El parámetro "domain" es obligatorio.' });
  }

  // 🔍 Filtro por dominio
  const cantidad = usuarios.filter(u => u.email.endsWith(domain)).length;

  res.json({
    dominio: domain,
    cantidad
  });
});

// 🚀 Inicio del servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
