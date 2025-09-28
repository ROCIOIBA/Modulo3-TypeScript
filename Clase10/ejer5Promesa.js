/*Ejercicio 5: Promesas Anidadas - Flujo Completo de Registro y Bienvenida 
Consigna: 
Crea una secuencia de promesas que simulen el flujo de un usuario que se 
registra en una plataforma y luego recibe un mensaje de bienvenida. La 
secuencia debe ser: 
1. Registrar Usuario (promesa que tarda 2 segundos). 
2. Enviar Email de Bienvenida (promesa que tarda 1 segundo). 
3. Mostrar Mensaje Final al completar ambas tareas. 
Si alguna de las promesas falla, debe imprimirse un mensaje de error.*/




function registrarUsuario(nombre) {
  return new Promise((resolve, reject) => {
    console.log(` Registrando usuario: ${nombre}...`);
    setTimeout(() => {
      const exito = Math.random() > 0.2; // 80% de probabilidad de éxito
      if (exito) {
        resolve(nombre);
      } else {
        reject(" Error al registrar el usuario.");
      }
    }, 2000);
  });
}

function enviarEmailBienvenida(nombre) {
  return new Promise((resolve, reject) => {
    console.log(` Enviando email de bienvenida a ${nombre}...`);
    setTimeout(() => {
      const exito = Math.random() > 0.2;
      if (exito) {
        resolve(` Email enviado a ${nombre}`);
      } else {
        reject(" Error al enviar el email de bienvenida.");
      }
    }, 1000);
  });
}

// Flujo completo
registrarUsuario("MirtaDev")
  .then(nombre => {
    return enviarEmailBienvenida(nombre);
  })
  .then(mensaje => {
    console.log(mensaje);
    console.log(" Registro completo. ¡Bienvenida a la plataforma!");
  })
  .catch(error => {
    console.error(" Ocurrió un error en el proceso:");
    console.error(error);
  });
