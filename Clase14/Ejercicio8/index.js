/*Ejercicio 8: Obtener estadísticas de usuarios 
Crea un endpoint GET /users/stats que devuelva las siguientes 
estadísticas sobre los usuarios: 
1. Cantidad total de usuarios. 
2. Edad promedio de los usuarios. 
3. Usuario más joven. 
4. Usuario más viejo. */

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

// 📊 Endpoint GET para estadísticas de usuarios
app.get('/users/stats', (req, res) => {
  if (usuarios.length === 0) {
    return res.json({
      total: 0,
      promedioEdad: 0,
      masJoven: null,
      masViejo: null
    });
  }

  const total = usuarios.length;
  const sumaEdades = usuarios.reduce((acc, u) => acc + u.age, 0);
  const promedioEdad = parseFloat((sumaEdades / total).toFixed(2));

  const masJoven = usuarios.reduce((min, u) => u.age < min.age ? u : min);
  const masViejo = usuarios.reduce((max, u) => u.age > max.age ? u : max);

  res.json({
    total,
    promedioEdad,
    masJoven,
    masViejo
  });
});

// 🚀 Inicio del servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
