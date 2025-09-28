/*Actividad 1: Testear una API con Postman 
Objetivo: Aprender a usar Postman para enviar peticiones a una API 
Consigna: 
1. Crear un endpoint GET /saludo que devuelva un mensaje: "¡Hola, 
bienvenid@ a la API!". 
2. Levantar el servidor Express. 
3. Usar Postman para: 
o Enviar un GET a http://localhost:3000/saludo 
o Observar el resultado 
o Cambiar el método a POST y ver qué error devuelve 
Guía: 
• Mostrar cómo se selecciona el método HTTP en Postman. 
• Señalar dónde se ve la respuesta.*/

 const express = require('express');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
require('dotenv').config();

const app = express();
app.use(express.json());

// Actividad 1: GET /saludo
app.get('/saludo', (req, res) => {
  res.json({ message: '¡Hola, bienvenid@ a la API!' });
});



// Actividad 2: POST /usuarios con Zod
const userSchema = z.object({
  nombre: z.string().min(3),
  edad: z.number().int().positive()
});

app.post('/usuarios', (req, res) => {
  try {
    const usuario = userSchema.parse(req.body);
    res.status(201).json({ message: 'Usuario válido', data: usuario });
  } catch (error) {
    res.status(400).json({ error: error.errors });
  }
});

// Actividad 3: GET /productos (sin cors)
// ⚠️ No se incluye cors aquí para simular el error

app.get('/productos', (req, res) => {
  res.json([{ id: 1, nombre: 'Notebook' }]);
});

// Actividad 4 y 7: POST /login con validación y JWT
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

app.post('/login', (req, res) => {
  try {
    const { email, password } = loginSchema.parse(req.body);
    if (email === 'admin@admin.com' && password === '123456') {
      const token = jwt.sign({ email, rol: 'admin' }, process.env.SECRET_KEY, { expiresIn: '1h' });
      res.json({ token });
    } else {
      res.status(401).json({ error: 'Credenciales inválidas' });
    }
  } catch (error) {
    res.status(400).json({ error: error.errors });
  }
});

// Actividad 5: Middleware verificarToken
function verificarToken(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ error: 'Token faltante' });

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;
    next();
  } catch {
    res.status(403).json({ error: 'Token inválido' });
  }
}

// Actividad 5: Ruta protegida /perfil
app.get('/perfil', verificarToken, (req, res) => {
  res.json({ message: 'Perfil accedido', user: req.user });
});

// Actividad 8: Ruta /admin protegida por rol
function verificarAdmin(req, res, next) {
  verificarToken(req, res, () => {
    if (req.user.rol === 'admin') {
      next();
    } else {
      res.status(403).json({ error: 'Acceso denegado: no sos admin' });
    }
  });
}

app.get('/admin', verificarAdmin, (req, res) => {
  res.json({ message: 'Acceso autorizado como admin' });
});

// Actividad 10: POST /registro con Zod
const registroSchema = z.object({
  nombre: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6)
});

app.post('/registro', (req, res) => {
  try {
    const nuevoUsuario = registroSchema.parse(req.body);
    res.status(201).json({ message: 'Registro exitoso', data: nuevoUsuario });
  } catch (error) {
    res.status(400).json({ error: error.errors });
  }
});


// Servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

