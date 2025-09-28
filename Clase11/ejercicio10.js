/*10. Simulación de Actualización de Inventario con Validación de Stock 
Desarrolla una función que simule la actualización de un inventario después de 
una compra. Si el inventario es insuficiente (cantidad <= 0), la actualización 
debe fallar y lanzar un error. 
Especificaciones: 
• La función actualizarInventario debe tomar un parámetro cantidad y 
simular un tiempo de actualización de 1.5 segundos. 
• Si la cantidad es mayor a 0, la función debe retornar el mensaje 
"Inventario actualizado". 
• En caso contrario, debe lanzar el error "Error: inventario insuficiente". 
• Usa try/catch en una función principal para manejar el error de manera 
adecuada. */

// Simula la actualización del inventario

function actualizarInventario(cantidad) {
  return new Promise((resolve, reject) => {
    console.log("  Procesando actualización de inventario...");

    setTimeout(() => {
      if (cantidad > 0) {
        resolve("  Inventario actualizado");
      } else {
        reject(new Error(" Error: inventario insuficiente"));
      }
    }, 1500);
  });
}

// Función principal que maneja el proceso y errores

async function procesarCompra(cantidad) {
  try {
    const mensaje = await actualizarInventario(cantidad);
    console.log(mensaje);
  } catch (error) {
    console.error(" Fallo en la actualización:", error.message);
  }
}

// Ejemplos de uso
procesarCompra(5);   
procesarCompra(0);   
procesarCompra(-3);  
