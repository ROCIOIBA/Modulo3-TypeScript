/*Ejercicio 4: Promise.race() - Carrera entre Tareas 
Consigna: 
Crea tres promesas que representen tareas con tiempos de ejecución aleatorios. 
Usa Promise.race() para que el programa imprima solo la primera tarea que se 
complete. Luego: 
1. Asegúrate de que se imprime qué tarea ganó la carrera. 
2. Controla posibles errores si alguna de las promesas falla. */

function tareaA(): Promise<string> {
  return new Promise((resolve, reject) => {
    const tiempo = Math.floor(Math.random() * 5000) + 1000; // Entre 1 y 5 segundos
    setTimeout(() => {
      Math.random() > 0.2
        ? resolve(`🏁 Tarea A completada en ${tiempo} ms`)
        : reject("❌ Error en la Tarea A");
    }, tiempo);
  });
}

function tareaB(): Promise<string> {
  return new Promise((resolve, reject) => {
    const tiempo = Math.floor(Math.random() * 5000) + 1000; // Entre 1 y 5 segundos
    setTimeout(() => {
      Math.random() > 0.2
        ? resolve(`🏁 Tarea B completada en ${tiempo} ms`)
        : reject("❌ Error en la Tarea B");
    }, tiempo);
  });
}

function tareaC(): Promise<string> {
  return new Promise((resolve, reject) => {
    const tiempo = Math.floor(Math.random() * 5000) + 1000; // Entre 1 y 5 segundos
    setTimeout(() => {
      Math.random() > 0.2
        ? resolve(`🏁 Tarea C completada en ${tiempo} ms`)
        : reject("❌ Error en la Tarea C");
    }, tiempo);
  });
}

function ejecutarCarrera() {
  Promise.race([
    tareaA(),
    tareaB(),
    tareaC()
  ])
    .then(resultado => {
      console.log("🎉 ¡Ganadora de la carrera!");
      console.log(resultado);
    })
    .catch(error => {
      console.log("🚨 La primera tarea en completarse falló:");
      console.log(error);
    });
}


