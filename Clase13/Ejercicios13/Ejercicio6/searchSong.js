/*Ejercicio 6: Buscar Canción por Título 1. Crea un archivo searchSong.js. 2. Escribe una función que reciba el título de una canción y realice una solicitud a la API de iTunes para buscar la canción. 3. Muestra en la consola el nombre de la canción y el artista. Pistas: • La URL de búsqueda es https://itunes.apple.com/search?term={song_title}&limit=1. • La información de la canción se encuentra en el primer resultado del arreglo de resultados.

async function buscarCancion(tituloCancion) {// searchSong.js

const fetch = require('node-fetch'); // Si estás en Node.js

/**
 * Busca una canción por título en la API de iTunes
 * @param {string} titulo - Título de la canción
 */
async function buscarCancion(titulo) {
  try {
    if (!titulo || typeof titulo !== 'string') {
      throw new Error('❌ Debes proporcionar un título válido.');
    }

    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(titulo)}&limit=1`;

    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      throw new Error(`❌ Error en la solicitud: ${respuesta.status} ${respuesta.statusText}`);
    }

    const datos = await respuesta.json();
    const resultado = datos.results?.[0];

    if (!resultado) {
      console.log(`🔍 No se encontró ninguna canción con el título "${titulo}".`);
      return;
    }

    const nombreCancion = resultado.trackName || 'Nombre no disponible';
    const artista = resultado.artistName || 'Artista no disponible';

    console.log(`🎶 Canción: ${nombreCancion}`);
    console.log(`🎤 Artista: ${artista}`);
  } catch (error) {
    console.error(error.message);
  }
}

// --- Ejemplo de uso ---
buscarCancion('Bohemian Rhapsody');
buscarCancion('Imagine');
buscarCancion('Hotel California');
buscarCancion('');