/*Ejercicio 4: Practicando desestructuración de objetos 
Consigna: Dado el siguiente objeto JSON enviado en el cuerpo de la solicitud: 
{ 
  "name": "Katherine Johnson", 
  "email": "katherine@example.com", 
  "age": 42 
}
Crea un endpoint POST que use desestructuración para extraer name y email. 
Luego, responde con un mensaje que incluya estos valores. Si el cliente envía 
datos incompletos, responde con un error 400. 

"age": 42 
Crea un endpoint POST que use desestructuración para extraer name y email. 
Luego, responde con un mensaje que incluya estos valores. Si el cliente envía 
datos incompletos, responde con un error 400. */

const express = require('express');
const app = express();

// Middleware para parsear el cuerpo de la solicitud
app.use(express.json());

// Endpoint POST para agregar un nuevo usuario
app.post('/usuarios', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Faltan datos del usuario" });
  }
  res.json({ message: `Usuario agregado: ${name}, ${email}` });
});

// Iniciar el servidor en el puerto 3000
app.listen(3000, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3000");
});
