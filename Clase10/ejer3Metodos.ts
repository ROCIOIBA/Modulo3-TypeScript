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
devuelva el mensaje: "No se pudo completar la operación: [API que falló]".*/

function consultarAPI(api: string, tiempo: number, exito: boolean): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (exito) {
        resolve(`Datos de ${api} recibidos`);
      } else {
        reject(`Error al consultar ${api}`);
      }
    }, tiempo);
  });
} 



function gestionarConsultas() {
  Promise.all([
    consultarAPI("usuarios", 2000, true),
    consultarAPI("productos", 3000, false),
    consultarAPI("ventas", 4000, true)
  ])
    .then(resultados => {
      console.log("✅ Todas las consultas fueron exitosas:");
      resultados.forEach(res => console.log(res));
    })
    .catch(error => {
      console.log("🚫 Error en la consulta:");
      console.log(error);
    });
}function consultarUsuarios(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.3
        ? resolve("👤 Usuarios obtenidos correctamente")
        : reject("No se pudo completar la operación: API de usuarios");
    }, 2000);
  });
}

function consultarProductos(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.3
        ? resolve("🛍️ Productos obtenidos correctamente")
        : reject("No se pudo completar la operación: API de productos");
    }, 3000);
  });
}

function consultarVentas(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.3
        ? resolve("📈 Ventas obtenidas correctamente")
        : reject("No se pudo completar la operación: API de ventas");
    }, 4000);
  });
}
function ejecutarConsultas() {
  Promise.all([
    consultarUsuarios(),
    consultarProductos(),
    consultarVentas()
  ])
    .then(resultados => {
      console.log("✅ Todas las consultas fueron exitosas:");
      resultados.forEach(res => console.log(res));
    })
    .catch(error => {
      console.log("🚫 Error en la consulta:");
      console.log(error);
    });
}


gestionarConsultas();
ejecutarConsultas();



