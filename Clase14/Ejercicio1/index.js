/*Ejercicio 1: Actualizar datos de un usuario 
Crea un endpoint PUT para actualizar la información de un usuario 
existente en la lista. El cliente debe enviar el ID del usuario como 
parámetro dinámico en la URL (por ejemplo, /users/1) y los nuevos datos 
del usuario en el cuerpo de la solicitud en formato JSON. 
• Si el usuario no existe, responde con un error 404. 
• Si los datos enviados son incompletos (falta name o email), 
responde con un error 400. 
• Si todo está correcto, actualiza los datos del usuario y responde con 
el usuario actualizado. */


const express = require('express');
const app = express();
app.use(express.json());

// Simulación de base de datos en memoria
let usuarios = [
  { id: 1, name: 'Ana', email: 'ana@example.com' },
  { id: 2, name: 'Luis', email: 'luis@example.com' }
];

// 📝 Endpoint PUT para actualizar usuario
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email } = req.body;

  // Validación de existencia
  const usuario = usuarios.find(u => u.id === id);
  if (!usuario) {
    return res.status(404).json({ error: `Usuario con ID ${id} no encontrado.` });
  }

  // Validación de datos incompletos
  if (!name || !email) {
    return res.status(400).json({ error: 'Faltan campos obligatorios: name y email.' });
  }

  // Actualización
  usuario.name = name;
  usuario.email = email;

  res.json({ mensaje: '✅ Usuario actualizado correctamente.', usuario });
});

// 🚀 Inicio del servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});

// Para probar, usa herramientas como Postman o curl para enviar solicitudes PUT a http://localhost:3000/users/1 con un cuerpo JSON.