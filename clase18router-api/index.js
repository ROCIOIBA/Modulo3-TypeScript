const express = require('express');
const cors = require('cors');


const app = express();

app.use(express.json()); // Middleware para recibir JSON
app.use(cors()); // Habilitar CORS para todas las rutas

// Ejercicio 1: Rutas GET y POST simples
app.get('/hello', (req, res) => {
  res.json({ message: 'Hola, mundo!' });
});

app.post('/hello', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Falta el campo name' });
  res.json({ message: `Hola, ${name}!` });
});

// Ejercicio 2: Parámetros dinámicos
app.get('/greet/:name', (req, res) => {
  const { name } = req.params;
  res.json({ message: `Hola, ${name}!` });
});

// Ejercicio 3: Validación de datos
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
  }
  res.json({ message: 'Usuario registrado con éxito!' });
});

// Ejercicio 4: CRUD básico (parte inicial)
const users = [];

app.get('/users', (req, res) => {
  res.json(users);
});

app.post('/users', (req, res) => {
  const { id, name, email } = req.body;
  if (!id || !name || !email) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
  }
  const newUser = { id, name, email };
  users.push(newUser);
  res.json({ message: 'Usuario creado', user: newUser });
});

// Ejercicio 5: Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
