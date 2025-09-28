/*Ejercicio 2: Eliminar un usuario 
Crea un endpoint DELETE para eliminar un usuario de la lista utilizando un 
parámetro dinámico :id en la URL (por ejemplo, /users/1). 
• Si el usuario no existe, responde con un error 404. 
• Si el usuario es eliminado exitosamente, responde con un mensaje 
confirmando la eliminación. */

const express = require('express');
const app = express();
app.use(express.json());

// 🧪 Simulación de base de datos en memoria
let usuarios = [
  { id: 1, name: 'Ana', email: 'ana@example.com' },
  { id: 2, name: 'Luis', email: 'luis@example.com' }
];

// 🗑️ Endpoint DELETE para eliminar usuario
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);

  // 🔍 Validación de existencia
  if (index === -1) {
    return res.status(404).json({ error: `Usuario con ID ${id} no encontrado.` });
  }

  // ✅ Eliminación
  const eliminado = usuarios.splice(index, 1)[0];
  res.json({
    mensaje: `🗑️ Usuario "${eliminado.name}" eliminado correctamente.`,
    usuario: eliminado
  });
});

// 🚀 Inicio del servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
// Para probar, usa herramientas como Postman o curl para enviar solicitudes DELETE a http://localhost:3000/users/1.
// Por ejemplo: curl -X DELETE http://localhost:3000/users/1
// Verifica la respuesta y el estado del usuario en la lista.
// Usa GET http://localhost:3000/users para ver la lista actualizada.
