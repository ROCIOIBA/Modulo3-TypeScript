/*Ejercicio 2: Crear un Endpoint POST para agregar usuarios 
Consigna: Ahora vamos a permitir que el cliente agregue nuevos usuarios a la 
lista. Tu tarea es crear un endpoint POST que reciba los datos del usuario desde 
el cuerpo de la solicitud en formato JSON. Los datos deben incluir name y email. 
Si alguno de estos datos falta, el servidor debe responder con un error (código 
400). 
Recuerda usar express.json() como middleware para procesar los datos del 
cuerpo de la solicitud. */


const express = require('express');
const app = express();

// Middleware para parsear el cuerpo de la solicitud
app.use(express.json());

// Lista simulada de usuarios
const usuarios = [
  { name: "Ada Lovelace", email: "ada@ejemplo.com" },
  { name: "Alan Turing", email: "alan@ejemplo.com" },
  { name: "Grace Hopper", email: "grace@ejemplo.com" }
];

// Endpoint GET para listar usuarios
app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

// Endpoint POST para agregar un nuevo usuario
app.post('/usuarios', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Faltan datos del usuario" });
  }
  const nuevoUsuario = { name, email };
  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

// Iniciar el servidor en el puerto 3000
app.listen(3000, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3000");
});