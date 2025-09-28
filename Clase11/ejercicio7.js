
/*7. Simulación de Recuperación de Contraseña 
Crea una función que simule un proceso de recuperación de contraseña en el 
cual se envía un correo electrónico al usuario. Esta función debe tardar 3 
segundos en completarse y retornar un mensaje confirmando que el correo de 
recuperación ha sido enviado. 
Especificaciones: 
• La función debe llamarse recuperarContrasena y recibir como parámetro 
el correo electrónico del usuario. 
• Después de un retardo de 3 segundos, debe retornar el mensaje "Correo 
de recuperación enviado a [correo]". 
• En una función iniciarRecuperacion, llama a recuperarContrasena e 
imprime el mensaje cuando se complete la operación. 
Este ejercicio muestra cómo se manejan operaciones asíncronas en procesos de 
recuperación de contraseñas, una funcionalidad común en aplicaciones web. */

// Función que simula el envío del correo de recuperación

function recuperarContrasena(correo) {
  return new Promise((resolve) => {
    console.log(` Enviando correo de recuperación a ${correo}...`);
    setTimeout(() => {
      resolve(` Correo de recuperación enviado a ${correo}`);
    }, 3000);
  });
}

// Función principal que inicia el proceso de recuperación

async function iniciarRecuperacion(correo) {
  try {
    const mensaje = await recuperarContrasena(correo);
    console.log(mensaje);
  } catch (error) {
    console.error(" Error en la recuperación de contraseña:", error.message);
  }
}

// Ejemplo de uso
iniciarRecuperacion("mirta.dev@example.com");
