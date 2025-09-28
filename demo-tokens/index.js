

const express = require('express');
const JWT = require('jsonwebtoken');

const app = express();
const PORT = 3000;

const SECRET_KEY = 'miclavesupersecreta'; // esta es la clve que se usara para firmar y verificar los tokns

//middleware para validar el token
function verifyToken(req,res,next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split( ' ')[1];

    if (!token) {
        return res.status(401).json({message: 'Token no proporcionado'});
    }
    try {
        const decoded = JWT.verify(token, SECRET_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(403).json({ message: 'Token invalido o expirado'});
    }

}

//Ruta para generar un token

app.get('/login', (req,res) => {
    const user = {
        id: 1,
        name: 'Rocio',
        email: 'rocio@gmail.com',
        role: 'admin',
    };

    const token = JWT.sign(user, SECRET_KEY, { expiresIn: '1h'});

    res.json({
        message: 'Inicio de sesion exitoso',
        token: token,
    });
});

app.get('/protected', verifyToken, (req,res) => {
    res.json({
        message: 'Acceso a una ruta protegida concedido',
        user: req.user,
    });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en: http://localhost:${PORT}`)
});