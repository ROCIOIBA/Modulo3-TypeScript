/*Ejercicio 1: Creando un Endpoint GET para listar usuarios 
Consigna: Imagina que tienes una aplicación que necesita mostrar una lista de 
usuarios. Tu tarea es crear un endpoint GET en Express que responda con un 
listado de usuarios en formato JSON. Cada usuario debe tener un nombre 
(name) y un correo electrónico (email). 
Utiliza el método res.json() para enviar la respuesta. Asegúrate de que el 
servidor funcione correctamente en el puerto 3000 y de imprimir un mensaje en 
la consola al iniciarlo.*/ 

const express = require('express');
const app = express();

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

// Iniciar el servidor en el puerto 3000
app.listen(3000, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3000");
});

// Para probar, abre tu navegador o usa una herramienta como Postman para
// hacer una solicitud GET a http://localhost:3000/usuarios
