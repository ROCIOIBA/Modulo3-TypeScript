/*Ejercicio 5: Promesas Anidadas - Flujo Completo de Registro y Bienvenida 
Consigna: 
Crea una secuencia de promesas que simulen el flujo de un usuario que se 
registra en una plataforma y luego recibe un mensaje de bienvenida. La 
secuencia debe ser: 
1. Registrar Usuario (promesa que tarda 2 segundos). 
2. Enviar Email de Bienvenida (promesa que tarda 1 segundo). 
3. Mostrar Mensaje Final al completar ambas tareas. 
Si alguna de las promesas falla, debe imprimirse un mensaje de error.*/

function registrarUsuario(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.2
        ? resolve("👤 Usuario registrado exitosamente")
        : reject("❌ Error al registrar el usuario");
    }, 2000);
  });
}

function enviarEmailBienvenida(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.2
        ? resolve("📧 Email de bienvenida enviado")
        : reject("❌ Error al enviar el email de bienvenida");
    }, 1000);
  });
}
function flujoRegistro() {
  registrarUsuario()
    .then(resultadoRegistro => {
      console.log(resultadoRegistro);
      return enviarEmailBienvenida();
    })
    .then(resultadoEmail => {
      console.log(resultadoEmail);
      console.log("🎉 Proceso completo: Usuario registrado y bienvenido");
    })
    .catch(error => {
      console.log("🚨 Se produjo un error en el proceso:");
      console.log(error);
    });
}
flujoRegistro();
