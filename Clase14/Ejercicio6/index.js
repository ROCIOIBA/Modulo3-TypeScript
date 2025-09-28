/*Ejercicio 6: Obtener usuarios ordenados alfabéticamente Crea un endpoint GET que devuelva la lista de usuarios ordenada alfabéticamente por su nombre. • Si se proporciona el parámetro de consulta order con el valor desc, ordena la lista en orden descendente. • 
Si no se especifica order o su valor es diferente de desc, ordena en orden ascendente.*/



// 
const express = require('express');
const app = express();
app.use(express.json());

// 🧪 Simulación de base de datos en memoria
let usuarios = [
  { id: 1, name: 'Ana', email: 'ana@example.com' },
  { id: 2, name: 'Luis', email: 'luis@example.com' },
  { id: 3, name: 'María', email: 'maria@example.com' },
  { id: 4, name: 'Carlos', email: 'carlos@example.com' }
];

// 🔠 Endpoint GET para obtener usuarios ordenados por nombre
app.get('/users/sorted', (req, res) => {
  const { order } = req.query;

  // Copia del array para no mutar el original
  const copia = [...usuarios];

  // Ordenamiento condicional
  copia.sort((a, b) => {
    if (order === 'desc') {
      return b.name.localeCompare(a.name);
    }
    return a.name.localeCompare(b.name); // ascendente por defecto
  });

  res.json(copia);
});

// 🚀 Inicio del servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
