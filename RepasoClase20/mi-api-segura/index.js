// PASO 1 : Importar las dependencias necesarias
const express = require('express');//
const cors = require('cors');//para habilitar CORS
const jwt = require('jsonwebtoken');//para manejar tokens
const {z} = require('zod');//para validacion de datos
const e = require('cors');
require ('dotenv').config();

// PASO 2 : Configurar la aplicación Express
const app = express();
app.use(cors()); // Habilitar CORS para todas las rutas
app.use(express.json()); // Middleware para parsear JSON y leer los json en request

// Middleware para  registrar todas las soicitudes entrantes
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Datos simulados de usuarios
const users = [
    { email: 'ada@lovelace.com', password: '123456' },

];
const productos = [];

// Middleware para proteger las rutas con jwt
function authenticateToken(req, res, next) {
    const token = req.headers['authorization']
    if (!token) return res.status(401).json({error: 'Token no proporcionado'});
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
        } catch (err) {
            return res.status(403).json({error: 'Token inválido'});
        }
    }
    
    //Esquema zod para validar los productos
    const productSchema = z.object({
        name: z.string().min(2),
        price: z.number().positive(),
      
    });
    
    // ruta publica de  login

    app.post('/login', (req, res) => {
        const { email, password } = req.body;
        const user = users.find(u => u.email === email && u.password === password);
        if(email === user?.email && password === user?.password){
            const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET ,{ expiresIn: '1h' });
             res.json({ token });
        }else{
            res.status(401).json({ error: 'Credenciales inválidas' });
        }
        
    });

    // Ruta protegida para obtener productos
    app.get('/productos', authenticateToken, (req, res) => {
        res.json(productos);
    });

    // Ruta protegida para crear un nuevo producto
    app.post('/productos', authenticateToken, (req, res) => {
        try {
            const nuevoProducto = productSchema.parse(req.body);//validar el producto con zod
            productos.push(nuevoProducto);//agregar el producto al array
            res.status(201).json(nuevoProducto);//201 recurso creado
        } catch (error) {//capturar errores de validacion
            res.status(400).json({ error: error.errors });//400 bad request 
        }
    });


  // Iniciar el servidor
    app.listen(3000, () => {
        console.log('Servidor corriendo en http://localhost:3000');
    });
