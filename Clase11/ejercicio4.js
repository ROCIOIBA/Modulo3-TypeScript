/*4. Simulación de Proceso de Pago Asíncrono con Manejo de Errores 
Diseña una función que simule un proceso de pago que tarda 3 segundos en 
completarse. Si el monto del pago es superior a $1000, el proceso debe fallar y 
lanzar un error. Utiliza try/catch para manejar el error de manera adecuada. 
Esta simulación es relevante para entender cómo gestionar errores en procesos 
financieros o de pago, en los cuales las validaciones son cruciales. */

async function procesarPago(monto) {
  const tiempoRetraso = 3000;

  try {
    console.log(`Iniciando proceso de pago por $${monto}...`);

    await new Promise((resolve, reject) => {
      setTimeout(() => {
        if (monto > 1000) {
          reject(new Error("Monto excede el límite permitido"));
        } else {
          resolve();
        }
      }, tiempoRetraso);
    });

    console.log("Pago procesado con éxito");
  } catch (error) {
    console.error("Error en el proceso de pago:", error.message);
  }
}

// Ejecutar la simulación
procesarPago(500);
procesarPago(1500);