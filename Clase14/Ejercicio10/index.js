/*Ejercicio 10: Buscar un usuario por nombre exacto en una API 
externa 
Crea un endpoint GET /external/users/search que reciba un parámetro de 
consulta (name) y busque un usuario cuyo nombre coincida exactamente 
en la API pública https://jsonplaceholder.typicode.com/users. 
• Si no se encuentra un usuario con ese nombre, devuelve un error 
404. 
• Si el parámetro name no está presente, responde con un error 400.*/
const express = require('express');
const fetch = require('node-fetch'); // Si estás en Node.js < 18
const app = express();
app.use(express.json());

// 🔍 Endpoint GET para buscar usuario por nombre exacto en API externa
app.get('/external/users/search', async (req, res) => {
  const { name } = req.query;

  // ⚠️ Validación: parámetro obligatorio
  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'El parámetro "name" es obligatorio y debe ser una cadena.' });
  }

  try {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');

    if (!respuesta.ok) {
      return res.status(respuesta.status).json({
        error: `Error al consultar la API externa. Código: ${respuesta.status}`
      });
    }

    const usuarios = await respuesta.json();
    const usuarioEncontrado = usuarios.find(u => u.name === name);

    if (!usuarioEncontrado) {
      return res.status(404).json({ error: `No se encontró ningún usuario con el nombre "${name}".` });
    }

    res.json(usuarioEncontrado);
  } catch (error) {
    res.status(500).json({ error: '❌ Error interno al consultar la API externa.' });
  }
});

// 🚀 Inicio del servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
