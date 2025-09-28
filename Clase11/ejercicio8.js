/*8. Simulación de Descarga de Archivos con Manejo de Errores 
Crea una función que simule la descarga de un archivo. Si el nombre del archivo 
es null o undefined, la descarga debe fallar y lanzar un error. Utiliza try/catch 
para manejar el error de manera adecuada. 
Detalles: 
• La función descargarArchivo debe recibir el nombre del archivo como 
parámetro. 
• Si el archivo es válido, simula la descarga con un retardo de 2 segundos y 
retorna el mensaje "Archivo [nombre] descargado". 
• En caso de que el nombre sea null o undefined, lanza el error "Error en la 
descarga". 
• Usa una función iniciarDescarga para invocar descargarArchivo y manejar 
el error. 
Este ejercicio refuerza el uso de try/catch en operaciones de descarga de 
archivos, algo muy útil cuando se manejan archivos en una aplicación. */

// Función que simula la descarga de un archivo

function descargarArchivo(nombreArchivo) {
  return new Promise((resolve, reject) => {
    console.log(" Iniciando descarga...");

    setTimeout(() => {
      if (nombreArchivo === null || nombreArchivo === undefined) {
        reject(new Error(" Error en la descarga: nombre de archivo inválido."));
      } else {
        resolve(` Archivo "${nombreArchivo}" descargado`);
      }
    }, 2000);
  });
}

// Función principal que maneja el proceso de descarga

async function iniciarDescarga(nombreArchivo) {
  try {
    const mensaje = await descargarArchivo(nombreArchivo);
    console.log(mensaje);
  } catch (error) {
    console.error(" Fallo en la descarga:", error.message);
  }
}

// Ejemplos de uso
iniciarDescarga("reporte_ventas.pdf");  
iniciarDescarga(null);                  
iniciarDescarga(undefined);            
