/*9. Ejecución Condicional en Base a Resultados de Promesas 
Imagina que necesitas ejecutar una tarea sólo si otra ha sido exitosa. Crea una 
función tarea1 que simule la realización de una tarea en 2 segundos. Luego, 
escribe otra función tarea2 que dependa de la finalización exitosa de tarea1. Si 
tarea1 se completa, tarea2 debe ejecutarse; de lo contrario, no debe ejecutarse 
nada. 
Este ejercicio muestra cómo encadenar tareas y ejecutar una tarea 
condicionalmente en función del resultado de una promesa. */


// Simula una tarea que tarda 2 segundos en completarse

function tarea1() {
  return new Promise((resolve, reject) => {
    console.log(" Ejecutando tarea 1...");

    setTimeout(() => {
      const exito = true; // Cambia a false para simular fallo
      if (exito) {
        console.log(" Tarea 1 completada con éxito");
        resolve("Resultado de tarea 1");
      } else {
        console.log(" Tarea 1 falló");
        reject(new Error("Error en tarea 1"));
      }
    }, 2000);
  });
}

// Aca se ejecuta solo si tarea1 fue exitosa

function tarea2(resultadoAnterior) {
  console.log(" Ejecutando tarea 2 con:", resultadoAnterior);
  // Aquí podrías hacer algo más complejo
}

// Función principal que encadena las tareas

async function ejecutarTareas() {
  try {
    const resultado = await tarea1();
    tarea2(resultado);
  } catch (error) {
    console.error(" No se ejecutó tarea 2 porque falló tarea 1:", error.message);
  }
}

// Ejecutar el flujo

ejecutarTareas();
