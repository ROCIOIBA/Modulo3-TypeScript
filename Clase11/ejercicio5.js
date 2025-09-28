/*5. Actualización Concurrente de Datos de Usuario y Pedidos 
En un sistema de e-commerce, las actualizaciones de datos de usuario y pedidos 
suelen ejecutarse de manera concurrente para mayor eficiencia. Escribe dos 
funciones asíncronas, una que actualice los datos del usuario y otra que 
actualice los pedidos, ambas con un tiempo de espera de 1.5 segundos. Usa 
Promise.all para ejecutar ambas funciones en paralelo y luego muestra un 
mensaje cuando ambas actualizaciones se hayan completado. */

async function actualizarDatosUsuario() {
  const tiempoEspera = 1500;
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Datos de usuario actualizados");
      resolve();
    }, tiempoEspera);
  });
}

async function actualizarPedidos() {
  const tiempoEspera = 1500;
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Pedidos actualizados");
      resolve();
    }, tiempoEspera);
  });
}

async function ejecutarActualizaciones() {
  await Promise.all([actualizarDatosUsuario(), actualizarPedidos()]);
  console.log("Todas las actualizaciones completadas");
}

// Ejecutar la simulación
ejecutarActualizaciones();


// Simula la actualización de datos del usuario

function actualizarUsuario() {
  return new Promise((resolve) => {
    console.log(" Actualizando datos del usuario...");
    setTimeout(() => {
      resolve(" Datos del usuario actualizados");
    }, 1500);
  });
}

// Simula la actualización de pedidos
function actualizarPedidos() {
  return new Promise((resolve) => {
    console.log(" Actualizando pedidos...");
    setTimeout(() => {
      resolve(" Pedidos actualizados");
    }, 1500);
  });
}

// Ejecuta ambas actualizaciones en paralelo
async function ejecutarActualizaciones() {
  try {
    const resultados = await Promise.all([
      actualizarUsuario(),
      actualizarPedidos()
    ]);

    console.log(" Todas las actualizaciones completadas:");
    resultados.forEach(res => console.log(res));
  } catch (error) {
    console.error(" Error en las actualizaciones:", error.message);
  }
}

// Ejecutar la simulación
ejecutarActualizaciones();
