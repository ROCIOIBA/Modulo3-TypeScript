/*Ejercicio 4: Promise.race() - Carrera entre Tareas 
Consigna: 
Crea tres promesas que representen tareas con tiempos de ejecución aleatorios. 
Usa Promise.race() para que el programa imprima solo la primera tarea que se 
complete. Luego: 
1. Asegúrate de que se imprime qué tarea ganó la carrera. 
2. Controla posibles errores si alguna de las promesas falla. */

  function tarea(nombre) {
  return new Promise((resolve, reject) => {
    const tiempo = Math.floor(Math.random() * 3000) + 1000; // entre 1 y 4 segundos
    console.log(` Iniciando tarea: ${nombre} (tiempo estimado: ${tiempo}ms)`);

    setTimeout(() => {
      const exito = Math.random() > 0.2; // 80% de probabilidad de éxito

      if (exito) {
        resolve(` La tarea "${nombre}" ganó la carrera en ${tiempo}ms`);
      } else {
        reject(` Error en la tarea: ${nombre}`);
      }
    }, tiempo);
  });
}

// Crear las tres tareas
const tareaA = tarea("Descargar archivo");
const tareaB = tarea("Procesar imagen");
const tareaC = tarea("Enviar datos");

// Ejecutar la carrera
Promise.race([tareaA, tareaB, tareaC])
  .then(resultado => console.log(resultado))
  .catch(error => console.error(error));
