/*3. Ejecución de Múltiples Consultas en Paralelo 
Simulemos un caso donde un sistema necesita realizar varias consultas a 
distintos servicios externos de manera simultánea. Escribe tres funciones que 
simulen una consulta, cada una con un tiempo de respuesta diferente (1, 2 y 3 
segundos). Luego, crea una función que ejecute estas tres consultas en paralelo 
usando Promise.all, de modo que se esperen los tres resultados antes de 
continuar. 
Esta técnica te permitirá comprender cómo hacer más eficientes las operaciones 
asíncronas independientes ejecutándolas en paralelo. */

// Simulación de consulta a un servicio externo
function consultaServicio(nombre, tiempo) {
  return new Promise((resolve) => {
    console.log(` Iniciando consulta a ${nombre} (tiempo: ${tiempo}ms)...`);
    setTimeout(() => {
      resolve(` Respuesta de ${nombre} recibida`);
    }, tiempo);
  });
}

// Función que ejecuta todas las consultas en paralelo
async function ejecutarConsultasParalelas() {
  try {
    const resultados = await Promise.all([
      consultaServicio("Servicio Usuarios", 1000),
      consultaServicio("Servicio Productos", 2000),
      consultaServicio("Servicio Ventas", 3000)
    ]);

    console.log("Todas las consultas completadas:");
    resultados.forEach(respuesta => console.log(respuesta));
  } catch (error) {
    console.error(" Error en alguna de las consultas:", error);
  }
}

// Ejecutar la simulación
ejecutarConsultasParalelas();
