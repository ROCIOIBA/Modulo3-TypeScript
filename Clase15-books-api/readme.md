Para API REST 
Crear una API básica 
Crea una API REST con un endpoint /books que devuelva una lista de 
libros en formato JSON. 
Método: GET. 
CRUD simple 
Ampliar el ejercicio anterior agregando endpoints para: 
▪ Crear un libro (POST /books). 
▪ Actualizar un libro existente (PUT /books/:id). 
▪ Eliminar un libro (DELETE /books/:id). 
Los datos pueden guardarse en un archivo database. 
Filtrado 
Agregar un endpoint /books?author=nombre para devolver solo los libros 
de un autor específico. 
Método: GET. 
Detalles de un recurso 
Crear un endpoint /books/:id que devuelva la información de un libro por 
su id. 
Si el libro no existe, devuelve un mensaje de error adecuado (404). 
Status codes y mensajes claros 
Revisar la API para que devuelva los códigos de estado HTTP 
correspondientes para cada caso, como 200, 201, 404, y 400. 
Para Middlewares 
Middleware global 
Crea un middleware global que registre en la consola un mensaje como 
"Solicitud recibida" para cualquier endpoint. 
Comprobar que el mensaje aparece cada vez que accedes a cualquier ruta 
de tu API. 
Solucion: app.use() con un console.log que diga por ejemplo “Middleware 
global: se recibió una solicitud” 
Middleware integrado de Express 
Modificar la API para poder recibir datos JSON en el cuerpo de las 
solicitudes. 
Solución: usar el middleware integrado express.json() 
Middleware de terceros 
Configurar cors como middleware global para permitir solicitudes desde 
cualquier origen. 
Comprobar que funcione accediendo desde Postman. 
Solucion: instalar cors y aplicarlo app.use(cors()) 
Middleware de Autenticacion 
Crear un middleware que compruebe que el valor del token sea igual a un 
valor predefinido. Ej: "123456"). 
Si el token es válido, permite el acceso a la siguiente ruta. 
Si no es válido o no está, responde con un mensaje de error. 
Middleware para manejo de errores 
Implementar un middleware global para manejar errores. 
Si ocurre un error en cualquier endpoint, devuelve un mensaje JSON con 
el estado y el mensaje del error.