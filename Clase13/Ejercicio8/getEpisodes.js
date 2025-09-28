/*Ejercicio 8: Lista de Episodios de una Serie 
1. Crea un archivo getEpisodes.js. 
2. Realiza una solicitud a la API de TVMaze para obtener la lista de episodios 
de una serie específica (puedes usar el nombre “Friends” como ejemplo). 
3. Muestra en la consola los nombres de los episodios y sus números de 
temporada. 
Pistas: 
• La URL para obtener episodios es 
https://api.tvmaze.com/singlesearch/shows?q=nombre_de_la_serie&embe
 d=episodes. 
• Los episodios están dentro de _embedded.episodes. */// getEpisodes.js

const fetch = require('node-fetch'); // Si estás en Node.js

/**
 * Obtiene la lista de episodios de una serie desde TVMaze
 * @param {string} nombreSerie - Nombre de la serie (ej. "Friends")
 */
async function obtenerEpisodios(nombreSerie) {
  try {
    if (!nombreSerie || typeof nombreSerie !== 'string') {
      throw new Error('❌ Debes proporcionar un nombre de serie válido.');
    }

    const url = `https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(nombreSerie)}&embed=episodes`;
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error(`❌ No se pudo obtener la serie "${nombreSerie}". Código: ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    const episodios = datos._embedded?.episodes;

    if (!episodios || episodios.length === 0) {
      console.log(`📭 No se encontraron episodios para "${nombreSerie}".`);
      return;
    }

    console.log(`📺 Episodios de "${nombreSerie}":`);
    episodios.forEach(ep => {
      console.log(`📦 Temporada ${ep.season} - Episodio ${ep.number}: ${ep.name}`);
    });
  } catch (error) {
    console.error(error.message);
  }
}

// --- Ejemplo de uso ---
obtenerEpisodios('Friends');

//obtenerEpisodios('The Office');
obtenerEpisodios(''); // Prueba con un nombre inválido