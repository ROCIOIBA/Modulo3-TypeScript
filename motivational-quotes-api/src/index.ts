//Importa el modulo express y algunos tipos especificos de express
import express, { Application, Request, Response, NextFunction } from 'express'

//Importa las rutas para las citas desde un archivo separado 
import quotesRouter from './routes/quotes-router';

//Importa el middleware de manejo de errores desde otro archivo 

import { errorMiddleware } from './middleware/error-middleware';



//crea una instancia de la aplicacion express 
const app: Application = express();

//Middleware global para analizar el cuerpo de las solicitudes (request body ) en formato JSON
app.use(express.json());

//configura las rutas principales de la aplicacion . 
app.use('/api/quotes', quotesRouter);

//Middleware para manejar solicitudes a rutas que no existen en la aplicacion.
//Si el usuario hace una solicitud a una ruta no definida , se devuelve un 404
app.use((req: Request, res: Response) => {
    res.status(404).json({ error: 'Endpoint no encontrado'});
});

//Middleware global para manejar errores en la app
app.use(errorMiddleware);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en: http://localhost:${PORT} `)
});