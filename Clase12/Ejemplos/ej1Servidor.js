const http = require (`http`)

const  server = http.createServer((req, res) => {
    // Aquí puedes manejar las solicitudes HTTP estableciendo el codigo de estado de la res de json

  res.statusCode = 200;

  // Aquí puedes manejar las solicitudes HTTP estableciendo el codigo de estado de la respuesta
// configura el encabezal para que el cliente sepa que el contenido es texto plano
  res.setHeader('Content-Type', 'text/plain');

  res.end('Hola Chicas'); // Respuesta al cliente
});

server.listen(3000, () => {
  console.log('Servidor corriendo en http://127.0.0.1:3000/');
});
