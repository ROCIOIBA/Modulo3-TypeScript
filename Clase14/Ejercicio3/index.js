/*Ejercicio 3: Filtrar usuarios por nombre 
Crea un endpoint GET que reciba un parámetro de consulta (query 
parameter) llamado name y devuelva una lista de usuarios cuyo nombre 
coincida parcial o totalmente con el valor enviado. Si no se encuentra 
ningún usuario, devuelve un arreglo vacío. */

const express = require('express');
const app = express();
app.use(express.json());

// 🧪 Simulación de base de datos en memoria
let usuarios = [
  { id: 1, name: 'Ana María', email: 'ana@example.com' },
  { id: 2, name: 'Luis Alberto', email: 'luis@example.com' },
  { id: 3, name: 'María Luisa', email: 'marialuisa@example.com' }
];

// 🔍 Endpoint GET para filtrar usuarios por nombre
app.get('/users', (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.json(usuarios); // Si no se envía parámetro, devuelve todos
  }

  const filtrados = usuarios.filter(u =>
    u.name.toLowerCase().includes(name.toLowerCase())
  );

  res.json(filtrados); // Devuelve arreglo (vacío si no hay coincidencias)
});

// 🚀 Inicio del servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
