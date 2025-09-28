/*Ejercicio 4: Obtener Información de un País por Nombre 
1. Crea un archivo getCountry.js. 
2. Escribe una función que reciba el nombre de un país como parámetro, 
realice una solicitud a la API de REST Countries, y devuelva el nombre, 
capital y región del país. 
3. Muestra estos datos en la consola. 
Pistas: 
• La URL para buscar un país es 
https://restcountries.com/v3.1/name/{name}. 
• La respuesta contiene un arreglo; accede al primer objeto con [0] para 
extraer la información. */

async function obtenerPais(nombrePais) {
  try {
    const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(nombrePais)}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Error en la solicitud: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      throw new Error(`No se encontró información para el país "${nombrePais}"`);
    }

    const pais = data[0];
    const nombre = pais.name?.common || 'Nombre no disponible';
    const capital = pais.capital?.[0] || 'Capital no disponible';
    const region = pais.region || 'Región no disponible';

    console.log(` País: ${nombre}`);
    console.log(` Capital: ${capital}`);
    console.log(` Región: ${region}`);
  } catch (error) {
    console.error(' Error al obtener datos del país:', error.message);
  }
}

obtenerPais('Argentina');
