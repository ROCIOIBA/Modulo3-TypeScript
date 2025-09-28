/*Ejercicio 7: Buscar usuarios por edad mínima y máxima 
Crea un endpoint GET que reciba dos parámetros de consulta (minAge y 
maxAge) y devuelva una lista de usuarios cuya edad esté en ese rango. 
1. Si no se proporcionan ambos parámetros, responde con un error 
400. 
2. Si no hay usuarios en ese rango, devuelve un arreglo vacío. 
3. Asegúrate de incluir un campo age en los usuarios existentes para 
realizar este ejercicio. */


const express = require('express');
const app = express();
app.use(express.json());

// 🧪 Simulación de base de datos en memoria con campo age
let usuarios = [
  { id: 1, name: 'Ana', email: 'ana@example.com', age: 25 },
  { id: 2, name: 'Luis', email: 'luis@example.com', age: 32 },
  { id: 3, name: 'María', email: 'maria@example.com', age: 19 },
  { id: 4, name: 'Carlos', email: 'carlos@example.com', age: 40 }
];

// 🎯 Endpoint GET para filtrar usuarios por rango de edad
app.get('/users/by-age', (req, res) => {
  const minAge = parseInt(req.query.minAge);
  const maxAge = parseInt(req.query.maxAge);

  // ⚠️ Validación: ambos parámetros son obligatorios y deben ser números
  if (isNaN(minAge) || isNaN(maxAge)) {
    return res.status(400).json({ error: 'Debes proporcionar minAge y maxAge como números válidos.' });
  }

  // 🔍 Filtro por rango de edad
  const filtrados = usuarios.filter(u => u.age >= minAge && u.age <= maxAge);

  res.json(filtrados); // Devuelve arreglo (vacío si no hay coincidencias)
});

// 🚀 Inicio del servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});

