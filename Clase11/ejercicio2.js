/*2. Lectura de Datos con Retraso Simulado y Manejo de Errores 
Escribe una función que simule la obtención de datos de una base de datos o 
API. La función debe simular un retraso de 2 segundos para obtener los datos. 
Sin embargo, en ocasiones esta operación puede fallar (simula este fallo 
lanzando un error manualmente). 
Detalles: 
• Utiliza async y await para hacer que la función sea asíncrona. 
• Usa try/catch para capturar posibles errores. 
• Si todo va bien, muestra el mensaje "Datos obtenidos con éxito". 
• En caso de error, muestra "Error al leer datos". 
Esta simulación es muy útil para ver cómo manejar errores en operaciones de 
obtención de datos, una tarea común en programación backend.*/


// Simula una operación asincrónica con posible fallo

async function obtenerDatos() {
  const tiempoRetraso = 2000; 

  try {
    console.log(" Consultando base de datos...");

    await new Promise((resolve, reject) => {
      setTimeout(() => {
        const exito = Math.random() > 0.3; 
        if (exito) {
          resolve();
        } else {
          reject(new Error("Fallo en la conexión o lectura"));
        }
      }, tiempoRetraso);
    });

    console.log(" Datos obtenidos con éxito");
  } catch (error) {
    console.error("  Error al leer datos:", error.message);
  }
}

// Ejecuta la simulación

obtenerDatos();
