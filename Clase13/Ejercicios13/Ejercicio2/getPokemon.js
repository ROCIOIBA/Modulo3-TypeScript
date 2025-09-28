/*Ejercicio 2: Obtener Información de un Pokémon Específico 
Descripción: 
1. Crea un archivo getPokemon.js. 
2. Usando fetch, realiza una solicitud a la API de PokeAPI para obtener 
información sobre el Pokémon "Bulbasaur". 
3. Extrae el nombre y los tipos de Bulbasaur y muestra estos datos en la 
consola. 
Pistas: 
• La URL para Bulbasaur es https://pokeapi.co/api/v2/pokemon/1. 
• Los tipos de Pokémon se encuentran en types dentro de la respuesta.*/


const URL = "https://pokeapi.co/api/v2/pokemon/1";

async function getBulbasaurInfo() {
  try {
    const response = await fetch(URL);
    
    if (!response.ok) {
      throw new Error(`Error en la solicitud: ${response.status}`);
    }

    const data = await response.json();

    // Extraer nombre
    const nombre = data.name;

    // Extraer tipos
    const tipos = data.types.map(tipo => tipo.type.name);

    // Mostrar en consola
    console.log(`Nombre: ${nombre}`);
    console.log(`Tipos: ${tipos.join(', ')}`);
  } catch (error) {
    console.error('Hubo un problema al obtener los datos del Pokémon:', error.message);
  }
}

getBulbasaurInfo();// Llamada a la función para obtener y mostrar la información de Bulbasaur




