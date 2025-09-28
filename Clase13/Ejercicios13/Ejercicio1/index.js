/*Ejercicio 1: Consultar Información de una API Pública 
Descripción: 
1. Crea un archivo index.js. 
2. Usando el método fetch en Node.js, realiza una solicitud a la API de Rick 
and Morty. 
3. Extrae el nombre del primer personaje de la respuesta y muéstralo en la 
consola. 
Pistas: 
• Usa fetch(url) para hacer la solicitud y .then(response => response.json()) 
para procesar el JSON. 
• Accede a results[0].name para obtener el nombre del primer personaje.*/





async function fetchFirstCharacter() {
  try {
    const response = await fetch('https://rickandmortyapi.com/api/character');
    if (!response.ok) {
      throw new Error(`Error en la solicitud: ${response.status}`);
    }
    const data = await response.json();
    console.log(data.results[0].name);
  } catch (error) {
    console.error('Hubo un problema al obtener los datos:', error.message);
  }
}

fetchFirstCharacter();




