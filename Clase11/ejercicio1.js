/*1. Simulación de Tiempo de Respuesta de un Servidor 
Imagina que quieres simular cómo responde un servidor cuando un cliente 
realiza una petición. Para este ejercicio, el servidor tiene un tiempo de respuesta 
variable (aleatorio) entre 1 y 3 segundos. Debes escribir una función llamada 
simulacionServidor que simule este comportamiento utilizando async y await. 
La función deberá: 
• Tener un retardo de tiempo aleatorio. 
• Retornar el mensaje "Servidor listo" una vez que haya transcurrido el 
tiempo. 
Este ejercicio te ayudará a entender cómo gestionar el tiempo en procesos 
asíncronos, fundamental cuando trabajamos con peticiones de red en el 
desarrollo web. */

// Función que simula un retardo
function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Función principal con async/await
async function simulacionServidor() {
  const tiempo = Math.floor(Math.random() * 2000) + 1000; // entre 1000 y 3000 ms
  console.log(` Simulando respuesta del servidor... (esperando ${tiempo}ms)`);

  await esperar(tiempo);

  return " Servidor listo";
}

// Ejecutar la simulación
simulacionServidor()
  .then(mensaje => console.log(mensaje))
  .catch(error => console.error(" Error en la simulación:", error));
