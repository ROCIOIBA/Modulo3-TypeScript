/*Ejercicio 3: Crear un Servicio de Búsqueda de Películas 
Descripción: 
1. Crea un archivo searchMovie.js. 
2. Escribe una función que reciba el título de una película como parámetro, 
realice una solicitud a la API de OMDb y devuelva el título y el año de 
lanzamiento de la primera película que coincida con la búsqueda. 
(Requiere clave de API gratuita). 
3. Llama a esta función pasando un título, y muestra el resultado en la 
consola. 
Pistas: 
• Usa fetch("https://www.omdbapi.com/?s=" + titulo + 
"&apikey=TU_API_KEY") para realizar la solicitud. 
• La respuesta contiene una lista de películas en Search; accede a la primera 
película con Search[0].*/




// Reemplaza con tu clave de API gratuita de OMDb
const API_KEY = 'TU_API_KEY'; // ← reemplazar por tu clave real

async function buscarPelicula(titulo) {
  try {
    const url = `https://www.omdbapi.com/?s=${encodeURIComponent(titulo)}&apikey=${API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Error en la solicitud: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === 'False' || !data.Search || data.Search.length === 0) {
      throw new Error(`No se encontraron resultados para "${titulo}"`);
    }

    const primera = data.Search[0];
    console.log(` Título: ${primera.Title}`);
    console.log(` Año: ${primera.Year}`);
  } catch (error) {
    console.error(' Error al buscar la película:', error.message);
  }
}

// Ejemplo de uso
buscarPelicula('Inception');
buscarPelicula('The Matrix');