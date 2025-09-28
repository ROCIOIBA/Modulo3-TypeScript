Actividades: 
Ejercicio 1: Creando un Endpoint GET para listar usuarios 
Consigna: Imagina que tienes una aplicación que necesita mostrar una lista de 
usuarios. Tu tarea es crear un endpoint GET en Express que responda con un 
listado de usuarios en formato JSON. Cada usuario debe tener un nombre 
(name) y un correo electrónico (email). 
Utiliza el método res.json() para enviar la respuesta. Asegúrate de que el 
servidor funcione correctamente en el puerto 3000 y de imprimir un mensaje en 
la consola al iniciarlo. 
Ejercicio 2: Crear un Endpoint POST para agregar usuarios 
Consigna: Ahora vamos a permitir que el cliente agregue nuevos usuarios a la 
lista. Tu tarea es crear un endpoint POST que reciba los datos del usuario desde 
el cuerpo de la solicitud en formato JSON. Los datos deben incluir name y email. 
Si alguno de estos datos falta, el servidor debe responder con un error (código 
400). 
Recuerda usar express.json() como middleware para procesar los datos del 
cuerpo de la solicitud. 
Ejercicio 3: Usar parámetros dinámicos con :id 
Consigna: En este ejercicio, vamos a permitir que el cliente busque información 
de un usuario por su ID. Crea un endpoint GET que reciba un parámetro 
dinámico :id en la URL (por ejemplo, /users/1). Usa req.params para capturar 
este valor y busca al usuario correspondiente en una lista. Si no se encuentra el 
usuario, responde con un error 404. 
Ejercicio 4: Practicando desestructuración de objetos 
Consigna: Dado el siguiente objeto JSON enviado en el cuerpo de la solicitud: 
{ 
} 
"name": "Katherine Johnson", 
"email": "katherine@example.com", 
"age": 42 
Crea un endpoint POST que use desestructuración para extraer name y email. 
Luego, responde con un mensaje que incluya estos valores. Si el cliente envía 
datos incompletos, responde con un error 400. 
Ejercicio 5: Manejo de rutas y errores con Express 
Consigna: Crea un servidor que: 
1. Devuelva un mensaje de bienvenida (¡Bienvenida al servidor de Express!) al 
acceder a la ruta raíz /. 
2. Devuelva un error 404 (Ruta no encontrada) para cualquier ruta que no 
esté definida.