/*Ejercicio 5: Manejo de rutas y errores con Express 
Consigna: Crea un servidor que: 
1. Devuelva un mensaje de bienvenida (¡Bienvenida al servidor de Express!) al 
acceder a la ruta raíz /. 
2. Devuelva un error 404 (Ruta no encontrada) para cualquier ruta que no 
esté definida.*/

const express = require('express');
const app = express();

// Middleware para parsear el cuerpo de la solicitud
app.use(express.json());

// Ruta raíz
app.get('/', (req, res) => {
  res.send('¡Bienvenida al servidor de Express!');
});

// Manejo de rutas no definidas
app.use((req, res) => {
  res.status(404).send('Ruta no encontrada');
});

// Iniciar el servidor en el puerto 3000
app.listen(3000, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3000");
});
