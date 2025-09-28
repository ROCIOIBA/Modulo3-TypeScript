/*Ejercicio 3: Métodos Estáticos - Gestionar múltiples tareas con Promise.all() 
Consigna: 
Simula la consulta a tres APIs diferentes que devuelven información sobre 
usuarios, productos y ventas. Cada consulta debe realizarse usando una función 
que retorne una promesa. Usa Promise.all() para esperar a que todas las 
consultas se completen y luego: 
1. Imprime un mensaje con los resultados si todas las consultas fueron 
exitosas. 
2. Si alguna falla, imprime un mensaje de error. 
3. Usa un retraso distinto para cada promesa (por ejemplo, 2, 3 y 4 
segundos). 
Opcional: Modifica el comportamiento para que si alguna consulta falla, se 
devuelva el men
saje: "No se pudo completar la operación: [API que falló]".*/


function consultarAPI(nombreAPI, tiempo) {
  return new Promise((resolve, reject) => {
    console.log(` Consultando API de ${nombreAPI}...`);

    setTimeout(() => {
      const exito = Math.random() > 0.3; // 70% de probabilidad de éxito

      if (exito) {
        resolve(` Datos de ${nombreAPI} recibidos`);
      } else {
        reject(` No se pudo completar la operación: ${nombreAPI}`);
      }
    }, tiempo);
  });
}

// Simulación de las tres consultas
const consultaUsuarios = consultarAPI("Usuarios", 2000);
const consultaProductos = consultarAPI("Productos", 3000);
const consultaVentas = consultarAPI("Ventas", 4000);

// Ejecutar todas las consultas en paralelo
Promise.all([consultaUsuarios, consultaProductos, consultaVentas])
  .then(resultados => {
    console.log(" Todas las consultas fueron exitosas:");
    resultados.forEach(resultado => console.log(resultado));
  })
  .catch(error => {
    console.error(" Error en alguna consulta:");
    console.error(error);
  });


