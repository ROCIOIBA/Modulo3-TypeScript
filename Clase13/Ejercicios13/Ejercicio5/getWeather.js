/*Ejercicio 5: Información Meteorológica por Ciudad 1. Crea un archivo getWeather.js.
2. Escribe una función que reciba el nombre de una ciudad y realice una solicitud a la API de OpenWeatherMap 
para obtener el clima actual de esa ciudad (requiere clave de API gratuita). 
3. Extrae y muestra en la consola la temperatura y la descripción del clima.
 Pistas: • Usa fetch("https://api.openweathermap.org/data/2.5/weather?q=" + ciudad + "&appid=TU_API_KEY").
  • La temperatura está en main.temp y la descripción en weather[0].description dentro de la respuesta.*/



async function obtenerClima(ciudad) {
  const apiKey = "a67c40ab8d21dbc613d46af4bf66da80";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(ciudad)}&appid=${apiKey}&units=metric&lang=es`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`❌ Error al obtener el clima de "${ciudad}": ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const temperatura = data.main?.temp;
    const descripcion = data.weather?.[0]?.description;

    if (temperatura === undefined || !descripcion) {
      throw new Error(`❌ No se pudo extraer la información del clima para "${ciudad}".`);
    }

    console.log(`🌤️ Clima en ${ciudad}:`);
    console.log(`🌡️ Temperatura: ${temperatura}°C`);
    console.log(`📝 Descripción: ${descripcion}`);
  } catch (error) {
    console.error(error.message);
  }
}

obtenerClima('Buenos Aires');

obtenerClima('New York');
obtenerClima(''); // Prueba con un nombre inválido
