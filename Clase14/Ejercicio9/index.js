/*Ejercicio 9: Simular una búsqueda con una API externa 
Crea un endpoint GET /external/users que realice una solicitud HTTP a 
una API pública para obtener una lista de usuarios. Luego, devuelve los 
datos obtenidos al cliente. 
• Usa la API pública: https://jsonplaceholder.typicode.com/users. 
• Asegúrate de que el cliente reciba los datos correctamente desde la 
API externa. */


const express = require('express');
const fetch = require('node-fetch'); // Si estás en Node.js < 18
const app = express();
app.use(express.json());

// 🌍 Endpoint GET para consumir API externa
app.get('/external/users', async (req, res) => {
  try {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');

    if (!respuesta.ok) {
      return res.status(respuesta.status).json({
        error: `Error al obtener usuarios externos. Código: ${respuesta.status}`
      });
    }

    const usuariosExternos = await respuesta.json();
    res.json(usuariosExternos);
  } catch (error) {
    res.status(500).json({ error: '❌ Error interno al consultar la API externa.' });
  }
});

// 🚀 Inicio del servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
