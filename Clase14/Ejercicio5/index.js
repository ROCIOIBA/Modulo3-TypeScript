/*Ejercicio 5: Agregar múltiples usuarios con validación Crea un endpoint POST que permita agregar múltiples usuarios en una sola solicitud. El cuerpo de la solicitud debe ser un arreglo de objetos con name y email. • Si algún objeto del arreglo no tiene los campos requeridos, responde con un error 400 indicando específicamente qué usuario es inválido. • 
Si todo está correcto, agrega los usuarios a la lista y responde con la lista actualizada.*/





const express = require('express');
const app = express();
app.use(express.json());

// 🧪 Simulación de base de datos en memoria
let usuarios = [
  { id: 1, name: 'Ana', email: 'ana@example.com' },
  { id: 2, name: 'Luis', email: 'luis@example.com' }
];

// 🧵 Generador de ID incremental
let nextId = 3;

// 🧙‍♀️ Endpoint POST para agregar múltiples usuarios
app.post('/users', (req, res) => {
  const nuevosUsuarios = req.body;

  // 🛡️ Validación: debe ser un array
  if (!Array.isArray(nuevosUsuarios)) {
    return res.status(400).json({ error: 'El cuerpo debe ser un arreglo de usuarios.' });
  }

  // 🔍 Validación individual de cada usuario
  const errores = [];
  nuevosUsuarios.forEach((usuario, index) => {
    if (!usuario.name || !usuario.email) {
      errores.push(`Usuario en posición ${index} es inválido: falta name o email.`);
    }
  });

  if (errores.length > 0) {
    return res.status(400).json({ error: '❌ Validación fallida.', detalles: errores });
  }

  // ✅ Agregar usuarios válidos
  const agregados = nuevosUsuarios.map(u => ({
    id: nextId++,
    name: u.name,
    email: u.email
  }));

  usuarios.push(...agregados);

  res.json({
    mensaje: '✅ Usuarios agregados correctamente.',
    usuarios
  });
});

// 🚀 Inicio del servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
