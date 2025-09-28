/*Ejercicio 3: Usar parámetros dinámicos con :id 
Consigna: En este ejercicio, vamos a permitir que el cliente busque información 
de un usuario por su ID. Crea un endpoint GET que reciba un parámetro 
dinámico :id en la URL (por ejemplo, /users/1). Usa req.params para capturar 
este valor y busca al usuario correspondiente en una lista. Si no se encuentra el 
usuario, responde con un error 404. */


const express = require('express');
const app = express();

// Middleware para parsear el cuerpo de la solicitud
app.use(express.json());

// Lista simulada de usuarios
const usuarios = [
  { id: 1, name: "Ada Lovelace", email: "ada@ejemplo.com" },
  { id: 2, name: "Alan Turing", email: "alan@ejemplo.com" },
  { id: 3, name: "Grace Hopper", email: "grace@ejemplo.com" }
];

// Endpoint GET para listar usuarios
app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

// Endpoint GET para obtener un usuario por ID
app.get('/usuarios/:id', (req, res) => {
  const { id } = req.params;
  const usuario = usuarios.find(u => u.id === parseInt(id));
  if (!usuario) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }
  res.json(usuario);
});

// Endpoint POST para agregar un nuevo usuario
app.post('/usuarios', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Faltan datos del usuario" });
  }
  const nuevoUsuario = { id: usuarios.length + 1, name, email };
  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

// Iniciar el servidor en el puerto 3000
app.listen(3000, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3000");
});
