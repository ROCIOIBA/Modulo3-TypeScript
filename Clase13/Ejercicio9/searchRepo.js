/*Ejercicio 9: Buscar GitHub Repositorios por Término 
1. Crea un archivo searchRepo.js. 
2. Escribe una función que reciba un término de búsqueda y realice una 
solicitud a la API de GitHub para obtener repositorios que coincidan con 
el término. 
3. Muestra en la consola el nombre del repositorio y la descripción de los 
primeros cinco resultados. 
Pistas: 
• La URL de búsqueda es 
https://api.github.com/search/repositories?q={query}&per_page=5. */// searchRepo.js

const fetch = require('node-fetch'); // Si estás en Node.js

/**
 * Busca repositorios en GitHub por término
 * @param {string} termino - Término de búsqueda (ej. "typescript")
 */
async function buscarRepositorios(termino) {
  try {
    if (!termino || typeof termino !== 'string') {
      throw new Error('❌ Debes proporcionar un término de búsqueda válido.');
    }

    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(termino)}&per_page=5`;
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error(`❌ Error en la solicitud: ${respuesta.status} ${respuesta.statusText}`);
    }

    const datos = await respuesta.json();
    const repositorios = datos.items;

    if (!repositorios || repositorios.length === 0) {
      console.log(`📭 No se encontraron repositorios para "${termino}".`);
      return;
    }

    console.log(`🔍 Repositorios relacionados con "${termino}":`);
    repositorios.forEach((repo, index) => {
      console.log(`\n📦 ${index + 1}. ${repo.name}`);
      console.log(`📝 Descripción: ${repo.description || 'Sin descripción'}`);
    });
  } catch (error) {
    console.error(error.message);
  }
}

// --- Ejemplo de uso ---
buscarRepositorios('typescript');
buscarRepositorios('node-fetch');
buscarRepositorios(''); // Prueba con un término inválido