/*Ejercicio 7: Obtener Información de un Usuario por ID 
1. Crea un archivo getUser.js. 
2. Usando fetch, realiza una solicitud a la API de JSONPlaceholder para 
obtener la información de un usuario específico. 
3. Extrae y muestra en la consola el nombre, nombre de usuario y correo 
electrónico del usuario. 
Pistas: 
• La URL para buscar un usuario es 
https://jsonplaceholder.typicode.com/users/{id}. */

const fetch = require('node-fetch'); // 👈 Importación correcta

async function obtenerUsuario(id) {
  try {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('❌ El ID debe ser un número entero positivo.');
    }

    const url = `https://jsonplaceholder.typicode.com/users/${id}`;
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error(`❌ No se encontró el usuario con ID ${id}. Código: ${respuesta.status}`);
    }

    const usuario = await respuesta.json();

    const nombre = usuario.name || 'No disponible';
    const username = usuario.username || 'No disponible';
    const email = usuario.email || 'No disponible';

    console.log(`👤 Nombre: ${nombre}`);
    console.log(`🆔 Usuario: ${username}`);
    console.log(`📧 Email: ${email}`);
  } catch (error) {
    console.error(error.message);
  }
}

obtenerUsuario(3);
obtenerUsuario(15); // Prueba con un ID inválido
obtenerUsuario(-1);